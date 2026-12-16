// 觸感回饋與讀屏語意：給聽不清楚、看不清楚、不懂國語的使用者一個「有按到」的確認。
//
// 聲音（state.settings.tapSound）：Web Audio 即時合成，**沒有任何語音**。
//   每一個聲音都走同一條鏈：音源 → 高通 400Hz → 帶通（中心 894Hz≈√(400×2000)）→ 低通 2000Hz
//   → DynamicsCompressor → 固定 Master Gain → 喇叭。
//   ＝只留 400～2,000Hz 的溫潤中頻（濾掉轟鳴低頻與刺耳高頻，保護聽覺敏感的長輩），
//   而且不管哪一種聲音、哪一個主題，響度都被壓縮器鎖在同一個水準，不會突然爆音。
// 震動（state.settings.haptics）：navigator.vibrate，支援的手機（Android）才有；iOS Safari 沒有這個 API，安靜略過。
// 低視力模式（vision="lowvision"）會自動把兩者都打開。
//
// 讀屏（VoiceOver / TalkBack）：開機時補上 aria-live、dialog 語意、滑桿百分比與無文字按鈕的名稱，
// 並提供 announce(text) 讓其他模組播報狀態（例如「已切換深色」）。

let _state = null;
let ctx = null, chain = null;
const BAND_LO = 400, BAND_HI = 2000;

function audio(){
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = BAND_LO; hp.Q.value = 0.707;
  const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = Math.sqrt(BAND_LO * BAND_HI); bp.Q.value = 0.6;
  const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = BAND_HI; lp.Q.value = 0.707;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -24; comp.knee.value = 12; comp.ratio.value = 8; comp.attack.value = 0.003; comp.release.value = 0.15;
  const master = ctx.createGain(); master.gain.value = 0.32;   // 固定總音量：任何主題、任何聲音都一樣
  hp.connect(bp); bp.connect(lp); lp.connect(comp); comp.connect(master); master.connect(ctx.destination);
  chain = hp;
  return ctx;
}

function soundOn(){ return !!(_state?.settings?.tapSound || _state?.settings?.vision === "lowvision"); }
function hapticsOn(){ return _state?.settings?.haptics !== false || _state?.settings?.vision === "lowvision"; }

/** 一個短音：頻率一律夾在 400–2000Hz 之內，柔和的起音與收尾（不會「啪」一聲） */
function tone(freq, dur = 0.06, when = 0, peak = 0.6){
  const c = audio(); if (!c) return;
  if (c.state === "suspended") c.resume();
  const t0 = c.currentTime + when;
  const o = c.createOscillator(); o.type = "sine";
  o.frequency.value = Math.min(BAND_HI * 0.9, Math.max(BAND_LO * 1.2, freq));
  const g = c.createGain();
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(peak, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
  o.connect(g); g.connect(chain);
  o.start(t0); o.stop(t0 + dur + 0.02);
}
/** 抽屜／頁面滑動的「氣流聲」：一小段濾過的噪音 */
function whoosh(dur = 0.22){
  const c = audio(); if (!c) return;
  if (c.state === "suspended") c.resume();
  const n = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n);
  const src = c.createBufferSource(); src.buffer = buf;
  const g = c.createGain(); g.gain.value = 0.35;
  src.connect(g); g.connect(chain); src.start();
}
function buzz(ms){ if (hapticsOn() && navigator.vibrate) { try { navigator.vibrate(ms); } catch {} } }

export const feedback = {
  tap(){ if (soundOn()) tone(1100, 0.05); buzz(8); },
  toggle(on){ if (soundOn()) { tone(on ? 700 : 1000, 0.05); tone(on ? 1000 : 700, 0.06, 0.06); } buzz([6, 30, 6]); },
  tick(){ if (soundOn()) tone(900, 0.025, 0, 0.35); buzz(4); },
  sheet(){ if (soundOn()) whoosh(); buzz(10); },
  confirm(){ if (soundOn()) { tone(660, 0.07); tone(990, 0.09, 0.08); } buzz([10, 40, 10]); },
};

// ── 讀屏 ──
let live = null;
export function announce(text){
  if (!live) return;
  live.textContent = "";
  setTimeout(() => { live.textContent = text; }, 30);
}

function enhanceA11y(){
  // 狀態播報區
  live = document.createElement("div");
  live.id = "srLive"; live.className = "sr-only";
  live.setAttribute("role", "status"); live.setAttribute("aria-live", "polite"); live.setAttribute("aria-atomic", "true");
  document.body.append(live);
  const toast = document.getElementById("toast");
  if (toast) { toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite"); toast.setAttribute("aria-atomic", "true"); }
  document.getElementById("loginErr")?.setAttribute("role", "alert");
  ["result", "rehabScore", "aacResult", "aacCombo", "altPick"].forEach(id => document.getElementById(id)?.setAttribute("aria-live", "polite"));
  // 對話框語意
  document.querySelectorAll(".modal").forEach((m, i) => {
    m.setAttribute("role", m.id === "crisisDlg" || m.id === "lockDlg" ? "alertdialog" : "dialog");
    m.setAttribute("aria-modal", "true");
    const h = m.querySelector("h2, h3, .lock-title");
    if (h) { if (!h.id) h.id = `dlgTitle${i}`; m.setAttribute("aria-labelledby", h.id); }
  });
  // 主要導覽
  document.querySelector("nav.tabs")?.setAttribute("aria-label", document.documentElement.lang?.startsWith("zh") ? "主要功能" : "Main");
  labelUnnamed(document);
  // 之後動態產生的按鈕（圖卡、清單）也補名字；滑桿補百分比
  new MutationObserver(muts => { for (const m of muts) m.addedNodes.forEach(n => n.nodeType === 1 && labelUnnamed(n)); })
    .observe(document.body, { childList: true, subtree: true });
  document.addEventListener("input", e => {
    const r = e.target;
    if (r.matches?.('input[type="range"]') && !r.hasAttribute("aria-valuetext")) {
      const out = r.id && document.querySelector(`#${CSS.escape(r.id.replace(/^s_/, ""))}Val`);
      if (out?.textContent) r.setAttribute("aria-valuetext", out.textContent.trim());
    }
  });
}
/** 沒有可讀文字的按鈕：用 title、或圖卡上的字當名字（讀屏才不會只念「按鈕」） */
function labelUnnamed(root){
  root.querySelectorAll?.("button, [role=button]").forEach(b => {
    if (b.getAttribute("aria-label") || b.getAttribute("aria-labelledby")) return;
    if ((b.textContent || "").trim()) return;
    const name = b.title || b.dataset.label || b.querySelector("img[alt]")?.alt;
    if (name) b.setAttribute("aria-label", name);
  });
}

export function setupFeedback({ state }){
  _state = state;
  enhanceA11y();
  // 按下去的那一刻就回饋（pointerdown 比 click 早，手抖的人才知道「有按到」）
  document.addEventListener("pointerdown", e => {
    const el = e.target.closest?.(".btn, .chip, .tab, .tab-icon, .feat, .acard, .recent-item, .setrow, .sevmode, .alt-opt, .ap-seg button, .kcard, .kiosk-pin-key");
    if (!el || el.disabled) return;
    if (el.matches(".setrow")) feedback.sheet(); else feedback.tap();
  }, { passive: true });
  document.addEventListener("change", e => { if (e.target.matches?.('input[type="checkbox"]')) feedback.toggle(e.target.checked); });
  // 滑桿每跨過 5% 一聲刻度
  const lastStep = new WeakMap();
  document.addEventListener("input", e => {
    const r = e.target; if (!r.matches?.('input[type="range"]')) return;
    const min = +r.min || 0, max = +r.max || 100, step = Math.floor((+r.value - min) / (max - min) * 20);
    if (lastStep.get(r) !== step) { lastStep.set(r, step); feedback.tick(); }
  });
  // 外觀改變時播報
  let prev = null;
  window.addEventListener("vw:appearance", e => {
    const d = e.detail, zh = (document.documentElement.lang || "").startsWith("zh");
    if (prev) {
      if (prev.resolvedTheme !== d.resolvedTheme) announce(zh ? (d.resolvedTheme === "dark" ? "已切換深色" : "已切換淺色") : `${d.resolvedTheme} mode`);
      else if (prev.effectiveMaterial !== d.effectiveMaterial) announce(zh ? (d.effectiveMaterial === "flat" ? "已關閉毛玻璃" : "已開啟毛玻璃") : (d.effectiveMaterial === "flat" ? "Glass off" : "Glass on"));
      else if (prev.vision !== d.vision) announce(zh ? ({ standard: "一般模式", colorblind: "色盲友善模式", lowvision: "低視力模式" })[d.vision] : d.vision);
    }
    prev = d;
  });
}
