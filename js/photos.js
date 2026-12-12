// Bauchfotos: Speicher in IndexedDB (Bilder sind zu groß für localStorage), Kamera mit Überblendung
import { iso, today, icon } from './core.js';

const ST = 'photos';
let dbp;
const db = () => dbp ||= new Promise((res, rej) => {
  const r = indexedDB.open('preggo-photos', 1);
  r.onupgradeneeded = () => r.result.createObjectStore(ST, { keyPath: 'id' });
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
});
async function tx(mode, fn) {
  const d = await db();
  return new Promise((res, rej) => { const t = d.transaction(ST, mode); const r = fn(t.objectStore(ST)); t.oncomplete = () => res(r?.result); t.onerror = () => rej(t.error); });
}

// Zwischenspeicher, damit die Ansichten synchron rendern können. Neueste zuerst.
export const photos = [];
const urls = new Map();
export const photoUrl = p => { if (!urls.has(p.id)) urls.set(p.id, URL.createObjectURL(p.blob)); return urls.get(p.id); };
const sort = () => photos.sort((a, b) => b.d.localeCompare(a.d) || b.t - a.t);
export async function loadPhotos() {
  try { photos.splice(0, photos.length, ...(await tx('readonly', s => s.getAll()))); sort(); } catch {}
}
// Sync-Haken: das Konto-Modul meldet sich hier an. up = auf dem Server, dirty = Änderung noch nicht hochgeladen.
export const photoHooks = { changed: () => {}, deleted: () => {} };
export async function putPhoto(p, { silent = false } = {}) {
  const i = photos.findIndex(x => x.id === p.id);
  if (!silent) p = i >= 0 && photos[i].up ? { ...p, up: true, dirty: true } : { ...p, up: false, dirty: false };
  await tx('readwrite', s => s.put(p));
  if (i >= 0) photos[i] = p; else photos.push(p);
  if (urls.has(p.id)) { URL.revokeObjectURL(urls.get(p.id)); urls.delete(p.id); }
  sort();
  navigator.storage?.persist?.();
  if (!silent) photoHooks.changed(p);
  return p;
}
export async function delPhoto(id, { silent = false } = {}) {
  await tx('readwrite', s => s.delete(id));
  const i = photos.findIndex(x => x.id === id), was = photos[i]; if (i >= 0) photos.splice(i, 1);
  if (urls.has(id)) { URL.revokeObjectURL(urls.get(id)); urls.delete(id); }
  if (!silent && was?.up) photoHooks.deleted(id);
}
export async function clearPhotos({ silent = false } = {}) {
  const gone = photos.filter(p => p.up).map(p => p.id);
  await tx('readwrite', s => s.clear()); photos.length = 0; urls.forEach(u => URL.revokeObjectURL(u)); urls.clear();
  if (!silent) gone.forEach(id => photoHooks.deleted(id));
}
const newId = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* ---------- Teilen: unter iOS der einzige Weg in die Fotos-App ("Bild sichern") ---------- */
export async function sharePhoto(p, name) {
  const file = new File([p.blob], name + '.jpg', { type: 'image/jpeg' });
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = photoUrl(p); a.download = file.name; a.click();
}

/* ---------- Export/Import als Teil der JSON-Datei ---------- */
const toData = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });
export const exportPhotos = () => Promise.all(photos.map(async p => ({ id: p.id, d: p.d, t: p.t, data: await toData(p.blob) })));
export async function importPhotos(list = [], replace = false) {
  if (replace) await clearPhotos();
  for (const p of list) {
    if (!p?.data || photos.some(x => x.id === p.id)) continue;
    await putPhoto({ id: p.id, d: p.d, t: p.t || 0, blob: await (await fetch(p.data)).blob() });
  }
}

/* ---------- Bild verkleinern (lange Seite max. 1600 px) ---------- */
const MAX = 1600;
function toJpeg(src, sx, sy, sw, sh, mirror) {
  const k = Math.min(1, MAX / Math.max(sw, sh));
  const c = document.createElement('canvas'); c.width = Math.round(sw * k); c.height = Math.round(sh * k);
  const g = c.getContext('2d');
  if (mirror) { g.translate(c.width, 0); g.scale(-1, 1); }
  g.drawImage(src, sx, sy, sw, sh, 0, 0, c.width, c.height);
  return new Promise(r => c.toBlob(r, 'image/jpeg', 0.82));
}
export async function addFromFile(file) {
  const bmp = await createImageBitmap(file);
  const blob = await toJpeg(bmp, 0, 0, bmp.width, bmp.height);
  const p = { id: newId(), d: iso(file.lastModified ? new Date(file.lastModified) : today()), t: Date.now(), blob };
  return putPhoto(p);
}

/* ---------- Kamera mit halbtransparentem letztem Foto ---------- */
export async function openCamera({ ghost, label, onDone }) {
  if (!navigator.mediaDevices?.getUserMedia) return false;
  let facing = localStorage.getItem('preggo.camFacing') || 'environment', stream, shot;
  const el = document.createElement('div');
  el.className = 'cam';
  el.innerHTML = `<video playsinline muted autoplay></video>
    ${ghost ? `<img class="onion" src="${ghost}" alt="">` : ''}
    <img class="result" alt="" hidden>
    <div class="cam-top"><button class="cbtn" data-c="close" aria-label="Schließen">${icon('x')}</button><span class="cam-label">${label}</span><button class="cbtn" data-c="flip" aria-label="Kamera wechseln"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/></svg></button></div>
    <div class="cam-bot live">
      ${ghost ? `<label class="ghostctl"><span>Letztes Foto</span><input type="range" min="0" max="85" value="40" aria-label="Deckkraft letztes Foto"></label>` : '<p class="cam-hint">Erstes Foto. Ab dem nächsten liegt es hier halbtransparent drüber.</p>'}
      <button class="shutter" data-c="shot" aria-label="Foto aufnehmen"></button>
    </div>
    <div class="cam-bot done" hidden>
      <button class="btn" data-c="save">${icon('download')} In Fotos sichern</button>
      <div class="btnrow"><button class="btn ghost" data-c="again">Nochmal</button><button class="btn ghost" data-c="close">Fertig</button></div>
    </div>`;
  document.body.appendChild(el);
  document.body.classList.add('cam-open');
  const video = el.querySelector('video'), gimg = el.querySelector(".onion"), res = el.querySelector('.result');
  el.querySelector('input[type=range]')?.addEventListener('input', e => { gimg.style.opacity = e.target.value / 100; });
  if (gimg) gimg.style.opacity = .4;

  const stop = () => stream?.getTracks().forEach(t => t.stop());
  async function start() {
    stop();
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 4032 }, height: { ideal: 3024 } }, audio: false });
    } catch { close(); onDone?.(false); return; }
    video.srcObject = stream; video.classList.toggle('mirror', facing === 'user');
    await video.play().catch(() => {});
    fit();
  }
  // Rahmen genau im Format, das die Kamera liefert: nichts wird abgeschnitten, also kein Zoom-Eindruck
  function fit() {
    const vw = video.videoWidth, vh = video.videoHeight; if (!vw) return;
    const k = Math.min(innerWidth / vw, innerHeight / vh), w = Math.round(vw * k), h = Math.round(vh * k);
    for (const x of [video, gimg, res]) if (x) { x.style.width = w + 'px'; x.style.height = h + 'px'; }
  }
  video.addEventListener('loadedmetadata', fit);
  addEventListener('resize', fit);
  function close() { stop(); removeEventListener('resize', fit); el.remove(); document.body.classList.remove('cam-open'); }
  function mode(done) { el.querySelector('.live').hidden = done; el.querySelector('.done').hidden = !done; res.hidden = !done; video.hidden = done; if (gimg) gimg.hidden = done; }

  el.addEventListener('click', async e => {
    const c = e.target.closest('[data-c]')?.dataset.c; if (!c) return;
    if (c === 'close') { close(); onDone?.(true); }
    if (c === 'flip') { facing = facing === 'user' ? 'environment' : 'user'; localStorage.setItem('preggo.camFacing', facing); start(); }
    if (c === 'shot') {
      const vw = video.videoWidth, vh = video.videoHeight; if (!vw) return;
      // Genau den sichtbaren Ausschnitt speichern, damit die nächste Überblendung deckungsgleich ist
      const W = video.clientWidth, H = video.clientHeight, k = Math.max(W / vw, H / vh);
      const sw = W / k, sh = H / k;
      const blob = await toJpeg(video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, facing === 'user');
      shot = await putPhoto({ id: newId(), d: iso(today()), t: Date.now(), blob });
      res.src = photoUrl(shot); mode(true);
    }
    if (c === 'again' && shot) { await delPhoto(shot.id); shot = null; mode(false); }
    if (c === 'save' && shot) sharePhoto(shot, label.replace(/\W+/g, '-').toLowerCase() || 'bauchfoto');
  });
  await start();
  return true;
}
