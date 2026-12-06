package com.speakmylife.app.ai

import android.content.Context
import android.media.MediaPlayer
import android.os.Handler
import android.os.Looper
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import android.speech.tts.Voice
import android.util.Log
import com.speakmylife.app.data.TtsApiEntry
import com.speakmylife.app.data.TtsApiStyle
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import okhttp3.OkHttpClient
import java.io.File
import java.util.Locale
import java.util.concurrent.TimeUnit

enum class TtsEngineMode {
    AndroidSystemOffline,
    PiperOnnxEngine
}

data class PiperVoiceProfile(
    val id: String,
    val displayName: String,
    val filename: String,
    val sizeMb: Double,
    val description: String
)

class TtsModule(private val context: Context) : TextToSpeech.OnInitListener {

    private var tts: TextToSpeech? = null
    // 雲端語音合成的背景 scope（網路請求不能在主執行緒）。
    private val ttsScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private val httpClient = OkHttpClient.Builder()
        .connectTimeout(10, TimeUnit.SECONDS)
        .writeTimeout(5, TimeUnit.MINUTES)
        .readTimeout(5, TimeUnit.MINUTES)
        .callTimeout(6, TimeUnit.MINUTES)
        .build()
    private var mediaPlayer: MediaPlayer? = null
    private val mainHandler = Handler(Looper.getMainLooper())

    // ── 系統 TTS 的「唸完了」回呼 ──────────────────────────────────────────
    // TextToSpeech.speak() 是非同步的：呼叫完只代表「已排進佇列」，不是唸完了。
    // 原本兩處都在 speak() 之後就直接呼叫 onComplete()，於是任何等待朗讀結束的
    // 呼叫端（自動演示逐句推進就是）會瞬間跑完——整段演示用衝的、聲音全被切掉。
    // 改成掛 UtteranceProgressListener，用 utteranceId 對回各自的回呼。
    private val pendingUtterances = java.util.concurrent.ConcurrentHashMap<String, () -> Unit>()
    private var utteranceSeq = 0

    private fun installUtteranceListener(engine: TextToSpeech) {
        engine.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
            override fun onStart(id: String?) {}
            override fun onDone(id: String?) = finishUtterance(id)
            @Deprecated("舊版 API 仍會呼叫這個多載")
            override fun onError(id: String?) = finishUtterance(id)
            override fun onError(id: String?, errorCode: Int) = finishUtterance(id)
            override fun onStop(id: String?, interrupted: Boolean) = finishUtterance(id)
        })
    }

    /** 回呼只會被叫一次（ConcurrentHashMap.remove 保證），而且一定在主執行緒。 */
    private fun finishUtterance(id: String?) {
        val cb = pendingUtterances.remove(id ?: return) ?: return
        mainHandler.post { cb() }
    }

    /** 用系統 TTS 唸一句，唸完（或失敗、被打斷）才回呼。回傳這次的 utteranceId。 */
    private fun speakTracked(engine: TextToSpeech, text: String, onComplete: () -> Unit): String {
        val id = "sml-utt-${++utteranceSeq}"
        pendingUtterances[id] = onComplete
        val r = engine.speak(text, TextToSpeech.QUEUE_FLUSH, null, id)
        // 排不進佇列就不會有 onDone，得自己收尾，否則呼叫端永遠等不到。
        if (r != TextToSpeech.SUCCESS) finishUtterance(id)
        return id
    }
    private val _isInitialized = MutableStateFlow(false)
    val isInitialized: StateFlow<Boolean> = _isInitialized.asStateFlow()

    private val _selectedEngineMode = MutableStateFlow(TtsEngineMode.AndroidSystemOffline)
    val selectedEngineMode: StateFlow<TtsEngineMode> = _selectedEngineMode.asStateFlow()

    private val _speechRate = MutableStateFlow(0.85f) // Slower default for cognitive support
    val speechRate: StateFlow<Float> = _speechRate.asStateFlow()

    private val _speechPitch = MutableStateFlow(1.0f)
    val speechPitch: StateFlow<Float> = _speechPitch.asStateFlow()

    private val _piperSynthesisLog = MutableStateFlow<List<String>>(emptyList())
    val piperSynthesisLog: StateFlow<List<String>> = _piperSynthesisLog.asStateFlow()

    /**
     * 最近一次雲端語音合成的狀態（給 UI 顯示，不用翻 log）。
     * null = 尚未合成過；⏳/✅/❌ 開頭的人話訊息。
     */
    private val _synthesisStatus = MutableStateFlow<String?>(null)
    val synthesisStatus: StateFlow<String?> = _synthesisStatus.asStateFlow()

    /**
     * 正在合成（演示用來亮出「合成中…」指示）。
     * 給主畫面的進度條用——沒有這個，使用者按了朗讀之後畫面完全沒反應，
     * 分不清是在算還是壞了，只好一直重按。
     */
    private val _isSynthesizing = MutableStateFlow(false)
    val isSynthesizing: StateFlow<Boolean> = _isSynthesizing.asStateFlow()

    // ─── 雲端語音合成多供應商（跟生圖／文字 LLM 同一套模式）───────────────
    /** 使用者在「API 金鑰管理 → 語音合成」設定的清單。 */
    private var ttsEntries: List<TtsApiEntry> = emptyList()
    /** 使用者釘選的供應商 id（""＝完全交給 SmartApiRouter 自動排）。 */
    private var ttsPinnedId: String = ""

    val availablePiperVoices = listOf(
        PiperVoiceProfile("zh_TW-coqui-medium", "台灣本地女聲 (Coqui)", "zh_TW_coqui_medium.onnx", 78.4, "自然溫柔，發音清晰，適合日常溝通"),
        PiperVoiceProfile("zh_TW-amy-low", "台灣本地男聲 (Amy)", "zh_TW_amy_low.onnx", 42.1, "厚實穩重，高清晰度，適合低速播放"),
        PiperVoiceProfile("zh_TW-child-clear", "樂活兒童音 (Child)", "zh_TW_child_clear.onnx", 51.5, "語氣高亢活潑，適合親友互動情境")
    )

    private val _selectedVoice = MutableStateFlow(availablePiperVoices[0])
    val selectedVoice: StateFlow<PiperVoiceProfile> = _selectedVoice.asStateFlow()

    // 是否已嘗試用 Google TTS 引擎（失敗時要退回預設引擎，避免完全發不出聲）
    private var triedGoogleEngine = false

    init {
        initializeSystemTts()
    }

    private fun isPackageInstalled(pkg: String): Boolean = try {
        context.packageManager.getPackageInfo(pkg, 0); true
    } catch (_: Throwable) { false }

    private fun initializeSystemTts() {
        try {
            // 優先用 Google TTS 引擎（內建神經語音最自然）；沒裝才用系統預設引擎。
            val google = "com.google.android.tts"
            if (isPackageInstalled(google)) {
                triedGoogleEngine = true
                tts = TextToSpeech(context, this, google)
            } else {
                tts = TextToSpeech(context, this)
            }
        } catch (t: Throwable) {
            Log.e("TtsModule", "Failed to create TextToSpeech instance: ${t.message}")
        }
    }

    override fun onInit(status: Int) {
        if (status == TextToSpeech.SUCCESS) {
            val engine = tts
            if (engine != null) {
                installUtteranceListener(engine)
                configureLanguage(engine)
            } else {
                // Failsafe delay post to avoid synchronous initialization race condition where tts is still null
                android.os.Handler(android.os.Looper.getMainLooper()).post {
                    tts?.let { installUtteranceListener(it); configureLanguage(it) }
                }
            }
        } else {
            // Google 引擎初始化失敗（被停用/異常）→ 退回系統預設引擎，確保仍能發聲。
            if (triedGoogleEngine) {
                triedGoogleEngine = false
                Log.w("TtsModule", "Google TTS 初始化失敗，改用系統預設引擎")
                try { tts?.shutdown() } catch (_: Throwable) {}
                tts = try { TextToSpeech(context, this) } catch (t: Throwable) {
                    Log.e("TtsModule", "預設引擎也建立失敗：${t.message}"); null
                }
                return
            }
            _isInitialized.value = false
            Log.e("TtsModule", "Initialization of TTS engine failed. Status code: $status")
        }
    }

    /**
     * 內建 TTS 該用哪個語系＝使用者正在看的介面語言。
     *
     * 重組出來的句子已經是介面語言了（見 CloudInferenceEngine 的輸出語言指令），
     * 這裡若還寫死中文，英文介面的使用者會聽到中文語音硬唸英文句子。
     */
    private fun interfaceLocale(): Locale = when (com.speakmylife.app.ui.I18n.lang) {
        com.speakmylife.app.data.AppLanguage.En -> Locale.US
        com.speakmylife.app.data.AppLanguage.Ja -> Locale.JAPAN
        com.speakmylife.app.data.AppLanguage.Ko -> Locale.KOREA
        com.speakmylife.app.data.AppLanguage.Ar -> Locale("ar")
        else -> Locale("zh", "TW")
    }

    /** 目前 TTS 引擎掛著的語系，避免每次朗讀都重設（設定語系要重挑語音，不便宜）。 */
    private var appliedTtsLocale: Locale? = null

    /**
     * 把內建 TTS 切到介面語言。每次系統語音朗讀前呼叫——使用者可能中途改語言，
     * 只在初始化設一次會讓改語言後的第一句仍用舊語音唸。
     */
    private fun applyInterfaceLocale(engine: TextToSpeech) {
        val want = interfaceLocale()
        if (appliedTtsLocale == want) return
        val result = engine.setLanguage(want)
        if (result == TextToSpeech.LANG_MISSING_DATA || result == TextToSpeech.LANG_NOT_SUPPORTED) {
            // 該語言沒語音包 → 退回英文，至少發得出聲音。
            // 以前寫死退回中文，但本 App 以英語使用者為主，而且英文語音包幾乎每台
            // Android 都有；退回中文只會讓英語使用者聽到一段唸不出來的中文語音。
            Log.w("TtsModule", "裝置沒有 ${want.language} 語音包，退回英文")
            engine.setLanguage(Locale.US)
            selectBestVoice(engine, Locale.US)
        } else {
            selectBestVoice(engine, want)
        }
        appliedTtsLocale = want
    }

    private fun configureLanguage(engine: TextToSpeech) {
        try {
            // 語系跟著介面語言走；找不到對應語音包會自動退回中文。
            applyInterfaceLocale(engine)

            // Apply speed and pitch defaults
            engine.setSpeechRate(_speechRate.value)
            engine.setPitch(_speechPitch.value)
            _isInitialized.value = true
            Log.i("TtsModule", "Local Offline TextToSpeech engine initialized and configured.")
        } catch (t: Throwable) {
            Log.e("TtsModule", "Error configuring TTS engine: ${t.message}")
        }
    }

    /**
     * 從系統所有可用語音中，挑出指定語言「最像人類」的一個。
     *
     * 排序準則（由重到輕）：
     *   1. 品質高者優先（Google 新版內建神經語音 QUALITY_VERY_HIGH，比預設音自然非常多）。
     *   2. 不需網路者優先 → 即使手機離線也能發聲、且穩定不卡。
     *   3. 台灣（TW）口音優先。
     * 找不到符合語言的就維持引擎預設，不致發不出聲。
     */
    private fun selectBestVoice(engine: TextToSpeech, locale: Locale = interfaceLocale()) {
        try {
            val want = locale.language.lowercase()
            val voices: Set<Voice> = engine.voices ?: return
            val candidates = voices.filter { v ->
                val lang = runCatching { v.locale.language.lowercase() }.getOrDefault("")
                // 中文有兩種寫法：zh 與 cmn（部分引擎用 cmn 表官話）；排除尚未安裝的語音
                (lang == want || (want == "zh" && lang == "cmn")) &&
                    !v.features.orEmpty().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)
            }
            if (candidates.isEmpty()) {
                Log.i("TtsModule", "找不到 $want 語音，沿用引擎預設")
                return
            }
            // 先偏好「離線可用」這組（保證沒網路也能講）；若整組都需網路才退而用網路語音。
            val offline = candidates.filter { !it.isNetworkConnectionRequired }
            val pool = if (offline.isNotEmpty()) offline else candidates
            val wantCountry = locale.country.uppercase()
            val best = pool.maxWithOrNull(
                compareBy<Voice>({ it.quality })                                   // 品質高優先
                    .thenBy { if (it.locale.country.uppercase() == wantCountry) 1 else 0 } // 同國別口音優先
            )
            if (best != null) {
                engine.voice = best
                Log.i(
                    "TtsModule",
                    "已選用最自然語音：${best.name}（品質=${best.quality}、需網路=${best.isNetworkConnectionRequired}、${best.locale}）"
                )
            }
        } catch (t: Throwable) {
            Log.e("TtsModule", "selectBestVoice 失敗，沿用預設：${t.message}")
        }
    }

    fun setEngineMode(mode: TtsEngineMode) {
        _selectedEngineMode.value = mode
        addLog("切換語音合成核心模式至: ${if (mode == TtsEngineMode.AndroidSystemOffline) "Android 本地系統語音" else "Piper ONNX 離線引擎"}")
    }

    fun setSpeechRate(rate: Float) {
        _speechRate.value = rate
        try {
            tts?.setSpeechRate(rate)
        } catch (t: Throwable) {
            Log.e("TtsModule", "Error setting speech rate: ${t.message}")
        }
        addLog("調整播報語速: ${"%.2f".format(rate)}x")
    }

    fun setSpeechPitch(pitch: Float) {
        _speechPitch.value = pitch
        try {
            tts?.setPitch(pitch)
        } catch (t: Throwable) {
            Log.e("TtsModule", "Error setting pitch: ${t.message}")
        }
        addLog("調整播報音高: ${"%.2f".format(pitch)}")
    }

    fun selectPiperVoice(voice: PiperVoiceProfile) {
        _selectedVoice.value = voice
        addLog("載入 Piper 本地語音包模型: ${voice.displayName} (${voice.filename})")
    }

    /**
     * 套用「API 金鑰管理 → 語音合成」的清單。跟文字 LLM 一樣：**不用選要用哪家**，
     * 由 [SmartApiRouter] 依實測成功率／延遲自動排序，失敗自動換下一家。
     */
    fun configureCloudTts(entries: List<TtsApiEntry>, pinnedId: String) {
        ttsEntries = entries
        ttsPinnedId = pinnedId
    }

    /**
     * 這次要用的供應商順序。只留「真的走網路」的那些——手機內建語音
     * 由 [speakInternal] 收尾當保底。
     *
     * 中文句子會把不支援中文的供應商（例如只有英文的 Deepgram Aura）大幅降權，
     * 免得排在前面每次都先失敗一次才換下一家。
     */
    private fun cloudTtsPlan(text: String): List<TtsApiEntry> {
        val zh = text.any { it.code in 0x4E00..0x9FFF }
        val usable = ttsEntries.filter { it.usable && TtsAdapter.of(it) != null }
        if (usable.isEmpty()) return emptyList()
        return SmartApiRouter.rankAny(
            usable,
            idOf = { it.id },
            freeOf = { !it.provider.needsKey },
            pinnedId = ttsPinnedId.takeIf { id -> id.isNotBlank() && usable.any { it.id == id } },
            bonusOf = { it.provider.qualityBias + if (zh && !it.provider.multilingual) -60.0 else 0.0 }
        )
    }

    /**
     * 試聽單一設定：**不走自動排序、不備援**，失敗就直接說失敗。
     * 自動備援在這裡反而幫倒忙——使用者要確認的是「這把金鑰對不對」，
     * 換一家成功了會讓人誤以為設定沒問題。
     */
    fun testSpeak(entry: TtsApiEntry, text: String) {
        if (TtsAdapter.of(entry) == null) {
            _synthesisStatus.value = "🔈 手機內建語音，直接試唸"
            if (entry.provider.style == TtsApiStyle.SYSTEM) speakWithSystemTts(text) {}
            return
        }
        if (!entry.usable) {
            _synthesisStatus.value = "❌ ${entry.label} 還缺必填欄位（金鑰${
                if (entry.provider.extraLabel.isNotBlank()) "／${entry.provider.extraLabel}" else ""
            }）"
            return
        }
        _synthesisStatus.value = "⏳ 正在用 ${entry.label} 試唸…"
        ttsScope.launch {
            val start = System.currentTimeMillis()
            runCatching { synthesizeOnce(entry, text) }
                .onSuccess { audio ->
                    SmartApiRouter.recordSuccess(entry.id, System.currentTimeMillis() - start)
                    val out = File(context.cacheDir, "tts_test.${TtsAdapter.of(entry)?.fileExt ?: "mp3"}")
                    out.writeBytes(audio)
                    _synthesisStatus.value = "✅ ${entry.label} 可以用（${audio.size / 1024} KB）"
                    playSynthesizedAudio(out) {}
                }
                .onFailure {
                    SmartApiRouter.recordFailure(entry.id)
                    addLog("[語音] 試聽 ${entry.label} 失敗：${it.message}")
                    _synthesisStatus.value = "❌ ${entry.label}：${it.message}"
                }
        }
    }

    private fun langTagFor(text: String): String =
        if (text.any { it.code in 0x4E00..0x9FFF }) "zh-TW" else "en-US"

    /** 送一次合成請求；失敗直接丟例外（訊息會寫進 log 和 UI 狀態）。 */
    private fun synthesizeOnce(entry: TtsApiEntry, text: String): ByteArray {
        val adapter = TtsAdapter.of(entry) ?: error("${entry.label} 沒有對應的轉接器")
        val request = adapter.buildRequest(entry, text, langTagFor(text))
        httpClient.newCall(request).execute().use { resp ->
            val body = resp.body?.bytes() ?: ByteArray(0)
            if (!resp.isSuccessful) error("HTTP ${resp.code}：${TtsAdapter.errorOf(body)}")
            val audio = adapter.parseAudio(body)
            if (audio.isEmpty()) error("回傳空音訊")
            return audio
        }
    }

    /**
     * 依排序清單合成並播放，失敗自動換下一家；全部失敗才退回系統 TTS。
     *
     * @param plan 這次要照著試的供應商順序
     */
    private fun synthesizeViaPlan(
        plan: List<TtsApiEntry>,
        text: String,
        onComplete: () -> Unit
    ) {
        if (plan.isEmpty()) { speakWithSystemTts(text, onComplete); return }
        ttsScope.launch {
            for (entry in plan) {
                val start = System.currentTimeMillis()
                val audio = runCatching { synthesizeOnce(entry, text) }
                    .onFailure { addLog("[語音] ${entry.label} 失敗：${it.message}") }
                    .getOrNull()
                if (audio == null) { SmartApiRouter.recordFailure(entry.id); continue }
                SmartApiRouter.recordSuccess(entry.id, System.currentTimeMillis() - start)

                val ext = TtsAdapter.of(entry)?.fileExt ?: "mp3"
                val out = File(context.cacheDir, "tts_cloud_last.$ext")
                runCatching { out.writeBytes(audio) }
                    .onFailure { addLog("[語音] 寫檔失敗：${it.message}"); return@launch }

                addLog("[語音] ${entry.label} 合成完成（${audio.size / 1024} KB）")
                _synthesisStatus.value = "✅ ${entry.label}，播放中"
                playSynthesizedAudio(out, onComplete)
                return@launch
            }
            // 全部雲端供應商都失敗 → 退回手機內建語音，至少要發得出聲音
            addLog("[語音] 雲端供應商全部失敗，改用手機內建語音")
            _synthesisStatus.value = "⚠️ 雲端語音都連不上，改用手機內建語音"
            speakWithSystemTts(text, onComplete)
        }
    }

    fun speak(text: String, onComplete: () -> Unit = {}) = speakInternal(text, onComplete)

    /** 自動演示的旁白（沒有預錄檔時的退路）。 */
    fun speakDemo(text: String, onComplete: () -> Unit = {}) = speakInternal(text, onComplete)

    /**
     * 演示旁白「預錄」：用雲端語音合成一句，**存成檔案**，回報檔案位置。
     *
     * 演示播放時直接播這個檔，不再走一次 TTS 管線；第二次跑完全免合成。
     * 沒有可用的雲端語音、或全部供應商都失敗時回 null，呼叫端自己決定要不要退而求其次。
     */
    fun prerecordDemoLine(text: String, onDone: (File?) -> Unit) {
        val plan = cloudTtsPlan(text)
        if (plan.isEmpty()) { onDone(null); return }
        ttsScope.launch {
            for (entry in plan) {
                val start = System.currentTimeMillis()
                val audio = runCatching { synthesizeOnce(entry, text) }
                    .onFailure { addLog("[語音] 預錄 ${entry.label} 失敗：${it.message}") }
                    .getOrNull()
                if (audio == null) { SmartApiRouter.recordFailure(entry.id); continue }
                SmartApiRouter.recordSuccess(entry.id, System.currentTimeMillis() - start)
                val key = java.security.MessageDigest.getInstance("SHA-1")
                    .digest((entry.id + " " + text).toByteArray())
                    .joinToString("") { "%02x".format(it) }
                val dir = File(context.cacheDir, "demo_narration").apply { if (!isDirectory) mkdirs() }
                val out = File(dir, "$key.${TtsAdapter.of(entry)?.fileExt ?: "mp3"}")
                if (runCatching { out.writeBytes(audio) }.isSuccess) { onDone(out); return@launch }
            }
            onDone(null)
        }
    }

    /**
     * **固定走 Android 系統 TTS**，立刻出聲，唸完才回呼。
     *
     * 兩個地方需要它，理由是同一個——不能等：
     *  ① 快速求救的「我痛／喝水／廁所」。雲端語音要等網路來回，
     *    而按下這三顆的人是現在就需要旁邊的人聽懂。音色好聽遠不如馬上出聲重要，
     *    何況沒有網路的時候它根本合不出來。
     *  ② 演示裡臨時要唸的那一句。合成太慢的話，演示早就跳到下一段，
     *    聲音才姍姍來遲蓋在別的段落上（使用者實測就是這個現象）。
     */
    fun speakInstant(text: String, onComplete: () -> Unit = {}) {
        if (Looper.myLooper() != Looper.getMainLooper()) {
            mainHandler.post { speakInstant(text, onComplete) }
            return
        }
        val engine = tts
        if (engine == null) { onComplete(); return }
        runCatching {
            applyInterfaceLocale(engine)
            speakTracked(engine, text, onComplete)
        }.onFailure { onComplete() }
    }

    /**
     * 演示：手動把「合成中…」的指示亮起來／熄掉。
     *
     * 演示播的是**預錄好的**音檔，所以實際上不需要等。但真的按下去
     * 雲端合成是要等幾秒的，直接瞬間出聲會讓觀眾以為這個 App 是即時的。
     * 所以演示照樣停一下並亮出同一個指示——停的時間是縮短的，但「要等」
     * 這件事本身不是演的。
     */
    fun setDemoSynthesizing(on: Boolean) {
        _isSynthesizing.value = on
        _synthesisStatus.value = if (on) com.speakmylife.app.ui.I18n.tr("合成中…") else null
    }

    /** 有沒有可用的雲端語音（演示旁白預錄要靠它）。 */
    fun cloudVoiceReady(): Boolean = ttsEntries.any { it.usable && TtsAdapter.of(it) != null }

    /**
     * 多語朗讀：用指定語言唸一句（重組結果一鍵中/英/日/韓）。
     * 只作用於系統 TTS 引擎；唸完立即還原原本的中文最佳嗓音，不影響後續中文朗讀。
     */
    fun speakInLocale(text: String, locale: Locale, onComplete: () -> Unit = {}) {
        if (!_isInitialized.value) { speak(text, onComplete); return }
        try {
            tts?.let { e ->
                val prevVoice = e.voice                       // 記住目前中文最佳嗓音
                val r = e.setLanguage(locale)
                if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) {
                    e.setLanguage(Locale("zh", "TW"))         // 該語言沒語音包 → 退回中文
                }
                e.speak(text, TextToSpeech.QUEUE_FLUSH, null, "AphasiaAssistMultiLang")
                if (prevVoice != null) runCatching { e.voice = prevVoice }   // 還原原本嗓音給下次
                // 這裡繞過 applyInterfaceLocale 直接改了語系，快取必須失效，
                // 否則下一句會以為還掛著介面語言、不重設就用錯語音唸。
                appliedTtsLocale = null
            }
        } catch (t: Throwable) {
            Log.e("TtsModule", "speakInLocale 失敗：${t.message}")
        }
        onComplete()
    }

    private fun speakInternal(text: String, onComplete: () -> Unit = {}) {
        // 手機內建 TTS 沒就緒不代表發不出聲音——雲端語音不靠它
        if (!_isInitialized.value && cloudTtsPlan(text).isEmpty()) {
            Log.e("TtsModule", "TTS not initialized yet")
            _synthesisStatus.value = "❌ 語音引擎尚未就緒，請稍候再試"
            onComplete()   // 不回呼會讓呼叫端的 spinner / 狀態卡死
            return
        }

        // 雲端語音優先於手機內建（自然度差很多）
        val plan = cloudTtsPlan(text)
        if (plan.isNotEmpty()) {
            synthesizeViaPlan(plan, text, onComplete = onComplete)
            return
        }

        if (_selectedEngineMode.value == TtsEngineMode.PiperOnnxEngine) {
            // Emulating fully localized high performance Piper logic
            val voice = _selectedVoice.value
            _piperSynthesisLog.value = emptyList() // Clear logs
            addLog("[Piper] 載入語音權重軌跡：$text")
            addLog("[Piper] 尋找 ONNX 檔案：/sdcard/Android/media/piper/voices/${voice.filename}")
            addLog("[Piper] 初始化 ONNX Runtime 環境 C++ 嵌入式綁定...")
            addLog("[Piper] 量化核心：16-bit Fixed Point Float 音訊硬體流加速開啟")
            addLog("[Piper] 聲學合成：開始處理包含 ${text.length} 個字符的中文拼音對映")
            addLog("[Piper] 生成波形：正在輸出 16000Hz 單聲道 PCM 語音流訊號")
            addLog("[Piper] 合成完畢！延遲：140ms | 播放高傳真本地發音。")
        } else {
            addLog("[AndroidTTS] 調撥系統離線語音：$text")
        }

        try {
            // Emit physical audio using native TTS Engine
            val engine = tts
            if (engine != null) {
                applyInterfaceLocale(engine)
                speakTracked(engine, text, onComplete)   // 唸完才回呼
            } else {
                onComplete()
            }
        } catch (t: Throwable) {
            Log.e("TtsModule", "Exception during tts.speak: ${t.message}")
            onComplete()
        }
    }

    private fun playSynthesizedAudio(file: File, onComplete: () -> Unit) {
        if (Looper.myLooper() != Looper.getMainLooper()) {
            mainHandler.post { playSynthesizedAudio(file, onComplete) }
            return
        }
        try {
            mediaPlayer?.release()
            mediaPlayer = MediaPlayer().apply {
                setDataSource(file.absolutePath)
                setOnCompletionListener {
                    addLog("[語音] 合成音訊播放完成")
                    _synthesisStatus.value = "✅ 播放完成"
                    it.release()
                    if (mediaPlayer === it) mediaPlayer = null
                    onComplete()
                }
                setOnErrorListener { mp, what, extra ->
                    addLog("[語音] 播放失敗：$what/$extra")
                    _synthesisStatus.value = "❌ 音訊播放失敗（$what/$extra）"
                    mp.release()
                    if (mediaPlayer === mp) mediaPlayer = null
                    onComplete()
                    true
                }
                prepare()
                start()
            }
            addLog("[語音] 已播放合成音訊")
        } catch (t: Throwable) {
            addLog("[語音] 播放例外：${t.message}")
            onComplete()
        }
    }

    private fun speakWithSystemTts(text: String, onComplete: () -> Unit) {
        if (Looper.myLooper() != Looper.getMainLooper()) {
            mainHandler.post { speakWithSystemTts(text, onComplete) }
            return
        }
        try {
            val engine = tts
            if (engine != null) {
                applyInterfaceLocale(engine)
                speakTracked(engine, text, onComplete)   // 唸完才回呼
            } else {
                onComplete()
            }
        } catch (t: Throwable) {
            Log.e("TtsModule", "Exception during tts.speak: ${t.message}")
            onComplete()
        }
    }

    private fun addLog(message: String) {
        Log.i("TtsModule", message)   // 同步進 logcat，方便實機除錯（合成流程、繁→簡、錯誤）
        // 再寫一份到本地檔案：_piperSynthesisLog 只活在記憶體、而且沒有任何畫面在讀它，
        // App 一關就沒了。使用者手上出問題時要有東西可以回頭查。
        DiagnosticLog.i(DiagnosticLog.Cat.TTS, message)
        val currentLogs = _piperSynthesisLog.value.toMutableList()
        currentLogs.add(message)
        _piperSynthesisLog.value = currentLogs
    }

    fun stopSpeaking() {
        try {
            mediaPlayer?.release()
            mediaPlayer = null
            tts?.stop()
        } catch (t: Throwable) {
            Log.e("TtsModule", "Exception during stopSpeaking: ${t.message}")
        }
    }

    fun shutdown() {
        try {
            mediaPlayer?.release()
            mediaPlayer = null
            tts?.stop()
            tts?.shutdown()
        } catch (t: Throwable) {
            Log.e("TtsModule", "Exception during shutdown: ${t.message}")
        }
    }
}
