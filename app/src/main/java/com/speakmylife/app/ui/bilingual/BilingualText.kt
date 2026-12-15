package com.speakmylife.app.ui.bilingual

import android.content.Context
import android.content.res.Configuration
import android.util.Log
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.text.InlineTextContent
import androidx.annotation.VisibleForTesting
import androidx.compose.material3.LocalTextStyle
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.snapshots.Snapshot
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.style.TextDirection
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.isSpecified
import androidx.compose.ui.unit.sp
import com.speakmylife.app.data.AacI18n
import com.speakmylife.app.data.AphasiaPracticeI18n
import com.speakmylife.app.data.AppLanguage
import com.speakmylife.app.data.DefaultAacItems
import com.speakmylife.app.ui.I18n
import java.util.Locale
import java.util.concurrent.Executors
import androidx.compose.material3.Text as M3Text

/**
 * 雙語同步顯示。
 *
 * 開啟後，畫面上的文字用主語言（介面語言）照原本大小顯示，正下方再用小字顯示副語言。
 * 給病人與照護者看不同語言的情境（例如外籍看護、海外家人）。
 *
 * ## 為什麼做成「換掉 Text 的 import」而不是改 [I18n.tr]
 * `I18n.tr()` 的回傳值不只拿來顯示：也會拿去 TTS 朗讀、格式化、傳 Telegram、
 * 寫進 LLM 提示詞。如果讓它回「主語言＋副語言」，朗讀會唸兩遍、訊息會重複。
 * 所以翻譯層完全不動，只在**顯示的最後一步**（這裡的 [Text]）用反查表把
 * 「已經翻好的主語言字串」對回副語言。查不到（使用者輸入、LLM 產生的句子、
 * 帶參數格式化過的字串）就照原樣只顯示一行。
 *
 * 各畫面檔案把 `androidx.compose.material3.Text` 的 import 換成本檔的 [Text]，
 * 簽章跟 Material3 1.3 完全相同，關閉雙語時直接轉呼叫，行為不變。
 */
@Immutable
data class BilingualConfig(val primary: AppLanguage, val secondary: AppLanguage?) {
    val active: Boolean get() = secondary != null && secondary != primary
}

/** 由 MainActivity 在 LocaleProvider 內提供；預設關閉。 */
val LocalBilingual = staticCompositionLocalOf { BilingualConfig(AppLanguage.En, null) }

object Bilingual {
    @Volatile private var appContext: Context? = null
    private val cache = HashMap<Pair<AppLanguage, AppLanguage>, Map<String, String>>()

    fun init(context: Context) { appContext = context.applicationContext }

    /** [text]（主語言）對應的副語言字串；查無或兩者相同時回 null。 */
    fun secondaryFor(text: String, cfg: BilingualConfig): String? {
        val sec = cfg.secondary ?: return null
        if (!cfg.active || text.isBlank()) return null
        val sub = index(cfg.primary, sec)[text.trim()] ?: return null
        return sub.takeIf { it.isNotBlank() && it != text.trim() }
    }

    /** 建好時 +1，讓讀過 [secondaryFor] 的畫面重組一次、補上副語言。 */
    private val builtVersion = mutableIntStateOf(0)
    private val building = HashSet<Pair<AppLanguage, AppLanguage>>()
    private val failures = HashMap<Pair<AppLanguage, AppLanguage>, Int>()
    private const val TAG = "Bilingual"
    private const val MAX_BUILD_FAILURES = 3
    private val worker = Executors.newSingleThreadExecutor { r -> Thread(r, "bilingual-index").apply { isDaemon = true } }

    /**
     * 反查表要掃整張翻譯表＋反射所有 strings.xml，換一組語言就得重建。原本在主執行緒同步建，
     * 模擬器上會超過 5 秒造成 ANR（QA 2026-12-09：韓文＋阿拉伯文切換後回設定頁卡死）。
     * 改成背景建：還沒建好時先回空表（只顯示主語言），建好後通知畫面重組。
     */
    private fun index(primary: AppLanguage, secondary: AppLanguage): Map<String, String> {
        builtVersion.intValue   // 讓呼叫端訂閱「建好了」這件事
        val key = primary to secondary
        synchronized(cache) {
            cache[key]?.let { return it }
            if (building.add(key)) {
                worker.execute {
                    // 建表失敗時不要把空表存進快取，不然副語言會一直消失到重開 App 為止。
                    // 記下錯誤，下次查表再重建；同一組語言最多重試 MAX_BUILD_FAILURES 次。
                    val m = runCatching { build(primary, secondary) }
                        .onFailure { Log.w(TAG, "雙語反查表建置失敗：$primary → $secondary", it) }
                        .getOrNull()
                    synchronized(cache) {
                        building.remove(key)
                        if (m != null) {
                            cache[key] = m
                        } else {
                            val n = (failures[key] ?: 0) + 1
                            failures[key] = n
                            if (n >= MAX_BUILD_FAILURES) cache[key] = emptyMap()   // 放棄，只顯示主語言
                        }
                    }
                    if (m != null) Snapshot.withMutableSnapshot { builtVersion.intValue++ }
                }
            }
        }
        return emptyMap()
    }

    /**
     * 在呼叫端執行緒同步建好並放進快取。只給單元測試用：正式畫面一律走背景建，避免 ANR。
     * 背景建表改成非同步後，測試第一次查表會拿到空表，所以測試要先呼叫這個。
     */
    @VisibleForTesting
    internal fun buildNow(primary: AppLanguage, secondary: AppLanguage) {
        val m = build(primary, secondary)
        synchronized(cache) { cache[primary to secondary] = m }
    }

    /** 設定頁選好語言組合時可先呼叫，提早在背景建好。 */
    fun prewarm(primary: AppLanguage, secondary: AppLanguage?) {
        if (secondary != null && secondary != primary) index(primary, secondary)
    }

    private fun build(primary: AppLanguage, secondary: AppLanguage): Map<String, String> {
        val m = HashMap<String, String>(4096)
        fun put(p: String, s: String) {
            val k = p.trim()
            if (k.isEmpty() || k.contains('%')) return     // 帶參數的格式字串顯示時已經被代換，對不上
            m.putIfAbsent(k, s.trim())
        }
        // ① 繁中原文鍵翻譯表
        I18n.keys.forEach { zh -> put(I18n.trIn(zh, primary), I18n.trIn(zh, secondary)) }
        // ② AAC 圖卡
        DefaultAacItems.forEach { item -> put(AacI18n.label(item, primary), AacI18n.label(item, secondary)) }
        // ③ 復健題庫
        AphasiaPracticeI18n.keys.forEach { zh ->
            put(AphasiaPracticeI18n.translateIn(zh, primary) ?: zh, AphasiaPracticeI18n.translateIn(zh, secondary) ?: zh)
        }
        // ④ strings.xml
        appContext?.let { ctx -> runCatching { addResources(ctx, primary, secondary, ::put) } }
        return m
    }

    private fun addResources(ctx: Context, primary: AppLanguage, secondary: AppLanguage, put: (String, String) -> Unit) {
        fun res(l: AppLanguage) = ctx.createConfigurationContext(
            Configuration(ctx.resources.configuration).apply { setLocale(Locale.forLanguageTag(l.tag)) }
        ).resources
        val rp = res(primary); val rs = res(secondary)
        com.speakmylife.app.R.string::class.java.fields.forEach { f ->
            val id = runCatching { f.getInt(null) }.getOrNull() ?: return@forEach
            val p = runCatching { rp.getString(id) }.getOrNull() ?: return@forEach
            val s = runCatching { rs.getString(id) }.getOrNull() ?: return@forEach
            put(p, s)
        }
    }
}

@Composable
private fun SecondaryLine(
    sub: String,
    color: Color,
    primarySize: TextUnit,
    fontFamily: FontFamily?,
    textAlign: TextAlign?,
    maxLines: Int,
    style: TextStyle,
) {
    val base = if (primarySize.isSpecified) primarySize
        else if (style.fontSize.isSpecified) style.fontSize else 14.sp
    // 小按鈕（12sp）× 0.7 只剩 8sp，阿拉伯文字形又特別小，在深色按鈕上幾乎看不見（QA 2026-12-09）。
    // 副語言至少 10sp、透明度提高一點。
    val subSize = (base.value * 0.7f).coerceAtLeast(10f).sp
    M3Text(
        text = sub,
        modifier = Modifier.alpha(0.82f),
        color = color,
        fontSize = subSize,
        fontFamily = fontFamily,
        textAlign = textAlign,
        lineHeight = (subSize.value * 1.3f).sp,
        overflow = TextOverflow.Ellipsis,
        maxLines = maxLines,
        // 副語言可能跟主語言方向不同（阿拉伯文介面下的中文），依內容決定方向，標點才不會跑到行首
        style = style.copy(fontWeight = FontWeight.Normal, textDirection = TextDirection.Content),
    )
}

private fun alignOf(textAlign: TextAlign?): Alignment.Horizontal = when (textAlign) {
    TextAlign.Center -> Alignment.CenterHorizontally
    TextAlign.End, TextAlign.Right -> Alignment.End
    else -> Alignment.Start
}

/** 與 `androidx.compose.material3.Text(String, …)` 相同簽章；雙語開啟時在下方加副語言小字。 */
@Composable
fun Text(
    text: String,
    modifier: Modifier = Modifier,
    color: Color = Color.Unspecified,
    fontSize: TextUnit = TextUnit.Unspecified,
    fontStyle: FontStyle? = null,
    fontWeight: FontWeight? = null,
    fontFamily: FontFamily? = null,
    letterSpacing: TextUnit = TextUnit.Unspecified,
    textDecoration: TextDecoration? = null,
    textAlign: TextAlign? = null,
    lineHeight: TextUnit = TextUnit.Unspecified,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    minLines: Int = 1,
    onTextLayout: ((TextLayoutResult) -> Unit)? = null,
    style: TextStyle = LocalTextStyle.current,
) {
    val sub = Bilingual.secondaryFor(text, LocalBilingual.current)
    if (sub == null) {
        M3Text(text, modifier, color, fontSize, fontStyle, fontWeight, fontFamily, letterSpacing,
            textDecoration, textAlign, lineHeight, overflow, softWrap, maxLines, minLines, onTextLayout, style)
        return
    }
    Column(modifier, horizontalAlignment = alignOf(textAlign)) {
        M3Text(text, Modifier, color, fontSize, fontStyle, fontWeight, fontFamily, letterSpacing,
            textDecoration, textAlign, lineHeight, overflow, softWrap, maxLines, minLines, onTextLayout, style)
        SecondaryLine(sub, color, fontSize, fontFamily, textAlign, maxLines, style)
    }
}

/** 與 `androidx.compose.material3.Text(AnnotatedString, …)` 相同簽章；雙語開啟時在下方加副語言小字。 */
@Composable
fun Text(
    text: AnnotatedString,
    modifier: Modifier = Modifier,
    color: Color = Color.Unspecified,
    fontSize: TextUnit = TextUnit.Unspecified,
    fontStyle: FontStyle? = null,
    fontWeight: FontWeight? = null,
    fontFamily: FontFamily? = null,
    letterSpacing: TextUnit = TextUnit.Unspecified,
    textDecoration: TextDecoration? = null,
    textAlign: TextAlign? = null,
    lineHeight: TextUnit = TextUnit.Unspecified,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    minLines: Int = 1,
    inlineContent: Map<String, InlineTextContent> = mapOf(),
    onTextLayout: (TextLayoutResult) -> Unit = {},
    style: TextStyle = LocalTextStyle.current,
) {
    val sub = Bilingual.secondaryFor(text.text, LocalBilingual.current)
    if (sub == null) {
        M3Text(text, modifier, color, fontSize, fontStyle, fontWeight, fontFamily, letterSpacing,
            textDecoration, textAlign, lineHeight, overflow, softWrap, maxLines, minLines, inlineContent, onTextLayout, style)
        return
    }
    Column(modifier, horizontalAlignment = alignOf(textAlign)) {
        M3Text(text, Modifier, color, fontSize, fontStyle, fontWeight, fontFamily, letterSpacing,
            textDecoration, textAlign, lineHeight, overflow, softWrap, maxLines, minLines, inlineContent, onTextLayout, style)
        SecondaryLine(sub, color, fontSize, fontFamily, textAlign, maxLines, style)
    }
}
