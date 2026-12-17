// 圖卡照片（1.8.0）：家屬用自家照片替換內建圖卡的 emoji。
//
// 為什麼有這個：emoji 對部分長輩太抽象——「🥤」不一定認得是自己那個杯子。
// 換成家裡真的那個杯子、那張床、那位看護的照片，辨認就快得多。
// 跟「📷 我的」自訂圖卡不同：那是新增卡片；這裡是**同一張卡換圖**，詞面、分類、
// 推薦排序、詞性顏色全部照舊，只有圖片換掉。
//
// 存在這台裝置的 IndexedDB，不進雲端帳號：
//   帳號設定是一份 Firestore 文件，上限 1 MB；一整組 300 張照片縮圖放不下。
//   照片多半是在長輩自己那台平板上拍的，本來就留在那台用。
// 開關（state.settings.aacPhotos）會同步；照片本身不會。

const DB_NAME = "vw_photos";
const STORE = "cards";
let _db = null;
const _map = new Map();          // 卡片 id → dataURL（啟動時整批讀進記憶體，畫卡時同步取用）
let _ready = null;

function openDb(){
  if(_db) return Promise.resolve(_db);
  if(typeof indexedDB === "undefined") return Promise.reject(new Error("no indexedDB"));
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB_NAME, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => { _db = r.result; res(_db); };
    r.onerror = () => rej(r.error);
  });
}

function tx(mode, fn){
  return openDb().then(db => new Promise((res, rej) => {
    const t = db.transaction(STORE, mode);
    const out = fn(t.objectStore(STORE));
    t.oncomplete = () => res(out?.result);
    t.onerror = () => rej(t.error);
  }));
}

/** 啟動時呼叫一次：把所有照片讀進記憶體。失敗（無痕模式等）就當作沒有照片。 */
export function loadPhotos(){
  if(_ready) return _ready;
  _ready = openDb().then(db => new Promise((res) => {
    const t = db.transaction(STORE, "readonly");
    const st = t.objectStore(STORE);
    const req = st.openCursor();
    req.onsuccess = () => {
      const c = req.result;
      if(c){ _map.set(String(c.key), c.value); c.continue(); }
      else res(_map.size);
    };
    req.onerror = () => res(0);
  })).catch(() => 0);
  return _ready;
}

/** 這張卡的照片；沒有回空字串。 */
export function photoOf(id){ return (id && _map.get(id)) || ""; }
export function photoCount(){ return _map.size; }
export function hasPhoto(id){ return _map.has(id); }

export async function setPhoto(id, dataUrl){
  _map.set(id, dataUrl);
  try{ await tx("readwrite", st => st.put(dataUrl, id)); }catch(e){ console.warn("setPhoto", e); }
}
export async function removePhoto(id){
  _map.delete(id);
  try{ await tx("readwrite", st => st.delete(id)); }catch(e){ console.warn("removePhoto", e); }
}
