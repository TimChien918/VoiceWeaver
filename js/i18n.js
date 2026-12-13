// 網頁介面多語系（繁中／英／日／韓／阿拉伯文）。介面語言＝朗讀語言，由設定頁的「語言」一鍵切換。
// 阿拉伯文譯文另放在 i18n-ar.js（鍵同這裡），查無時退回英文；阿拉伯文介面整頁改成右到左（dir="rtl"）。
// 用法：HTML 元素加 data-i18n="key"（譯 textContent）、data-i18n-ph="key"（譯 placeholder）、
//       data-i18n-html="key"（譯 innerHTML，給含 <code> 的說明用）。

import { AR } from "./i18n-ar.js?v=1.6.6";

export const STRINGS = {
  // 產品名「語織者 VoiceWeaver」（2026-11 曾更名為 Speak My Life，後改回）。
  // 只有看得到的名字與網址改回 VoiceWeaver；改名期間換的識別名沿用：Drive 根資料夾 Speak-My-Life/、localStorage 鍵 sml_*。
  // 更早的舊資料由 migrate.js（本機鍵）與 drive.js 的 speakMyLifeRoot（Drive 資料夾）處理。
  // app.short 給 topbar／版本號這種窄位置用。
  "app.name":     { "zh-TW":"語織者 VoiceWeaver", "en":"VoiceWeaver", "ja":"VoiceWeaver（語織者）", "ko":"VoiceWeaver（語織者）" },
  "app.short":    { "zh-TW":"語織者", "en":"VoiceWeaver", "ja":"VoiceWeaver", "ko":"VoiceWeaver" },
  "app.docTitle": { "zh-TW":"語織者 VoiceWeaver｜網頁版", "en":"VoiceWeaver · Web", "ja":"VoiceWeaver（語織者）· ウェブ版", "ko":"VoiceWeaver（語織者）· 웹" },
  // 登入
  "login.tagline": { "zh-TW":"中風失語者的 AI 溝通與居家復健系統", "en":"AI communication & home rehabilitation for stroke survivors with aphasia", "ja":"脳卒中後の失語症の方のための AI コミュニケーション＆在宅リハビリシステム", "ko":"뇌졸중 후 실어증 환자를 위한 AI 의사소통·재택 재활 시스템" },
  "login.google":  { "zh-TW":"使用 Google 登入（跨裝置同步）", "en":"Sign in with Google (sync across devices)", "ja":"Google でログイン（端末間で同期）", "ko":"Google로 로그인 (기기 간 동기화)" },
  "login.anon":    { "zh-TW":"▶ 直接開始", "en":"▶ Start now", "ja":"▶ すぐにはじめる", "ko":"▶ 바로 시작" },
  "login.note":    { "zh-TW":"「直接開始」資料存在這台裝置。照護者用 Google 登入，設定與圖卡換裝置也會跟著走。", "en":"“Start now” keeps data on this device. Caregivers can sign in with Google so settings and cards follow across devices.", "ja":"「すぐにはじめる」はこの端末にのみ保存。介護者は Google ログインで設定とカードを他端末へ同期できます。", "ko":"'바로 시작'은 이 기기에만 저장됩니다. 보호자는 Google 로그인으로 설정과 카드를 다른 기기와 동기화할 수 있습니다." },
  // 導覽
  "nav.compose":  { "zh-TW":"重組", "en":"Compose", "ja":"再構成", "ko":"재구성" },
  "nav.rehab":    { "zh-TW":"復健", "en":"Rehab", "ja":"リハビリ", "ko":"재활" },
  "nav.aac":      { "zh-TW":"圖卡", "en":"Cards", "ja":"カード", "ko":"카드" },
  "nav.report":   { "zh-TW":"報表", "en":"Report", "ja":"レポート", "ko":"보고서" },
  "nav.history":  { "zh-TW":"歷史", "en":"History", "ja":"履歴", "ko":"기록" },
  "nav.settings": { "zh-TW":"設定", "en":"Settings", "ja":"設定", "ko":"설정" },
  "logout":       { "zh-TW":"登出", "en":"Log out", "ja":"ログアウト", "ko":"로그아웃" },
  // 重組
  "compose.label": { "zh-TW":"碎詞／想說的（可用語音輸入）", "en":"Fragments / what you want to say (voice input ok)", "ja":"断片・言いたいこと（音声入力可）", "ko":"단어 조각 / 하고 싶은 말 (음성 입력 가능)" },
  "compose.ph":    { "zh-TW":"例：水 休息 現在", "en":"e.g. water rest now", "ja":"例：水 休憩 今", "ko":"예: 물 휴식 지금" },
  "btn.mic":     { "zh-TW":"🎤 語音輸入", "en":"🎤 Voice", "ja":"🎤 音声入力", "ko":"🎤 음성 입력" },
  "btn.loc":     { "zh-TW":"📍 加入地點", "en":"📍 Add location", "ja":"📍 場所を追加", "ko":"📍 위치 추가" },
  "btn.cam":     { "zh-TW":"📷 拍照辨識", "en":"📷 Photo", "ja":"📷 写真認識", "ko":"📷 사진 인식" },
  "btn.compose": { "zh-TW":"✨ 重組成自然句", "en":"✨ Compose sentence", "ja":"✨ 自然な文に", "ko":"✨ 자연스러운 문장으로" },
  "btn.synthesizing": { "zh-TW":"合成中…", "en":"Synthesising…", "ja":"合成中…", "ko":"합성 중…" },
  "btn.composing": { "zh-TW":"重組中…", "en":"Composing…", "ja":"再構成中…", "ko":"재구성 중…" },
  "btn.speak":   { "zh-TW":"🔊 朗讀", "en":"🔊 Speak", "ja":"🔊 読み上げ", "ko":"🔊 읽기" },
  "btn.regen":   { "zh-TW":"重組一次", "en":"Redo", "ja":"もう一度", "ko":"다시 구성" },
  // 候選數量不一定是 3（模型講得一致時會塌成 1～2 句），所以不能寫死「三個」。
  "btn.regenerate":{ "zh-TW":"都不對？重新生成", "en":"None of these? Regenerate", "ja":"どれも違う？作り直す", "ko":"모두 아닌가요? 다시 생성" },
  // ── 登入／Drive 授權 ──
  // ── 「Drive 上還沒有語音模型」的實際原因（空清單有四種原因，畫面上長得一樣）──
  "set.diagNoRoot": { "zh-TW":"這個瀏覽器看不到 Drive 上的「{name}」資料夾。權限是 drive.file（只看得到這個 App 建立過的檔案）——如果曲庫是用別的帳號上傳的，請改用那個帳號登入。", "en":"This browser can't see the \u201c{name}\u201d folder on Drive. The scope is drive.file (only files this app created are visible) — if the library was uploaded from a different account, sign in with that account.", "ja":"このブラウザから Drive の「{name}」フォルダが見えません。スコープは drive.file（このアプリが作成したファイルのみ）です。別のアカウントでアップロードした場合は、そのアカウントでログインしてください。", "ko":"이 브라우저에서 Drive의 '{name}' 폴더가 보이지 않습니다. 범위는 drive.file(이 앱이 만든 파일만)입니다. 다른 계정으로 업로드했다면 그 계정으로 로그인하세요." },
  "set.diagNoModels": { "zh-TW":"找到 {name} 了，但底下沒有 Models 資料夾。目前看到的是：{kids}", "en":"Found the folder, but there's no Models folder inside. What's there: {kids}", "ja":"フォルダは見つかりましたが、中に Models フォルダがありません。現在あるもの：{kids}", "ko":"폴더는 찾았지만 안에 Models 폴더가 없습니다. 현재 있는 것: {kids}" },
  "set.diagLegacy": { "zh-TW":"是舊版面（語言資料夾直接放在最外層）：{langs}。用電腦端的語音中心整理一次就會搬到 Models/ 底下。", "en":"This is the old layout (language folders sitting at the top level): {langs}. Run the tidy-up in the desktop Voice Hub and they'll move under Models/.", "ja":"旧レイアウトです（言語フォルダが最上位にあります）：{langs}。パソコンのボイスハブで整理すると Models/ の下に移動します。", "ko":"구버전 배치입니다(언어 폴더가 최상위에 있음): {langs}. 컴퓨터의 보이스 허브에서 정리하면 Models/ 아래로 이동합니다." },
  "set.diagEmptyModels": { "zh-TW":"Models 資料夾是空的。底下看到的是：{kids}", "en":"The Models folder is empty. What's inside: {kids}", "ja":"Models フォルダが空です。中にあるもの：{kids}", "ko":"Models 폴더가 비어 있습니다. 안에 있는 것: {kids}" },
  "set.diagEmptyLang": { "zh-TW":"有語言資料夾（{langs}），但裡面沒有角色。", "en":"Language folders exist ({langs}) but there are no characters inside.", "ja":"言語フォルダ（{langs}）はありますが、中にキャラクターがありません。", "ko":"언어 폴더({langs})는 있지만 안에 캐릭터가 없습니다." },
  "set.voicesScopeUpgrade": { "zh-TW":"要看到語音模型，需要多一個「讀取雲端硬碟檔案清單」的權限——之前的授權只看得到本 App 自己建立的檔案，所以你用 Colab 或直接拖進 Drive 的模型，這裡看不到。重新授權一次就會出現（同意畫面會多一項唯讀權限，不會讀取檔案內容）。", "en":"Listing voice models needs one extra permission — see your Drive file list. The previous authorisation only covered files this app created itself, so models added via Colab or dragged into Drive were invisible here. Re-authorise once and they'll show up (the consent screen adds one read-only item; file contents are never read).", "ja":"音声モデルを表示するには「ドライブのファイル一覧を読み取る」権限がもう一つ必要です。これまでの認可はこのアプリ自身が作成したファイルしか対象にしていなかったため、Colab や手動で Drive に入れたモデルはここから見えませんでした。もう一度認可すると表示されます（同意画面に読み取り専用の項目が一つ増えます。ファイルの内容は読み取りません）。", "ko":"음성 모델을 표시하려면 '드라이브 파일 목록 읽기' 권한이 하나 더 필요합니다. 이전 승인은 이 앱이 직접 만든 파일만 대상으로 했기 때문에 Colab이나 수동으로 Drive에 넣은 모델은 여기서 보이지 않았습니다. 다시 승인하면 나타납니다(동의 화면에 읽기 전용 항목이 하나 늘어나며, 파일 내용은 읽지 않습니다)." },
  "set.voicesAccount": { "zh-TW":"現在讀的是 {email} 的雲端硬碟。", "en":"Reading the Drive of {email}.", "ja":"現在 {email} のドライブを読み込んでいます。", "ko":"현재 {email}의 드라이브를 읽고 있습니다." },
  "set.voicesSwitchAccount": { "zh-TW":"換帳號", "en":"Switch account", "ja":"アカウントを切り替え", "ko":"계정 전환" },
  "set.diagWrongAccount": { "zh-TW":"這個帳號的 {name} 資料夾裡，只有本 App 自己寫進去的東西，沒有曲庫。曲庫多半在你的另一個 Google 帳號——drive.file 只看得到本 App 在「目前登入的帳號」建立的檔案，所以另一個帳號的模型這裡連存在都不知道。用下面的「換帳號」登入有曲庫的那一個。", "en":"This account's {name} folder only contains what this app wrote itself — no library. The library is most likely in your other Google account: drive.file only sees files this app created under the currently signed-in account, so models in another account are invisible here. Use “Switch account” below to sign in to the one that has the library.", "ja":"このアカウントの {name} フォルダには、このアプリ自身が書き込んだものしかなく、ライブラリがありません。ライブラリはおそらく別の Google アカウントにあります——drive.file は「現在ログイン中のアカウント」でこのアプリが作成したファイルしか見えないため、別アカウントのモデルはここからは存在すら分かりません。下の「アカウントを切り替え」でライブラリのあるアカウントにログインしてください。", "ko":"이 계정의 {name} 폴더에는 이 앱이 직접 쓴 것만 있고 라이브러리가 없습니다. 라이브러리는 다른 Google 계정에 있을 가능성이 높습니다 — drive.file은 '현재 로그인한 계정'에서 이 앱이 만든 파일만 볼 수 있어 다른 계정의 모델은 여기서 존재조차 알 수 없습니다. 아래 '계정 전환'으로 라이브러리가 있는 계정에 로그인하세요." },
  "set.diagDupRoot": { "zh-TW":"你的雲端硬碟最外層有 {n} 個都叫「{name}」的資料夾（Drive 允許同名）。曲庫在其中一個，網頁之前可能一直在看另一個。現在會自動挑有 Models 的那一個；請把多餘的那個資料夾裡的東西搬進去，再把空的刪掉。", "en":"There are {n} folders named “{name}” at the top level of your Drive (Drive allows duplicate names). The library is in one of them and this page may have been looking at the other. It now picks the one containing Models automatically; move anything out of the spare folder and delete it once empty.", "ja":"マイドライブの最上位に「{name}」という名前のフォルダが {n} 個あります（Drive は同名を許可します）。ライブラリは一方にあり、このページはもう一方を見ていた可能性があります。今後は Models があるほうを自動的に選びます。余分なフォルダの中身を移してから、空になったら削除してください。", "ko":"내 드라이브 최상위에 '{name}'라는 이름의 폴더가 {n}개 있습니다(Drive는 같은 이름을 허용합니다). 라이브러리는 그중 하나에 있고 이 페이지는 다른 하나를 보고 있었을 수 있습니다. 이제 Models가 있는 쪽을 자동으로 선택합니다. 남은 폴더의 내용을 옮긴 뒤 비면 삭제하세요." },
  "set.voicesFromCatalog": { "zh-TW":"來自曲庫索引——這個瀏覽器看不到檔案本身，合成請在電腦端或 Colab 進行。", "en":"From the library index — this browser can't see the files themselves; synthesise on the desktop app or Colab.", "ja":"ライブラリ索引から取得——このブラウザからはファイル自体が見えません。合成はパソコンまたは Colab で行ってください。", "ko":"라이브러리 색인에서 가져옴 — 이 브라우저에서는 파일 자체가 보이지 않습니다. 합성은 컴퓨터나 Colab에서 하세요." },
  "set.diagCatalogOnly": { "zh-TW":"曲庫索引裡有 {n} 個角色，但這個瀏覽器看不到那些資料夾。權限是 drive.file（只看得到本 App 建立過的檔案），Colab 掛載 Drive 建立的檔案不算在內。用電腦端的語音中心上傳一次就會看得到。", "en":"The library index lists {n} characters, but this browser can't see their folders. The scope is drive.file (only files this app created), which excludes files written by Colab's mounted Drive. Upload once from the desktop Voice Hub and they'll appear.", "ja":"ライブラリ索引には {n} 件のキャラクターがありますが、このブラウザからそのフォルダが見えません。スコープは drive.file（このアプリが作成したファイルのみ）で、Colab がマウントした Drive で作成したファイルは含まれません。パソコンのボイスハブから一度アップロードすると表示されます。", "ko":"라이브러리 색인에는 캐릭터가 {n}개 있지만 이 브라우저에서 해당 폴더가 보이지 않습니다. 범위는 drive.file(이 앱이 만든 파일만)이며 Colab이 마운트한 Drive로 만든 파일은 포함되지 않습니다. 컴퓨터 보이스 허브에서 한 번 업로드하면 보입니다." },
  "set.diagHasChars": { "zh-TW":"其實看得到這些角色：{chars}——它們缺了權重或參考音，所以沒有列出來。用電腦端的語音中心重新匯入一次。", "en":"These characters are actually visible: {chars} — they're missing weights or reference audio, which is why they aren't listed. Re-import from the desktop Voice Hub.", "ja":"実際にはこれらのキャラクターが見えています：{chars}——重みまたは参照音声が欠けているため一覧に出ません。パソコンのボイスハブで取り込み直してください。", "ko":"실제로는 이 캐릭터들이 보입니다: {chars} — 가중치나 참조 음성이 없어 목록에 나오지 않습니다. 컴퓨터 보이스 허브에서 다시 가져오세요." },
  "auth.popupBlocked": { "zh-TW":"瀏覽器擋掉了登入視窗，請允許彈出視窗後再試一次", "en":"Your browser blocked the sign-in window. Allow pop-ups and try again.", "ja":"ブラウザがログイン画面をブロックしました。ポップアップを許可してもう一度お試しください。", "ko":"브라우저가 로그인 창을 차단했습니다. 팝업을 허용한 뒤 다시 시도하세요." },
  "auth.network": { "zh-TW":"連不上網路，請檢查連線後再試一次", "en":"No connection. Check your network and try again.", "ja":"ネットワークに接続できません。接続を確認してもう一度お試しください。", "ko":"네트워크에 연결할 수 없습니다. 연결을 확인한 뒤 다시 시도하세요." },
  "auth.badDomain": { "zh-TW":"這個網址還沒加進 Firebase 的授權網域清單", "en":"This domain isn't in the Firebase authorised-domains list yet.", "ja":"このドメインは Firebase の承認済みドメインに登録されていません。", "ko":"이 도메인이 Firebase 승인 도메인 목록에 없습니다." },
  "auth.notEnabled": { "zh-TW":"Firebase 專案還沒開啟 Google 登入", "en":"Google sign-in isn't enabled on this Firebase project.", "ja":"この Firebase プロジェクトで Google ログインが有効になっていません。", "ko":"이 Firebase 프로젝트에서 Google 로그인이 켜져 있지 않습니다." },
  "auth.tooMany": { "zh-TW":"嘗試太多次了，請等一下再試", "en":"Too many attempts. Please wait a moment and try again.", "ja":"試行回数が多すぎます。少し待ってからお試しください。", "ko":"시도가 너무 많습니다. 잠시 후 다시 시도하세요." },
  "auth.generic": { "zh-TW":"登入失敗：", "en":"Sign-in failed: ", "ja":"ログインに失敗しました：", "ko":"로그인에 실패했습니다: " },
  "set.voicesNeedAuth": { "zh-TW":"你已經登入了，但這個瀏覽器分頁還沒有 Drive 的授權（權杖大約一小時會過期，關掉分頁也會清掉）。按下面重新授權就好，不必登出。", "en":"You're signed in, but this browser tab has no Drive authorisation (the token expires after about an hour, and closing the tab clears it). Just re-authorise below — no need to sign out.", "ja":"ログイン済みですが、このタブには Drive の認可がありません（トークンは約1時間で失効し、タブを閉じると消えます）。下のボタンで再認可すれば、ログアウトは不要です。", "ko":"로그인되어 있지만 이 브라우저 탭에 Drive 인증이 없습니다(토큰은 약 1시간 후 만료되고 탭을 닫으면 지워집니다). 아래에서 다시 인증하면 되며 로그아웃할 필요는 없습니다." },
  "set.voicesReauth": { "zh-TW":"🔑 重新授權 Google Drive", "en":"🔑 Re-authorise Google Drive", "ja":"🔑 Google Drive を再認可", "ko":"🔑 Google Drive 다시 인증" },
  "alt.pickOne":   { "zh-TW":"挑一句最接近的", "en":"Pick the closest one", "ja":"いちばん近いものを選んでください", "ko":"가장 가까운 것을 고르세요" },
  "btn.more":      { "zh-TW":"更多", "en":"More", "ja":"その他", "ko":"더보기" },
  "btn.less":      { "zh-TW":"收起", "en":"Less", "ja":"閉じる", "ko":"접기" },
  "btn.img":     { "zh-TW":"🖼 生成圖卡", "en":"🖼 Image", "ja":"🖼 画像生成", "ko":"🖼 이미지 생성" },
  "btn.copy":    { "zh-TW":"📋 複製", "en":"📋 Copy", "ja":"📋 コピー", "ko":"📋 복사" },
  "btn.share":   { "zh-TW":"🔗 分享", "en":"🔗 Share", "ja":"🔗 共有", "ko":"🔗 공유" },
  "btn.fav":     { "zh-TW":"⭐ 收藏", "en":"⭐ Save", "ja":"⭐ お気に入り", "ko":"⭐ 즐겨찾기" },
  "fav.label":   { "zh-TW":"⭐ 我的最愛（點一下朗讀）", "en":"⭐ Favorites (tap to speak)", "ja":"⭐ お気に入り（タップで読み上げ）", "ko":"⭐ 즐겨찾기 (탭하여 읽기)" },
  // 復健
  "rehab.targetLabel":   { "zh-TW":"練習句子", "en":"Practice sentence", "ja":"練習する文", "ko":"연습 문장" },
  "rehab.targetPh":      { "zh-TW":"輸入目標句，或讓 AI 推薦", "en":"Type a target, or let AI suggest", "ja":"目標文を入力、または AI に提案させる", "ko":"목표 문장 입력 또는 AI 추천" },
  "rehab.suggest":       { "zh-TW":"AI 推薦", "en":"AI suggest", "ja":"AI 提案", "ko":"AI 추천" },
  "rehab.start":         { "zh-TW":"開始練習", "en":"Start", "ja":"練習開始", "ko":"연습 시작" },
  "rehab.paragraph":     { "zh-TW":"📖 整段練習（自動分句逐句練）", "en":"📖 Paragraph (auto split, sentence by sentence)", "ja":"📖 段落練習（自動分割で一文ずつ）", "ko":"📖 단락 연습 (자동 분할, 문장별)" },
  "rehab.targetDisplay": { "zh-TW":"目標句（點字卡可單獨發音）", "en":"Target (tap a card to speak it)", "ja":"目標文（カードをタップで個別発音）", "ko":"목표 문장 (카드를 탭하면 개별 발음)" },
  "rehab.listen":        { "zh-TW":"🔊 聽整句", "en":"🔊 Listen", "ja":"🔊 全文を聞く", "ko":"🔊 전체 듣기" },
  "rehab.record":        { "zh-TW":"🎤 開始跟讀", "en":"🎤 Repeat", "ja":"🎤 復唱開始", "ko":"🎤 따라 말하기" },
  "rehab.next":          { "zh-TW":"下一句 ▶", "en":"Next ▶", "ja":"次の文 ▶", "ko":"다음 ▶" },
  "rehab.recent":        { "zh-TW":"最近練習", "en":"Recent practice", "ja":"最近の練習", "ko":"최근 연습" },
  // 成績單
  "report.today":  { "zh-TW":"今日", "en":"Today", "ja":"今日", "ko":"오늘" },
  "report.month":  { "zh-TW":"本月", "en":"Month", "ja":"今月", "ko":"이번 달" },
  "report.year":   { "zh-TW":"本年度", "en":"Year", "ja":"今年", "ko":"올해" },
  "report.sessions": { "zh-TW":"練習次數", "en":"Sessions", "ja":"練習回数", "ko":"연습 횟수" },
  "report.avg":      { "zh-TW":"平均分", "en":"Avg score", "ja":"平均点", "ko":"평균 점수" },
  "report.streak":   { "zh-TW":"連續天數", "en":"Streak", "ja":"連続日数", "ko":"연속 일수" },
  "report.positive": { "zh-TW":"正向字眼", "en":"Positive words", "ja":"前向きな言葉", "ko":"긍정적 표현" },
  "report.trend":    { "zh-TW":"分數趨勢", "en":"Score trend", "ja":"スコア推移", "ko":"점수 추세" },
  "report.recent10": { "zh-TW":"最近 10 筆練習", "en":"Last 10 sessions", "ja":"直近 10 件の練習", "ko":"최근 10건 연습" },
  // AAC
  "aac.selected": { "zh-TW":"已選", "en":"Selected", "ja":"選択中", "ko":"선택됨" },
  "aac.speak":    { "zh-TW":"🔊 朗讀", "en":"🔊 Speak", "ja":"🔊 読み上げ", "ko":"🔊 읽기" },
  "aac.result": { "zh-TW":"組好的句子", "en":"Sentence", "ja":"作った文", "ko":"만든 문장" },
  "aac.refine": { "zh-TW":"到重組頁潤飾", "en":"Refine in Compose", "ja":"再構成タブで調整", "ko":"재구성 탭에서 다듬기" },
  "set.ttsLayers": { "zh-TW":"實際朗讀的順序", "en":"Playback order", "ja":"読み上げの優先順", "ko":"읽어주기 우선순위" },
  "tts.layerLocal": { "zh-TW":"🎙 我的專屬聲音（電腦幫忙跑）", "en":"🎙 My own voice (computer helper)", "ja":"🎙 自分専用の声（PC で処理）", "ko":"🎙 내 전용 목소리 (컴퓨터 처리)" },
  "tts.layerCloud": { "zh-TW":"☁️ 雲端語音（上面那份清單）", "en":"☁️ Cloud voice (the list above)", "ja":"☁️ クラウド音声（上の一覧）", "ko":"☁️ 클라우드 음성 (위 목록)" },
  "tts.layerBrowser": { "zh-TW":"🌐 瀏覽器內建語音", "en":"🌐 Browser built-in voice", "ja":"🌐 ブラウザ内蔵の音声", "ko":"🌐 브라우저 내장 음성" },
  "tts.stOn": { "zh-TW":"可用", "en":"ready", "ja":"利用可", "ko":"사용 가능" },
  "tts.stOff": { "zh-TW":"沒啟用", "en":"off", "ja":"未使用", "ko":"미사용" },
  "tts.stNone": { "zh-TW":"沒設定", "en":"not set up", "ja":"未設定", "ko":"설정 안 됨" },
  "tts.stNo": { "zh-TW":"這個瀏覽器不支援", "en":"not supported here", "ja":"この端末では非対応", "ko":"이 브라우저에서 미지원" },
  "tts.always": { "zh-TW":"永遠的保底", "en":"always-on fallback", "ja":"常時フォールバック", "ko":"항상 대비" },
  "aac.compose":  { "zh-TW":"✨ 組成句子", "en":"✨ Make sentence", "ja":"✨ 文を作る", "ko":"✨ 문장 만들기" },
  "aac.clear":    { "zh-TW":"清空", "en":"Clear", "ja":"クリア", "ko":"지우기" },
  // 設定
  "set.llmTitle": { "zh-TW":"💬 文字供應商（重組／組句）", "en":"💬 Text providers (compose)", "ja":"💬 テキスト提供元（再構成）", "ko":"💬 텍스트 공급자 (재구성)" },
  "set.llmDesc":  { "zh-TW":"可加多個供應商、同一家也能放多把金鑰；使用時自動輪詢＋失敗備援。", "en":"Add multiple providers or multiple keys; auto round-robin with failover.", "ja":"複数の提供元・複数キーを追加可。自動ローテーション＋フェイルオーバー。", "ko":"여러 공급자·여러 키 추가 가능. 자동 순환＋장애 조치." },
  "set.voicesTitle": { "zh-TW":"🗣 我的專屬聲音", "en":"🗣 My voices", "ja":"🗣 マイボイス", "ko":"🗣 내 목소리" },
  "set.voicesDesc":  { "zh-TW":"存在你自己 Google Drive 的 Speak-My-Life/Models/ 裡，手機、電腦、網頁看到的是同一份。這裡只列出有哪些聲音，合成仍然在電腦或 Colab 上跑。",
                       "en":"Stored in Speak-My-Life/Models/ on your own Google Drive — phone, computer and web all see the same copy. This only lists what you have; synthesis still runs on your computer or Colab.",
                       "ja":"自分の Google ドライブの Speak-My-Life/Models/ に保存され、スマホ・PC・Web が同じものを参照します。ここは一覧のみで、合成は PC か Colab で実行されます。",
                       "ko":"본인 Google 드라이브의 Speak-My-Life/Models/에 저장되며 휴대폰·PC·웹이 같은 사본을 봅니다. 여기서는 목록만 표시하고 합성은 PC나 Colab에서 실행됩니다." },
  "set.voicesEmpty": { "zh-TW":"Drive 上還沒有語音模型。用電腦端的語音中心匯入，就會自動上傳到這裡。",
                       "en":"No voice models on Drive yet. Import one in the desktop Voice Center and it uploads here automatically.",
                       "ja":"ドライブにまだ音声モデルがありません。PC の音声センターで取り込むと自動でアップロードされます。",
                       "ko":"드라이브에 아직 음성 모델이 없습니다. PC 음성 센터에서 가져오면 자동으로 업로드됩니다." },
  "set.voicesNoDrive": { "zh-TW":"要用 Google 登入才看得到自己 Drive 上的聲音（匿名登入沒有 Drive 權限）。",
                         "en":"Sign in with Google to see the voices on your Drive (anonymous sign-in has no Drive access).",
                         "ja":"自分のドライブの音声を見るには Google でログインしてください（匿名ログインにはドライブ権限がありません）。",
                         "ko":"내 드라이브의 음성을 보려면 Google로 로그인하세요(익명 로그인은 드라이브 권한이 없습니다)." },
  "set.voicesNeedsFix": { "zh-TW":"缺權重或參考音，電腦端也合成不出來",
                          "en":"Missing weights or reference audio — cannot synthesise",
                          "ja":"重みか参照音声が不足しており合成できません",
                          "ko":"가중치나 참조 음성이 없어 합성할 수 없습니다" },
  "set.voicesLoading": { "zh-TW":"讀取中…", "en":"Loading…", "ja":"読み込み中…", "ko":"불러오는 중…" },
  "set.addLlm":   { "zh-TW":"＋ 新增文字供應商", "en":"＋ Add text provider", "ja":"＋ テキスト提供元を追加", "ko":"＋ 텍스트 공급자 추가" },
  "set.imgTitle": { "zh-TW":"🖼 生圖供應商", "en":"🖼 Image providers", "ja":"🖼 画像生成の提供元", "ko":"🖼 이미지 공급자" },
  "set.imgDesc":  { "zh-TW":"Pollinations 免金鑰、永遠保底；可再加 Gemini／HuggingFace／OpenAI。", "en":"Pollinations is key-free and always available; add Gemini/HuggingFace/OpenAI.", "ja":"Pollinations はキー不要で常時利用可。Gemini／HuggingFace／OpenAI も追加可。", "ko":"Pollinations는 키 불필요·항상 사용 가능. Gemini/HuggingFace/OpenAI 추가 가능." },
  "set.addImg":   { "zh-TW":"＋ 新增生圖供應商", "en":"＋ Add image provider", "ja":"＋ 画像提供元を追加", "ko":"＋ 이미지 공급자 추가" },
  "set.tgTitle":  { "zh-TW":"🆘 緊急通報（Telegram，選用）", "en":"🆘 Emergency alert (Telegram, optional)", "ja":"🆘 緊急通報（Telegram・任意）", "ko":"🆘 긴급 알림 (Telegram, 선택)" },
  "set.tgChat":   { "zh-TW":"Chat ID（接收者）", "en":"Chat ID (recipient)", "ja":"Chat ID（受信者）", "ko":"Chat ID (수신자)" },
  "set.prefs":    { "zh-TW":"偏好", "en":"Preferences", "ja":"設定", "ko":"환경설정" },
  // ── 自動演示 ＋ 螢幕錄影 ──
  // 面板、單元名稱、影片裡的旁白與字幕全部跟著介面語言走（評審可能是任何一國人，
  // 開演示前把介面切成他的語言即可）。
  "demo.title":   { "zh-TW":"🎬 功能介紹與螢幕錄影", "en":"🎬 Feature tour & screen recording", "ja":"🎬 機能紹介と画面録画", "ko":"🎬 기능 소개 및 화면 녹화" },
  "demo.desc":    { "zh-TW":"自動走過主要功能並錄影，錄完可以直接放進報告。以下全部是預先寫好的示範資料——不會呼叫 AI、不寫入雲端，也不會送出任何訊息（求救與危機介入只是重演畫面）。",
                    "en":"Walks through the app on its own and records the screen, so you can drop the clip straight into a report. Everything below is scripted sample data — no AI requests, no cloud writes, and no messages are ever sent (the SOS and crisis sections are simulated).",
                    "ja":"アプリを自動で一巡し、画面を録画します。以下はすべて用意されたサンプルデータで、AIを呼ばず、クラウドにも書き込まず、メッセージも送信しません（SOSと危機介入は再現のみ）。",
                    "ko":"앱을 자동으로 한 바퀴 돌며 화면을 녹화합니다. 아래는 모두 미리 작성된 샘플 데이터로 AI 요청도, 클라우드 기록도, 메시지 전송도 하지 않습니다(SOS와 위기 개입은 재현만)." },
  "demo.sections":{ "zh-TW":"介紹單元", "en":"Sections", "ja":"セクション", "ko":"섹션" },
  "demo.all":     { "zh-TW":"全選", "en":"Select all", "ja":"すべて選択", "ko":"전체 선택" },
  "demo.none":    { "zh-TW":"清除", "en":"Clear", "ja":"クリア", "ko":"지우기" },
  "demo.unitsN":  { "zh-TW":"個單元", "en":"sections", "ja":"セクション", "ko":"섹션" },
  "demo.about":   { "zh-TW":"約", "en":"about", "ja":"約", "ko":"약" },
  "demo.narrate": { "zh-TW":"旁白與字幕（跟著介面語言：中／英／日／韓；用你的 GPT-SoVITS 角色唸，電腦端連不上時退回瀏覽器語音）",
                    "en":"Narration + subtitles (in the interface language — Chinese, English, Japanese or Korean; spoken with your GPT-SoVITS voice, or the browser voice if the computer bridge is offline)",
                    "ja":"ナレーションと字幕（画面の言語に合わせて中・英・日・韓。GPT-SoVITSの声で読み上げ、PCに接続できない場合はブラウザ音声）",
                    "ko":"내레이션 및 자막(인터페이스 언어에 맞춰 중·영·일·한. GPT-SoVITS 음성으로 낭독하며, 컴퓨터에 연결되지 않으면 브라우저 음성)" },
  "demo.recFail": { "zh-TW":"沒有開始錄影，演示會照常進行但不錄影：", "en":"Screen recording was not started; the demo will run without recording: ", "ja":"録画を開始できませんでした。録画なしでデモを続けます：", "ko":"녹화를 시작하지 못했습니다. 녹화 없이 데모를 진행합니다: " },
  "demo.narrateHint": { "zh-TW":"每一句都在開始錄影之前先合成好，影片裡不會有等待。Mac 用 CPU 跑時第一次每句約 25 秒；合成過的會留著，第二次幾乎不用等。",
                    "en":"Every line is synthesised before recording starts, so the video has no waiting in it. On a CPU-only Mac that preparation takes roughly 25 s per line the first time; lines are cached, so a second run starts almost immediately.",
                    "ja":"各行は録画開始前に合成されるため、動画に待ち時間は入りません。CPUのみのMacでは初回1行あたり約25秒。合成済みは保持され、2回目はほぼ待ちません。",
                    "ko":"각 문장은 녹화 시작 전에 합성되므로 영상에 대기 시간이 없습니다. CPU만 쓰는 Mac에서는 처음에 문장당 약 25초 걸리며, 합성한 것은 보관되어 두 번째부터는 거의 기다리지 않습니다." },
  "demo.record":  { "zh-TW":"把畫面錄成 .webm 影片檔", "en":"Record the screen to a .webm file", "ja":"画面を .webm ファイルに録画", "ko":"화면을 .webm 파일로 녹화" },
  "demo.recHint": { "zh-TW":"瀏覽器會跳出分享確認，直接按分享即可——已經指定只錄這一個分頁，不會錄到網址列、分頁列或其他視窗。旁白是直接混進檔案裡的，所以不必勾「分享分頁音訊」，也不會用到麥克風。一次錄影會存下兩個檔：-narrated 是有旁白的、-silent 是同一段畫面但沒有聲音（簡報時想自己講解就用這一份），都在你平常的下載資料夾。",
                    "en":"Your browser will ask you to confirm — just press Share. Only this tab is captured: no address bar, no tab strip, no other windows. The narration is mixed into the file directly, so you do not need to tick “share tab audio”, and no microphone is used. One run saves two files: -narrated with the voice-over, and -silent with the same footage and no sound, for when you would rather talk over it yourself. Both land in your normal Downloads folder.",
                    "ja":"共有の確認が出たら共有を押すだけです。このタブだけを録画し、アドレスバーやタブバー、他のウィンドウは入りません。ナレーションはファイルに直接ミックスされるため「タブの音声を共有」は不要で、マイクも使いません。1 回の録画で 2 つのファイルが保存されます：ナレーション入りの -narrated と、同じ映像で音声なしの -silent（自分で説明したいとき用）。どちらも通常のダウンロードフォルダに入ります。",
                    "ko":"브라우저가 확인을 요청하면 공유만 누르세요. 이 탭만 녹화되며 주소창·탭 바·다른 창은 들어가지 않습니다. 내레이션은 파일에 직접 믹싱되므로 “탭 오디오 공유”를 켤 필요가 없고 마이크도 사용하지 않습니다. 한 번 녹화하면 두 개의 파일이 저장됩니다: 내레이션이 있는 -narrated, 같은 영상에 소리가 없는 -silent(직접 설명하고 싶을 때용). 둘 다 평소 다운로드 폴더에 들어갑니다." },
  "demo.start":   { "zh-TW":"▶ 開始介紹", "en":"▶ Start tour", "ja":"▶ 紹介を開始", "ko":"▶ 소개 시작" },
  "demo.prep":    { "zh-TW":"準備旁白中…", "en":"Preparing narration…", "ja":"ナレーションを準備中…", "ko":"내레이션 준비 중…" },
  "demo.getReady":{ "zh-TW":"開始錄影——請把滑鼠移開畫面", "en":"Recording — move your mouse off the screen", "ja":"録画開始——マウスを画面外へ", "ko":"녹화 시작 — 마우스를 화면 밖으로" },
  "demo.wentHidden":{ "zh-TW":"提醒：錄影途中這個分頁被切走過，那段時間的畫面可能是黑的。要拿去做報告的話建議重錄一次，過程中不要切到其他分頁或視窗。",
                    "en":"Note: this tab was switched away from during recording, so part of the video may be blank. If it is for a report, record again and stay on this tab.",
                    "ja":"注意：録画中にこのタブから離れたため、その間の映像が黒くなっている可能性があります。資料用なら、タブを切り替えずに録り直してください。",
                    "ko":"참고: 녹화 중 이 탭을 벗어나서 해당 구간의 화면이 비어 있을 수 있습니다. 보고용이라면 탭을 바꾸지 말고 다시 녹화하세요." },
  "demo.lines":   { "zh-TW":"句", "en":"lines", "ja":"行", "ko":"문장" },
  "demo.left":    { "zh-TW":"還要約", "en":"about", "ja":"残り約", "ko":"약" },
  "demo.ready":   { "zh-TW":"已經準備好了", "en":"Already prepared", "ja":"準備済み", "ko":"준비 완료" },
  "demo.stop":    { "zh-TW":"■ 停止", "en":"■ Stop", "ja":"■ 停止", "ko":"■ 중지" },
  "demo.pickOne": { "zh-TW":"至少要勾一個單元。", "en":"Select at least one section.", "ja":"少なくとも1つのセクションを選んでください。", "ko":"최소 한 개의 섹션을 선택하세요." },
  "demo.noRec":   { "zh-TW":"這個瀏覽器不支援螢幕錄影——請用桌面版瀏覽器，或改用外部錄影工具。",
                    "en":"Screen recording is not available in this browser — use a desktop browser, or record with an external tool.",
                    "ja":"このブラウザは画面録画に対応していません——デスクトップのブラウザを使うか、外部ツールで録画してください。",
                    "ko":"이 브라우저는 화면 녹화를 지원하지 않습니다 — 데스크톱 브라우저를 쓰거나 외부 도구로 녹화하세요." },

  "set.theme":    { "zh-TW":"介面主題", "en":"Theme", "ja":"テーマ", "ko":"테마" },
  "theme.auto":   { "zh-TW":"跟隨系統", "en":"System", "ja":"システムに従う", "ko":"시스템 따름" },
  "theme.light":  { "zh-TW":"淺色", "en":"Light", "ja":"ライト", "ko":"라이트" },
  "theme.dark":   { "zh-TW":"深色", "en":"Dark", "ja":"ダーク", "ko":"다크" },
  "set.lang":     { "zh-TW":"語言（介面＋朗讀）", "en":"Language (UI + speech)", "ja":"言語（画面＋読み上げ）", "ko":"언어 (화면＋읽기)" },
  "set.rate":     { "zh-TW":"朗讀語速", "en":"Speech rate", "ja":"読み上げ速度", "ko":"읽기 속도" },
  "set.font":     { "zh-TW":"字體大小", "en":"Font size", "ja":"文字サイズ", "ko":"글자 크기" },
  "set.computeTitle": { "zh-TW":"🖥 讓電腦幫忙跑運算（語音／生圖／文字）", "en":"🖥 Let the computer compute (voice/image/text)", "ja":"🖥 PC に計算を任せる（音声／画像／テキスト）", "ko":"🖥 컴퓨터로 연산 (음성/이미지/텍스트)" },
  "set.computeDesc":  { "zh-TW":"像手機一樣把運算丟給電腦：語音用 GPT-SoVITS 角色聲音、生圖用 SD-Turbo、文字用本機 Qwen。連得上才會用，連不上自動退回雲端／瀏覽器。", "en":"Offload to your computer like the phone does: voice via GPT-SoVITS, images via SD-Turbo, text via local Qwen. Used when reachable, otherwise falls back to cloud/browser.", "ja":"スマホと同じく PC に計算を委ねます：音声は GPT-SoVITS、画像は SD-Turbo、テキストはローカル Qwen。接続できる時のみ使用し、不可ならクラウド／ブラウザに自動フォールバック。", "ko":"휴대폰처럼 컴퓨터에 연산을 맡깁니다: 음성 GPT-SoVITS, 이미지 SD-Turbo, 텍스트 로컬 Qwen. 연결될 때만 사용하고 안 되면 클라우드/브라우저로 자동 전환." },
  "set.computeEnable":{ "zh-TW":"啟用電腦運算", "en":"Enable computer compute", "ja":"PC 計算を有効化", "ko":"컴퓨터 연산 사용" },
  "set.detect":   { "zh-TW":"🔍 偵測連線", "en":"🔍 Detect", "ja":"🔍 接続を検出", "ko":"🔍 연결 감지" },
  "set.detectNot":{ "zh-TW":"尚未偵測", "en":"Not detected yet", "ja":"未検出", "ko":"아직 감지 안 됨" },
  "set.urlPh":    { "zh-TW":"同一台電腦免填；遠端填 Tailscale 網址，例 https://mac.xxx.ts.net", "en":"Leave blank on same computer; for remote use Tailscale URL e.g. https://mac.xxx.ts.net", "ja":"同じ PC なら空欄；遠隔は Tailscale URL（例 https://mac.xxx.ts.net）", "ko":"같은 컴퓨터면 비워두기; 원격은 Tailscale 주소 예 https://mac.xxx.ts.net" },
  "set.voiceLabel":{ "zh-TW":"角色語音", "en":"Character voice", "ja":"キャラクター音声", "ko":"캐릭터 음성" },
  "set.voiceFirst":{ "zh-TW":"（先偵測連線）", "en":"(detect connection first)", "ja":"（先に接続を検出）", "ko":"(먼저 연결 감지)" },
  "set.computeHint": { "zh-TW":'• <b>同一台電腦</b>：開網頁的電腦＝跑語音中心的電腦 → 免填位址，直接偵測即可。<br>• <b>Tailscale</b>：電腦先跑 <code>tailscale serve --bg 9879</code>（把橋接埠對外成 HTTPS），上面位址填你的 <code>https://主機.xxx.ts.net</code>（橋接會自動轉呼叫本機的 GPT-SoVITS，不必另外開 9880）。',
    "en":'• <b>Same computer</b>: the computer showing this page = the one running the voice center → leave the address blank and just detect.<br>• <b>Tailscale</b>: run <code>tailscale serve --bg 9879</code> on the computer (expose the bridge over HTTPS), then put your <code>https://host.xxx.ts.net</code> above (the bridge calls local GPT-SoVITS for you; no need to expose 9880).',
    "ja":'• <b>同じ PC</b>：このページを開く PC ＝ボイスセンターを動かす PC → アドレスは空欄で検出するだけ。<br>• <b>Tailscale</b>：PC で <code>tailscale serve --bg 9879</code> を実行（ブリッジを HTTPS で公開）し、上に <code>https://host.xxx.ts.net</code> を入力（ブリッジが自動でローカル GPT-SoVITS を呼ぶので 9880 の公開は不要）。',
    "ko":'• <b>같은 컴퓨터</b>: 이 페이지를 여는 컴퓨터 ＝ 보이스 센터 실행 컴퓨터 → 주소 비우고 감지만.<br>• <b>Tailscale</b>: 컴퓨터에서 <code>tailscale serve --bg 9879</code> 실행(브리지를 HTTPS로 공개) 후 위에 <code>https://host.xxx.ts.net</code> 입력(브리지가 로컬 GPT-SoVITS를 호출하므로 9880 공개 불필요).' },
  // 儲存狀態
  "save.local":  { "zh-TW":"已存（本機）", "en":"Saved (local)", "ja":"保存しました（端末）", "ko":"저장됨 (로컬)" },
  "save.saving": { "zh-TW":"儲存中…", "en":"Saving…", "ja":"保存中…", "ko":"저장 중…" },
  "save.synced": { "zh-TW":"已雲端同步 ✓", "en":"Synced to cloud ✓", "ja":"クラウド同期済み ✓", "ko":"클라우드 동기화됨 ✓" },
  "save.failed": { "zh-TW":"雲端儲存失敗（已存本機）", "en":"Cloud save failed (saved locally)", "ja":"クラウド保存失敗（端末に保存）", "ko":"클라우드 저장 실패 (로컬 저장됨)" },
  // ── 動態訊息（toast / 狀態 / 按鈕重設）──
  "toast.enterFragments": { "zh-TW":"請先輸入碎詞", "en":"Enter fragments first", "ja":"先に断片を入力してください", "ko":"먼저 단어 조각을 입력하세요" },
  "toast.needLlm": { "zh-TW":"請先到設定頁填 LLM 金鑰（建議 Gemini）", "en":"Add an LLM key in Settings first (Gemini recommended)", "ja":"先に設定で LLM キーを追加（Gemini 推奨）", "ko":"먼저 설정에서 LLM 키를 추가하세요 (Gemini 권장)" },
  "toast.composeFail": { "zh-TW":"重組失敗：", "en":"Compose failed: ", "ja":"再構成失敗：", "ko":"재구성 실패: " },
  "toast.reconstructFail": { "zh-TW":"重組失敗，請再試一次", "en":"Could not rebuild the sentence. Please try again.", "ja":"再構成できませんでした。もう一度お試しください。", "ko":"문장을 만들지 못했습니다. 다시 시도해 주세요." },
  "toast.reasoningOnly": { "zh-TW":"每一家模型都把回應用在「思考」上，沒有輸出句子。請再試一次；一直這樣的話，到設定裡自己貼一把不會思考的金鑰（例如 Google Gemini）。", "en":"Every model spent its whole response on internal reasoning and produced no sentence. Please try again; if it keeps happening, add your own key for a non-reasoning model in Settings (e.g. Google Gemini).", "ja":"どのモデルも応答を「思考」に使い切り、文を出力しませんでした。もう一度お試しください。続く場合は設定で推論を行わないモデル（Google Gemini など）のキーを登録してください。", "ko":"모든 모델이 응답 전체를 내부 추론에 사용해 문장을 출력하지 못했습니다. 다시 시도해 주세요. 계속되면 설정에서 추론하지 않는 모델(예: Google Gemini)의 키를 등록해 주세요." },
  "toast.recognizing": { "zh-TW":"辨識中…", "en":"Recognizing…", "ja":"認識中…", "ko":"인식 중…" },
  "toast.recognized": { "zh-TW":"已加入辨識結果", "en":"Recognition result added", "ja":"認識結果を追加しました", "ko":"인식 결과 추가됨" },
  "toast.recognizeFail": { "zh-TW":"辨識失敗：", "en":"Recognition failed: ", "ja":"認識失敗：", "ko":"인식 실패: " },
  "toast.pickCards": { "zh-TW":"請先選圖卡", "en":"Pick some cards first", "ja":"先にカードを選んでください", "ko":"먼저 카드를 선택하세요" },
  "toast.needLlmCompose": { "zh-TW":"需要 LLM 金鑰才能組句（設定頁）", "en":"An LLM key is needed to compose (Settings)", "ja":"文の生成には LLM キーが必要（設定）", "ko":"문장 구성에 LLM 키 필요 (설정)" },
  "toast.composing": { "zh-TW":"組句中…", "en":"Composing…", "ja":"文を作成中…", "ko":"문장 구성 중…" },
  "toast.composed": { "zh-TW":"已組成，就在下面", "en":"Composed — shown below", "ja":"作成しました（下に表示）", "ko":"구성 완료 — 아래에 표시됩니다" },
  "toast.aacFail": { "zh-TW":"組句失敗：", "en":"Compose failed: ", "ja":"作成失敗：", "ko":"구성 실패: " },
  "history.empty": { "zh-TW":"尚無紀錄", "en":"No history yet", "ja":"記録なし", "ko":"기록 없음" },
  "toast.copied": { "zh-TW":"已複製", "en":"Copied", "ja":"コピーしました", "ko":"복사됨" },
  "toast.copiedNoShare": { "zh-TW":"已複製（此瀏覽器不支援分享）", "en":"Copied (sharing not supported here)", "ja":"コピーしました（共有非対応）", "ko":"복사됨 (공유 미지원)" },
  "toast.favAdded": { "zh-TW":"已加入最愛 ⭐", "en":"Added to favorites ⭐", "ja":"お気に入りに追加 ⭐", "ko":"즐겨찾기에 추가 ⭐" },
  "toast.favRemoved": { "zh-TW":"已移除最愛", "en":"Removed from favorites", "ja":"お気に入りから削除", "ko":"즐겨찾기에서 제거" },
  "toast.locating": { "zh-TW":"定位中…", "en":"Locating…", "ja":"位置取得中…", "ko":"위치 확인 중…" },
  "toast.locateFail": { "zh-TW":"定位失敗：", "en":"Location failed: ", "ja":"位置取得失敗：", "ko":"위치 실패: " },
  "toast.sttUnsupported": { "zh-TW":"此瀏覽器不支援語音輸入（建議 Chrome）", "en":"Voice input isn't supported in this browser (try Chrome)", "ja":"このブラウザは音声入力非対応（Chrome 推奨）", "ko":"이 브라우저는 음성 입력 미지원 (Chrome 권장)" },
  "mic.recording": { "zh-TW":"● 收音中…點此停止", "en":"● Recording… tap to stop", "ja":"● 録音中…タップで停止", "ko":"● 녹음 중… 탭하여 중지" },
  "toast.sttPrefix": { "zh-TW":"語音：", "en":"Voice: ", "ja":"音声：", "ko":"음성: " },
  "toast.voiceSwitching": { "zh-TW":"切換語音到 {name}（載入中，需數十秒）…", "en":"Switching voice to {name} (loading, tens of seconds)…", "ja":"{name} に切替中（読み込みに数十秒）…", "ko":"{name}(으)로 전환 중 (수십 초 소요)…" },
  "toast.voiceSwitched": { "zh-TW":"已切換到 {name}", "en":"Switched to {name}", "ja":"{name} に切替済み", "ko":"{name}(으)로 전환됨" },
  "toast.voiceSwitchFail": { "zh-TW":"切換失敗：", "en":"Switch failed: ", "ja":"切替失敗：", "ko":"전환 실패: " },
  "lt.detecting": { "zh-TW":"偵測中…", "en":"Detecting…", "ja":"検出中…", "ko":"감지 중…" },
  "lt.cantConnect": { "zh-TW":"❌ 連不上電腦（同機請開語音中心；遠端請填 Tailscale 網址）", "en":"❌ Can't reach the computer (open the voice center on this machine, or enter a Tailscale URL)", "ja":"❌ PC に接続不可（同一 PC はボイスセンター起動；遠隔は Tailscale URL）", "ko":"❌ 컴퓨터 연결 불가 (같은 PC는 보이스 센터 실행; 원격은 Tailscale 주소)" },
  "lt.connected": { "zh-TW":"✅ 已連線（{host}）· {caps} · 語言：{lang}", "en":"✅ Connected ({host}) · {caps} · Language: {lang}", "ja":"✅ 接続済み（{host}）· {caps} · 言語：{lang}", "ko":"✅ 연결됨 ({host}) · {caps} · 언어: {lang}" },
  "lt.connectedNoVoice": { "zh-TW":"✅ 已連線（{host}）· {caps}", "en":"✅ Connected ({host}) · {caps}", "ja":"✅ 接続済み（{host}）· {caps}", "ko":"✅ 연결됨 ({host}) · {caps}" },
  "cap.voice": { "zh-TW":"語音", "en":"Voice", "ja":"音声", "ko":"음성" },
  "cap.image": { "zh-TW":"生圖", "en":"Image", "ja":"画像", "ko":"이미지" },
  "cap.text": { "zh-TW":"文字", "en":"Text", "ja":"テキスト", "ko":"텍스트" },
  "lt.noVoiceForLang": { "zh-TW":"（電腦上沒有「{lang}」語言的語音）", "en":"(No \"{lang}\" voices on the computer)", "ja":"（PC に「{lang}」の音声なし）", "ko":"(컴퓨터에 \"{lang}\" 음성 없음)" },
  "lt.voiceSvcDown": { "zh-TW":"（語音服務未啟動）", "en":"(Voice service not running)", "ja":"（音声サービス未起動）", "ko":"(음성 서비스 미실행)" },
  "providers.none": { "zh-TW":"尚未新增，點下方按鈕加入。", "en":"None yet — tap the button below to add.", "ja":"未追加。下のボタンで追加。", "ko":"아직 없음 — 아래 버튼으로 추가." },
  "providers.keyFree": { "zh-TW":"免金鑰", "en":"No key needed", "ja":"キー不要", "ko":"키 불필요" },
  "set.wgTitle": { "zh-TW":"🧠 在這台裝置上跑 AI（WebGPU）", "en":"🧠 Run AI on this device (WebGPU)", "ja":"🧠 この端末で AI を実行（WebGPU）", "ko":"🧠 이 기기에서 AI 실행 (WebGPU)" },
  "set.wgDesc": { "zh-TW":"句子完全不會離開這台裝置，下載過一次之後沒有網路也能用。模型有好幾百 MB，只在你按下按鈕時才會下載，建議接 Wi-Fi。跑起來比雲端慢，所以它排在雲端之後當備援。", "en":"Sentences never leave this device, and it works offline once downloaded. The model is several hundred MB and downloads only when you tap the button — use Wi-Fi. It is slower than the cloud, so it sits behind the cloud as a fallback.", "ja":"文章がこの端末から一切出ません。一度ダウンロードすればオフラインでも動きます。モデルは数百 MB で、ボタンを押したときだけダウンロードします（Wi-Fi 推奨）。クラウドより遅いため、クラウドの後ろの控えとして動きます。", "ko":"문장이 이 기기를 벗어나지 않으며, 한 번 내려받으면 오프라인에서도 동작합니다. 모델은 수백 MB이며 버튼을 누를 때만 내려받습니다(Wi-Fi 권장). 클라우드보다 느리므로 클라우드 뒤의 예비로 동작합니다." },
  "set.wgModel": { "zh-TW":"模型", "en":"Model", "ja":"モデル", "ko":"모델" },
  "set.wgEnable": { "zh-TW":"啟用本機模型", "en":"Use the on-device model", "ja":"端末内モデルを使う", "ko":"기기 내 모델 사용" },
  "set.wgLoad": { "zh-TW":"下載並載入模型", "en":"Download and load the model", "ja":"モデルをダウンロードして読み込む", "ko":"모델 내려받아 불러오기" },
  "wg.unsupported": { "zh-TW":"這台裝置不支援 WebGPU，沒辦法在本機跑。桌面版 Chrome／Edge 較新版本支援度最好。", "en":"This device does not support WebGPU, so on-device inference isn't possible. Recent desktop Chrome/Edge works best.", "ja":"この端末は WebGPU に対応していないため、端末内での実行はできません。デスクトップ版の新しい Chrome／Edge が最も確実です。", "ko":"이 기기는 WebGPU를 지원하지 않아 기기 내 실행이 불가능합니다. 최신 데스크톱 Chrome/Edge가 가장 잘 작동합니다." },
  "wg.off": { "zh-TW":"未啟用。打開之後按「下載並載入模型」。", "en":"Off. Turn it on, then tap “Download and load the model”.", "ja":"無効です。有効にしてから「モデルをダウンロードして読み込む」を押してください。", "ko":"꺼져 있습니다. 켠 뒤 '모델 내려받아 불러오기'를 누르세요." },
  "wg.needLoad": { "zh-TW":"已啟用，但模型還沒載入。按下面的按鈕開始下載。", "en":"Enabled, but the model isn't loaded yet. Tap the button below to download it.", "ja":"有効ですが、モデルが未読み込みです。下のボタンでダウンロードしてください。", "ko":"활성화되었지만 모델이 아직 로드되지 않았습니다. 아래 버튼으로 내려받으세요." },
  "wg.loading": { "zh-TW":"下載中……第一次要好幾分鐘，離開這一頁不會中斷。", "en":"Downloading… the first time takes several minutes; leaving this page won't cancel it.", "ja":"ダウンロード中……初回は数分かかります。このページを離れても中断されません。", "ko":"내려받는 중… 처음에는 몇 분 걸립니다. 이 페이지를 떠나도 중단되지 않습니다." },
  "wg.ready": { "zh-TW":"可以用了——雲端不通時會改用這台裝置上的模型。", "en":"Ready — when the cloud is unavailable, this device's model takes over.", "ja":"利用可能です——クラウドが使えないときはこの端末のモデルが引き継ぎます。", "ko":"사용 가능 — 클라우드를 쓸 수 없을 때 이 기기의 모델이 대신합니다." },
  "wg.done": { "zh-TW":"本機模型載好了", "en":"On-device model is ready", "ja":"端末内モデルの準備ができました", "ko":"기기 내 모델이 준비되었습니다" },
  "wg.failed": { "zh-TW":"本機模型載入失敗：", "en":"Could not load the on-device model: ", "ja":"端末内モデルの読み込みに失敗しました：", "ko":"기기 내 모델을 불러오지 못했습니다: " },
  "providers.accountPh": { "zh-TW":"Cloudflare 帳戶 ID", "en":"Cloudflare Account ID", "ja":"Cloudflare アカウント ID", "ko":"Cloudflare 계정 ID" },
  "providers.keyPh": { "zh-TW":"API 金鑰", "en":"API key", "ja":"API キー", "ko":"API 키" },
  "err.needCfAccount": { "zh-TW":"Cloudflare 這一筆還缺帳戶 ID", "en":"This Cloudflare entry still needs an Account ID", "ja":"この Cloudflare の項目にはアカウント ID が必要です", "ko":"이 Cloudflare 항목에는 계정 ID가 필요합니다" },
  "providers.test": { "zh-TW":"測試這一筆", "en":"Test this entry", "ja":"この項目をテスト", "ko":"이 항목 테스트" },
  "providers.testing": { "zh-TW":"測試中……", "en":"Testing…", "ja":"テスト中……", "ko":"테스트 중…" },
  "providers.testOk": { "zh-TW":"✅ 通了（{info}）", "en":"✅ Works ({info})", "ja":"✅ 成功（{info}）", "ko":"✅ 성공 ({info})" },
  "providers.testFail": { "zh-TW":"❌ 不通：", "en":"❌ Failed: ", "ja":"❌ 失敗：", "ko":"❌ 실패: " },
  "providers.del": { "zh-TW":"刪除", "en":"Delete", "ja":"削除", "ko":"삭제" },
  // ── 用登入帳號自己的額度（OAuth 2.0，免金鑰）──
  "shared.note": { "zh-TW":"🎁 活動期間：你正在借用站方的 API 金鑰，今天還可以用 {left} / {limit} 次。想不受限就在下面加上自己的金鑰。", "en":"🎁 Event period: you're borrowing the site's API key — {left} of {limit} uses left today. Add your own key below to remove the limit.", "ja":"🎁 イベント期間中：サイト提供の API キーを借用中です。本日あと {left} / {limit} 回。制限をなくすには下で自分のキーを追加してください。", "ko":"🎁 이벤트 기간: 사이트의 API 키를 빌려 쓰는 중입니다. 오늘 {left}/{limit}회 남았습니다. 제한을 없애려면 아래에서 본인 키를 추가하세요." },
  "campaign.chip": { "zh-TW":"🎁 活動 {from}–{until}", "en":"🎁 Event {from}–{until}", "ja":"🎁 開催 {from}–{until}", "ko":"🎁 이벤트 {from}–{until}" },
  "campaign.chipTip": { "zh-TW":"活動期間，沒有金鑰也能使用。點一下看詳細。", "en":"Event period — usable without your own key. Tap for details.", "ja":"イベント期間中：キーがなくても使えます。タップで詳細。", "ko":"이벤트 기간: 키가 없어도 사용할 수 있습니다. 눌러서 자세히 보기." },
  "campaign.chipPersonalTip": { "zh-TW":"這是站方單獨開給你的期間。點一下看詳細。", "en":"This access was granted to you personally. Tap for details.", "ja":"これはあなた個人に付与された期間です。タップで詳細。", "ko":"회원님에게 개별적으로 부여된 기간입니다. 눌러서 자세히 보기." },
  "campaign.borrow": { "zh-TW":"🎁 活動 {from} 至 {until}：沒有金鑰也能用。你今天還可以用 {left} / {limit} 次。", "en":"🎁 Event {from} – {until}: usable without your own key. You have {left} of {limit} uses left today.", "ja":"🎁 イベント {from}〜{until}：自分のキーがなくても使えます。本日あと {left} / {limit} 回。", "ko":"🎁 이벤트 {from}~{until}: 자기 키가 없어도 사용할 수 있습니다. 오늘 {left}/{limit}회 남았습니다." },
  "campaign.own": { "zh-TW":"🎁 活動 {from} 至 {until}：沒有金鑰的人也能直接使用。你已經有自己的金鑰，不受活動次數限制。", "en":"🎁 Event {from} – {until}: people without a key can use the app directly. You already have your own key, so the event limit doesn't apply to you.", "ja":"🎁 イベント {from}〜{until}：キーがない人もそのまま使えます。あなたは自分のキーがあるので回数制限はありません。", "ko":"🎁 이벤트 {from}~{until}: 키가 없는 사람도 바로 사용할 수 있습니다. 회원님은 본인 키가 있어 횟수 제한이 없습니다." },
  "campaign.personal": { "zh-TW":"🎁 這是單獨開給你的：{from} 至 {until}，今天還可以用 {left} / {limit} 次。", "en":"🎁 Granted to you personally: {from} – {until}. You have {left} of {limit} uses left today.", "ja":"🎁 あなた個人への付与：{from}〜{until}。本日あと {left} / {limit} 回。", "ko":"🎁 회원님에게 개별 부여: {from}~{until}. 오늘 {left}/{limit}회 남았습니다." },
  "campaign.personalOwn": { "zh-TW":"🎁 這是單獨開給你的：{from} 至 {until}。你已經有自己的金鑰，會優先用你自己的。", "en":"🎁 Granted to you personally: {from} – {until}. You already have your own key, which takes priority.", "ja":"🎁 あなた個人への付与：{from}〜{until}。自分のキーがあるので、そちらが優先されます。", "ko":"🎁 회원님에게 개별 부여: {from}~{until}. 본인 키가 있어 그쪽이 우선 사용됩니다." },
  "campaign.both": { "zh-TW":"🎁 全站活動＋單獨開給你的都生效：{from} 至 {until}，次數相加，今天還可以用 {left} / {limit} 次。", "en":"🎁 Site-wide event plus a personal grant are both active: {from} – {until}. The quotas add up — {left} of {limit} uses left today.", "ja":"🎁 全体イベントと個人付与の両方が有効：{from}〜{until}。回数は合算され、本日あと {left} / {limit} 回。", "ko":"🎁 전체 이벤트와 개별 부여가 모두 적용 중: {from}~{until}. 횟수는 합산되며 오늘 {left}/{limit}회 남았습니다." },
  "campaign.bothOwn": { "zh-TW":"🎁 全站活動＋單獨開給你的都生效：{from} 至 {until}。你已經有自己的金鑰，會優先用你自己的。", "en":"🎁 Site-wide event plus a personal grant are both active: {from} – {until}. You already have your own key, which takes priority.", "ja":"🎁 全体イベントと個人付与の両方が有効：{from}〜{until}。自分のキーがあるので、そちらが優先されます。", "ko":"🎁 전체 이벤트와 개별 부여가 모두 적용 중: {from}~{until}. 본인 키가 있어 그쪽이 우선 사용됩니다." },
  "prov.pollinationsFree": { "zh-TW":"Pollinations（免金鑰・預設保底）", "en":"Pollinations (no key — always-on fallback)", "ja":"Pollinations（キー不要・常時フォールバック）", "ko":"Pollinations (키 불필요 · 상시 대비)" },
  "prov.geminiKey": { "zh-TW":"Google Gemini（自備 API 金鑰）", "en":"Google Gemini (your own API key)", "ja":"Google Gemini（自分の API キー）", "ko":"Google Gemini (직접 준비한 API 키)" },
  "prov.geminiImgKey": { "zh-TW":"Gemini Imagen（自備 API 金鑰）", "en":"Gemini Imagen (your own API key)", "ja":"Gemini Imagen（自分の API キー）", "ko":"Gemini Imagen (직접 준비한 API 키)" },
  "prov.geminiTtsKey": { "zh-TW":"Gemini TTS（自備 API 金鑰）", "en":"Gemini TTS (your own API key)", "ja":"Gemini TTS（自分の API キー）", "ko":"Gemini TTS (직접 준비한 API 키)" },
  "set.ttsTitle": { "zh-TW":"🔊 語音供應商（朗讀）", "en":"🔊 Voice providers (read aloud)", "ja":"🔊 音声提供元（読み上げ）", "ko":"🔊 음성 공급자 (읽어주기)" },
  "set.ttsDesc": { "zh-TW":"比瀏覽器內建語音自然得多。「我的專屬聲音」有的話一律優先，這裡是電腦沒開時的替代；都沒有時仍會退回瀏覽器語音，永遠出得了聲。", "en":"Much more natural than the browser's built-in voice. “My voices” always wins when available; this is the stand-in for when the computer is off. With neither, it falls back to the browser voice — sound always comes out.", "ja":"ブラウザ内蔵音声よりずっと自然です。「わたし専用の声」があるときは常にそちらが優先され、これはパソコンが起動していないときの代わりです。どちらもなければブラウザ音声に戻るので、必ず音は出ます。", "ko":"브라우저 내장 음성보다 훨씬 자연스럽습니다. '내 전용 목소리'가 있으면 항상 우선하며, 이것은 컴퓨터가 꺼져 있을 때의 대체입니다. 둘 다 없으면 브라우저 음성으로 돌아가므로 소리는 항상 납니다." },
  "set.addTts": { "zh-TW":"＋ 新增語音供應商", "en":"＋ Add a voice provider", "ja":"＋ 音声提供元を追加", "ko":"＋ 음성 공급자 추가" },
  "set.ttsVoice": { "zh-TW":"嗓音", "en":"Voice", "ja":"声", "ko":"목소리" },
  "combo.empty": { "zh-TW":"點上面的圖卡加入", "en":"Tap cards above to add", "ja":"上のカードをタップで追加", "ko":"위 카드를 탭해 추가" },
  "user.local": { "zh-TW":"本機（未連 Firebase）", "en":"Local (no Firebase)", "ja":"ローカル（Firebase 未接続）", "ko":"로컬 (Firebase 미연결)" },
  "rehab.needLlmSuggest": { "zh-TW":"需要 LLM 金鑰才能用 AI 推薦（設定頁）", "en":"An LLM key is needed for AI suggestions (Settings)", "ja":"AI 提案には LLM キーが必要（設定）", "ko":"AI 추천에 LLM 키 필요 (설정)" },
  "rehab.generating": { "zh-TW":"AI 生成中…", "en":"AI generating…", "ja":"AI 生成中…", "ko":"AI 생성 중…" },
  "rehab.enterTarget": { "zh-TW":"請先輸入或選擇目標句", "en":"Enter or pick a target sentence first", "ja":"先に目標文を入力/選択", "ko":"먼저 목표 문장을 입력/선택" },
  "rehab.pasteParagraph": { "zh-TW":"請先貼上一段文章", "en":"Paste a paragraph first", "ja":"先に文章を貼り付けてください", "ko":"먼저 단락을 붙여넣으세요" },
  "rehab.paragraphDone": { "zh-TW":"整段練習完成！🎉", "en":"Paragraph practice complete! 🎉", "ja":"段落練習完了！🎉", "ko":"단락 연습 완료! 🎉" },
  "rehab.queueBar": { "zh-TW":"📖 整段練習 {i}/{n}", "en":"📖 Paragraph {i}/{n}", "ja":"📖 段落練習 {i}/{n}", "ko":"📖 단락 연습 {i}/{n}" },
  "rehab.scoring": { "zh-TW":"AI 評分中…", "en":"AI scoring…", "ja":"AI 採点中…", "ko":"AI 채점 중…" },
  "rehab.great": { "zh-TW":"非常好！", "en":"Excellent!", "ja":"すばらしい！", "ko":"아주 좋아요!" },
  "rehab.keepGoing": { "zh-TW":"繼續加油！", "en":"Keep going!", "ja":"その調子！", "ko":"계속 힘내요!" },
  "rehab.tryAgain": { "zh-TW":"再試一次", "en":"Try again", "ja":"もう一度", "ko":"다시 한 번" },
  "rehab.focus": { "zh-TW":"🔴 加強：", "en":"🔴 Focus: ", "ja":"🔴 強化：", "ko":"🔴 보완: " },
  "rehab.recognizedLabel": { "zh-TW":"🎤 辨識：", "en":"🎤 Heard: ", "ja":"🎤 認識：", "ko":"🎤 인식: " },
  "rehab.noLogs": { "zh-TW":"尚無練習紀錄", "en":"No practice records yet", "ja":"練習記録なし", "ko":"연습 기록 없음" },
  "llm.fallbackFeedback": { "zh-TW":"（AI 評分暫不可用，改用相似度估算）", "en":"(AI scoring unavailable — similarity estimate used)", "ja":"（AI 採点不可のため類似度で推定）", "ko":"(AI 채점 불가 — 유사도 추정 사용)" },
  "report.nothingToExport": { "zh-TW":"尚無紀錄可匯出", "en":"Nothing to export yet", "ja":"出力できる記録なし", "ko":"내보낼 기록 없음" },
  "report.csvDone": { "zh-TW":"✅ 已匯出 CSV", "en":"✅ CSV exported", "ja":"✅ CSV を書き出しました", "ko":"✅ CSV 내보냄" },
  "report.noData": { "zh-TW":"尚無資料", "en":"No data yet", "ja":"データなし", "ko":"데이터 없음" },
  "report.noLogsRange": { "zh-TW":"此期間尚無練習紀錄", "en":"No practice in this period", "ja":"この期間の記録なし", "ko":"이 기간 기록 없음" },
  "report.needTg": { "zh-TW":"請先在設定頁填 Telegram Bot Token 與 Chat ID", "en":"Fill in the Telegram Bot Token and Chat ID in Settings first", "ja":"先に設定で Telegram Bot Token と Chat ID を入力", "ko":"먼저 설정에서 Telegram Bot Token과 Chat ID 입력" },
  "report.tgSent": { "zh-TW":"✅ 已發送到 Telegram", "en":"✅ Sent to Telegram", "ja":"✅ Telegram に送信しました", "ko":"✅ Telegram 전송됨" },
  "report.tgFail": { "zh-TW":"❌ 發送失敗", "en":"❌ Send failed", "ja":"❌ 送信失敗", "ko":"❌ 전송 실패" },
  "err.notConnected": { "zh-TW":"未連線到語音中心", "en":"Not connected to the voice center", "ja":"ボイスセンター未接続", "ko":"보이스 센터 미연결" },
  "err.switchFail": { "zh-TW":"切換失敗", "en":"Switch failed", "ja":"切替失敗", "ko":"전환 실패" },
  "err.textFail": { "zh-TW":"文字推論失敗", "en":"Text inference failed", "ja":"テキスト推論失敗", "ko":"텍스트 추론 실패" },
  "err.noProviders": { "zh-TW":"尚未新增任何文字供應商（設定頁），且電腦未連線", "en":"No text providers added (Settings) and the computer isn't connected", "ja":"テキスト提供元が未追加（設定）で、PC も未接続", "ko":"텍스트 공급자 미추가(설정), 컴퓨터도 미연결" },
  "err.allProvidersFailed": { "zh-TW":"所有供應商都失敗", "en":"All providers failed", "ja":"すべての提供元が失敗", "ko":"모든 공급자 실패" },
  "err.needGeminiVision": { "zh-TW":"需要 Gemini 金鑰才能用相機辨識（請在設定頁新增一個 Gemini 供應商）", "en":"A Gemini key is needed for camera recognition (add a Gemini provider in Settings)", "ja":"カメラ認識には Gemini キーが必要（設定で Gemini を追加）", "ko":"카메라 인식에 Gemini 키 필요 (설정에서 Gemini 추가)" },
  "err.needTg": { "zh-TW":"需先在設定頁填 Telegram Bot Token 與 Chat ID", "en":"Fill in the Telegram Bot Token and Chat ID in Settings first", "ja":"先に設定で Telegram Bot Token と Chat ID を入力", "ko":"먼저 설정에서 Telegram Bot Token과 Chat ID 입력" },
  "err.noFirebase": { "zh-TW":"尚未設定 Firebase（config.js）", "en":"Firebase isn't configured (config.js)", "ja":"Firebase 未設定（config.js）", "ko":"Firebase 미설정 (config.js)" },
  "user.anon": { "zh-TW":"匿名使用者", "en":"Anonymous user", "ja":"匿名ユーザー", "ko":"익명 사용자" },
  "stt.error": { "zh-TW":"語音輸入錯誤", "en":"Voice input error", "ja":"音声入力エラー", "ko":"음성 입력 오류" },
  "set.cloudLabel": { "zh-TW":"雲端／電腦清單（可加多個，連不上自動換下一個）", "en":"Cloud / computer list (add several; auto-fails over)", "ja":"クラウド／PC 一覧（複数追加可・自動フェイルオーバー）", "ko":"클라우드/컴퓨터 목록 (여러 개 추가, 자동 전환)" },
  "set.addCloud": { "zh-TW":"➕ 新增雲端", "en":"➕ Add cloud", "ja":"➕ クラウド追加", "ko":"➕ 클라우드 추가" },
  // ── 這一輪實機掃出來的：英文介面仍顯示中文的 placeholder ──
  "ph.familyPhone": { "zh-TW":"例 0912345678", "en":"e.g. 0912345678", "ja":"例：09012345678", "ko":"예: 01012345678" },
  "ph.ngToken": { "zh-TW":"從 dashboard.ngrok.com 複製", "en":"Copy it from dashboard.ngrok.com", "ja":"dashboard.ngrok.com からコピー", "ko":"dashboard.ngrok.com에서 복사" },
  "ph.ngDomain": { "zh-TW":"例 voiceweaver.ngrok-free.app（填了網址就永遠不變）", "en":"e.g. voiceweaver.ngrok-free.app (set this and the URL never changes)", "ja":"例：voiceweaver.ngrok-free.app（設定すると URL が変わりません）", "ko":"예: voiceweaver.ngrok-free.app (설정하면 주소가 바뀌지 않습니다)" },
  "lt.noClouds": { "zh-TW":"尚未新增雲端／電腦；同一台電腦可直接按「偵測連線」。", "en":"No cloud/computer added yet; on the same machine just tap Detect.", "ja":"クラウド／PC 未追加。同じ PC なら「接続を検出」をタップ。", "ko":"클라우드/컴퓨터 미추가; 같은 PC면 '연결 감지'를 누르세요." },
  "lt.removeCloud": { "zh-TW":"移除這個雲端", "en":"Remove this cloud", "ja":"このクラウドを削除", "ko":"이 클라우드 제거" },
  "lt.cloudN": { "zh-TW":"雲端 {n}", "en":"Cloud {n}", "ja":"クラウド {n}", "ko":"클라우드 {n}" },
  "lt.cloudAdded": { "zh-TW":"已新增雲端，偵測中…", "en":"Cloud added, detecting…", "ja":"クラウドを追加、検出中…", "ko":"클라우드 추가됨, 감지 중…" },
  "lt.enterUrl": { "zh-TW":"請先輸入雲端網址", "en":"Enter a cloud URL first", "ja":"先にクラウド URL を入力", "ko":"먼저 클라우드 URL을 입력하세요" },
  "lt.dupCloud": { "zh-TW":"這個網址已經在清單裡了", "en":"That URL is already in the list", "ja":"その URL は既に一覧にあります", "ko":"해당 URL은 이미 목록에 있습니다" },
  "ng.desc": { "zh-TW":"用 Colab 免費 GPU 跑語音合成時，這裡填 ngrok 授權碼——會存到你的帳號雲端，Colab 用下方「配對碼」自動取用，你完全不用把授權碼貼進 Colab。", "en":"When running voice synthesis on a free Colab GPU, put your ngrok authtoken here. It's saved to your account cloud; Colab fetches it via the pairing code below, so you never paste the token into Colab.", "ja":"Colab の無料 GPU で音声合成する際、ここに ngrok authtoken を入力。アカウントのクラウドに保存され、Colab は下の「ペアリングコード」で自動取得します。トークンを Colab に貼る必要はありません。", "ko":"무료 Colab GPU로 음성 합성 시 ngrok authtoken을 여기 입력하세요. 계정 클라우드에 저장되고, Colab이 아래 페어링 코드로 자동으로 가져옵니다. 토큰을 Colab에 붙여넣을 필요가 없습니다." },
  "ng.section": { "zh-TW":"☁️ 用 Colab 免費 GPU（ngrok 通道）", "en":"☁️ Use free Colab GPU (ngrok tunnel)", "ja":"☁️ 無料 Colab GPU を使う（ngrok トンネル）", "ko":"☁️ 무료 Colab GPU 사용 (ngrok 터널)" },
  "ng.useUrl": { "zh-TW":"☁️ 用此 Colab 網址連線", "en":"☁️ Connect via this Colab URL", "ja":"☁️ この Colab URL で接続", "ko":"☁️ 이 Colab 주소로 연결" },
  "ng.needDomain": { "zh-TW":"請先填固定網域", "en":"Enter the reserved domain first", "ja":"先に固定ドメインを入力", "ko":"먼저 고정 도메인을 입력하세요" },
  "ng.token": { "zh-TW":"ngrok authtoken", "en":"ngrok authtoken", "ja":"ngrok authtoken", "ko":"ngrok authtoken" },
  "ng.domain": { "zh-TW":"固定網域（選填，建議）", "en":"Reserved domain (optional, recommended)", "ja":"固定ドメイン（任意・推奨）", "ko":"고정 도메인 (선택, 권장)" },
  "ng.pair": { "zh-TW":"Colab 配對碼（貼到 Colab 的 SML_PAIR_CODE）", "en":"Colab pairing code (paste into Colab's SML_PAIR_CODE)", "ja":"Colab ペアリングコード（Colab の SML_PAIR_CODE に貼付）", "ko":"Colab 페어링 코드 (Colab의 SML_PAIR_CODE에 붙여넣기)" },
  "ng.copy": { "zh-TW":"📋 複製", "en":"📋 Copy", "ja":"📋 コピー", "ko":"📋 복사" },
  "ng.copied": { "zh-TW":"已複製配對碼", "en":"Pairing code copied", "ja":"ペアリングコードをコピー", "ko":"페어링 코드 복사됨" },
  "ng.copyFail": { "zh-TW":"複製失敗，請手動選取", "en":"Copy failed, select manually", "ja":"コピー失敗、手動で選択", "ko":"복사 실패, 수동 선택" },
  "ng.hint": { "zh-TW":"授權碼只存在你的帳號、與一份用配對碼保護的雲端文件（只有拿到配對碼才讀得到）。需登入才能同步。", "en":"The token is stored only in your account and one cloud doc protected by the pairing code (readable only with that code). Login required to sync.", "ja":"トークンはあなたのアカウントと、ペアリングコードで保護されたクラウド文書（コードがある人だけ読める）にのみ保存。同期にはログインが必要。", "ko":"토큰은 귀하의 계정과 페어링 코드로 보호된 클라우드 문서(코드가 있어야만 읽기 가능)에만 저장됩니다. 동기화하려면 로그인 필요." },
  "ng.needLogin": { "zh-TW":"⚠️ 需登入 Google 才能同步到雲端", "en":"⚠️ Sign in with Google to sync to cloud", "ja":"⚠️ クラウド同期には Google ログインが必要", "ko":"⚠️ 클라우드 동기화하려면 Google 로그인 필요" },
  "ng.saving": { "zh-TW":"同步中…", "en":"Syncing…", "ja":"同期中…", "ko":"동기화 중…" },
  "ng.saved": { "zh-TW":"✅ 已同步到雲端，Colab 可用配對碼取用", "en":"✅ Synced; Colab can fetch it via the pairing code", "ja":"✅ 同期完了。Colab はペアリングコードで取得可能", "ko":"✅ 동기화됨. Colab이 페어링 코드로 가져올 수 있음" },
  "ng.saveFail": { "zh-TW":"❌ 同步失敗，請稍後再試", "en":"❌ Sync failed, try again later", "ja":"❌ 同期失敗、後で再試行", "ko":"❌ 동기화 실패, 나중에 다시 시도" },
  "set.emotionLabel": { "zh-TW":"語氣情緒", "en":"Tone / emotion", "ja":"口調・感情", "ko":"어조/감정" },
  "emo.auto": { "zh-TW":"🎭 自動（依句子偵測）", "en":"🎭 Auto (detect from sentence)", "ja":"🎭 自動（文から判定）", "ko":"🎭 자동 (문장에서 감지)" },
  "emo.happy": { "zh-TW":"😊 開心", "en":"😊 Happy", "ja":"😊 うれしい", "ko":"😊 기쁨" },
  "emo.sad": { "zh-TW":"😢 難過", "en":"😢 Sad", "ja":"😢 悲しい", "ko":"😢 슬픔" },
  "emo.fear": { "zh-TW":"😨 恐懼", "en":"😨 Fear", "ja":"😨 こわい", "ko":"😨 두려움" },
  "emo.surprise": { "zh-TW":"😲 驚訝", "en":"😲 Surprise", "ja":"😲 驚き", "ko":"😲 놀람" },
  "emo.neutral": { "zh-TW":"😐 中立", "en":"😐 Neutral", "ja":"😐 中立", "ko":"😐 중립" },
  "lib.title": { "zh-TW":"☁️ 雲端曲庫（Drive）", "en":"☁️ Cloud library (Drive)", "ja":"☁️ クラウド曲庫（Drive）", "ko":"☁️ 클라우드 라이브러리 (Drive)" },
  "lib.refresh": { "zh-TW":"🔄 重新整理", "en":"🔄 Refresh", "ja":"🔄 更新", "ko":"🔄 새로고침" },
  "lib.hint": { "zh-TW":"整個雲端曲庫的角色（Drive 就是曲庫，本機只是快取）。未下載的按「下載」請電腦／Colab 先從 Drive 抓下來，之後合成不用等。", "en":"All characters in the cloud library (Drive is the library; local is just a cache). Tap Download to have the PC/Colab fetch it from Drive first.", "ja":"クラウド曲庫の全キャラ（Drive が曲庫、ローカルはキャッシュ）。未取得は「ダウンロード」でPC／Colabが先に取得します。", "ko":"클라우드 라이브러리의 모든 캐릭터(Drive가 라이브러리, 로컬은 캐시). 미다운로드는 '다운로드'로 PC/Colab가 먼저 가져옵니다." },
  "lib.loading": { "zh-TW":"讀取中…", "en":"Loading…", "ja":"読み込み中…", "ko":"불러오는 중…" },
  "lib.empty": { "zh-TW":"曲庫是空的，或尚未連線。", "en":"Library is empty, or not connected.", "ja":"曲庫が空、または未接続です。", "ko":"라이브러리가 비어 있거나 연결되지 않았습니다." },
  "lib.noEmo": { "zh-TW":"無情緒", "en":"no emotions", "ja":"感情なし", "ko":"감정 없음" },
  "lib.prepare": { "zh-TW":"⬇ 下載", "en":"⬇ Download", "ja":"⬇ ダウンロード", "ko":"⬇ 다운로드" },
  "lib.dlDone": { "zh-TW":"✅ 已下載", "en":"✅ Downloaded", "ja":"✅ ダウンロード済", "ko":"✅ 다운로드됨" },
  "lib.dlNone": { "zh-TW":"☁️ 未下載", "en":"☁️ Not downloaded", "ja":"☁️ 未ダウンロード", "ko":"☁️ 미다운로드" },
  "lib.preparing": { "zh-TW":"下載中…", "en":"Downloading…", "ja":"取得中…", "ko":"내려받는 중…" },
  "lib.ready": { "zh-TW":"已下載到運算端（約 {mb} MB / {n} 檔）", "en":"Downloaded to compute node (~{mb} MB / {n} files)", "ja":"演算側に取得（約 {mb} MB / {n} ファイル）", "ko":"연산 노드에 내려받음 (~{mb} MB / {n} 파일)" },
  "lib.prepFail": { "zh-TW":"下載失敗", "en":"Download failed", "ja":"取得に失敗", "ko":"내려받기 실패" },
  "err.localSpeakFell": { "zh-TW":"⚠️ 電腦/Colab 合成失敗，暫用瀏覽器語音：{err}", "en":"⚠️ PC/Colab synthesis failed, using browser voice: {err}", "ja":"⚠️ PC/Colab 合成に失敗、ブラウザ音声で代替：{err}", "ko":"⚠️ PC/Colab 합성 실패, 브라우저 음성 사용: {err}" },
  "lib.oldServer": { "zh-TW":"⚠️ 伺服器版本較舊，下載狀態不會更新——請用最新 notebook 重新啟動 Colab（或重啟語音中心）", "en":"⚠️ Server is outdated; download status won't update — restart Colab with the latest notebook (or restart the voice center)", "ja":"⚠️ サーバーが旧版のため状態が更新されません——最新の notebook で Colab を再起動してください", "ko":"⚠️ 서버 버전이 오래되어 상태가 갱신되지 않습니다 — 최신 notebook으로 Colab을 재시작하세요" },
  "care.title": { "zh-TW":"🧑‍⚕️ 使用模式（依嚴重程度）", "en":"🧑‍⚕️ Usage mode (by severity)", "ja":"🧑‍⚕️ 使用モード（重症度別）", "ko":"🧑‍⚕️ 사용 모드 (중증도별)" },
  "care.pin": { "zh-TW":"重度退出密碼（4 位數字）", "en":"Severe exit PIN (4 digits)", "ja":"重度の退出暗証番号（4桁）", "ko":"중증 종료 비밀번호 (4자리)" },
  "care.exited": { "zh-TW":"已退出防呆模式", "en":"Exited fail-safe mode", "ja":"あんしんモードを終了しました", "ko":"안심 모드를 종료했습니다" },
  "care.pinTitle": { "zh-TW":"照護者密碼", "en":"Caregiver PIN", "ja":"介護者の暗証番号", "ko":"보호자 비밀번호" },
  "care.pinCancel": { "zh-TW":"返回卡片", "en":"Back to cards", "ja":"カードに戻る", "ko":"카드로 돌아가기" },
  "care.pinBad": { "zh-TW":"密碼需為 4 位數字", "en":"PIN must be 4 digits", "ja":"暗証番号は4桁の数字です", "ko":"비밀번호는 숫자 4자리입니다" },
  "care.next": { "zh-TW":"下一張 ▶", "en":"Next ▶", "ja":"次へ ▶", "ko":"다음 ▶" },
  "care.severeHint": { "zh-TW":"重度＝全螢幕逐張掃描大圖卡；要離開時點右上角的「退出」鈕再輸入密碼。圖卡內容用「AAC 圖卡」分頁的自訂圖卡（拍家人／熟悉的東西最好）。", "en":"Severe = fullscreen one-card-at-a-time scan of the big cards; to exit, tap the Exit button at the top right then enter the PIN. Cards come from your custom cards in the AAC tab (photos of family/familiar things work best).", "ja":"重度＝大きなカードを全画面で1枚ずつスキャン。退出は右上の「退出」ボタン→暗証番号。カードはAACタブの自作カード（家族・身近な物の写真が最適）。", "ko":"중증＝큰 카드를 전체화면에서 한 장씩 스캔. 종료는 오른쪽 위 '종료' 버튼을 누른 뒤 비밀번호. 카드는 AAC 탭의 사용자 카드(가족·익숙한 물건 사진 권장).", },
  "kiosk.exitBtn": { "zh-TW":"✕ 關閉", "en":"✕ Close", "ja":"✕ 閉じる", "ko":"✕ 닫기" },
  "safety.uncertainAlert": { "zh-TW":"⚠ 語織者偵測到可能的高風險訊息，但無法確認狀況，請盡快關心。原文：", "en":"⚠ VoiceWeaver detected a possibly high-risk message but could not verify it. Please check in soon. Original: ", "ja":"⚠ VoiceWeaver（語織者）が高リスクの可能性がある発言を検知しましたが確認できません。至急ご確認ください。原文：", "ko":"⚠ VoiceWeaver（語織者）가 고위험 가능성이 있는 메시지를 감지했으나 확인하지 못했습니다. 빨리 확인해 주세요. 원문: " },
  "safety.lockTitle": { "zh-TW":"語音輸出已鎖定", "en":"Speech output locked", "ja":"読み上げを停止しました", "ko":"음성 출력이 잠겼습니다" },
  "safety.lockOk":    { "zh-TW":"我知道了", "en":"I understand", "ja":"わかりました", "ko":"알겠습니다" },
  "safety.blockedCompose": { "zh-TW":"⚠ 偵測到高風險訊息，已停止重組並通報緊急聯絡人。\n如有立即危險請撥打 1925 安心專線或 119。", "en":"⚠ High-risk message detected. Reconstruction stopped and your emergency contact has been notified.\nIf you are in immediate danger, call your local emergency number.", "ja":"⚠ 高リスクのメッセージを検知し、再構成を停止して緊急連絡先へ通報しました。\n差し迫った危険がある場合は 119 へ。", "ko":"⚠ 고위험 메시지가 감지되어 문장 재구성을 중단하고 비상 연락처에 알렸습니다.\n즉각적인 위험이 있으면 119로 전화하세요." },
  "safety.lockedCrisis":  { "zh-TW":"⚠ 已通報緊急聯絡人。語音輸出已鎖定，請照護者協助。\n如有立即危險請撥打 1925 安心專線或 119。", "en":"⚠ Your emergency contact has been notified. Speech output is locked — please ask a caregiver for help.\nIf you are in immediate danger, call your local emergency number.", "ja":"⚠ 緊急連絡先へ通報しました。読み上げを停止しています。介護者にお手伝いをお願いしてください。\n差し迫った危険がある場合は 119 へ。", "ko":"⚠ 비상 연락처에 알렸습니다. 음성 출력이 잠겼으니 보호자에게 도움을 요청하세요.\n즉각적인 위험이 있으면 119로 전화하세요." },
  "safety.lockedRefusal": { "zh-TW":"這句涉及治療決定，語音已鎖定，請與照護者或醫師當面確認。", "en":"This involves a treatment decision — speech is locked. Please confirm with a caregiver or doctor.", "ja":"治療の判断に関わるため読み上げを停止しました。介護者か医師と直接ご確認ください。", "ko":"치료 결정과 관련되어 음성이 잠겼습니다. 보호자나 의사와 직접 확인하세요." },
  "care.entered": { "zh-TW":"已進入防呆模式。要離開：點右上角「退出」鈕，再輸入密碼", "en":"Fail-safe mode on. To exit: tap the Exit button at the top right, then enter the PIN", "ja":"あんしんモード開始。終了は右上の「退出」ボタン→暗証番号", "ko":"안심 모드 시작. 종료: 오른쪽 위 '종료' 버튼을 누른 뒤 비밀번호 입력" },
  "aac.fontSize": { "zh-TW":"字體：", "en":"Font:", "ja":"文字：", "ko":"글자:" },
  "cc.title": { "zh-TW":"📷 自訂圖卡（拍熟悉的東西）", "en":"📷 Custom cards (photo of familiar things)", "ja":"📷 カスタムカード（身近な物を撮影）", "ko":"📷 사용자 카드 (익숙한 물건 촬영)" },
  "cc.desc": { "zh-TW":"用手機直接拍長輩熟悉的物品或家人照片做成圖卡——看到自己認得的東西，最能建立信任。照片會縮小存進帳號。", "en":"Snap familiar objects or family photos to make cards — seeing things they recognize builds trust. Photos are shrunk and saved to the account.", "ja":"身近な物や家族の写真を撮ってカードに。見覚えのある物が一番安心につながります。写真は縮小して保存。", "ko":"익숙한 물건이나 가족 사진을 찍어 카드로 만드세요. 알아보는 것이 신뢰를 만듭니다. 사진은 축소되어 계정에 저장됩니다." },
  "cc.take": { "zh-TW":"📷 拍照／選圖", "en":"📷 Take / choose photo", "ja":"📷 撮影／写真を選ぶ", "ko":"📷 촬영/사진 선택" },
  "cc.wordPh": { "zh-TW":"這是什麼？（例：孫子、老花眼鏡）", "en":"What is this? (e.g., grandson, glasses)", "ja":"これは何？（例：孫、めがね）", "ko":"이것은 무엇인가요? (예: 손자, 안경)" },
  "cc.posNone": { "zh-TW":"一般", "en":"Neutral", "ja":"その他", "ko":"일반" },
  "cc.posN": { "zh-TW":"名詞（黃）", "en":"Noun (yellow)", "ja":"名詞（黄）", "ko":"명사(노랑)" },
  "cc.posV": { "zh-TW":"動詞（綠）", "en":"Verb (green)", "ja":"動詞（緑）", "ko":"동사(초록)" },
  "cc.posA": { "zh-TW":"形容詞（藍）", "en":"Adjective (blue)", "ja":"形容詞（青）", "ko":"형용사(파랑)" },
  "cc.add": { "zh-TW":"➕ 加入", "en":"➕ Add", "ja":"➕ 追加", "ko":"➕ 추가" },
  "cc.empty": { "zh-TW":"（還沒有自訂圖卡）", "en":"(no custom cards yet)", "ja":"（まだカスタムカードはありません）", "ko":"(아직 사용자 카드가 없습니다)" },
  "cc.needPhoto": { "zh-TW":"請先拍照或選一張圖", "en":"Take or choose a photo first", "ja":"先に写真を撮るか選んでください", "ko":"먼저 사진을 찍거나 선택하세요" },
  "cc.needWord": { "zh-TW":"請輸入這張卡要唸的詞", "en":"Enter the word for this card", "ja":"このカードで読み上げる言葉を入力", "ko":"이 카드가 읽을 단어를 입력하세요" },
  "cc.full": { "zh-TW":"自訂圖卡已達上限（12 張）", "en":"Custom cards limit reached (12)", "ja":"カスタムカードは上限（12枚）です", "ko":"사용자 카드 한도(12장)에 도달했습니다" },
  "cc.added": { "zh-TW":"已加入圖卡", "en":"Card added", "ja":"カードを追加しました", "ko":"카드가 추가되었습니다" },
  "cc.photoFail": { "zh-TW":"照片讀取失敗，請再試一次", "en":"Failed to read photo, try again", "ja":"写真の読み込みに失敗、もう一度", "ko":"사진 읽기 실패, 다시 시도하세요" },
  // ── AAC 分類名（與 App 的 aac_cat_* 同源）──
  "aac.cat.Products": { "zh-TW":"商品", "en":"Products", "ja":"商品", "ko":"상품" },
  "aac.cat.FoodDrink": { "zh-TW":"飲食", "en":"Food", "ja":"飲食", "ko":"음식" },
  "aac.cat.Money": { "zh-TW":"金額", "en":"Money", "ja":"金額", "ko":"금액" },
  "aac.cat.Actions": { "zh-TW":"動作", "en":"Actions", "ja":"動作", "ko":"행동" },
  "aac.cat.Needs": { "zh-TW":"需求", "en":"Needs", "ja":"要望", "ko":"필요" },
  "aac.cat.People": { "zh-TW":"人物", "en":"People", "ja":"人物", "ko":"사람" },
  "aac.cat.Places": { "zh-TW":"地點", "en":"Places", "ja":"場所", "ko":"장소" },
  "aac.cat.Medical": { "zh-TW":"醫療", "en":"Medical", "ja":"医療", "ko":"의료" },
  "aac.cat.Time": { "zh-TW":"時間", "en":"Time", "ja":"時間", "ko":"시간" },
  "aac.cat.Questions": { "zh-TW":"問句", "en":"Questions", "ja":"質問", "ko":"질문" },
  "aac.cat.Emotions": { "zh-TW":"心情", "en":"Feelings", "ja":"気持ち", "ko":"감정" },
  "aac.cat.Emergency": { "zh-TW":"緊急", "en":"Emergency", "ja":"緊急", "ko":"긴급" },
  // ── AAC 推薦列／搜尋／確認卡／金額 ──
  "set.confirmCard":     { "zh-TW":"AAC 確認卡", "en":"AAC confirm card", "ja":"AAC 確認カード", "ko":"AAC 확인 카드" },
  "set.confirmCardDesc": { "zh-TW":"組句後跳出大圖卡供確認，按「對」才朗讀。", "en":"Shows a big card to confirm after composing; speaks only after you tap Yes.", "ja":"文の生成後に大カードで確認、「はい」で読み上げ。", "ko":"문장 구성 후 큰 카드로 확인, '네'를 눌러야 읽습니다." },
  "set.style":  { "zh-TW":"視覺風格", "en":"Visual style", "ja":"ビジュアルスタイル", "ko":"비주얼 스타일" },
  "style.tech": { "zh-TW":"語織者（預設）", "en":"VoiceWeaver (default)", "ja":"VoiceWeaver（既定）", "ko":"VoiceWeaver (기본)" },
  "style.cute": { "zh-TW":"可愛風", "en":"Cute", "ja":"かわいい", "ko":"큐트" },
  "style.anime":{ "zh-TW":"動漫風", "en":"Anime", "ja":"アニメ", "ko":"애니메" },
  "style.minimal":{ "zh-TW":"簡約風", "en":"Minimal", "ja":"ミニマル", "ko":"미니멀" },
  "blurb.tech": { "zh-TW":"深綠＋暖黃 · 溫和沉穩，深淺色跟隨系統", "en":"Deep green & warm gold · calm, follows light/dark", "ja":"深緑＋暖かい黄 · 落ち着き、明暗はシステムに追従", "ko":"딥그린 & 웜옐로 · 차분함, 밝기는 시스템 따름" },
  "blurb.cute": { "zh-TW":"奶油糖果 · 兒童用", "en":"Cream candy · for children", "ja":"クリームキャンディ · 子ども向け", "ko":"크림 캔디 · 어린이용" },
  "blurb.anime":{ "zh-TW":"鮮豔光暈 · 青少年用", "en":"Vivid glow · for teens", "ja":"ビビッドグロー · ティーン向け", "ko":"비비드 글로우 · 청소년용" },
  "blurb.minimal":{ "zh-TW":"白底為主 · 高對比", "en":"White base · high contrast", "ja":"ホワイトベース · 高コントラスト", "ko":"화이트 베이스 · 고대비" },
  "set.highContrast":     { "zh-TW":"高對比模式", "en":"High-contrast mode", "ja":"ハイコントラスト", "ko":"고대비 모드" },
  "set.highContrastDesc": { "zh-TW":"純黑底＋高彩文字，視力弱者用。", "en":"Pure black background with vivid text, for low vision.", "ja":"純黒背景＋高彩度文字、弱視向け。", "ko":"순흑 배경＋고채도 글자, 약시용." },
  "sos.help":        { "zh-TW":"🆘 求救", "en":"🆘 Help", "ja":"🆘 助けて", "ko":"🆘 도움" },
  "sos.confirmTitle":{ "zh-TW":"要通知家人嗎？", "en":"Contact your family?", "ja":"ご家族に連絡しますか？", "ko":"가족에게 연락할까요?" },
  "sos.confirmBody": { "zh-TW":"會馬上傳訊息給家人，並開啟視訊通話與求助專線。", "en":"We'll message your family right away and open video call and helplines.", "ja":"すぐにご家族へ連絡し、ビデオ通話と相談窓口を開きます。", "ko":"가족에게 즉시 메시지를 보내고 영상 통화와 상담 전화를 엽니다." },
  "sos.quickTitle": { "zh-TW":"🏥 快速求救（一鍵發聲）", "en":"🏥 Quick help (tap to speak)", "ja":"🏥 緊急ヘルプ（タップで発声）", "ko":"🏥 빠른 도움 (탭하여 발성)" },
  "sos.pain":   { "zh-TW":"😖 我痛", "en":"😖 Pain", "ja":"😖 痛い", "ko":"😖 아파요" },
  "sos.painMsg":{ "zh-TW":"我很痛，請幫幫我。", "en":"I'm in pain, please help me.", "ja":"とても痛いです、助けてください。", "ko":"너무 아파요, 도와주세요." },
  "sos.water":   { "zh-TW":"💧 喝水", "en":"💧 Water", "ja":"💧 水", "ko":"💧 물" },
  "sos.waterMsg":{ "zh-TW":"我想要喝水。", "en":"I want to drink water.", "ja":"水が飲みたいです。", "ko":"물을 마시고 싶어요." },
  "sos.toilet":   { "zh-TW":"🚻 廁所", "en":"🚻 Toilet", "ja":"🚻 トイレ", "ko":"🚻 화장실" },
  "sos.toiletMsg":{ "zh-TW":"我想上廁所，請帶我去。", "en":"I need the toilet, please take me.", "ja":"トイレに行きたいです、連れて行ってください。", "ko":"화장실에 가고 싶어요, 데려다 주세요." },
  "rehab.bank":            { "zh-TW":"臨床常用題庫（點一下開始練）", "en":"Clinical bank (tap to practice)", "ja":"臨床問題集（タップで練習）", "ko":"임상 문제집 (탭하여 연습)" },
  "rehab.bankNouns":       { "zh-TW":"字詞（名詞）", "en":"Words (nouns)", "ja":"単語（名詞）", "ko":"단어 (명사)" },
  "rehab.bankVerbs":       { "zh-TW":"字詞（動作）", "en":"Words (verbs)", "ja":"単語（動作）", "ko":"단어 (동작)" },
  "rehab.bankShort":       { "zh-TW":"短句", "en":"Short sentences", "ja":"短い文", "ko":"짧은 문장" },
  "rehab.bankSituational": { "zh-TW":"情境句", "en":"Situational", "ja":"場面の文", "ko":"상황 문장" },
  "report.behavior":  { "zh-TW":"🧭 行為數據（治療師評估用，全期累計）", "en":"🧭 Behavior data (for therapists, all-time)", "ja":"🧭 行動データ（療法士評価用・通算）", "ko":"🧭 행동 데이터 (치료사 평가용, 전체 누적)" },
  "report.bmReaction":{ "zh-TW":"⏱ 反應", "en":"⏱ Reaction", "ja":"⏱ 反応", "ko":"⏱ 반응" },
  "report.bmPick":    { "zh-TW":"🎯 選句", "en":"🎯 Pick rate", "ja":"🎯 文選択", "ko":"🎯 문장 선택" },
  "report.bmEdit":    { "zh-TW":"✏️ 修改", "en":"✏️ Edits", "ja":"✏️ 修正", "ko":"✏️ 수정" },
  "report.bmCard":    { "zh-TW":"🖼 圖卡", "en":"🖼 Cards", "ja":"🖼 カード", "ko":"🖼 카드" },
  "report.bmNote":    { "zh-TW":"反應＝開 App 到第一次發聲的平均耗時 · 選句＝AI 第一候選被採用率 · 修改＝退回／刪卡累計 · 圖卡＝圖卡輸入佔總輸入比例", "en":"Reaction = avg time from open to first speech · Pick = AI top-candidate adoption · Edits = undo/delete total · Cards = card-input share", "ja":"反応＝起動から初発声までの平均 · 文選択＝AI第一候補の採用率 · 修正＝取消/削除の累計 · カード＝カード入力の割合", "ko":"반응＝실행~첫 발성 평균 · 문장 선택＝AI 1순위 채택률 · 수정＝취소/삭제 누적 · 카드＝카드 입력 비율" },
  "report.pdfTitle":  { "zh-TW":"語織者 VoiceWeaver 成績單", "en":"VoiceWeaver report", "ja":"VoiceWeaver（語織者）レポート", "ko":"VoiceWeaver（語織者）리포트" },
  "crisis.title":     { "zh-TW":"我們在這裡陪你", "en":"We're here with you", "ja":"私たちがそばにいます", "ko":"우리가 곁에 있어요" },
  "crisis.contacting":{ "zh-TW":"正在聯繫家人…", "en":"Contacting family…", "ja":"家族に連絡中…", "ko":"가족에게 연락 중…" },
  "crisis.notified":  { "zh-TW":"已通知家人，請稍等。你並不孤單。", "en":"Family has been notified. Please wait — you're not alone.", "ja":"家族に通知しました。少しお待ちください。あなたは一人じゃない。", "ko":"가족에게 알렸어요. 잠시만요 — 혼자가 아니에요." },
  "crisis.sendFail":  { "zh-TW":"通報傳送失敗，請改撥下方專線", "en":"Alert failed to send — please call a hotline below", "ja":"通報の送信に失敗しました。下の専用ダイヤルへ", "ko":"알림 전송 실패 — 아래 전화로 연락하세요" },
  "crisis.sysNotified":  { "zh-TW":"已通知家人，請稍等。你並不孤單，我們一起慢慢呼吸。", "en":"Family notified. Please wait — you're not alone. Let's breathe together.", "ja":"家族に通知しました。少しお待ちを。一緒にゆっくり呼吸しましょう。", "ko":"가족에게 알렸어요. 잠시만요. 함께 천천히 숨 쉬어요." },
  "crisis.sysVideoHint": { "zh-TW":"可點下方「開始即時視訊通話」與家人面對面。", "en":"Tap \"Start a live video call\" below to see your family face to face.", "ja":"下の「ビデオ通話を開始」で家族と顔を合わせられます。", "ko":"아래 '영상 통화 시작'으로 가족과 얼굴을 보며 대화할 수 있어요." },
  "crisis.alertMsg":  { "zh-TW":"我現在需要協助，請聯絡我（語織者緊急通報）。", "en":"I need help right now, please contact me (VoiceWeaver alert).", "ja":"今すぐ助けが必要です、連絡してください（VoiceWeaver 通報）。", "ko":"지금 도움이 필요해요, 연락해 주세요 (VoiceWeaver 알림)." },
  "crisis.video":     { "zh-TW":"開始即時視訊通話", "en":"Start a live video call", "ja":"ビデオ通話を開始", "ko":"영상 통화 시작" },
  "crisis.call":      { "zh-TW":"改用電話打給家人", "en":"Call family by phone instead", "ja":"電話で家族にかける", "ko":"전화로 가족에게 걸기" },
  "crisis.noPhone":   { "zh-TW":"尚未設定家人電話（設定頁）", "en":"No family phone set (Settings)", "ja":"家族の電話が未設定（設定）", "ko":"가족 전화 미설정 (설정)" },
  "crisis.quick":     { "zh-TW":"想對家人說（點一下傳出）", "en":"Say to family (tap to send)", "ja":"家族に伝える（タップで送信）", "ko":"가족에게 (탭하여 전송)" },
  "crisis.q1": { "zh-TW":"我需要陪伴", "en":"I need company", "ja":"そばにいてほしい", "ko":"곁에 있어줘" },
  "crisis.q2": { "zh-TW":"我很難過", "en":"I'm very sad", "ja":"とても悲しい", "ko":"너무 슬퍼요" },
  "crisis.q3": { "zh-TW":"我想聽你說話", "en":"I want to hear your voice", "ja":"あなたの声が聞きたい", "ko":"당신 목소리가 듣고 싶어요" },
  "crisis.q4": { "zh-TW":"我會撐住", "en":"I'll hold on", "ja":"がんばって耐える", "ko":"버틸게요" },
  "crisis.q5": { "zh-TW":"請打給我", "en":"Please call me", "ja":"電話してください", "ko":"전화해 주세요" },
  "crisis.inhale":  { "zh-TW":"吸氣…", "en":"Breathe in…", "ja":"吸って…", "ko":"들이쉬고…" },
  "crisis.exhale":  { "zh-TW":"吐氣…", "en":"Breathe out…", "ja":"吐いて…", "ko":"내쉬고…" },
  // 撥號鍵的用途標籤。號碼不寫在這裡——按鈕文字是「號碼 空格 用途」，
  // 號碼由 hotlines.js 依所在國家決定（988/911、1925/119…）。
  "crisis.purposeCrisis":    { "zh-TW":"安心專線", "en":"Crisis line", "ja":"相談ダイヤル", "ko":"상담 전화" },
  "crisis.purposeEmergency": { "zh-TW":"緊急", "en":"Emergency", "ja":"緊急", "ko":"긴급" },
  "crisis.privacy": { "zh-TW":"畫面與聲音僅安全傳給家人，不會公開。", "en":"Screen and audio are sent privately to family only.", "ja":"画面と音声は家族にのみ安全に送信されます。", "ko":"화면과 소리는 가족에게만 안전하게 전송됩니다." },
  "crisis.lockedNote": { "zh-TW":"🔒 為了你的安全，這個畫面需要家人確認後才能關閉（家人在訊息輸入 /end 即可結束）", "en":"🔒 For your safety, only your family can close this screen (they send /end in the chat).", "ja":"🔒 安全のため、この画面は家族が確認するまで閉じられません（家族がメッセージに /end と入力すると終了）。", "ko":"🔒 안전을 위해 이 화면은 가족이 확인해야 닫힙니다 (가족이 메시지에 /end 입력)." },
  "crisis.chipVideo": { "zh-TW":"📹 視訊連結已傳家人", "en":"📹 Video link sent to family", "ja":"📹 ビデオリンクを家族に送信", "ko":"📹 영상 링크를 가족에게 전송" },
  "crisis.chipPhoto": { "zh-TW":"📸 畫面已傳家人", "en":"📸 Photos sent to family", "ja":"📸 画像を家族に送信", "ko":"📸 사진을 가족에게 전송" },
  "crisis.voice":   { "zh-TW":"🎤 傳語音訊息給家人", "en":"🎤 Send a voice message to family", "ja":"🎤 家族に音声メッセージを送る", "ko":"🎤 가족에게 음성 메시지 보내기" },
  "crisis.recording": { "zh-TW":"錄音中…（約 6 秒後自動傳出）", "en":"Recording… (sends automatically after ~6s)", "ja":"録音中…（約6秒後に自動送信）", "ko":"녹음 중… (약 6초 후 자동 전송)" },
  "crisis.voiceCaption": { "zh-TW":"🎙 使用者的語音訊息", "en":"🎙 Voice message from the user", "ja":"🎙 利用者からの音声メッセージ", "ko":"🎙 사용자의 음성 메시지" },
  "crisis.capBack":  { "zh-TW":"🏠 使用者周遭環境", "en":"🏠 The user's surroundings", "ja":"🏠 利用者の周囲", "ko":"🏠 사용자 주변 환경" },
  "crisis.capFront": { "zh-TW":"🤳 使用者目前畫面", "en":"🤳 The user right now", "ja":"🤳 利用者の現在の様子", "ko":"🤳 사용자의 현재 모습" },
  "crisis.capBackAgain":  { "zh-TW":"🏠 使用者周遭環境（再拍）", "en":"🏠 The user's surroundings (re-taken)", "ja":"🏠 利用者の周囲（再撮影）", "ko":"🏠 사용자 주변 환경 (다시 촬영)" },
  "crisis.capFrontAgain": { "zh-TW":"🤳 使用者目前畫面（再拍）", "en":"🤳 The user right now (re-taken)", "ja":"🤳 利用者の現在の様子（再撮影）", "ko":"🤳 사용자의 현재 모습 (다시 촬영)" },
  "crisis.familyHelp": { "zh-TW":"家人可用指令（直接回覆本對話）：\n/call　強制使用者加入視訊\n/camera　請使用者再拍一次現場\n/end　結束對話（使用者無法自行關閉）\n其他文字會直接顯示給使用者看。", "en":"Commands for family (just reply in this chat):\n/call — pull the user into the video call\n/camera — ask for a fresh photo of the scene\n/end — end the session (the user cannot close it alone)\nAnything else you type is shown to the user.", "ja":"家族が使えるコマンド（このチャットに返信）：\n/call　利用者をビデオ通話に参加させる\n/camera　現場をもう一度撮影させる\n/end　対話を終了（利用者は自分で閉じられません）\nそれ以外の文章はそのまま利用者に表示されます。", "ko":"가족이 쓸 수 있는 명령 (이 대화에 답장):\n/call — 사용자를 영상 통화에 참여시키기\n/camera — 현장을 다시 촬영하도록 요청\n/end — 대화 종료 (사용자는 혼자 닫을 수 없음)\n그 밖의 문장은 사용자에게 그대로 표시됩니다." },
  "crisis.familyHere": { "zh-TW":"家人正在陪你 💙", "en":"Your family is here with you 💙", "ja":"家族がそばにいます 💙", "ko":"가족이 함께 있어요 💙" },
  "crisis.familyCallAck": { "zh-TW":"✅ 已要求使用者加入視訊。", "en":"✅ The user has been asked to join the call.", "ja":"✅ 利用者にビデオ通話への参加を求めました。", "ko":"✅ 사용자에게 영상 통화 참여를 요청했습니다." },
  "crisis.familyEndAck": { "zh-TW":"🟢 對話已結束。", "en":"🟢 Session ended.", "ja":"🟢 対話を終了しました。", "ko":"🟢 대화가 종료되었습니다." },
  "crisis.sysPhotoSent":  { "zh-TW":"已把現場前後鏡頭畫面傳給家人。", "en":"Sent your family photos from both cameras.", "ja":"前後カメラの画像を家族に送りました。", "ko":"전후면 카메라 사진을 가족에게 보냈어요." },
  "crisis.sysPhotoAgain": { "zh-TW":"已再次把現場畫面傳給家人。", "en":"Sent your family fresh photos of the scene.", "ja":"現場の画像をもう一度家族に送りました。", "ko":"현장 사진을 다시 가족에게 보냈어요." },
  "crisis.sysPhotoFail":  { "zh-TW":"再次拍攝失敗（請確認相機權限）。", "en":"Couldn't take the photo (check camera permission).", "ja":"再撮影に失敗しました（カメラの許可を確認）。", "ko":"다시 촬영하지 못했어요 (카메라 권한 확인)." },
  "crisis.sysFamilyCall":   { "zh-TW":"家人發起視訊通話，正在自動加入…", "en":"Your family started a video call — joining…", "ja":"家族がビデオ通話を開始しました。参加しています…", "ko":"가족이 영상 통화를 시작했어요. 참여 중…" },
  "crisis.sysFamilyCamera": { "zh-TW":"家人要求再次拍攝現場，拍攝中…", "en":"Your family asked for a new photo — taking it…", "ja":"家族が現場の再撮影を求めています。撮影中…", "ko":"가족이 현장 재촬영을 요청했어요. 촬영 중…" },
  "crisis.sysFamilyEnd":    { "zh-TW":"家人已結束對話，好好照顧自己 💙", "en":"Your family ended the session. Take good care of yourself 💙", "ja":"家族が対話を終了しました。どうかご自愛ください 💙", "ko":"가족이 대화를 종료했어요. 잘 챙기세요 💙" },
  "crisis.sysUnknownCmd":   { "zh-TW":"（未知指令：%s）可用 /call /camera /end", "en":"(Unknown command: %s) Try /call /camera /end", "ja":"（不明なコマンド：%s）使えるのは /call /camera /end", "ko":"(알 수 없는 명령: %s) /call /camera /end 사용 가능" },
  "crisis.sysNoMic":        { "zh-TW":"（無法錄音，請確認麥克風權限）", "en":"(Can't record — check microphone permission)", "ja":"（録音できません。マイクの許可を確認）", "ko":"(녹음할 수 없어요. 마이크 권한 확인)" },
  "crisis.sysVoiceSent":    { "zh-TW":"🎤 已傳一段語音給家人", "en":"🎤 Voice message sent to your family", "ja":"🎤 音声メッセージを家族に送りました", "ko":"🎤 음성 메시지를 가족에게 보냈어요" },
  "crisis.sysVoiceTooShort":{ "zh-TW":"語音太短，未送出。", "en":"That was too short — nothing was sent.", "ja":"音声が短すぎるため送信しませんでした。", "ko":"음성이 너무 짧아 보내지 않았어요." },
  "crisis.sysVoiceFail":    { "zh-TW":"語音沒送出去，請再試一次。", "en":"The voice message didn't go through — please try again.", "ja":"音声を送信できませんでした。もう一度お試しください。", "ko":"음성을 보내지 못했어요. 다시 시도해 주세요." },
  "set.familyPhone":{ "zh-TW":"家人電話（危機時直撥）", "en":"Family phone (crisis call)", "ja":"家族の電話（危機時通話）", "ko":"가족 전화 (위기 통화)" },
  "story.title":  { "zh-TW":"▌ 圖片說故事", "en":"▌ Tell a story from pictures", "ja":"▌ 絵で物語を話す", "ko":"▌ 그림으로 이야기하기" },
  "story.ask":    { "zh-TW":"請看圖說一段故事：「{title}」", "en":"Look and tell a story: \"{title}\"", "ja":"絵を見て物語を：「{title}」", "ko":"그림 보고 이야기: \"{title}\"" },
  "story.shuffle":{ "zh-TW":"換一組", "en":"Shuffle", "ja":"別の組", "ko":"다른 세트" },
  "story.ph":     { "zh-TW":"用文字或語音說出這個故事…", "en":"Tell the story by text or voice…", "ja":"文字か音声で物語を…", "ko":"텍스트나 음성으로 이야기를…" },
  "story.mic":    { "zh-TW":"🎤 語音輸入", "en":"🎤 Voice", "ja":"🎤 音声入力", "ko":"🎤 음성 입력" },
  "story.review": { "zh-TW":"請 AI 評論", "en":"Ask AI to review", "ja":"AI に講評を頼む", "ko":"AI 평가 요청" },
  "story.reviewing":{ "zh-TW":"AI 評論中…", "en":"AI reviewing…", "ja":"AI 講評中…", "ko":"AI 평가 중…" },
  "story.teacher":{ "zh-TW":"AI 老師", "en":"AI teacher", "ja":"AI 先生", "ko":"AI 선생님" },
  "story.score":  { "zh-TW":"本次評分：{n} / 100", "en":"Score: {n} / 100", "ja":"今回の評価：{n} / 100", "ko":"점수: {n} / 100" },
  "story.needText":{ "zh-TW":"請先說出或輸入你的故事", "en":"Tell or type your story first", "ja":"先に物語を話すか入力してください", "ko":"먼저 이야기를 말하거나 입력하세요" },
  "story.great":  { "zh-TW":"太棒了！您把這個故事完整說出來了，繼續保持 💪", "en":"Great! You told the whole story — keep it up 💪", "ja":"素晴らしい！物語を最後まで話せました、その調子 💪", "ko":"훌륭해요! 이야기를 끝까지 말했어요, 계속 💪" },
  "story.ok":     { "zh-TW":"說得不錯！下次可以再多提到「{kw}」等關鍵字 🌱", "en":"Not bad! Next time, try keywords like \"{kw}\" 🌱", "ja":"いいね！次は「{kw}」などのキーワードも 🌱", "ko":"좋아요! 다음엔 \"{kw}\" 같은 키워드도 🌱" },
  "story.tryAgain":{ "zh-TW":"您願意開口練習就很棒了，再試一次，慢慢來 🌿", "en":"Just practicing speaking is great — try again, take your time 🌿", "ja":"話す練習をするだけで立派です、もう一度ゆっくり 🌿", "ko":"말하는 연습만으로도 훌륭해요, 천천히 다시 🌿" },
  "set.headControl":     { "zh-TW":"鼻子頭控", "en":"Nose head-control", "ja":"鼻ヘッドコントロール", "ko":"코 헤드 컨트롤" },
  "set.headControlDesc": { "zh-TW":"前鏡頭追鼻尖，轉頭移動游標，停在按鈕上約一秒自動點擊。", "en":"The front camera tracks your nose; turn your head to move the cursor and dwell ~1s on a button to click.", "ja":"フロントカメラで鼻先を追跡。首を向けてカーソルを動かし、ボタン上で約1秒留めると自動クリック。", "ko":"전면 카메라로 코끝을 추적. 고개를 돌려 커서를 움직이고 버튼 위에 약 1초 머무르면 자동 클릭." },
  "set.headSens":     { "zh-TW":"鼻控靈敏度", "en":"Nose-control sensitivity", "ja":"鼻コントロール感度", "ko":"코 제어 민감도" },
  "set.headRecenter": { "zh-TW":"重新置中（頭部歸零）", "en":"Recenter (reset head)", "ja":"再センタリング（頭部リセット）", "ko":"다시 중앙 정렬 (머리 초기화)" },
  "head.loading":   { "zh-TW":"載入臉部追蹤模型…", "en":"Loading face-tracking model…", "ja":"顔追跡モデルを読み込み中…", "ko":"얼굴 추적 모델 불러오는 중…" },
  "head.tracking":  { "zh-TW":"追蹤中：轉頭移動游標，停留即選取", "en":"Tracking: turn your head to move the cursor, dwell to select", "ja":"追跡中：首を向けてカーソル移動、留めると選択", "ko":"추적 중: 고개를 돌려 커서 이동, 머무르면 선택" },
  "head.recentered":{ "zh-TW":"已重新置中：保持自然姿勢即可", "en":"Recentered — just keep a natural posture", "ja":"再センタリング完了：自然な姿勢のままで", "ko":"중앙 정렬 완료 — 자연스러운 자세를 유지하세요" },
  "head.needsHttps":{ "zh-TW":"需要 HTTPS 才能開啟相機", "en":"Camera needs HTTPS", "ja":"カメラには HTTPS が必要です", "ko":"카메라는 HTTPS가 필요합니다" },
  "head.loadFail":  { "zh-TW":"臉部追蹤模型載入失敗", "en":"Failed to load the face-tracking model", "ja":"顔追跡モデルの読み込みに失敗", "ko":"얼굴 추적 모델 불러오기 실패" },
  "head.initFail":  { "zh-TW":"無法啟動頭控：", "en":"Can't start head control: ", "ja":"ヘッドコントロールを開始できません：", "ko":"헤드 컨트롤을 시작할 수 없습니다: " },
  "btn.audioDirect":  { "zh-TW":"🗣 直接說給 AI 聽", "en":"🗣 Speak straight to AI", "ja":"🗣 AI に直接話す", "ko":"🗣 AI에게 바로 말하기" },
  "btn.audioStop":    { "zh-TW":"⏹ 說完了，請 AI 聽", "en":"⏹ Done — let AI listen", "ja":"⏹ 話し終えた、AI に聞かせる", "ko":"⏹ 다 말했어요, AI에게" },
  "audio.recording":  { "zh-TW":"正在錄音…說完按上面的按鈕。咬字不清楚也沒關係，AI 會直接聽你的聲音判斷意思。", "en":"Recording… tap the button above when done. Unclear speech is fine — AI listens to your voice and infers the meaning.", "ja":"録音中…終わったら上のボタンを。発音が不明瞭でも大丈夫、AI が声から意味を判断します。", "ko":"녹음 중… 끝나면 위 버튼을 누르세요. 발음이 불분명해도 괜찮아요, AI가 목소리로 의미를 판단합니다." },
  "audio.thinking":   { "zh-TW":"AI 正在聽…", "en":"AI is listening…", "ja":"AI が聞いています…", "ko":"AI가 듣고 있어요…" },
  "audio.tooShort":   { "zh-TW":"錄得太短了，再說一次", "en":"That was too short — try again", "ja":"短すぎます、もう一度", "ko":"너무 짧아요, 다시 말해주세요" },
  "audio.noResult":   { "zh-TW":"AI 沒聽出內容，再試一次", "en":"AI couldn't make it out — try again", "ja":"AI が聞き取れませんでした、もう一度", "ko":"AI가 알아듣지 못했어요, 다시 시도" },
  // prompt. 開頭＝這不是 UI 文字，是要嵌進「中文 prompt」裡的語言名稱，
  // 所以值本來就該是中文（英文介面時 → 「輸出一句…的英文」）。
  // 用這個前綴標示，翻譯檢查才不會每次都把它當成漏翻。同 llm.js 的 LANG_NAME。
  "prompt.outputLangName": { "zh-TW":"繁體中文", "en":"英文", "ja":"日文", "ko":"韓文" },
  "audio.needMic":    { "zh-TW":"需要麥克風權限才能錄音", "en":"Microphone permission is needed", "ja":"録音にはマイク権限が必要です", "ko":"녹음하려면 마이크 권한이 필요합니다" },
  "err.noNativeAudio":{ "zh-TW":"需要 Gemini 金鑰才能讓 AI 直接聽語音（設定頁）", "en":"A Gemini key is needed for AI to listen directly (Settings)", "ja":"AI が直接聞くには Gemini キーが必要（設定）", "ko":"AI가 직접 들으려면 Gemini 키 필요 (설정)" },
  "btn.cancel":  { "zh-TW":"取消", "en":"Cancel", "ja":"キャンセル", "ko":"취소" },
  "aac.feed":      { "zh-TW":"常用", "en":"For you", "ja":"よく使う", "ko":"자주 사용" },
  "aac.search":    { "zh-TW":"搜尋圖卡", "en":"Search cards", "ja":"カードを検索", "ko":"카드 검색" },
  "aac.noMatch":   { "zh-TW":"沒有符合的圖卡", "en":"No matching cards", "ja":"一致するカードなし", "ko":"일치하는 카드 없음" },
  "aac.searchHint":{ "zh-TW":"嘗試調整搜尋條件或選擇其他分類", "en":"Try different search terms or another category", "ja":"検索条件を変えるか別のカテゴリを選んでください", "ko":"검색어를 바꾸거나 다른 분류를 선택해 보세요" },
  "aac.customAmount":  { "zh-TW":"自訂金額", "en":"Custom amount", "ja":"金額を入力", "ko":"금액 입력" },
  "aac.amountLabel":   { "zh-TW":"金額", "en":"Amount", "ja":"金額", "ko":"금액" },
  "aac.currencyLabel": { "zh-TW":"幣別", "en":"Currency", "ja":"通貨", "ko":"통화" },
  "aac.amountAdd":     { "zh-TW":"加入句子", "en":"Add to sentence", "ja":"文に追加", "ko":"문장에 추가" },
  "cur.NTD": { "zh-TW":"新台幣", "en":"New Taiwan Dollar", "ja":"新台湾ドル", "ko":"신 타이완 달러" },
  "cur.USD": { "zh-TW":"美元", "en":"US Dollar", "ja":"米ドル", "ko":"미국 달러" },
  "cur.JPY": { "zh-TW":"日圓", "en":"Japanese Yen", "ja":"日本円", "ko":"일본 엔" },
  "cur.KRW": { "zh-TW":"韓圜", "en":"Korean Won", "ja":"韓国ウォン", "ko":"한국 원" },
  "cur.CNY": { "zh-TW":"人民幣", "en":"Chinese Yuan", "ja":"人民元", "ko":"중국 위안" },
  "cur.EUR": { "zh-TW":"歐元", "en":"Euro", "ja":"ユーロ", "ko":"유로" },
  // ── 意圖確認大圖卡（組句後先確認再朗讀）──
  "confirm.title":  { "zh-TW":"是這個意思嗎？", "en":"Is this what you mean?", "ja":"この意味で合ってる？", "ko":"이 뜻이 맞나요?" },
  "confirm.yes":    { "zh-TW":"對，朗讀", "en":"Yes, speak", "ja":"はい、読み上げ", "ko":"네, 읽기" },
  "confirm.no":     { "zh-TW":"不對", "en":"Wrong", "ja":"違う", "ko":"아니요" },
  "confirm.medical":{ "zh-TW":"醫療相關內容，請確認", "en":"Medical content — please confirm", "ja":"医療関連の内容、確認してください", "ko":"의료 관련 내용, 확인하세요" },
  "confirm.reject": { "zh-TW":"已連續 {n} 次選錯，再 {m} 次將呼叫家屬", "en":"{n} wrong picks in a row; {m} more will call family", "ja":"連続{n}回の誤選択、あと{m}回で家族に連絡", "ko":"연속 {n}회 오선택, {m}회 더면 가족 호출" },
  "confirm.alertTitle": { "zh-TW":"連續 3 次選錯", "en":"3 wrong picks in a row", "ja":"3回連続で誤選択", "ko":"연속 3회 오선택" },
  "confirm.alertBody":  { "zh-TW":"為了安全，建議聯絡家人。要開啟訊息求助嗎？", "en":"For safety, we suggest contacting family. Send a help message?", "ja":"安全のためご家族へ連絡をお勧めします。ヘルプを送信しますか？", "ko":"안전을 위해 가족에게 연락하시기 바랍니다. 도움을 요청할까요?" },
  // ── 使用模式（三段，對齊 App 的 SeverityMode）──
  "sev.mild":     { "zh-TW":"輕度", "en":"Mild", "ja":"軽度", "ko":"경도" },
  "sev.mildDesc": { "zh-TW":"鍵盤打字為主，完整功能", "en":"Mostly keyboard typing, full features", "ja":"キーボード入力中心、全機能", "ko":"키보드 입력 위주, 전체 기능" },
  "sev.moderate": { "zh-TW":"中度", "en":"Moderate", "ja":"中等度", "ko":"중등도" },
  "sev.moderateDesc": { "zh-TW":"超大圖卡預設展開，隱藏複雜設定", "en":"Extra-large cards expanded by default; complex settings hidden", "ja":"特大カードを既定で展開、複雑な設定は非表示", "ko":"특대 카드 기본 펼침, 복잡한 설정 숨김" },
  "sev.severe":   { "zh-TW":"重度", "en":"Severe", "ja":"重度", "ko":"중증" },
  "sev.severeDesc": { "zh-TW":"全螢幕識字卡逐張掃描 + 特大字體", "en":"Full-screen flashcards scanned one by one + extra-large text", "ja":"全画面カードを1枚ずつスキャン＋特大文字", "ko":"전체 화면 카드 한 장씩 스캔 + 특대 글자" },
  // ── 情境前綴 / 求助 / 自訂卡分類 ──
  "ctx.saw":      { "zh-TW":"看到：", "en":"Seen: ", "ja":"見えるもの：", "ko":"보이는 것: " },
  "ctx.loc":      { "zh-TW":"地點：", "en":"Place: ", "ja":"場所：", "ko":"장소: " },
  "sos.prefix":   { "zh-TW":"🆘 語織者求助：", "en":"🆘 VoiceWeaver help request: ", "ja":"🆘 VoiceWeaver（語織者）救援要請：", "ko":"🆘 VoiceWeaver（語織者）도움 요청: " },
  "sos.noLoc":    { "zh-TW":"\n📍 位置未知", "en":"\n📍 Location unknown", "ja":"\n📍 位置不明", "ko":"\n📍 위치 불명" },
  "cc.myCards":   { "zh-TW":"📷 我的", "en":"📷 Mine", "ja":"📷 わたしの", "ko":"📷 내 카드" },
  "lib.langOther":{ "zh-TW":"🌐 其他", "en":"🌐 Other", "ja":"🌐 その他", "ko":"🌐 기타" },
  // ── 地點反查退回值 ──
  "loc.nearby":   { "zh-TW":"附近", "en":"Nearby", "ja":"付近", "ko":"근처" },
  "loc.position": { "zh-TW":"位置", "en":"Position", "ja":"位置", "ko":"위치" },
  // ── 成績單匯出／Telegram ──
  "report.csvHeader": { "zh-TW":"時間,場景,目標句,分數", "en":"Time,Place,Target,Score", "ja":"日時,場面,目標文,スコア", "ko":"시간,장소,목표 문장,점수" },
  "report.csvName":   { "zh-TW":"語織者_成績報告.csv", "en":"VoiceWeaver_report.csv", "ja":"VoiceWeaver_レポート.csv", "ko":"VoiceWeaver_리포트.csv" },
  "report.tgTitle":   { "zh-TW":"📊 語織者成績單 · {label}", "en":"📊 VoiceWeaver report · {label}", "ja":"📊 VoiceWeaver（語織者）レポート · {label}", "ko":"📊 VoiceWeaver（語織者）리포트 · {label}" },
  "report.tgSessions":{ "zh-TW":"🎯 練習次數：{v}", "en":"🎯 Sessions: {v}", "ja":"🎯 練習回数：{v}", "ko":"🎯 연습 횟수: {v}" },
  "report.tgAvg":     { "zh-TW":"📈 平均分數：{v} / 100", "en":"📈 Average score: {v} / 100", "ja":"📈 平均点：{v} / 100", "ko":"📈 평균 점수: {v} / 100" },
  "report.tgPositive":{ "zh-TW":"💖 正向情緒字眼：{v} 次", "en":"💖 Positive words: {v}", "ja":"💖 前向きな言葉：{v} 回", "ko":"💖 긍정 표현: {v}회" },
  "report.tgFrom":    { "zh-TW":"（由網頁版傳送）", "en":"(sent from the web version)", "ja":"（ウェブ版から送信）", "ko":"(웹 버전에서 전송)" },
  "footer": { "zh-TW":"語織者 VoiceWeaver 網頁輕量版 · 純 API/瀏覽器、無本地運算", "en":"VoiceWeaver web lite · API/browser only, no on-device compute", "ja":"VoiceWeaver（語織者）ウェブ軽量版 · API/ブラウザのみ、端末計算なし", "ko":"VoiceWeaver（語織者）웹 라이트 · API/브라우저 전용, 기기 연산 없음" },
};

const RTL_LANGS = new Set(["ar"]);
const baseOf = (lang) => String(lang || "").split("-")[0];

/** 這個語言是不是右到左書寫（目前只有阿拉伯文）。 */
export function isRtl(lang){ return RTL_LANGS.has(baseOf(lang)); }

function pick(entry, lang, key){
  if(!entry) return null;
  if(entry[lang]) return entry[lang];
  const base = baseOf(lang);
  // 阿拉伯文：先查 i18n-ar.js，查無退回英文（和 App 的 I18n.trIn 一樣先退英文、再退中文）。
  if(base === "ar") return (key && AR[key]) || entry.ar || entry.en || entry["zh-TW"];
  const hit = Object.keys(entry).find(k => k.split("-")[0] === base);
  return hit ? entry[hit] : entry["zh-TW"];
}

// 取單一字串（給 JS 動態文字用）
export function t(key, lang){
  // 認不出語言時退回英文（和 App 的 AppLanguage.En 預設一致）。
  const L = lang || (document.documentElement.getAttribute("data-lang")) || "en";
  return pick(STRINGS[key], L, key) || key;
}

// ── 雙語同步顯示（與 App 1.6.3 的「雙語同步顯示」同一個設計）────────────
// 主語言照原本大小，副語言用小字顯示在下方。只作用在畫面上的介面文字
// （data-i18n 元素與 AAC 圖卡）；t() 的回傳值不變，所以朗讀、Telegram、
// 給 LLM 的提示詞都不受影響。使用者輸入、LLM 產生的句子沒有對照，只顯示一行。
let _secondary = null;

/** 目前的副語言；雙語顯示關閉、或副語言和主語言相同時回 null。 */
export function secondaryLang(){ return _secondary; }

/** 元素的主語言文字（扣掉雙語顯示加上去的副語言小字）。 */
export function primaryText(el){
  if(!el) return "";
  const c = el.cloneNode(true);
  c.querySelectorAll(".bi2").forEach(n => n.remove());
  return c.textContent;
}

/** 做一個副語言小字節點（給動態產生的畫面用）；不需要時回 null。 */
export function bi2Node(text, primary){
  if(!_secondary || !text || text === primary) return null;
  const s = document.createElement("span");
  s.className = "bi2";
  s.setAttribute("lang", _secondary);
  // 外層不設 dir：區塊的對齊跟著主語言走（阿拉伯文介面下中文小字也靠右、卡片內置中）。
  // 文字本身包在設了 dir 的內層，標點才不會被排到錯的那一端。
  const inner = document.createElement("span");
  inner.setAttribute("dir", isRtl(_secondary) ? "rtl" : "ltr");
  inner.textContent = text;
  s.appendChild(inner);
  return s;
}

// 不能塞子元素、或塞了會壞版面的地方：只顯示主語言。
const NO_BI2 = new Set(["OPTION", "TITLE", "TEXTAREA", "INPUT", "SELECT"]);

// 套用到整個 DOM。secondary：雙語顯示的副語言（關閉時傳 null）。
export function applyI18n(lang, secondary = null){
  const L = lang || "en";
  _secondary = secondary && baseOf(secondary) !== baseOf(L) ? secondary : null;
  document.documentElement.setAttribute("data-lang", L);
  document.documentElement.setAttribute("lang", L);
  document.documentElement.setAttribute("dir", isRtl(L) ? "rtl" : "ltr");
  document.documentElement.classList.toggle("bilingual", !!_secondary);
  // 分頁標題也跟著語言走：<title> 不是一般元素，data-i18n 掃不到它。
  const docTitle = pick(STRINGS["app.docTitle"], L, "app.docTitle");
  if(docTitle) document.title = docTitle;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n");
    const v = pick(STRINGS[key], L, key);
    if(v == null) return;
    el.textContent = v;
    if(_secondary && !NO_BI2.has(el.tagName) && !el.closest("select")){
      const n = bi2Node(pick(STRINGS[key], _secondary, key), v);
      if(n) el.appendChild(n);
    }
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{
    const key = el.getAttribute("data-i18n-ph");
    const v = pick(STRINGS[key], L, key);
    if(v != null) el.setAttribute("placeholder", v);
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el=>{
    const key = el.getAttribute("data-i18n-html");
    const v = pick(STRINGS[key], L, key);
    if(v != null) el.innerHTML = v;
  });
}
