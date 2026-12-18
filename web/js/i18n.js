// 網頁介面多語系（繁中／英／日／韓／阿拉伯文）。介面語言＝朗讀語言，由設定頁的「語言」一鍵切換。
// 阿拉伯文譯文另放在 i18n-ar.js（鍵同這裡），查無時退回英文；阿拉伯文介面整頁改成右到左（dir="rtl"）。
// 用法：HTML 元素加 data-i18n="key"（譯 textContent）、data-i18n-ph="key"（譯 placeholder）、
//       data-i18n-html="key"（譯 innerHTML，給含 <code> 的說明用）。

import { AR } from "./i18n-ar.js?v=1.8.1";
import { ID } from "./i18n-id.js?v=1.8.1";
import { VI } from "./i18n-vi.js?v=1.8.1";

export const STRINGS = {
  // 產品名「語織者 VoiceWeaver」。
  // 內部識別名（localStorage 鍵 sml_*）沿用，不影響畫面；更早的舊資料由 migrate.js 搬遷。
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
  "btn.vid":     { "zh-TW":"🎥 錄影辨識", "en":"🎥 Video", "ja":"🎥 動画認識", "ko":"🎥 동영상 인식" },
  "btn.compose": { "zh-TW":"✨ 重組成自然句", "en":"✨ Compose sentence", "ja":"✨ 自然な文に", "ko":"✨ 자연스러운 문장으로" },
  "btn.composing": { "zh-TW":"重組中…", "en":"Composing…", "ja":"再構成中…", "ko":"재구성 중…" },
  "btn.speak":   { "zh-TW":"🔊 朗讀", "en":"🔊 Speak", "ja":"🔊 読み上げ", "ko":"🔊 읽기" },
  "btn.regen":   { "zh-TW":"重組一次", "en":"Redo", "ja":"もう一度", "ko":"다시 구성" },
  // 候選數量不一定是 3（模型講得一致時會塌成 1～2 句），所以不能寫死「三個」。
  "btn.regenerate":{ "zh-TW":"都不對？重新生成", "en":"None of these? Regenerate", "ja":"どれも違う？作り直す", "ko":"모두 아닌가요? 다시 생성" },
  // ── 登入／Drive 授權 ──
  // ── 「Drive 上還沒有語音模型」的實際原因（空清單有四種原因，畫面上長得一樣）──
  "auth.popupBlocked": { "zh-TW":"瀏覽器擋掉了登入視窗，請允許彈出視窗後再試一次", "en":"Your browser blocked the sign-in window. Allow pop-ups and try again.", "ja":"ブラウザがログイン画面をブロックしました。ポップアップを許可してもう一度お試しください。", "ko":"브라우저가 로그인 창을 차단했습니다. 팝업을 허용한 뒤 다시 시도하세요." },
  "auth.network": { "zh-TW":"連不上網路，請檢查連線後再試一次", "en":"No connection. Check your network and try again.", "ja":"ネットワークに接続できません。接続を確認してもう一度お試しください。", "ko":"네트워크에 연결할 수 없습니다. 연결을 확인한 뒤 다시 시도하세요." },
  "auth.badDomain": { "zh-TW":"這個網址還沒加進 Firebase 的授權網域清單", "en":"This domain isn't in the Firebase authorised-domains list yet.", "ja":"このドメインは Firebase の承認済みドメインに登録されていません。", "ko":"이 도메인이 Firebase 승인 도메인 목록에 없습니다." },
  "auth.notEnabled": { "zh-TW":"Firebase 專案還沒開啟 Google 登入", "en":"Google sign-in isn't enabled on this Firebase project.", "ja":"この Firebase プロジェクトで Google ログインが有効になっていません。", "ko":"이 Firebase 프로젝트에서 Google 로그인이 켜져 있지 않습니다." },
  "auth.tooMany": { "zh-TW":"嘗試太多次了，請等一下再試", "en":"Too many attempts. Please wait a moment and try again.", "ja":"試行回数が多すぎます。少し待ってからお試しください。", "ko":"시도가 너무 많습니다. 잠시 후 다시 시도하세요." },
  "auth.generic": { "zh-TW":"登入失敗：", "en":"Sign-in failed: ", "ja":"ログインに失敗しました：", "ko":"로그인에 실패했습니다: " },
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
  "tts.layerCloud": { "zh-TW":"☁️ 雲端語音（上面那份清單）", "en":"☁️ Cloud voice (the list above)", "ja":"☁️ クラウド音声（上の一覧）", "ko":"☁️ 클라우드 음성 (위 목록)" },
  "tts.layerBrowser": { "zh-TW":"🌐 瀏覽器內建語音", "en":"🌐 Browser built-in voice", "ja":"🌐 ブラウザ内蔵の音声", "ko":"🌐 브라우저 내장 음성" },
  "tts.stOn": { "zh-TW":"可用", "en":"ready", "ja":"利用可", "ko":"사용 가능" },
  "tts.stNone": { "zh-TW":"沒設定", "en":"not set up", "ja":"未設定", "ko":"설정 안 됨" },
  "tts.stNo": { "zh-TW":"這個瀏覽器不支援", "en":"not supported here", "ja":"この端末では非対応", "ko":"이 브라우저에서 미지원" },
  "tts.always": { "zh-TW":"永遠的保底", "en":"always-on fallback", "ja":"常時フォールバック", "ko":"항상 대비" },
  "aac.compose":  { "zh-TW":"✨ 組成句子", "en":"✨ Make sentence", "ja":"✨ 文を作る", "ko":"✨ 문장 만들기" },
  "aac.clear":    { "zh-TW":"清空", "en":"Clear", "ja":"クリア", "ko":"지우기" },
  // 設定
  "set.llmTitle": { "zh-TW":"💬 文字供應商（重組／組句）", "en":"💬 Text providers (compose)", "ja":"💬 テキスト提供元（再構成）", "ko":"💬 텍스트 공급자 (재구성)" },
  "set.llmDesc":  { "zh-TW":"可加多個供應商、同一家也能放多把金鑰；使用時自動輪詢＋失敗備援。", "en":"Add multiple providers or multiple keys; auto round-robin with failover.", "ja":"複数の提供元・複数キーを追加可。自動ローテーション＋フェイルオーバー。", "ko":"여러 공급자·여러 키 추가 가능. 자동 순환＋장애 조치." },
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

  "set.theme":    { "zh-TW":"介面主題", "en":"Theme", "ja":"テーマ", "ko":"테마" },
  "theme.auto":   { "zh-TW":"跟隨系統", "en":"System", "ja":"システムに従う", "ko":"시스템 따름" },
  "theme.light":  { "zh-TW":"淺色", "en":"Light", "ja":"ライト", "ko":"라이트" },
  "theme.dark":   { "zh-TW":"深色", "en":"Dark", "ja":"ダーク", "ko":"다크" },
  "set.lang":     { "zh-TW":"語言（介面＋朗讀）", "en":"Language (UI + speech)", "ja":"言語（画面＋読み上げ）", "ko":"언어 (화면＋읽기)" },
  "set.rate":     { "zh-TW":"朗讀語速", "en":"Speech rate", "ja":"読み上げ速度", "ko":"읽기 속도" },
  "set.font":     { "zh-TW":"字體大小", "en":"Font size", "ja":"文字サイズ", "ko":"글자 크기" },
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
  "err.videoRead": { "zh-TW":"讀不到這段影片的畫面，請改用拍照", "en":"Couldn't read frames from this video. Try a photo instead.", "ja":"この動画の画面を読み取れません。写真をお使いください", "ko":"이 동영상의 화면을 읽을 수 없습니다. 사진을 사용해 주세요" },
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
  "set.ttsDesc": { "zh-TW":"比瀏覽器內建語音自然得多。沒有設定、離線或連不上時，會自動退回瀏覽器語音，永遠出得了聲。", "en":"Much more natural than the browser's built-in voice. If it isn't set up, you're offline, or it can't be reached, it falls back to the browser voice — sound always comes out.", "ja":"ブラウザ内蔵音声よりずっと自然です。未設定・オフライン・接続できないときは自動でブラウザ音声に戻るので、必ず音は出ます。", "ko":"브라우저 내장 음성보다 훨씬 자연스럽습니다. 설정이 없거나 오프라인이거나 연결되지 않으면 브라우저 음성으로 자동 전환되므로 소리는 항상 납니다." },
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
  "err.noProviders": { "zh-TW":"尚未新增任何文字供應商（設定頁），也沒有載入本機模型", "en":"No text providers added (Settings) and no on-device model is loaded", "ja":"テキスト提供元が未追加（設定）で、端末内モデルも未読み込み", "ko":"텍스트 공급자 미추가(설정), 기기 내 모델도 로드되지 않음" },
  "err.allProvidersFailed": { "zh-TW":"所有供應商都失敗", "en":"All providers failed", "ja":"すべての提供元が失敗", "ko":"모든 공급자 실패" },
  "err.needGeminiVision": { "zh-TW":"需要 Gemini 金鑰才能用相機辨識（請在設定頁新增一個 Gemini 供應商）", "en":"A Gemini key is needed for camera recognition (add a Gemini provider in Settings)", "ja":"カメラ認識には Gemini キーが必要（設定で Gemini を追加）", "ko":"카메라 인식에 Gemini 키 필요 (설정에서 Gemini 추가)" },
  "err.needTg": { "zh-TW":"需先在設定頁填 Telegram Bot Token 與 Chat ID", "en":"Fill in the Telegram Bot Token and Chat ID in Settings first", "ja":"先に設定で Telegram Bot Token と Chat ID を入力", "ko":"먼저 설정에서 Telegram Bot Token과 Chat ID 입력" },
  "err.noFirebase": { "zh-TW":"尚未設定 Firebase（config.js）", "en":"Firebase isn't configured (config.js)", "ja":"Firebase 未設定（config.js）", "ko":"Firebase 미설정 (config.js)" },
  "user.anon": { "zh-TW":"匿名使用者", "en":"Anonymous user", "ja":"匿名ユーザー", "ko":"익명 사용자" },
  "stt.error": { "zh-TW":"語音輸入錯誤", "en":"Voice input error", "ja":"音声入力エラー", "ko":"음성 입력 오류" },
  // ── 這一輪實機掃出來的：英文介面仍顯示中文的 placeholder ──
  "ph.familyPhone": { "zh-TW":"例 0912345678", "en":"e.g. 0912345678", "ja":"例：09012345678", "ko":"예: 01012345678" },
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
  "story.title":  { "zh-TW":"圖片說故事", "en":"Tell a story from pictures", "ja":"絵で物語を話す", "ko":"그림으로 이야기하기" },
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
  "footer": { "zh-TW":"語織者 VoiceWeaver 網頁版 · 雲端 API／瀏覽器／本機 WebGPU", "en":"VoiceWeaver web · cloud APIs, browser and on-device WebGPU", "ja":"VoiceWeaver（語織者）ウェブ版 · クラウドAPI／ブラウザ／端末内WebGPU", "ko":"VoiceWeaver（語織者）웹 · 클라우드 API/브라우저/기기 내 WebGPU" },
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
  // 印尼文、越南文（1.8.0）：同阿拉伯文的做法，另檔查表；1.8.0 新字串直接寫在列裡（entry.id／entry.vi）。
  if(base === "id") return entry.id || (key && ID[key]) || entry.en || entry["zh-TW"];
  if(base === "vi") return entry.vi || (key && VI[key]) || entry.en || entry["zh-TW"];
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
  // 主語言前面已經有同一個圖示（🔊、🆘…）就不要在小字再重複一次
  const lead = /^[^\p{L}\p{N}]+/u.exec(String(primary || ""))?.[0]?.trim();
  if(lead && text.startsWith(lead)) text = text.slice(lead.length).trim();
  if(!text) return null;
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
  // 動態畫出來的字（問候語、快速求救、設定索引、提示…）沒有 data-i18n，
  // 用反查表補上副語言——和 App 的 Bilingual.secondaryFor 同一個做法。
  _primary = L;
  _revIndex = null;
  document.querySelectorAll(".bi2[data-auto]").forEach(n => n.remove());
  if(_secondary){ decorateTree(document.body); watchDom(); }
}

// ── 反查表：已經翻好的主語言字串 → 副語言字串 ──────────────────────────
// t() 回傳值不變（朗讀、Telegram、提示詞不受影響），只在顯示的最後一步對回副語言。
// 查不到（使用者輸入、LLM 產生的句子、帶參數格式化過的字串）就只顯示一行。
let _primary = "en";
let _revIndex = null;
function revIndex(){
  if(_revIndex) return _revIndex;
  const m = new Map();
  if(_secondary){
    for(const key of Object.keys(STRINGS)){
      const p = pick(STRINGS[key], _primary, key), q = pick(STRINGS[key], _secondary, key);
      if(typeof p !== "string" || typeof q !== "string") continue;
      const k = p.trim();
      // 太短（單一符號）、含 HTML 或還沒填參數的樣板，都不適合拿來比對
      if(k.length < 2 || /[<{]/.test(k) || k === q.trim()) continue;
      if(!m.has(k)) m.set(k, q.trim());
      // 設定索引這類地方會把開頭的圖示拆出去另外畫，所以也收一份去掉圖示的版本
      const lead = /^[^\p{L}\p{N}]+/u.exec(k)?.[0];
      if(lead){
        const k2 = k.slice(lead.length).trim(), q2 = q.trim().replace(/^[^\p{L}\p{N}]+/u, "").trim();
        if(k2.length >= 2 && q2 && k2 !== q2 && !m.has(k2)) m.set(k2, q2);
      }
    }
  }
  return (_revIndex = m);
}

// 這些地方的文字是使用者或 AI 寫的、或是不能塞子元素的控制項：不加副語言。
const SKIP_SEL = ".bi2, [data-no-bi2], [contenteditable], script, style, svg, select, textarea, input, option, title, code, pre";

function decorateText(node){
  const el = node.parentElement;
  if(!el || el.closest(SKIP_SEL)) return;
  const k = node.nodeValue.trim();
  // 已經有一個緊跟著的副語言就不要重複加（重繪、觀察器重入）
  const nx = node.nextSibling;
  if(nx && nx.nodeType === 1 && nx.classList.contains("bi2")){
    if(!nx.hasAttribute("data-auto")) return;          // applyI18n／圖卡自己放的，不動
    nx.remove();                                       // 文字換過了：舊的副語言作廢，重新查
  }
  if(!k) return;
  const q = revIndex().get(k);
  if(!q) return;
  const n = bi2Node(q, k);
  if(!n) return;
  n.setAttribute("data-auto", "");
  el.insertBefore(n, node.nextSibling);
}
function decorateTree(root){
  if(!_secondary || !root) return;
  if(root.nodeType === 3){ decorateText(root); return; }
  if(root.nodeType !== 1 || root.closest?.(SKIP_SEL)) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const list = [];
  for(let n = w.nextNode(); n; n = w.nextNode()) list.push(n);
  list.forEach(decorateText);
}

// 之後才畫出來的畫面（切分頁、彈窗、toast…）也要補：觀察 DOM，同一個畫格內的變動合併處理。
let _mo = null, _pending = new Set(), _raf = 0;
function watchDom(){
  if(_mo || typeof MutationObserver === "undefined") return;
  _mo = new MutationObserver(recs => {
    if(!_secondary) return;
    for(const r of recs){
      if(r.type === "characterData") _pending.add(r.target);
      else r.addedNodes.forEach(n => { if(!(n.nodeType === 1 && n.classList.contains("bi2"))) _pending.add(n); });
    }
    if(!_raf) _raf = requestAnimationFrame(() => {
      _raf = 0;
      const todo = [..._pending]; _pending.clear();
      todo.forEach(n => { if(n.isConnected) decorateTree(n); });
    });
  });
  _mo.observe(document.body, { childList:true, subtree:true, characterData:true });
}

