<div align="center">

# VoiceWeaver 語織者（網頁版）

**中風失語者的 AI 溝通與居家復健系統**
*AI communication & home rehabilitation for stroke survivors with aphasia*

把散落的碎詞拾起，結合情境與大型語言模型，織成自然、有溫度的語句——
讓「想說卻說不出」的人，也能被世界聽見。

![Hosting](https://img.shields.io/badge/Firebase%20Hosting-Live-FFCA28?logo=firebase&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-FFCA28?logo=firebase&logoColor=black)
![No backend](https://img.shields.io/badge/後端-無（純%20API）-lightgrey)
![i18n](https://img.shields.io/badge/介面-中%20%7C%20EN%20%7C%20日%20%7C%20한%20%7C%20عربي%20%7C%20ID%20%7C%20VI-6f42c1)

[Live Demo](https://voiceweaver.web.app/) ·
[Android App 原始碼](https://github.com/TimChien918/VoiceWeaver)（網頁版原始碼在同一個 repo 的 `web/`）

</div>

---

## 一句話定位

VoiceWeaver 是一套**語意重建引擎**：患者給出幾個零碎的詞（打字、說話或點 AAC 圖卡），
系統結合地點與相機情境，讓大型語言模型產生 3 個候選句，**由患者本人確認後**才朗讀出來；
同時提供分級無障礙介面、AI 語音復健、復健軌跡追蹤，以及主動式危機介入。

網頁版免安裝，手機、平板、電腦打開就能用，並與 **Android App** 搭配：用同一個 Google 帳號登入，
API 金鑰、設定與復健紀錄即可雙向同步（Firestore 結構與 App 相同）。

| 版本 | 說明 | 連結 |
| --- | --- | --- |
| **網頁版**（本專案） | 純瀏覽器＋API，無自建後端 | [Live Demo](https://voiceweaver.web.app/) |
| **Android App** | 完整功能版 | [原始碼](https://github.com/TimChien918/VoiceWeaver) |

## 設計動機

| 數據 | 意義 |
| --- | --- |
| **9,400 萬** | 全球約 9,400 萬人曾經歷中風，每年約 1,200 萬人新發生（WSO、AHA）[1] |
| **3～5 萬** | 台灣每年新增 3～5 萬名中風患者（衛福部）[2] |
| **約 30%** | 急性期中風患者約三成伴隨失語症（系統性回顧）[3] |
| **從發聲走向語意表達** | 語言復健的需求不只是「發得出音」，而是「把想法組成別人聽得懂的句子」[4][5] |

失語者的困境常常不是「沒有想法」，而是「想法到語言的那條路斷了」。
市面上的 AAC 多半停在「點一張圖卡唸一個詞」，復健 App 多半停在「跟讀一句、給個分數」——
中間那段「把碎詞變成完整、合乎情境的句子」，以及「出事時有人接得住」，正是 VoiceWeaver 要補上的。

### 三種症狀，三種需求

| 症狀 | 表現 | VoiceWeaver 怎麼幫 |
| --- | --- | --- |
| **失語症（Aphasia）** | 表達性：聽得懂卻說不出；接受性：理解受損；綜合性：聽說讀寫皆受影響 | 碎詞 → 完整句的語意重組、候選句確認、AAC 圖卡與情境補位 |
| **言語失用症（Apraxia of Speech）** | 發音肌肉動作無法正確排序，講不出或發錯音 | 不必開口也能表達（打字／圖卡）；跟讀練習標示錯誤字詞 |
| **吶語症（Dysarthria）** | 口腔與臉部肌肉無力，說話含糊 | 由系統清楚朗讀（TTS）；「直接說給 AI 聽」略過易出錯的語音轉文字 |

## 系統架構

```mermaid
flowchart LR
  subgraph 輸入
    A1[語音] --- A2[文字] --- A3[AAC 圖卡]
    A4[GPS／地點] --- A5[相機情境]
  end
  A1 & A2 & A3 --> B[語音輸入<br/>Web Speech STT／原生音訊]
  A4 & A5 --> C
  B --> C[多供應商 LLM 引擎<br/>Gemini · Groq · OpenRouter …<br/>輪詢備援＋自我一致性排序]
  C --> D[3 個候選句<br/>＋語意防護／危機偵測]
  D --> E{患者本人確認}
  E -->|對| F[TTS 朗讀<br/>Gemini TTS → 瀏覽器語音]
  E -->|都不對| C
  D -.求救語意.-> G[危機介入<br/>Telegram 通報家人・視訊・呼吸引導・專線直撥]
  H[(Firebase Auth＋Firestore<br/>登入・同步)] --- C
  H --- I[復健紀錄／成績單／行為數據]
```

## 功能

### 1. 語意織句與情境補位

入口：**「重組」分頁**。

1. 輸入幾個碎詞，或按語音輸入；講話含糊時可用「直接說給 AI 聽」（錄音直接交給支援原生音訊的模型，`js/audiodirect.js`）。
2. 需要情境時加入地點（GPS 反查附近地點）或拍照辨識（相機看懂眼前的東西）。
3. 重組後一次攤開 **3 個候選句**（同一組碎詞平行取樣多次，依相同文意出現次數與平均信心排序取前三）。
4. **語意確認**：點選候選句只是「選定」，畫面詢問「是這個意思嗎？」，按「對，朗讀」才會說出口；都不對可重新生成。
5. 結果可複製、分享、加入最愛（常用句快捷卡，點一下即朗讀），並可改用中／英／日／韓朗讀。

`js/textparse.js` 負責從模型回應撈出可唸的句子（清掉推理模型的 `<think>` 段，解析失敗絕不把原始 JSON 唸出來）；
`js/zhconv.js` 以 OpenCC 對照表校正偶爾出現的簡體字。

### 2. AAC 圖卡

入口：**「圖卡」分頁**。

- 300 張卡、19 個類別，每張卡有中英日韓阿印越文字。1.8.0 新增身體、常用動詞、句型開頭、回應、姿勢移位、照護、社交 7 類。
- **三級分類**：第 1 級單詞（物品、人、地點、身體）、第 2 級句型（動作、句型開頭、問句、回應）、第 3 級生活情境（需求、醫療、情緒、姿勢移位、照護、社交）。
- **每頁張數**：全部或每頁 1／2／4／6／9 張大卡，翻頁按鈕；1–4 張時隱藏其他區塊，適合重度或剛開始練習。
- **點卡就唸**：可設定點卡時馬上唸出該詞。
- **自家照片情境卡**（`js/photoset.js`、`js/photos.js`）：替任一張卡換成家裡的真實照片，可用「逐張拍攝」一路拍完一整類；照片只存在這台裝置（IndexedDB，不上傳）。
- 費茲傑羅詞性色碼；依使用頻率、時段、地點排序（`js/aacrank.js`），點完一個詞後依詞性優先顯示下一類（引導 SVO 語序，`js/predict.js`）。
- 整句緩衝：點卡進句，按朗讀一次連貫唸出。
- 字級可調；可用相機拍熟悉的東西做自訂圖卡；自訂金額支援多種貨幣。
- 「復健」分頁新增**理解練習**（`js/comprehension.js`）：聽音選圖、看字選圖、看圖說詞（遮字＋提示），四級難度，答錯時溫和示範正確答案，紀錄只存本機。
- 另有「看圖說故事」（`js/story.js`）：3 組四格情境圖卡，語音講故事，以關鍵字命中率計分，AI 給鼓勵與具體建議。

### 3. 危機介入

入口：頂端列求救鈕、「重組」分頁的快速求救，以及自動偵測。三層防線（`js/safety.js`、`js/crisis.js`）：

1. **關鍵字攔截**：偵測自傷／拒絕治療相關字眼，容忍字元間夾雜空白，並做風險分級。
2. **AI 判斷意圖**：分類為本人想自傷、代他人求助、無關或無法判斷（避免把「幫朋友叫救護車」誤鎖住）。
3. **通報與介入**：
   - 立即以 Telegram 通知指定家人，定位補在第二則；靜默擷取前後鏡頭現場快照（拿不到權限就略過，不擋通報）。
   - 提供免登入的視訊通話連結。
   - 家人可在 Telegram 回覆 `/call`（強制加入視訊）、`/camera`（要求再拍現場）、`/end`（結束對話）。
   - 使用者可傳安撫快捷語或錄約 6 秒語音訊息給家人。
   - 呼吸引導動畫陪伴等待；依所在國別顯示專線與緊急電話並可一鍵直撥（台灣為 1925 安心專線與 119，見 `js/hotlines.js`）。
   - 對話視窗使用者無法自行關閉，需家人 `/end`。

需先在「設定 → 緊急通報」填入 Telegram Bot Token 與 Chat ID。
已知限制：Telegram `getUpdates` 是「誰先拿到誰吃掉」，手機 App 與網頁版共用同一個 bot 且同時開著危機視窗時，家人回覆只會被其中一邊收到。

### 4. 語音復健與復健軌跡

入口：**「復健」分頁**、**「報表」分頁**。

- **四級題庫**（名詞 → 動詞 → 短句 → 情境句，中英日韓、離線可練）、AI 依程度推薦、整段文章自動分句逐句練。
- **AI 評分**：語意、流暢度、語調三面向，並高亮錯誤字詞；跟讀的顯示、朗讀、辨識與評分跟著介面語言走。
  評分固定供應商順序（避免同一句換模型而分數飄動）；無金鑰或呼叫失敗時退回字元／詞語重疊率計算。
- **成績單**：練習次數、平均分、連續天數、趨勢折線圖，以及行為數據（反應時間、選句命中率、修改次數、圖卡使用比例，`js/behavior.js`）；
  可匯出 CSV（瀏覽器端產生）、PDF（走瀏覽器列印），或以 Telegram 推送給家人與治療師。

### 5. 無障礙與分級介面

入口：「設定 → 使用模式」「設定 → 偏好」。

- **輕／中／重度三段介面**：
  - 輕度：鍵盤打字為主、完整功能；點卡只進整句緩衝，組完再朗讀。
  - 中度：超大圖卡預設展開，隱藏複雜設定。
  - 重度：全螢幕一次一張特大識字卡，每 3 秒自動掃描換下一張（亦可手動），點卡立即朗讀；螢幕常亮（Wake Lock），重新整理會回到防呆畫面。
    畫面上有明確的「關閉」鈕，需輸入 4 位 PIN（預設 `1234`，可修改）才能退出，安全性靠 PIN 而非「不好找」（`js/kiosk.js`）。
- **鼻控／頭控**：前鏡頭追鼻尖，轉頭移動游標，停留約 1 秒自動點擊，可調靈敏度與重新置中（`js/headcontrol.js`、`js/headmath.js`）。
- **掃描、開關與眨眼**：畫面逐格高亮，以空白鍵／Enter、點任意處或刻意長眨眼（預設閉眼 0.4 秒，`js/blink.js`）選取；另有滑鼠停留點選（`js/a11yscan.js`）。
- **全站觸控防呆**：只認手指放開那一刻、防手抖連點、捲動不算點擊、禁止長按選單（`js/interaction.js`）。
- **點擊提示音與震動**：提示音以 Web Audio 即時合成（帶通濾波＋壓縮器，音量固定）；支援的手機有震動回饋；讀屏有 aria-label 與 aria-live 播報（`js/feedback.js`）。
- **視覺輔助**（設定 → 偏好 → 視覺輔助）：
  - **色盲友善**：色盲安全色盤，詞性圖卡另加形狀記號（■▲●◆），不只靠顏色。
  - **低視力**：黑底、亮黃／白粗框、超大字，強制不用毛玻璃並降低動畫，同時啟用高對比。
  - 另有字體大小調整。
- **介面語言**：繁中／English／日本語／한국어／العربية（阿拉伯文整頁改成右到左），介面語言同時決定朗讀與語音辨識語言。
- **雙語同步顯示**（設定 → 偏好）：主語言照原本大小顯示，副語言用小字排在正下方（例如英文＋阿拉伯文、中文＋英文），
  給外籍看護、海外家人或治療師對照用。與 Android App 同一個做法：翻譯層不動（朗讀、Telegram、送給 AI 的提示詞都只用主語言），
  只在畫面最後一步用反查表把「已翻好的主語言字串」對回副語言；按鈕、分頁、問候語、設定索引、臨床題庫都會顯示，
  使用者輸入與 AI 產生的句子沒有對照，只顯示一行。副語言小字最小 10px，阿拉伯文小字各自保持正確的書寫方向（`js/i18n.js`）。

### 6. 晶透風格與外觀設定（1.7.x）

單一外觀「晶透」：大面積留白、細線、高對比大圖示，並提供兩套版面——手機版（浮動玻璃導覽膠囊）與桌面／平板版（側邊欄與首頁 Bento 版面），
可加入主畫面（`manifest.json`）。樣式在 `css/glass.css`，外觀邏輯在 `js/appearance.js`。

「設定 → 偏好」外觀只有兩組選擇：

- **淺色／深色**：切換時整頁柔和漸變。
- **毛玻璃／不用毛玻璃**：選毛玻璃時另有透明度與模糊度 0～100% 即時滑桿。高對比模式與低視力模式優先於毛玻璃。

主題色全部使用 `oklch()`，主色為青綠與暖琥珀；系統開啟「減少動態」時動畫改為淡入。
外觀狀態會寫到 `<html data-style data-theme data-material data-vision>`、`--g-alpha`、`--g-blur`，
並提供 `vw:appearance` 事件與 `window.VoiceWeaverAppearance.{get,set,subscribe}`（見 `js/appearance.js` 檔頭）。

### 7. 登入與同步

- **Google 登入（Firebase）**：跨裝置同步 API 金鑰、設定、最愛、歷史與復健紀錄（`users/{uid}/…`，與 Android App 相同結構）。
- **「直接開始」**（匿名）：資料只存在這台裝置。
- 沒有 `config.js`（未設定 Firebase）時退回 localStorage，功能仍可用，只是不雲端同步。

### 8. AI 供應商

供應商清單與輪詢邏輯在 `js/providers.js`：多家自動輪詢，失敗換下一家；你自己的金鑰永遠排在保底之前。

| 類型 | 供應商 |
| --- | --- |
| **文字（LLM）** | Pollinations（免金鑰，永遠排最後當保底）、Google Gemini（預設 `gemini-3.5-flash`）、**Groq（預設 `openai/gpt-oss-120b`）**、OpenRouter（預設 `qwen/qwen3-14b`）、DeepSeek、Mistral、Together、Cohere、OpenAI、Cloudflare Workers AI |
| **生圖** | Pollinations（免金鑰）、Gemini Imagen、HuggingFace（FLUX.1-schnell）、OpenAI（gpt-image-1） |
| **語音（TTS）** | Gemini TTS（自備金鑰；回傳裸 PCM，補上 RIFF 檔頭後播放）→ 瀏覽器內建語音（免金鑰、零延遲，作為保底） |
| **語音輸入（STT）** | 瀏覽器 Web Speech API（免金鑰），或把錄音直接交給支援原生音訊的模型 |

- **打開就能用**：文字重組與生圖都有免金鑰的 Pollinations 保底，不必登入或設定；朗讀永遠有瀏覽器語音保底。
- **要更好的品質**：到「設定 → 文字供應商」新增 Gemini / Groq / OpenRouter 等任一金鑰；語音與生圖各有自己的清單。
- **本機 WebGPU 模型（選用，預設關閉）**：在支援 WebGPU 的裝置上，可手動下載 Qwen2.5 1.5B／3B 或 Llama 3.2 1B 在瀏覽器內推理，
  句子不離開裝置、下載後可離線（`js/webgpu.js`；模型動輒數百 MB，一定由使用者自己按下才會下載）。
- **全部失敗時**：句子重組退回規則模板，復健評分退回重疊率計算。

> **為什麼不能「登入就自動用你帳號的 Gemini 額度」**：`generativelanguage.googleapis.com` 不收使用者的 OAuth 權杖
> （一律回 403 insufficient authentication scopes），那個端點只收 API 金鑰；Google AI Studio 做得到是因為它是第一方應用程式。

### 9. 限時共用金鑰與開發者控制中心（選用）

活動期間讓任何人（含匿名）不必自備金鑰就能用完整 AI；自己有金鑰的人永遠優先用自己的。
管理在「設定 → 開發者控制中心」（`js/admin.js`，只有 `ADMIN_EMAILS` 與 `firestore.rules` 的 `isAdmin()` 清單內的帳號看得到、寫得動），
可管理全站活動（`shared/apiKeys`）、單獨發放（`grants/{uid}`）與帳號名冊（`directory/{uid}`）。
每人每日次數記在 `users/{uid}/usage/{YYYY-MM-DD}`，預設 50 次，用完自動退回免金鑰保底。

> **請務必看懂再開**：金鑰一旦送進瀏覽器就等於交出去了，使用者可用 devtools 複製。
> 期間與開關由 Firestore 規則（`request.time`）強制，改前端沒用；寫入權限只開給管理員信箱；
> 但**每日次數只是防呆、不是防護**。活動結束後請換掉那幾把金鑰，並建議另開「活動專用」金鑰、在供應商端設好每日上限。
> 更換管理員要兩處都改：`js/admin.js` 的 `ADMIN_EMAILS` 與 `firestore.rules` 的 `isAdmin()`，並重新部署規則。

## 功能比較

| 功能項目 | Lingraphica | TD Snap | Constant Therapy | **VoiceWeaver** |
| --- | :---: | :---: | :---: | :---: |
| AI 碎詞語意重組 | △ | △ | ✕ | ✓ |
| GPS／影像情境補位 | ✕ | ✕ | ✕ | ✓ |
| 重症無障礙操作 | △ | ✓ | △ | ✓ |
| AI 語言復健回饋 | △ | △ | ✓ | ✓ |
| 長期復健追蹤 | △ | △ | ✓ | ✓ |
| 危機介入安全網 | — | — | — | ✓ |

（✓ 支援　△ 部分支援　✕ 不支援　— 無此功能）

## 快速開始

### 1. 設定 Firebase（5 分鐘，選用）

> 跳過此步驟也能用，只是退回本機儲存、不會雲端同步。

1. 到 [Firebase Console](https://console.firebase.google.com) 建立專案。
2. **Authentication → Sign-in method**：啟用「Google」與「匿名」。
3. **Firestore Database → 建立資料庫**（正式模式），把 [`firestore.rules`](firestore.rules) **整份**貼到規則並發布
   （或 `firebase deploy --only firestore:rules`）。Firestore 規則是整份取代，只貼片段會讓沒貼到的功能（限時活動、單獨發放、帳號名冊、配對碼）靜靜停掉；
   若只需登入同步，最小規則為：

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{db}/documents {
       match /users/{uid}/{document=**} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```

4. **專案設定 → 一般 → 你的應用程式 → Web**：複製 `firebaseConfig`。
5. 把 `config.example.js` 另存為 `config.js`，貼上你的 `firebaseConfig`（Firebase 的 web 設定本來就公開，安全靠 Auth 與規則）。

### 2. 部署到 Firebase Hosting

網頁版放在 [VoiceWeaver](https://github.com/TimChien918/VoiceWeaver) repo 的 `web/` 資料夾，設定在 repo 根目錄的
`firebase.json`／`.firebaserc`（Firebase 專案 `voiceweaver-af4da`，Hosting 站台 `voiceweaver`），正式網址 **https://voiceweaver.web.app/**。

- **自動部署**：推到 `main` 且改到 `web/`，GitHub Actions（`.github/workflows/web-hosting.yml`）會自動上線；
  對 `main` 開的 PR 會拿到一個 7 天有效的預覽網址。需要 repo secret `FIREBASE_SERVICE_ACCOUNT_VOICEWEAVER_AF4DA`，
  最簡單的建法是在 repo 根目錄執行一次 `firebase init hosting:github`。
- **手動部署**（在 repo 根目錄）：

  ```bash
  npm i -g firebase-tools
  firebase login
  firebase deploy --only hosting
  ```

> **第一次設定**：網址用的是 Hosting 站台 `voiceweaver`（`firebase.json` 的 `site`），要先建一次：`firebase hosting:sites:create voiceweaver`。
> 然後到 Firebase → Authentication → Settings → Authorized domains 加入 `voiceweaver.web.app`，Google 登入才能用。

### 3. 加上 AI 金鑰（選用）

登入後到「設定 → 文字供應商」填入 Gemini / Groq / OpenRouter 任一金鑰即可（見上方〈AI 供應商〉）。不填也能用免金鑰保底。

### 4. 設定緊急通報（選用）

到「設定 → 緊急通報」填入 Telegram Bot Token 與 Chat ID，求救／危機介入才能通知家人。

## 技術說明

- **純 ES6 模組**（無打包工具），可直接用 Firebase Hosting 靜態托管；`tools/stamp-version.py` 負責同步 `?v=` 版本戳。
- **語意重組**（`js/llm.js`）：對同一組碎詞平行取樣多次，攤平後依共識與信心排序取前三；JSON 解析容忍截斷與格式錯誤。
- **危機意圖分類**：`classifyCrisisIntent()` 獨立於句子重組之外呼叫，刻意不掛安全防禦提示詞（那會讓模型直接拒答，分類任務不該被擋）。
- **朗讀**：Gemini TTS 失敗自動退回瀏覽器語音，所以「按了朗讀卻沒聲音」不會發生；快速求救與重度防呆模式直接走瀏覽器語音，因為那些場合出得了聲比音色重要。
- **簡轉繁**：`js/zhconv.js` 以 OpenCC（s2tw）產生的字元＋詞組對照表校正（`s2t_map.txt`、`s2t_phrases.txt`）。
- **Firestore 集合**：`users/{uid}`（設定、歷史、復健紀錄、用量）、`shared/apiKeys`、`grants/{uid}`、`directory/{uid}`、`cloudbridge/{pairCode}`，詳見 `firestore.rules`。

## 專案結構

```text
index.html              主介面（首頁、重組、復健、圖卡、報表、歷史、設定 + 求救／鎖定彈窗）
style.css               基礎樣式與響應式版面
css/glass.css           晶透風格：毛玻璃材質、手機／桌面兩套版面、動效、色盲／低視力模式
css/admin.css           開發者控制中心樣式（只有管理員會載入）
assets/brand/           Logo 與 App 圖標
manifest.json           PWA 設定（加入主畫面）
preview.html            裝置預覽頁（手機與桌面外框並排）
config.example.js    →  另存 config.js 填入 Firebase 設定
firestore.rules         Firestore 安全規則（整份部署）
s2t_map.txt / s2t_phrases.txt   簡轉繁字元／詞組對照表
tools/stamp-version.py  版本戳工具
js/
├── app.js              主邏輯（分頁、重組、AAC、最愛、多語朗讀、使用模式切換）
├── ui.js               版面互動與動畫（只讀 DOM，拿掉也不影響功能）
├── appearance.js       外觀：淺深色、毛玻璃、透明度／模糊度、視覺輔助、外觀狀態廣播
├── feedback.js         點擊提示音、震動回饋、讀屏語意
├── i18n.js / i18n-ui.js / i18n-sml.js / i18n-admin.js   中英日韓介面字串＋雙語同步顯示
├── i18n-ar.js          阿拉伯文介面字串（右到左）
├── i18n-id.js / i18n-vi.js   印尼文、越南文介面字串（給外籍照顧者）
├── i18n-180.js         1.8.0 新功能（分級、每頁張數、照片卡、理解練習）七語字串
├── migrate.js          舊版本機儲存鍵搬遷（最早執行）
├── store.js            Firebase 登入與 Firestore 同步（無 Firebase 退 localStorage）
├── providers.js        LLM／TTS／生圖供應商清單與輪詢（含 Gemini TTS 的 PCM→WAV）
├── llm.js              多供應商重組、危機意圖分類、復健 AI 評分
├── textparse.js        從模型回應撈出可唸的句子
├── webgpu.js           瀏覽器內本機模型（WebGPU，選用）
├── speech.js           TTS／STT，跟著介面語言走
├── audiodirect.js      原生音訊直接理解（跳過 STT）
├── aac.js / aacdata.js / aacrank.js / predict.js   AAC 圖卡、三級分類、詞性色碼、使用頻率排序、下一詞性預測
├── photos.js / photoset.js   自家照片情境卡（IndexedDB，只存本機）
├── comprehension.js    理解練習（聽音選圖、看字選圖、看圖說詞）
├── rehab.js / clinical.js   語音復健與四級臨床題庫
├── story.js / storydata.js   看圖說故事
├── report.js / behavior.js   成績單（趨勢圖、CSV／PDF、Telegram）與行為數據
├── safety.js / crisis.js / hotlines.js   關鍵字攔截與風險分級、危機介入視窗、依國別專線
├── extras.js           生圖、定位、相機辨識、Telegram（通報、快照、語音訊息、家人回覆輪詢）
├── kiosk.js            重度防呆全螢幕逐張掃描（PIN 退出）
├── headcontrol.js / headmath.js   鼻／頭控與座標數學
├── a11yscan.js / blink.js   掃描、開關、停留點選、眨眼選取
├── interaction.js      全站觸控防呆
├── shared.js / admin.js   限時共用金鑰、開發者控制中心
└── zhconv.js           簡轉繁校正
```

## 隱私與安全

- **無自建後端**：網頁只呼叫你所選的 API 供應商與 Firebase；本機 WebGPU 模型（選用）則完全不離開裝置。
- **金鑰不入版控**：`config.js` 只含 Firebase 公開設定；LLM 與 Telegram 金鑰由使用者登入後自行填寫，存在自己的瀏覽器（localStorage）與個人 Firestore（受安全規則保護），不在程式碼裡。
- 請使用**可隨時撤銷的個人金鑰**，並定期到供應商後台確認用量。
- 部分供應商不允許瀏覽器直接呼叫（CORS）；本版預設使用可跨域的 Gemini / Groq / OpenRouter / Pollinations。
- **錄音評分後即棄**：跟讀評分只送辨識出的文字；「直接說給 AI 聽」的錄音只存在記憶體，送出判讀後丟棄。
- **危機通報僅傳送給指定家人**：通報、定位、現場快照與語音訊息只送往使用者自己設定的 Telegram 對象。
- 本專案程式碼本身尚未公開授權（保留所有權利）；如需重用請先聯絡作者。

## 參考資料

1. 世界中風組織（WSO）。〈願景與策略：全球中風現況〉。
2. 衛生福利部（2026）。〈長照3.0新亮點：復健病房啟航〉。
3. Brady, M. C., et al.（2016）。〈中風後失語症的語言治療〉。*Cochrane Database of Systematic Reviews*。
4. 美國聽語學會（ASHA）。〈輔助與替代溝通（AAC）臨床實務指引〉。
5. 台灣聽力語言學會。〈中風後失語症的語言復健－穿顱磁刺激與限制性誘導治療〉。

---

<div align="center">
<sub>VoiceWeaver 語織者 · 2027 TEYI 世界青少年發明展參展作品（TWJT26002）</sub>
</div>
