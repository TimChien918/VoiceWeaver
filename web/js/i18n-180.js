// 1.8.0 新增的介面字串：圖卡分級／每頁張數／點卡就唸、自家照片情境卡、理解練習、7 個新分類。
// 跟 i18n-ui.js 同一個做法：直接併進 STRINGS。這一批一開始就七種語言齊全（含印尼文 id、越南文 vi）。
// 印尼文、越南文、阿拉伯文譯文由 AI 產生，建議請母語者過目。
import { STRINGS } from "./i18n.js?v=1.8.1";

const L = (zh, en, ja, ko, ar, id, vi) => ({ "zh-TW":zh, en, ja, ko, ar, id, vi });

Object.assign(STRINGS, {
  // ── 圖卡工具列 ──
  "aac.tierLabel":   L("分級：", "Level:", "レベル：", "단계:", "المستوى:", "Tingkat:", "Cấp độ:"),
  "aac.tier0":       L("全部", "All", "すべて", "전체", "الكل", "Semua", "Tất cả"),
  "aac.tier1":       L("① 基礎單詞", "① Words", "① 単語", "① 단어", "① كلمات", "① Kata dasar", "① Từ cơ bản"),
  "aac.tier2":       L("② 語言結構", "② Sentences", "② 文の組み立て", "② 문장 구성", "② بناء الجمل", "② Susun kalimat", "② Cấu trúc câu"),
  "aac.tier3":       L("③ 生活溝通", "③ Daily life", "③ 生活の会話", "③ 생활 소통", "③ الحياة اليومية", "③ Kebutuhan sehari-hari", "③ Giao tiếp hằng ngày"),
  "aac.perPageLabel":L("每頁：", "Per page:", "1ページ：", "한 페이지:", "في الصفحة:", "Per halaman:", "Mỗi trang:"),
  "aac.ppAll":       L("全部", "All", "すべて", "전체", "الكل", "Semua", "Tất cả"),
  "aac.pageOf":      L("第 {n} / {m} 頁", "Page {n} of {m}", "{n} / {m} ページ", "{n} / {m} 페이지", "صفحة {n} من {m}", "Halaman {n} dari {m}", "Trang {n} / {m}"),
  "aac.prev":        L("◀ 上一頁", "◀ Previous", "◀ 前へ", "◀ 이전", "◀ السابق", "◀ Sebelumnya", "◀ Trang trước"),
  "aac.next":        L("下一頁 ▶", "Next ▶", "次へ ▶", "다음 ▶", "التالي ▶", "Berikutnya ▶", "Trang sau ▶"),
  "aac.speakTap":    L("🔊 點卡就唸", "🔊 Speak on tap", "🔊 タップで読む", "🔊 누르면 읽기", "🔊 النطق عند اللمس", "🔊 Bacakan saat disentuh", "🔊 Chạm là đọc"),
  "aac.usePhotos":   L("🖼 用我的照片", "🖼 Use my photos", "🖼 自分の写真", "🖼 내 사진 사용", "🖼 استخدم صوري", "🖼 Pakai foto saya", "🖼 Dùng ảnh của tôi"),

  // ── 1.8.0 新分類 ──
  "aac.cat.Body":      L("身體", "Body", "からだ", "몸", "الجسم", "Tubuh", "Cơ thể"),
  "aac.cat.Verbs":     L("基本動作", "Basic actions", "基本の動作", "기본 동작", "أفعال أساسية", "Kata kerja", "Động từ cơ bản"),
  "aac.cat.Starters":  L("句子開頭", "Sentence starters", "文のはじめ", "문장 시작", "بدايات الجمل", "Awal kalimat", "Đầu câu"),
  "aac.cat.Replies":   L("回應", "Replies", "返事", "대답", "الردود", "Jawaban", "Trả lời"),
  "aac.cat.Position":  L("姿勢調整", "Positioning", "姿勢", "자세", "الوضعية", "Atur posisi", "Đổi tư thế"),
  "aac.cat.Care":      L("個人照顧", "Personal care", "身の回り", "개인 위생", "العناية الشخصية", "Perawatan diri", "Vệ sinh cá nhân"),
  "aac.cat.Social":    L("社交", "Social", "あいさつ", "인사·교류", "اجتماعي", "Sosial", "Giao tiếp"),

  // ── 自家照片情境卡 ──
  "ps.title":     L("🖼 用自家照片做情境卡", "🖼 Make cards from your own photos", "🖼 家の写真でカードを作る", "🖼 우리 집 사진으로 카드 만들기", "🖼 بطاقات من صورك الخاصة", "🖼 Kartu dari foto sendiri", "🖼 Làm thẻ bằng ảnh nhà mình"),
  "ps.desc":      L("把內建圖卡換成家裡真實的照片：自己的杯子、那張床、照顧的人。點一張卡換照片，或按「依序拍這一組」一張張拍完整個分類。照片只存在這台裝置。",
                    "Swap the built-in pictures for real photos from home: their own cup, their bed, the person who cares for them. Tap a card to change its photo, or use “Shoot this set in order” to go through a whole category. Photos stay on this device only.",
                    "内蔵の絵を家の本物の写真に替えられます（いつものコップ、ベッド、介護してくれる人）。カードをタップして写真を替えるか、「この組を順番に撮る」で分類ごとに撮れます。写真はこの端末にだけ保存されます。",
                    "기본 그림을 집에서 찍은 실제 사진으로 바꿀 수 있어요(늘 쓰는 컵, 침대, 돌봐 주는 사람). 카드를 눌러 사진을 바꾸거나 '이 묶음 차례로 찍기'로 분류 전체를 찍으세요. 사진은 이 기기에만 저장돼요.",
                    "استبدل الصور المدمجة بصور حقيقية من المنزل: كوبه، سريره، الشخص الذي يعتني به. المس بطاقة لتغيير صورتها، أو استخدم «صوّر هذه المجموعة بالترتيب» لتصوير فئة كاملة. تبقى الصور على هذا الجهاز فقط.",
                    "Ganti gambar bawaan dengan foto asli dari rumah: gelasnya sendiri, tempat tidurnya, orang yang merawatnya. Sentuh kartu untuk mengganti fotonya, atau pakai “Foto set ini berurutan” untuk satu kategori sekaligus. Foto hanya disimpan di perangkat ini.",
                    "Thay hình có sẵn bằng ảnh thật trong nhà: cái ly quen thuộc, chiếc giường, người chăm sóc. Chạm vào thẻ để đổi ảnh, hoặc bấm “Chụp lần lượt cả nhóm” để chụp hết một nhóm. Ảnh chỉ lưu trên thiết bị này."),
  "ps.walkStart": L("📷 依序拍這一組", "📷 Shoot this set in order", "📷 この組を順番に撮る", "📷 이 묶음 차례로 찍기", "📷 صوّر هذه المجموعة بالترتيب", "📷 Foto set ini berurutan", "📷 Chụp lần lượt cả nhóm"),
  "ps.walkShoot": L("📷 拍這張", "📷 Take this one", "📷 これを撮る", "📷 이것 찍기", "📷 صوّر هذه", "📷 Foto yang ini", "📷 Chụp thẻ này"),
  "ps.walkSkip":  L("略過", "Skip", "スキップ", "건너뛰기", "تخطٍّ", "Lewati", "Bỏ qua"),
  "ps.walkStop":  L("結束", "Done", "終わる", "끝내기", "إنهاء", "Selesai", "Xong"),
  "ps.walkStep":  L("第 {n} / {m} 張", "Card {n} of {m}", "{n} / {m} 枚目", "{n} / {m}번째", "البطاقة {n} من {m}", "Kartu {n} dari {m}", "Thẻ {n} / {m}"),
  "ps.remove":    L("換回原本的圖", "Use the original picture", "元の絵に戻す", "원래 그림으로", "استخدم الصورة الأصلية", "Kembalikan gambar asli", "Dùng lại hình gốc"),

  // ── 理解練習 ──
  "comp.title":   L("👂 理解練習", "👂 Understanding practice", "👂 理解の練習", "👂 이해 연습", "👂 تمارين الفهم", "👂 Latihan memahami", "👂 Luyện hiểu"),
  "comp.desc":    L("練「聽懂」和「認字」，也練看圖說出名稱。題目就是圖卡，換過自家照片的卡也會出現。",
                    "Practise understanding what you hear and read, and naming pictures. The questions use the picture cards, including any you have swapped for home photos.",
                    "聞いて分かる・読んで分かる練習と、絵を見て名前を言う練習です。問題は絵カードから出ます（家の写真に替えたカードも出ます）。",
                    "듣고 이해하기, 읽고 이해하기, 그림 보고 이름 말하기를 연습해요. 문제는 그림 카드에서 나와요(집 사진으로 바꾼 카드도 나와요).",
                    "تدرّب على فهم ما تسمعه وتقرؤه، وعلى تسمية الصور. الأسئلة من بطاقات الصور، ومنها البطاقات التي استبدلتها بصور من المنزل.",
                    "Latih memahami yang didengar dan dibaca, juga menyebut nama gambar. Soalnya dari kartu gambar, termasuk kartu yang sudah diganti foto rumah.",
                    "Luyện nghe hiểu, đọc hiểu và gọi tên hình. Câu hỏi lấy từ thẻ hình, kể cả những thẻ đã đổi sang ảnh nhà mình."),
  "comp.mode.listen": L("🔊 聽音選圖", "🔊 Listen & pick", "🔊 聞いて選ぶ", "🔊 듣고 고르기", "🔊 استمع واختر", "🔊 Dengar & pilih", "🔊 Nghe và chọn"),
  "comp.mode.read":   L("👀 看字選圖", "👀 Read & pick", "👀 読んで選ぶ", "👀 읽고 고르기", "👀 اقرأ واختر", "👀 Baca & pilih", "👀 Đọc và chọn"),
  "comp.mode.name":   L("🙈 遮字說說看", "🙈 Name it", "🙈 名前を言う", "🙈 이름 말하기", "🙈 سمِّها", "🙈 Sebutkan namanya", "🙈 Gọi tên"),
  "comp.lv":      L("第 {n} 級", "Level {n}", "レベル {n}", "{n}단계", "المستوى {n}", "Tingkat {n}", "Cấp {n}"),
  "comp.lvHint1": L("單詞，2 選 1", "Words, 1 of 2", "単語・2択", "단어, 2개 중 1개", "كلمات، واحدة من 2", "Kata, pilih 1 dari 2", "Từ, chọn 1 trong 2"),
  "comp.lvHint2": L("單詞，4 選 1", "Words, 1 of 4", "単語・4択", "단어, 4개 중 1개", "كلمات، واحدة من 4", "Kata, pilih 1 dari 4", "Từ, chọn 1 trong 4"),
  "comp.lvHint3": L("單詞，6 選 1，同一類比較難分", "Words, 1 of 6 from the same group (harder)", "単語・6択（同じ仲間なので難しめ）", "단어, 같은 종류 6개 중 1개(어려움)", "كلمات، واحدة من 6 من المجموعة نفسها (أصعب)", "Kata, pilih 1 dari 6 dari kelompok yang sama (lebih sulit)", "Từ, chọn 1 trong 6 cùng nhóm (khó hơn)"),
  "comp.lvHint4": L("生活短句，4 選 1", "Everyday phrases, 1 of 4", "生活の短い文・4択", "생활 문장, 4개 중 1개", "عبارات يومية، واحدة من 4", "Kalimat sehari-hari, pilih 1 dari 4", "Câu hằng ngày, chọn 1 trong 4"),
  "comp.start":   L("▶ 開始（10 題）", "▶ Start (10 questions)", "▶ はじめる（10問）", "▶ 시작(10문제)", "▶ ابدأ (10 أسئلة)", "▶ Mulai (10 soal)", "▶ Bắt đầu (10 câu)"),
  "comp.again":   L("▶ 再練一輪", "▶ Another round", "▶ もう一回", "▶ 한 번 더", "▶ جولة أخرى", "▶ Satu putaran lagi", "▶ Luyện thêm một lượt"),
  "comp.result":  L("這一輪答對 {r} / {n} 題 👏", "You got {r} of {n} this round 👏", "このラウンドは {n} 問中 {r} 問正解 👏", "이번에 {n}문제 중 {r}개 맞혔어요 👏", "أجبت عن {r} من {n} بشكل صحيح 👏", "Benar {r} dari {n} soal 👏", "Lượt này đúng {r} / {n} câu 👏"),
  "comp.progress":L("第 {i} / {n} 題 · 答對 {r}", "Question {i} of {n} · {r} right", "{i} / {n} 問目 · 正解 {r}", "{i} / {n}번 · 정답 {r}", "السؤال {i} من {n} · صحيح {r}", "Soal {i} dari {n} · benar {r}", "Câu {i} / {n} · đúng {r}"),
  "comp.recent":  L("最近成績（只存在這台裝置）", "Recent rounds (this device only)", "最近の成績（この端末のみ）", "최근 결과(이 기기에만 저장)", "الجولات الأخيرة (على هذا الجهاز فقط)", "Hasil terakhir (hanya di perangkat ini)", "Kết quả gần đây (chỉ trên thiết bị này)"),
  "comp.replay":  L("🔊 再聽一次", "🔊 Listen again", "🔊 もう一度聞く", "🔊 다시 듣기", "🔊 استمع مجددًا", "🔊 Dengar lagi", "🔊 Nghe lại"),
  "comp.correct": L("答對了！「{w}」", "Right! “{w}”", "正解！「{w}」", "맞았어요! '{w}'", "صحيح! «{w}»", "Benar! “{w}”", "Đúng rồi! “{w}”"),
  "comp.wrong":   L("答案是「{w}」，我們再記一次", "It's “{w}”. Let's remember it together", "答えは「{w}」。もう一度覚えよう", "정답은 '{w}'예요. 다시 기억해 봐요", "الإجابة «{w}». لنتذكرها معًا", "Jawabannya “{w}”. Kita ingat lagi ya", "Đáp án là “{w}”. Mình nhớ lại nhé"),
  "comp.next":    L("下一題 ▶", "Next ▶", "次の問題 ▶", "다음 문제 ▶", "السؤال التالي ▶", "Soal berikutnya ▶", "Câu tiếp ▶"),
  "comp.quit":    L("結束這一輪", "End this round", "このラウンドを終える", "이번 연습 끝내기", "أنهِ هذه الجولة", "Akhiri putaran ini", "Kết thúc lượt này"),
  "comp.say":     L("🎤 說說看", "🎤 Say it", "🎤 言ってみる", "🎤 말해 보기", "🎤 قلها", "🎤 Coba ucapkan", "🎤 Thử nói"),
  "comp.listening":L("🎤 聽你說…", "🎤 Listening…", "🎤 聞いています…", "🎤 듣는 중…", "🎤 أستمع…", "🎤 Mendengarkan…", "🎤 Đang nghe…"),
  "comp.hint":    L("💡 提示", "💡 Hint", "💡 ヒント", "💡 힌트", "💡 تلميح", "💡 Petunjuk", "💡 Gợi ý"),
  "comp.reveal":  L("👀 看答案", "👀 Show answer", "👀 答えを見る", "👀 정답 보기", "👀 أظهر الإجابة", "👀 Lihat jawaban", "👀 Xem đáp án"),
  "comp.selfOk":  L("✔ 我說對了", "✔ I said it", "✔ 言えた", "✔ 말했어요", "✔ قلتها", "✔ Saya bisa", "✔ Tôi nói được"),
  "comp.selfNo":  L("再練練", "Needs practice", "もう少し", "더 연습할래요", "أحتاج تدريبًا", "Perlu latihan", "Cần luyện thêm"),
  "comp.heardOk": L("說對了！👏", "You said it! 👏", "言えました！👏", "잘 말했어요! 👏", "أحسنت! 👏", "Benar! 👏", "Nói đúng rồi! 👏"),
  "comp.heardNo": L("聽到的是「{w}」，再試一次或看提示", "I heard “{w}”. Try again or use a hint", "「{w}」と聞こえました。もう一度か、ヒントを見て", "'{w}'(으)로 들렸어요. 다시 하거나 힌트를 보세요", "سمعت «{w}». حاول مجددًا أو استخدم التلميح", "Terdengar “{w}”. Coba lagi atau lihat petunjuk", "Nghe được “{w}”. Thử lại hoặc xem gợi ý"),
});
