// AAC 圖卡：資料來自 aacdata.js（卡片由 App 的 AacData.kt 轉出，另補多語詞面），
// 這裡把它轉成畫面要的形狀。
//
// 每張卡帶兩個詞面，用途不同、不可混用：
//   word  = 目前語言的詞面 → 顯示、朗讀、搜尋
//   label = 繁中原文       → 排序演算法的比對基準（概念詞群是中文策劃的，
//                            換成譯文整組語意相似會失效）
//
// 詞性色碼＝費茲傑羅（Fitzgerald Key）："n"名詞→黃、"v"動詞→綠、"a"形容詞→藍，
// 省略＝中性（時間詞、問句、社交詞不上色）。App 的資料沒有這一欄，依分類給預設值
// ——同一類的詞性絕大多數一致，少數例外也比整片不上色好。
import { AAC_CATEGORIES, AAC_ITEMS, CURRENCIES, labelIn } from "./aacdata.js?v=1.8.0";
import { secondaryLang } from "./i18n.js?v=1.8.0";
import { photoOf } from "./photos.js?v=1.8.0";
import { state } from "./store.js?v=1.8.0";

export { AAC_CATEGORIES, AAC_ITEMS, CURRENCIES, labelIn };

// 詞性標色（Fitzgerald Key 那一套：名詞黃、動詞綠、形容詞藍）。顏色是給患者的
// 定位線索——同一類永遠同一色，找卡時先看顏色再讀字，比逐張讀快得多。
//
// **每一類都要有顏色。** 原本 Money／Time／Questions／Emergency 留空字串，
// 於是同一排裡有的有色、有的沒有，看起來像壞掉——而那四類恰好常跟名詞混在
// 「為你推薦」同一排。沒有顏色也等於少了那條定位線索。
const POS_BY_CAT = {
  Products:"n", FoodDrink:"n", People:"n", Places:"n", Medical:"n",
  Money:"n",              // 金額就是名詞（$50 是一個東西），跟著名詞黃
  Actions:"v", Needs:"v",
  Emotions:"a",
  Time:"t",               // 時間詞：慣例用粉色
  Questions:"q",          // 疑問詞：慣例用紫色
  Emergency:"e",          // 緊急：紅色，跟求救鈕同一個顏色語彙
  // 1.8.0 新增的分類
  Body:"n", Verbs:"v",
  Starters:"v",           // 句子開頭（我要、請幫我…）後面接名詞，跟動詞同一色才看得出「先綠後黃」的順序
  Position:"v", Care:"v",
  Replies:"s", Social:"s", // 回應與社交詞：費茲傑羅的社交色（橘）
};

// 三層分級（1.8.0）：① 基礎單詞 → ② 語言結構 → ③ 生活溝通。
// 分類本身帶 tier（aacdata.js）；0＝全部，維持原本的分類順序不動。
export const AAC_TIERS = [1, 2, 3];
const TIER_OF = Object.fromEntries(AAC_CATEGORIES.map(c => [c.id, c.tier || 0]));
export function tierOf(catId){ return TIER_OF[catId] || 0; }
/** 某一層的分類（0＝全部）。 */
export function catsOfTier(tier){
  return AAC_CATEGORIES.filter(c => !tier || c.tier === tier).map(c => c.id);
}

/** 分類 id 清單（順序＝App 的 enum 順序，患者靠位置記憶找卡，不可重排）。 */
export const AAC_CATS = AAC_CATEGORIES.map(c => c.id);
export const CAT_EMOJI = Object.fromEntries(AAC_CATEGORIES.map(c => [c.id, c.emoji]));

const curLang = () => document.documentElement.getAttribute("data-lang") || "zh-TW";

export function toCard(i, lang) {
  const L = lang || curLang();
  return {
    id: i.id,
    emoji: i.emoji,
    word: labelIn(i, L),   // 顯示／朗讀／搜尋
    // 雙語同步顯示：第二語言的詞面，只用來顯示在卡片下方，不朗讀、不進整句
    word2: secondaryLang() ? labelIn(i, secondaryLang()) : "",
    label: i.label,        // 繁中原文：排序演算法比對用
    pos: POS_BY_CAT[i.cat] || "",
    strong: !!i.strong,
    cat: i.cat,
    // 家屬換上的自家照片（photos.js）；「用我的照片」關掉時照樣顯示 emoji
    img: state.settings?.aacPhotos === false ? "" : photoOf(i.id),
  };
}

/** 某分類的卡片（依目前語言）。 */
export function cardsOfCat(catId, lang) {
  return AAC_ITEMS.filter(i => i.cat === catId).map(i => toCard(i, lang));
}

/**
 * 全庫（推薦列用）。做成函式而不是常數：語言是執行期才決定的，
 * 常數會把第一次載入時的語言凍在裡面。
 */
export function allCards(lang) {
  return AAC_ITEMS.map(i => toCard(i, lang));
}

/**
 * 搜尋：比對目前語言的詞面，也比對繁中原文——照護者可能在英文介面下
 * 用中文找卡，或反過來。
 */
export function searchCards(query, lang) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return [];
  return allCards(lang).filter(c =>
    c.word.toLowerCase().includes(q) || c.label.toLowerCase().includes(q));
}

// 重度模式「逐張掃描」的備胎核心卡（純生活必需）：家人沒自建照片卡時用這組。
// 直接對應全庫裡的卡，所以自動跟著語言走。
const SEVERE_IDS = ["f_want_water", "f_meal", "n_toilet", "n_rest",
                    "md_sick", "n_pain", "q_help", "g_help"];
export function severeCore(lang) {
  return SEVERE_IDS
    .map(id => AAC_ITEMS.find(i => i.id === id))
    .filter(Boolean)
    .map(i => toCard(i, lang));
}
