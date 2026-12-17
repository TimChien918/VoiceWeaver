// 「用自家照片做情境卡」（1.8.0）：家屬把內建圖卡一張張換成自家的照片。
//
// 兩種用法：
//   ① 點某一張卡 → 拍照／選圖 → 那張卡就換成照片（再點 ✕ 換回 emoji）。
//   ② 「依序拍這一組」→ 一張一張提示「拍：杯子」，拍完自動跳下一張，可略過——
//      一次把整個分類（例如「姿勢調整」「個人照顧」）換成家裡真實的情境。
// 照片存在這台裝置（photos.js）；圖卡頁的「🖼 用我的照片」可以隨時切回 emoji。
import { AAC_CATEGORIES, AAC_ITEMS, labelIn } from "./aacdata.js?v=1.8.0";
import { photoOf, setPhoto, removePhoto } from "./photos.js?v=1.8.0";
import { state, save } from "./store.js?v=1.8.0";
import { t } from "./i18n.js?v=1.8.0";
import { bindTap } from "./interaction.js?v=1.8.0";

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const lang = () => state.settings.lang || "zh-TW";

let _cat = "";            // 目前在管理哪一個分類
let _pendingId = "";      // 拍完照要套到哪一張卡
let _walk = null;         // 依序拍：{ ids:[…], i }
let _onChange = () => {};

// 置中裁正方形再縮小。256px：比「📷 我的」的 192 大一點——一頁一張時卡片會放很大。
function fileToThumb(file, size = 256){
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      const sq = Math.min(img.width, img.height);
      c.width = c.height = size;
      c.getContext("2d").drawImage(img, (img.width - sq) / 2, (img.height - sq) / 2, sq, sq, 0, 0, size, size);
      URL.revokeObjectURL(img.src);
      res(c.toDataURL("image/jpeg", 0.78));
    };
    img.onerror = rej;
    img.src = URL.createObjectURL(file);
  });
}

const itemsOf = (cat) => AAC_ITEMS.filter(i => i.cat === cat);

export function renderPhotoSets(){
  const sel = $("#psCat");
  if(!sel) return;
  if(!_cat) _cat = AAC_CATEGORIES[0].id;
  sel.innerHTML = AAC_CATEGORIES.map(c => {
    const n = itemsOf(c.id).filter(i => photoOf(i.id)).length;
    const label = `${c.emoji} ${t("aac.cat." + c.id)}` + (n ? ` · 🖼 ${n}` : "");
    return `<option value="${c.id}" ${c.id === _cat ? "selected" : ""}>${esc(label)}</option>`;
  }).join("");
  const L = lang();
  $("#psGrid").innerHTML = itemsOf(_cat).map(i => {
    const img = photoOf(i.id);
    return `<div class="acard ps-card${img ? " has-photo" : ""}" data-id="${i.id}">` +
      (img ? `<button class="cc-del" data-del="${i.id}" aria-label="${esc(t("ps.remove"))}">✕</button><img class="aphoto" src="${img}" alt="" draggable="false" />`
           : `<span class="emoji">${i.emoji}</span>`) +
      `${esc(labelIn(i, L))}</div>`;
  }).join("");
  document.querySelectorAll("#psGrid .ps-card").forEach(el => bindTap(el, (e) => {
    if(e?.target?.closest?.("[data-del]")) return;
    _walk = null; pick(el.dataset.id);
  }, 250));
  document.querySelectorAll("#psGrid [data-del]").forEach(b => bindTap(b, async () => {
    await removePhoto(b.dataset.del); renderPhotoSets(); _onChange();
  }, 250));
  renderWalk();
}

function pick(id){
  _pendingId = id;
  $("#psPhoto").click();
}

function renderWalk(){
  const box = $("#psWalk");
  if(!box) return;
  if(!_walk || _walk.i >= _walk.ids.length){ _walk = null; box.classList.add("hidden"); return; }
  const it = AAC_ITEMS.find(i => i.id === _walk.ids[_walk.i]);
  box.classList.remove("hidden");
  $("#psWalkEmoji").textContent = it.emoji;
  $("#psWalkWord").textContent = labelIn(it, lang());
  $("#psWalkStep").textContent = t("ps.walkStep").replace("{n}", _walk.i + 1).replace("{m}", _walk.ids.length);
}

export function setupPhotoSets({ onChange } = {}){
  if(!$("#psCat")) return;
  _onChange = onChange || (() => {});
  $("#psCat").addEventListener("change", (e) => { _cat = e.target.value; _walk = null; renderPhotoSets(); });
  $("#psPhoto").addEventListener("change", async (e) => {
    const f = e.target.files?.[0]; e.target.value = "";
    if(!f || !_pendingId) return;
    try{
      await setPhoto(_pendingId, await fileToThumb(f));
    }catch{ return; }
    if(_walk){ _walk.i++; }
    renderPhotoSets(); _onChange();
  });
  bindTap($("#psWalkStart"), () => {
    _walk = { ids: itemsOf(_cat).map(i => i.id), i: 0 };
    // 打開「用我的照片」：家屬特地拍了一整組，卻因為開關關著而看不到，會以為沒存到
    if(state.settings.aacPhotos === false){ state.settings.aacPhotos = true; save(); }
    renderWalk();
  }, 250);
  bindTap($("#psWalkShoot"), () => { if(_walk) pick(_walk.ids[_walk.i]); }, 250);
  bindTap($("#psWalkSkip"), () => { if(_walk){ _walk.i++; renderWalk(); } }, 250);
  bindTap($("#psWalkStop"), () => { _walk = null; renderWalk(); }, 250);
  renderPhotoSets();
}
