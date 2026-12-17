// 理解練習（1.8.0）：聽音選圖、看字選圖、遮字說說看。
//
// 原本的復健是「唸句子 → 比對」，練的是說。失語症常常理解也受影響（聽不懂、
// 認不得字），這三種題型補上「聽懂」和「認字」，也補上命名（看圖說出名稱）：
//   🔊 聽音選圖：唸一個詞，從幾張圖裡點出對的那張（聽覺理解）
//   👀 看字選圖：只給字、不出聲，點出對的圖（閱讀理解）
//   🙈 遮字說說看：只給圖、字蓋起來，自己說說看；不行就看提示（第一個字）再看答案（命名＋提示階層）
//
// 題目直接用圖卡（aac.js 的 toCard）——家屬換上的自家照片也會出現在題目裡，
// 練的就是家裡真的會用到的東西。
//
// 分四級（由易到難）：
//   1：單詞，2 選 1，干擾圖選別的分類（差很多，容易分）
//   2：單詞，4 選 1
//   3：單詞，6 選 1，干擾圖選同一類（例如都是飲料，要真的聽懂才分得出）
//   4：生活短句，4 選 1
// 成績只記在這台裝置（最近 30 輪），不進雲端：帳號的復健紀錄格式跟 App 共用，不在這裡擴充。
import { AAC_ITEMS } from "./aacdata.js?v=1.8.0";
import { toCard } from "./aac.js?v=1.8.0";
import { speak, listen, sttSupported } from "./speech.js?v=1.8.0";
import { state } from "./store.js?v=1.8.0";
import { t } from "./i18n.js?v=1.8.0";
import { bindTap } from "./interaction.js?v=1.8.0";

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));

const ROUND = 10;
const LOG_KEY = "sml_comp_log";
const MODES = ["listen", "read", "name"];
const LEVELS = [1, 2, 3, 4];
const CHOICES = { 1: 2, 2: 4, 3: 6, 4: 4 };

// 不出題的分類：金額、時間（數字卡做成圖選題沒有意義）、緊急（練習時唸出「救命」「火災」會嚇到旁人）
const SKIP_CATS = new Set(["Money", "Time", "Emergency"]);
// 單詞題的分類（第 1～3 級）與短句題的分類（第 4 級）
const WORD_CATS = new Set(["Products", "FoodDrink", "People", "Places", "Body", "Verbs"]);
const PHRASE_CATS = new Set(["Needs", "Medical", "Emotions", "Position", "Care", "Social", "Questions"]);

let mode = "listen", level = 1;
let round = null;          // { items:[…], i, right, answered }
let q = null;              // 目前這題：{ target, choices, hint }
let toast = () => {};

const lang = () => state.settings.lang || "zh-TW";
const shuffle = (a) => { for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function pool(lv){
  const cats = lv === 4 ? PHRASE_CATS : WORD_CATS;
  return AAC_ITEMS.filter(i => cats.has(i.cat) && !SKIP_CATS.has(i.cat)).map(i => toCard(i, lang()));
}

function makeQuestion(target, lv){
  const n = CHOICES[lv];
  const all = pool(lv).filter(c => c.id !== target.id);
  // 第 3 級的干擾圖從同一類挑；其他級從別的分類挑，比較好分辨
  let cand = lv === 3 ? all.filter(c => c.cat === target.cat) : all.filter(c => c.cat !== target.cat);
  if(cand.length < n - 1) cand = all;
  // 圖案或詞面跟答案一樣的不能當干擾（同一個 emoji 用在兩張卡上就分不出來）
  const seenEmoji = new Set([target.img || target.emoji]);
  const seenWord = new Set([target.word]);
  const picks = [];
  for(const c of shuffle(cand.slice())){
    const key = c.img || c.emoji;
    if(seenEmoji.has(key) || seenWord.has(c.word)) continue;
    seenEmoji.add(key); seenWord.add(c.word); picks.push(c);
    if(picks.length >= n - 1) break;
  }
  return { target, choices: shuffle([target, ...picks]), hintLevel: 0, done: false };
}

// 遮字：中文、日文一個字一格；其他語言保留空格，字母換成底線。
function masked(word, reveal){
  const base = lang().split("-")[0];
  const chars = [...word];
  if(base === "zh" || base === "ja"){
    return chars.map((c, i) => i < reveal ? c : (/[\p{L}\p{N}]/u.test(c) ? "▢" : c)).join("");
  }
  let seen = 0;
  return chars.map(c => {
    if(!/[\p{L}\p{N}]/u.test(c)) return c;
    return seen++ < reveal ? c : "_";
  }).join(" ");
}

function startRound(){
  const items = shuffle(pool(level).slice()).slice(0, ROUND);
  round = { items, i: 0, right: 0 };
  nextQuestion();
}

function nextQuestion(){
  if(!round) return;
  if(round.i >= round.items.length){ finishRound(); return; }
  q = makeQuestion(round.items[round.i], level);
  renderComprehension();
  if(mode === "listen") setTimeout(() => speak(q.target.word), 250);
}

function finishRound(){
  const r = { at: Date.now(), mode, level, right: round.right, total: round.items.length };
  try{
    const log = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
    log.unshift(r);
    localStorage.setItem(LOG_KEY, JSON.stringify(log.slice(0, 30)));
  }catch{}
  round = null; q = null;
  renderComprehension(r);
}

function answer(id){
  if(!q || q.done) return;
  q.done = true;
  const ok = id === q.target.id;
  if(ok) round.right++;
  q.picked = id;
  renderComprehension();
  // 答錯也要把正確答案唸出來、標出來（無錯誤學習：最後留在腦子裡的是對的那個）
  speak(q.target.word);
}

function cardHtml(c, showWord, cls = ""){
  return `<div class="acard comp-choice ${cls}" data-id="${esc(c.id)}">` +
    (c.img ? `<img class="aphoto" src="${c.img}" alt="" draggable="false" />` : `<span class="emoji">${c.emoji}</span>`) +
    (showWord ? `<span class="comp-word">${esc(c.word)}</span>` : "") +
    // 對錯不只靠顏色：加 ✓／✗ 記號（色盲、低視力也看得出）
    (cls === "comp-right" ? `<span class="comp-mark" aria-hidden="true">✓</span>` : cls === "comp-wrong" ? `<span class="comp-mark" aria-hidden="true">✗</span>` : "") + `</div>`;
}

function logHtml(){
  let log = [];
  try{ log = JSON.parse(localStorage.getItem(LOG_KEY) || "[]"); }catch{}
  if(!log.length) return "";
  const fmt = (ms) => new Date(ms).toLocaleDateString(lang(), { month: "numeric", day: "numeric" });
  return `<div class="lbl" style="margin-top:12px">${esc(t("comp.recent"))}</div><div class="comp-log">` +
    log.slice(0, 6).map(r => `<span class="chip">${fmt(r.at)} · ${esc(t("comp.mode." + r.mode))} · ${esc(t("comp.lv").replace("{n}", r.level))} · ${r.right}/${r.total}</span>`).join("") +
    `</div>`;
}

export function renderComprehension(result){
  const box = $("#compBody");
  if(!box) return;
  document.querySelectorAll("#compModes .chip").forEach(ch => ch.classList.toggle("on", ch.dataset.m === mode));
  document.querySelectorAll("#compLevels .chip").forEach(ch => ch.classList.toggle("on", +ch.dataset.l === level));
  $("#compLevelHint").textContent = t("comp.lvHint" + level);

  if(!round){
    box.innerHTML = (result
      ? `<p class="comp-result">${esc(t("comp.result").replace("{r}", result.right).replace("{n}", result.total))}</p>` : "") +
      `<button id="compStart" class="btn primary big">${esc(t(result ? "comp.again" : "comp.start"))}</button>` + logHtml();
    bindTap($("#compStart"), startRound, 300);
    return;
  }

  const head = `<div class="comp-progress">${esc(t("comp.progress").replace("{i}", round.i + 1).replace("{n}", round.items.length).replace("{r}", round.right))}</div>`;
  const tgt = q.target;
  let body = "";
  if(mode === "name"){
    // 遮字說說看：一張大圖，字蓋起來
    const reveal = q.done ? [...tgt.word].length : q.hintLevel;
    body = `<div class="comp-name">${cardHtml(tgt, false, "comp-big")}` +
      `<div class="comp-mask" aria-live="polite">${esc(q.done ? tgt.word : masked(tgt.word, reveal))}</div></div>` +
      (q.done
        ? `<div class="row wrap comp-actions"><button id="compSelfOk" class="btn primary">${esc(t("comp.selfOk"))}</button>` +
          `<button id="compSelfNo" class="btn ghost">${esc(t("comp.selfNo"))}</button></div>`
        : `<div class="row wrap comp-actions">` +
          (sttSupported() ? `<button id="compSay" class="btn primary">${esc(t("comp.say"))}</button>` : "") +
          `<button id="compHint" class="btn ghost">${esc(t("comp.hint"))}</button>` +
          `<button id="compReveal" class="btn ghost">${esc(t("comp.reveal"))}</button></div>`);
  } else {
    const prompt = mode === "listen"
      ? `<button id="compReplay" class="btn ghost big comp-replay">${esc(t("comp.replay"))}</button>`
      : `<div class="comp-readword">${esc(tgt.word)}</div>`;
    const cols = q.choices.length <= 2 ? 2 : q.choices.length === 4 ? 2 : 3;
    body = prompt + `<div class="cards-grid comp-grid comp-cols${cols}">` +
      q.choices.map(c => {
        let cls = "";
        if(q.done){ if(c.id === tgt.id) cls = "comp-right"; else if(c.id === q.picked) cls = "comp-wrong"; }
        return cardHtml(c, q.done, cls);
      }).join("") + `</div>`;
    if(q.done){
      body += `<p class="comp-feedback ${q.picked === tgt.id ? "ok" : "no"}">${esc(t(q.picked === tgt.id ? "comp.correct" : "comp.wrong").replace("{w}", tgt.word))}</p>` +
        `<button id="compNext" class="btn primary big">${esc(t("comp.next"))}</button>`;
    }
  }
  box.innerHTML = head + body + `<button id="compQuit" class="btn ghost" style="margin-top:8px">${esc(t("comp.quit"))}</button>`;

  document.querySelectorAll("#compBody .comp-choice").forEach(el => {
    if(mode !== "name") bindTap(el, () => answer(el.dataset.id), 300);
  });
  bindTap($("#compReplay"), () => speak(tgt.word), 300);
  bindTap($("#compNext"), () => { round.i++; nextQuestion(); }, 300);
  bindTap($("#compQuit"), () => { round = null; q = null; renderComprehension(); }, 300);
  bindTap($("#compHint"), () => {
    q.hintLevel = Math.min(q.hintLevel + 1, [...tgt.word].length);
    renderComprehension();
  }, 300);
  bindTap($("#compReveal"), () => { q.done = true; renderComprehension(); speak(tgt.word); }, 300);
  const nameDone = (ok) => { if(ok) round.right++; round.i++; nextQuestion(); };
  bindTap($("#compSelfOk"), () => nameDone(true), 300);
  bindTap($("#compSelfNo"), () => nameDone(false), 300);
  bindTap($("#compSay"), () => {
    const btn = $("#compSay");
    btn.disabled = true; btn.textContent = t("comp.listening");
    listen({
      onResult: (text) => {
        const norm = (s) => String(s || "").toLowerCase().replace(/[\s\p{P}\p{S}]/gu, "");
        const ok = norm(text).includes(norm(tgt.word)) || (norm(tgt.word).length > 3 && norm(tgt.word).includes(norm(text)) && norm(text).length >= norm(tgt.word).length - 1);
        if(ok){ q.done = true; round.right++; toast(t("comp.heardOk")); speak(tgt.word);
          // 說對了就直接下一題（不用再按「我說對了」重複加分）
          setTimeout(() => { round.i++; nextQuestion(); }, 1200);
          renderComprehension();
        } else { toast(t("comp.heardNo").replace("{w}", text || "…")); renderComprehension(); }
      },
      onEnd: () => { const b = $("#compSay"); if(b){ b.disabled = false; b.textContent = t("comp.say"); } },
      onError: (m) => { toast(m); renderComprehension(); },
    });
  }, 300);
}

function relabel(){
  $("#compModes").innerHTML = MODES.map(m => `<span class="chip" data-m="${m}">${esc(t("comp.mode." + m))}</span>`).join("");
  $("#compLevels").innerHTML = LEVELS.map(l => `<span class="chip" data-l="${l}">${esc(t("comp.lv").replace("{n}", l))}</span>`).join("");
  document.querySelectorAll("#compModes .chip").forEach(ch => bindTap(ch, () => { mode = ch.dataset.m; round = null; q = null; renderComprehension(); }, 250));
  document.querySelectorAll("#compLevels .chip").forEach(ch => bindTap(ch, () => { level = +ch.dataset.l; round = null; q = null; renderComprehension(); }, 250));
}

export function setupComprehension({ toast: toastFn } = {}){
  if(!$("#compBody")) return;
  if(toastFn) toast = toastFn;
  relabel();
  renderComprehension();
}

/** 換語言時：chip 文字要重做（不是 data-i18n），進行中的那一輪作廢（題目是舊語言的詞面）。 */
export function relabelComprehension(){
  if(!$("#compBody")) return;
  relabel();
  round = null; q = null;
  renderComprehension();
}
