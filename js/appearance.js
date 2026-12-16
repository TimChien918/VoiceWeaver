// 外觀：「晶透」風格的材質（Liquid Glass 三段＋透明度／模糊度滑桿）與全域微交互。
//
// 設定存在 state.settings（跟 theme 一樣走 store.js 的本機／雲端同步）：
//   theme        "light" | "dark"（"auto"＝使用者還沒選過，跟系統；設定頁只有淺色／深色兩顆）
//   material     "liquid"（毛玻璃）| "flat"（不用毛玻璃＝完全不透明，同 Apple「降低透明度」）
//   glassTransp  0–100：毛玻璃的透明度（%），只在 liquid 時有作用
//   glassBlur    0–100：毛玻璃的模糊度（%），對應 0–48px，只在 liquid 時有作用
//   vision       "standard"（一般長輩）| "colorblind"（色盲友善）| "lowvision"（瞎子／極度低視力：黑底黃白粗框、超大字、強制不用毛玻璃）
// 沒有其他視覺風格：<html data-style> 永遠是 "glass"。<html data-vision> 跟著 vision，lowvision 另外打開 data-contrast="high"。
//
// 寫到畫面上的（比賽演示 web-embed 也讀這些，不必 import 這支）：
//   <html data-style data-theme data-material>，:root 的 --g-alpha（0–1 面板不透明度）與 --g-blur（px）。
//   window 事件 "vw:appearance"（detail＝下面 snapshot()），內嵌的 iframe 另外收到 postMessage {type:"vw:appearance", …}。
//   window.VoiceWeaverAppearance = { get, set, subscribe }。

export const MATERIALS = ["liquid", "flat"];
export const VISIONS = ["standard", "colorblind", "lowvision"];
// 切換材質時，兩條滑桿跳到這一段的建議值（使用者之後可以再微調）
export const MATERIAL_PRESETS = {
  liquid: { glassTransp: 45, glassBlur: 60 },
  flat:   { glassTransp: 0,  glassBlur: 0 },
};
const MAX_BLUR_PX = 48;

let _state = null, _save = () => {}, _applyTheme = () => {};
const listeners = new Set();

const clamp100 = v => Math.max(0, Math.min(100, Math.round(Number(v) || 0)));

function resolvedTheme(){
  const t = _state?.settings?.theme || "auto";
  if (t === "light" || t === "dark") return t;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function snapshot(){
  const s = _state?.settings || {};
  return {
    style: "glass",
    theme: s.theme || "auto",
    resolvedTheme: resolvedTheme(),
    material: MATERIALS.includes(s.material) ? s.material : "liquid",
    vision: VISIONS.includes(s.vision) ? s.vision : "standard",
    // 實際畫在畫面上的材質：低視力模式強制不用毛玻璃（不改使用者原本的選擇）
    effectiveMaterial: (s.vision === "lowvision") ? "flat" : (MATERIALS.includes(s.material) ? s.material : "liquid"),
    glassTransp: clamp100(s.glassTransp ?? MATERIAL_PRESETS.liquid.glassTransp),
    glassBlur: clamp100(s.glassBlur ?? MATERIAL_PRESETS.liquid.glassBlur),
  };
}
export const getAppearance = snapshot;

/** 把材質寫到 <html>（由 app.js 的 applyTheme 呼叫，風格／深淺一改就跟著跑） */
export function applyAppearance(state){
  if (state) _state = state;
  const el = document.documentElement;
  const a = snapshot();
  // 淺深色切換時整頁柔和淡換（0.9 秒），實拍時相機測光才不會猛跳
  const prevTheme = applyAppearance._last;   // applyTheme 已先改過 data-theme，所以記在這裡比對
  applyAppearance._last = a.resolvedTheme;
  if (prevTheme && prevTheme !== a.resolvedTheme && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.classList.add("vw-theme-fade");
    clearTimeout(applyAppearance._fade);
    applyAppearance._fade = setTimeout(() => el.classList.remove("vw-theme-fade"), 1000);
  }
  el.setAttribute("data-theme", a.resolvedTheme);
  el.setAttribute("data-vision", a.vision);
  if (a.vision === "lowvision") el.setAttribute("data-contrast", "high");
  else if (!_state?.settings?.highContrast) el.removeAttribute("data-contrast");
  el.setAttribute("data-material", a.effectiveMaterial);
  // 透明度 100% 時面板仍留 20% 不透明：再透下去字就讀不到了（長輩、低視能）
  const flatNow = a.effectiveMaterial === "flat";
  const alpha = flatNow ? 1 : +(1 - a.glassTransp / 100 * 0.8).toFixed(3);
  const blur = flatNow ? 0 : Math.round(a.glassBlur / 100 * MAX_BLUR_PX);
  // 低視力：字級至少 1.3 倍
  if (a.vision === "lowvision") {
    const f = parseFloat(_state?.settings?.font) || 1;
    el.style.setProperty("--font", Math.max(f, 1.3) + "rem");
  }
  el.style.setProperty("--g-alpha", String(alpha));
  el.style.setProperty("--g-blur", blur + "px");
  syncControls();
  const detail = snapshot();
  window.dispatchEvent(new CustomEvent("vw:appearance", { detail }));
  for (const f of document.querySelectorAll("iframe")) {
    try { f.contentWindow?.postMessage({ type: "vw:appearance", ...detail }, "*"); } catch {}
  }
  if (window.parent !== window) { try { window.parent.postMessage({ type: "vw:appearance", ...detail }, "*"); } catch {} }
  listeners.forEach(fn => { try { fn(detail); } catch {} });
}

// 同一個瀏覽器裡開著的其他 VoiceWeaver 分頁／框（例如 preview.html 的手機框與桌面框、比賽演示）
// 一起換外觀：只同步外觀這幾個欄位，收到的那邊不再轉發。
const bc = ("BroadcastChannel" in window) ? new BroadcastChannel("vw-appearance") : null;
const SYNC_KEYS = ["theme", "material", "glassTransp", "glassBlur", "vision", "highContrast"];
function broadcast(){
  if (!bc || !_state) return;
  const s = _state.settings, out = {};
  SYNC_KEYS.forEach(k => out[k] = s[k]);
  bc.postMessage(out);
}

/** 外部（演示系統、主控台）改外觀；會存檔並套用 */
export function setAppearance(patch = {}){
  if (!_state) return;
  const s = _state.settings;
  if (patch.material === "frost") patch.material = "liquid";   // 舊值相容
  if (patch.material && MATERIALS.includes(patch.material) && patch.material !== s.material) {
    s.material = patch.material;   // 兩條滑桿保留使用者上次的數值，切回毛玻璃時不會被重設
  }
  if (patch.vision && VISIONS.includes(patch.vision)) {
    s.vision = patch.vision;
    s.highContrast = patch.vision === "lowvision";   // 舊欄位同步（demo.js 等還在讀）
  }
  if ("glassTransp" in patch) s.glassTransp = clamp100(patch.glassTransp);
  if ("glassBlur" in patch) s.glassBlur = clamp100(patch.glassBlur);
  if (patch.theme && ["auto", "light", "dark"].includes(patch.theme)) s.theme = patch.theme;
  _applyTheme();
  _save();
  broadcast();
}

// ── 設定頁控制項（偏好卡裡的「外觀」區）──
function syncControls(){
  const a = snapshot();
  const seg = document.getElementById("s_material");
  if (seg) {
    seg.querySelectorAll("button[data-material]").forEach(b => b.setAttribute("aria-checked", String(b.dataset.material === a.material)));
    placePill(seg);
  }
  const tr = document.getElementById("s_glassTransp"), bl = document.getElementById("s_glassBlur");
  const flat = a.effectiveMaterial === "flat";
  const vseg = document.getElementById("s_vision");
  if (vseg) {
    vseg.querySelectorAll("button[data-vision]").forEach(b => b.setAttribute("aria-checked", String(b.dataset.vision === a.vision)));
    placePill(vseg);
  }
  // 低視力時材質鎖在「不用毛玻璃」
  seg?.querySelectorAll("button").forEach(b => { b.disabled = a.vision === "lowvision"; });
  const sl = document.getElementById("ap_sliders");
  if (sl) sl.hidden = flat;
  if (tr) { tr.value = a.glassTransp; tr.disabled = flat; tr.setAttribute("aria-valuetext", a.glassTransp + "%"); paintRange(tr); }
  if (bl) { bl.value = a.glassBlur; bl.disabled = flat; bl.setAttribute("aria-valuetext", a.glassBlur + "%"); paintRange(bl); }
  const tv = document.getElementById("glassTranspVal"), bv = document.getElementById("glassBlurVal");
  if (tv) tv.textContent = flat ? "—" : a.glassTransp + "%";
  if (bv) bv.textContent = flat ? "—" : a.glassBlur + "%";
  const th = document.getElementById("s_theme");
  if (th && th.value !== a.theme) th.value = a.theme;
  const tseg = document.getElementById("s_themeSeg");
  if (tseg) {
    tseg.querySelectorAll("button[data-theme-opt]").forEach(b => b.setAttribute("aria-checked", String(b.dataset.themeOpt === a.resolvedTheme)));
    placePill(tseg);
  }
}

/** 分段控制的白色膠囊：跟著選中的那一格滑過去（共享元素滑動，彈簧曲線在 CSS） */
function placePill(seg){
  let pill = seg.querySelector(".ap-pill");
  if (!pill) { pill = document.createElement("span"); pill.className = "ap-pill"; pill.setAttribute("aria-hidden", "true"); seg.prepend(pill); seg.classList.add("no-anim"); }
  const on = seg.querySelector('button[aria-checked="true"]');
  if (!on || !seg.offsetParent) return;
  pill.style.width = on.offsetWidth + "px";
  pill.style.transform = `translateX(${on.offsetLeft}px)`;
  requestAnimationFrame(() => seg.classList.remove("no-anim"));
}

/** 滑桿已填滿的那一段（WebKit 沒有 ::-webkit-range-progress，用 --pct 畫） */
function paintRange(r){
  const min = +r.min || 0, max = +r.max || 100;
  r.style.setProperty("--pct", ((+r.value - min) / (max - min) * 100) + "%");
}

export function setupAppearance({ state, save, applyTheme }){
  _state = state; _save = save; _applyTheme = applyTheme;

  const tseg = document.getElementById("s_themeSeg");
  tseg?.addEventListener("click", e => {
    const b = e.target.closest("button[data-theme-opt]");
    if (b) setAppearance({ theme: b.dataset.themeOpt });
  });
  const vseg = document.getElementById("s_vision");
  vseg?.addEventListener("click", e => {
    const b = e.target.closest("button[data-vision]");
    if (b) setAppearance({ vision: b.dataset.vision });
  });
  const seg = document.getElementById("s_material");
  seg?.addEventListener("click", e => {
    const b = e.target.closest("button[data-material]");
    if (b) setAppearance({ material: b.dataset.material });
  });
  // 方向鍵在三段之間移動（radiogroup 的鍵盤慣例）
  seg?.addEventListener("keydown", e => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const i = MATERIALS.indexOf(snapshot().material);
    const n = MATERIALS[(i + (e.key === "ArrowRight" ? 1 : MATERIALS.length - 1)) % MATERIALS.length];
    setAppearance({ material: n });
    seg.querySelector(`button[data-material="${n}"]`)?.focus();
    e.preventDefault();
  });
  document.getElementById("s_glassTransp")?.addEventListener("input", e => setAppearance({ glassTransp: e.target.value }));
  document.getElementById("s_glassBlur")?.addEventListener("input", e => setAppearance({ glassBlur: e.target.value }));

  // 所有滑桿（語速、字級、鼻控靈敏度…）都畫出已填滿的那一段
  document.addEventListener("input", e => { if (e.target.matches?.('input[type="range"]')) paintRange(e.target); });
  const paintAll = () => document.querySelectorAll('input[type="range"]').forEach(paintRange);
  paintAll(); setTimeout(paintAll, 0);

  // 設定子頁剛打開時，分段控制才有寬度：那時再擺一次膠囊
  const placeAll = () => { [seg, tseg, vseg].forEach(x => x && placePill(x)); };
  new ResizeObserver(placeAll).observe(document.body);
  document.addEventListener("click", () => requestAnimationFrame(() => { placeAll(); paintAll(); }), true);

  // 系統深淺色改變（theme=auto）時，演示端也要知道
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => applyAppearance());

  // iframe（例如內嵌的演示）一載入就先送一份目前的外觀
  window.addEventListener("message", e => {
    if (e.data && e.data.type === "vw:appearance?") e.source?.postMessage({ type: "vw:appearance", ...snapshot() }, "*");
  });

  bc?.addEventListener("message", e => {
    if (!e.data || !_state) return;
    SYNC_KEYS.forEach(k => { if (k in e.data && e.data[k] !== undefined) _state.settings[k] = e.data[k]; });
    _applyTheme();
  });
  // 舊的主題下拉與風格下拉（app.js 綁的）改了也要廣播
  ["s_theme"].forEach(id => document.getElementById(id)?.addEventListener("change", () => setTimeout(broadcast, 0)));

  window.VoiceWeaverAppearance = {
    get: snapshot,
    set: setAppearance,
    subscribe(fn){ listeners.add(fn); return () => listeners.delete(fn); },
  };

  setupPointerSheen();
}

// ── 高光跟著指標走：只記錄座標到 CSS 變數，畫面交給 CSS ──
function setupPointerSheen(){
  const SEL = ".btn, .chip, .feat, .acard, .recent-item, .setrow, .sevmode, .stat, .tab-icon";
  let raf = 0, last = null;
  document.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    last = e;
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const el = last.target.closest?.(SEL);
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (last.clientX - r.left) + "px");
      el.style.setProperty("--my", (last.clientY - r.top) + "px");
    });
  }, { passive: true });
}
