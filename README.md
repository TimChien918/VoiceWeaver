<div align="center">

# VoiceWeaver 語織者

**中風失語者的 AI 溝通與居家復健系統**

*AI communication & home rehabilitation for stroke survivors with aphasia*

把散落的碎詞拾起，結合所在地點、相機看到的東西與大語言模型，重塑成自然、有溫度的句子——
由患者本人從三個候選句裡選一句，再用自己的聲音說出來。

![Platform](https://img.shields.io/badge/Android-7.0%2B-3DDC84?logo=android&logoColor=white)
![Web](https://img.shields.io/badge/網頁版-Live-0a84ff)
![i18n](https://img.shields.io/badge/介面語言-繁中%20%7C%20EN%20%7C%20日%20%7C%20한%20%7C%20العربية-ff9500)
![Kotlin](https://img.shields.io/badge/Kotlin-Jetpack%20Compose-7F52FF?logo=kotlin&logoColor=white)

[網頁版 Live](https://timchien918.github.io/VoiceWeaver-Web/) ·
[Android 安裝檔（Releases）](https://github.com/TimChien918/VoiceWeaver/releases) ·
[網頁版原始碼](https://github.com/TimChien918/VoiceWeaver-Web) ·
[GPT-SoVITS 模型手冊](docs/GPT_SOVITS_MODEL_GUIDE.md)

</div>

---

## 一句話定位

**讓失語症患者即使「無法說話」，也能「被世界聽見」。**
語織者是一套「語意重建引擎」：不只練發音，而是把「想說卻說不出」的零碎詞語，結合情境感知與大語言模型重組成完整句子，
把與世界對話的主導權還給中風後的失語症、言語失用症與吶語症患者及其家庭。

## 設計動機

| 數據 | 說明 | 來源 |
| --- | --- | --- |
| **約 9,400 萬人** | 全球曾經歷中風的人數 | WSO、AHA |
| **約 1,200 萬人／年** | 全球每年新發生的中風個案 | WSO、AHA |
| **3～5 萬人／年** | 台灣每年新增的中風患者 | 衛生福利部 |
| **約三成** | 急性期中風患者伴隨失語症 | 系統性回顧 |
| **從發聲走向語意** | 語言復健的需求不只是「發得出音」，而是「說得出完整的意思」 | — |

## 三種症狀，三種困境

| 症狀 | 表現 | 語織者怎麼幫 |
| --- | --- | --- |
| **失語症（Aphasia）** | 表達性：聽得懂卻說不出來，語句斷斷續續或只剩單字。接受性：聽覺理解受損，說出的內容混亂。綜合性：聽說讀寫皆受影響。 | 碎詞→完整句的語意重組、三個候選句由本人確認、AAC 符號卡、看圖說故事訓練 |
| **言語失用症（Apraxia of Speech）** | 大腦無法正確排序發音肌肉的動作，發音錯誤或講不出來。 | 點卡即說的 AAC、跟讀復健（錯誤字詞高亮）、TTS 代為發聲 |
| **吶語症（Dysarthria）** | 控制發音的臉部與口腔肌肉麻痺無力，說話含糊不清。 | 專屬發音（錄下自己的發音當聲波模板，含糊也認得）、可選用自訂聲紋的語音合成、雲端 Whisper 轉寫 |

## 系統架構

```mermaid
flowchart LR
    subgraph IN[使用者輸入]
        V[語音]
        T[文字]
        A[AAC 圖卡]
        CTX[GPS／POI／相機情境]
    end
    IN --> STT[語音辨識<br/>Vosk 離線／雲端 Whisper]
    STT --> LLM[推理引擎<br/>雲端 LLM · 自架伺服器接手 · 裝置端 Gemma／Qwen · 規則備援]
    LLM --> CAND[3 個候選句]
    CAND --> CONFIRM{患者本人確認}
    CONFIRM --> TTS[TTS 朗讀<br/>雲端／系統語音／GPT-SoVITS]
    LLM -.危機語意.-> SOS[危機介入<br/>GPS＋Telegram＋視訊]
    subgraph SYNC[同步層]
        AUTH[Firebase 認證]
        FS[Firestore<br/>設定與金鑰跨裝置同步]
    end
    CONFIRM -.紀錄.-> FS
    AUTH --- FS
```

## 主要功能

### 語意織句引擎 ＋ 情境感知
- 在「重組」頁用語音／打字／點圖卡輸入碎詞；情境卡自動帶入 GPS 地點（離線 POI → Google Places → Overpass 逐層退回）與相機辨識到的物品。
- AI 一次產生 **3 個**候選句（多次取樣、依共識排序），**由患者本人點選確認後才朗讀**；不滿意可重新生成。
- 可儲存我的最愛、複製分享；朗讀音檔會快取，同一句不重複合成。

### AAC 符號卡
- 分類點選、整句緩衝（點卡進句、一次連貫朗讀）、依使用頻率／時段／地點排序（`AacUsageRanker`、`AacContextSuggester`）。
- 可自訂圖卡（文字＋表情符號）、快速求救與常用句。

### 三段嚴重度介面與無障礙
- 設定中選擇 **輕度／中度／重度**：輕度以鍵盤為主；中度超大圖卡預設展開並隱藏複雜設定；重度全螢幕識字卡逐張掃描搭配特大字體。
- **鼻控**（MediaPipe 鼻尖追蹤，靈敏度可調）、**凝視停留（dwell）**、**眨眼掃描**，可個別開啟。
- **專屬發音**：錄下自己的發音當聲波模板（MFCC＋DTW 比對），含糊的發音也能對應到常用句。

### 外觀與視覺輔助
- 五種風格：語織者（品牌）、科技風、可愛風、動漫風、簡約風；可自訂背景。
- **高對比**（黑底黃字）；全域字體倍率 **0.8–3.0**（重度視障可放到整個螢幕一個字）。

### 多語系
- 介面語言：**繁體中文／English／日本語／한국어／العربية**，阿拉伯文為右到左（RTL）版面；切換語言連動朗讀與跟讀辨識語言。
- **雙語同步顯示**：主語言（介面語言）照原大小顯示，正下方以小字顯示副語言，給病人與照護者使用不同語言的情境。

### 語音復健與成績單
- 「復健」頁提供四級題庫（字詞→短句→情境句）；跟讀後 AI 評估語意、流暢度、語調並標示錯誤字詞；沒出聲不打分（`SpeechNoiseGuard` 偵測靜音／辨識幻覺）；每日提醒。
- 跟讀辨識：裝置端 Vosk（離線、中文）與雲端 Whisper（多語）；錄音評分後即刪除。
- 「看圖說故事」訓練：以情境圖卡說一段話，AI 講評與建議。
- 「報表」頁：趨勢圖與行為數據（反應時間、選句命中率、修改次數、輸入方式比例），匯出 CSV／PDF，並可依頻率以 Telegram 推送給家人與治療師。

### 危機介入
- 偵測自傷／求救語意（關鍵字＋AI 判斷「是誰需要幫助」，避免擋掉替別人求救的訊息），輸出文字另有關鍵字消毒。
- 本人求助時：透過 Telegram 通報指定家人（GPS 定位、前後鏡頭快照）、建立免登入 Jitsi 視訊房、呼吸引導，並顯示當地專線（台灣 1925／119、美國 988／911）與備援撥號。
- 家人可在 Telegram 下指令：`/call`（強制加入視訊）、`/camera`（再拍現場）、`/end`（結束對話；使用者無法自行關閉視窗）。患者可傳語音訊息與安撫快捷語。

### AI 供應商
- 內建支援：**Groq（預設模型 `openai/gpt-oss-120b`）**、Gemini、OpenRouter、Cohere，並可自訂 OpenAI 相容端點；LLM／生圖／TTS／STT 皆可管理多組供應商，依實測成功率與延遲排序，失敗自動換下一家。
- 推理分層：自架伺服器接手（`OffloadManager`）→ 雲端 → 裝置端 MediaPipe（Gemma／Qwen）→ 規則模板備援。
- **GPT-SoVITS 聲紋**：連接自架 GPT-SoVITS 伺服器，使用者自行匯入有權使用的素材；啟用前須勾選聲紋知情同意；可依句子情緒切換參考音。

### Google 登入與雲端同步
- Firebase Auth（Google／匿名）＋ Firestore，把供應商清單、金鑰與 Telegram 設定同步到 `users/{uid}`，與網頁版共用結構；同一個 Google 帳號登入手機與網頁即可互通。
- 聲音模型曲庫放在使用者自己的 Google Drive（Drive REST，僅 `drive.file` 範圍）。
- **需自行放入 `app/google-services.json`**（Firebase Console 下載；已被 gitignore）。

## 功能比較

| 功能項目 | Lingraphica | TD Snap | Constant Therapy | **語織者** |
| --- | :---: | :---: | :---: | :---: |
| AI 碎詞語意重組 | △ | △ | ✕ | ✓ |
| GPS／影像情境補位 | ✕ | ✕ | ✕ | ✓ |
| 重症無障礙操作 | △ | ✓ | △ | ✓ |
| AI 語言復健回饋 | △ | △ | ✓ | ✓ |
| 長期復健追蹤 | △ | △ | ✓ | ✓ |
| 危機介入安全網 | — | — | — | ✓ |

✓ 完整支援　△ 部分支援　✕ 不支援　— 無此功能

## 與網頁版搭配

[網頁版](https://timchien918.github.io/VoiceWeaver-Web/)（純瀏覽器、免安裝）與 Android App 用**同一個 Google 帳號**登入即互通設定與金鑰（Firestore）。網頁版另有三段防呆介面與與 App 對齊的危機介入流程，原始碼見 [VoiceWeaver-Web](https://github.com/TimChien918/VoiceWeaver-Web)。

## 快速開始

```bash
git clone https://github.com/TimChien918/VoiceWeaver.git
cd VoiceWeaver

# 金鑰：複製範例並填入（.env 已被 gitignore，切勿提交）
cp .env.example .env
#   GEMINI_API_KEY / GROQ_API_KEY / OPENROUTER_API_KEY / COHERE_API_KEY
#   GOOGLE_PLACES_API_KEY / TELEGRAM_BOT_TOKEN ...（也可之後在 App 設定頁填入）

# 雲端同步（選用）：把 Firebase 的 google-services.json 放進 app/

# 建置（需要 JDK 17+；Android Studio 內建 JBR 最方便）
./gradlew :app:assembleDebug
./gradlew :app:installDebug
adb shell am start -n com.speakmylife.app/.MainActivity
```

> 需要 **JDK 17+**。applicationId 為 `com.speakmylife.app`；Release 沿用 debug 簽章，方便 `adb install -r` 覆蓋更新並保留資料。
> 離線 POI 資料可用 `tools/fetch_poi_multi.sh` 打包進 `app/src/main/assets/poi/`。

## 技術架構

- **Android**：Kotlin + Jetpack Compose；Room（歷史／復健／故事訓練日誌）＋ DataStore（設定）；WorkManager（提醒／推送）；CameraX + ML Kit；MediaPipe（鼻控、裝置端 LLM）；Vosk（離線 STT）＋ 雲端 Whisper。
- **雲端**：Firebase Auth ＋ Firestore；Google Drive REST（曲庫）；Telegram Bot API（通報）。
- **多語系**：`strings.xml`（zh／en／ja／ko／ar）＋ `I18n.tr()` 執行期翻譯層（含 `ArabicStrings`）＋ `LocaleProvider`（RTL）。
- **復健評分**：每次評估獨立、低溫取樣、供應商固定順序，同樣表現得到一致分數；失敗時退回字元相似度。
- **句子重組**：同時多次取樣，依相同文意次數與平均信心排序取前 3；挑中哪句才針對那句合成語音。

```text
app/src/main/java/com/speakmylife/app/
├── ui/          畫面（重組、AAC、復健、報表、設定、危機視窗）、I18n、ArabicStrings、bilingual/、theme/
├── ai/          推理引擎、離線接手、STT/TTS、定位／POI、CloudSync、DriveApi、危機媒體擷取
├── safety/      SafetyGuard、EmergencyTrigger、CrisisHotlines
├── data/        設定（DataStore）、Room、LLM／TTS／STT／圖片供應商設定、AAC 與題庫資料
├── aphasia/     專屬發音（MFCC／DTW 聲波模板）與常用句捷徑
├── net/         Telegram 客戶端
└── work/        提醒排程、報表匯出
```

## 隱私與授權

- **不內建任何語音模型／角色音色**：聲音由使用者自行匯入有權使用的素材，啟用前需勾選知情同意。
- **曲庫存在使用者自己的 Google Drive**：僅用 `drive.file` 範圍，只碰 App 自己建立的檔案。
- **金鑰不入版控**：`.env`、`app/google-services.json` 皆已 `.gitignore`。
- **危機通報**：畫面、定位與聲音只傳給使用者自行設定的家人 Telegram。
- **跟讀錄音**：評分完立即刪除。
- **第三方授權**：[GPT-SoVITS](https://github.com/RVC-Boss/GPT-SoVITS) 為 AGPL-3.0。
- 本專案程式碼尚未公開授權（保留所有權利）；如需重用請先聯絡作者。

## 參考資料

1. 世界中風組織（WSO）。〈願景與策略：全球中風現況〉。
2. 衛生福利部（2026）。〈長照3.0新亮點：復健病房啟航〉。
3. Brady, M. C., et al.（2016）。〈中風後失語症的語言治療〉（Speech and language therapy for aphasia following stroke）。*Cochrane Database of Systematic Reviews*。
4. 美國聽語學會（ASHA）。〈輔助與替代溝通（AAC）臨床實務指引〉。
5. 台灣聽力語言學會。〈中風後失語症的語言復健－穿顱磁刺激與限制性誘導治療〉。
