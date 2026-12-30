// Kern: Speicher, Datum/SSW, Icons, kleine UI-Helfer
const KEY = 'preggo.v2';

const DEFAULT = {
  setup: null,               // { et, method, input, cycle }
  twins: false,              // Zwillings-Modus, siehe data/twins.js
  birth: null,               // { date, name, weight, length } sobald das Baby da ist, siehe data/baby.js
  ended: null,               // { date }: stiller Weg, die App zählt nicht mehr
  loss: { facts: {}, log: [], hcg: [] },   // Verlauf nach einer Fehlgeburt, siehe data/loss.js
  past: [],                  // frühere Schwangerschaften, siehe data/loss.js
  people: { sie: '', partner: '' },
  tasks: { done: {}, who: {}, hidden: {}, custom: [] },
  appts: [], questions: [], contacts: [],
  bag: { done: {}, custom: [] },
  gratis: { done: {} },
  party: { date: '', done: {}, custom: [], guests: [] },   // guests: { id, n, s } mit s = '' | 'ja' | 'nein'
  bingo: { marked: [], custom: [], counts: {}, tally: {} },
  bingoBaby: { marked: [], custom: [], counts: {}, tally: {} },   // Wochenbett-Karte
  names: { turn: 'sie', votes: { sie: {}, partner: {} }, custom: [], filter: 'alle', pairs: [] },   // pairs: { id, a, b }, nur im Zwillings-Modus sichtbar
  contractions: [],
  foodRecent: [],
  moments: { firsts: {}, customFirsts: [], letters: [] },
  bucket: [],
  cravings: []
};

function migrate() {
  const old = k => { try { return JSON.parse(localStorage.getItem('preggo.' + k)); } catch { return null; } };
  const et = old('et');
  if (!et) return null;
  const s = structuredClone(DEFAULT);
  s.setup = { et, method: 'et', input: et };
  s.tasks.done = old('done') || {};
  s.tasks.who = old('who') || {};
  s.tasks.custom = (old('custom') || []).map(c => ({ ...c, who: c.who === 'ben' ? 'partner' : c.who }));
  return s;
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return deepMerge(structuredClone(DEFAULT), JSON.parse(raw));
  } catch {}
  return migrate() || structuredClone(DEFAULT);
}
function deepMerge(a, b) {
  for (const k in b) {
    if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) deepMerge(a[k], b[k]);
    else a[k] = b[k];
  }
  return a;
}

export const state = load();
const listeners = new Set();
export function save() { localStorage.setItem(KEY, JSON.stringify(state)); listeners.forEach(f => f()); }
export function onSave(f) { listeners.add(f); }
export function replaceState(next) {
  for (const k of Object.keys(state)) delete state[k];
  Object.assign(state, deepMerge(structuredClone(DEFAULT), next));
  save();
}
export const normalize = x => deepMerge(structuredClone(DEFAULT), structuredClone(x || {}));
export function resetState() { localStorage.removeItem(KEY); replaceState(structuredClone(DEFAULT)); }
export const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);

/* ---------- Text ---------- */
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export function who(k) {
  if (k === 'sie') return state.people.sie || 'Schwangere';
  if (k === 'partner') return state.people.partner || 'Partner:in';
  return 'beide';
}
export const WHO_ORDER = ['beide', 'sie', 'partner'];

/* ---------- Datum ---------- */
export const today = () => { const d = new Date(); d.setHours(12, 0, 0, 0); return d; };
export const parse = iso => new Date(iso + 'T12:00:00');
export const iso = d => { const z = new Date(d); z.setHours(12, 0, 0, 0); return z.toISOString().slice(0, 10); };
export const addDays = (isoStr, n) => { const d = parse(isoStr); d.setDate(d.getDate() + n); return iso(d); };
export const daysBetween = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
export const fmt = (isoStr, o = { day: 'numeric', month: 'long' }) => parse(isoStr).toLocaleDateString('de-DE', o);
export const fmtLong = isoStr => fmt(isoStr, { weekday: 'long', day: 'numeric', month: 'long' });
export const fmtShort = isoStr => fmt(isoStr, { day: 'numeric', month: 'short' });

export const METHODS = {
  lmp: { label: 'Erster Tag der letzten Periode', field: 'Erster Tag der letzten Periode', hint: 'Die übliche Rechnung, auch beim Frauenarzt.' },
  et: { label: 'Wir kennen den ET schon', field: 'Errechneter Geburtstermin', hint: 'Steht im Mutterpass. Hat die Praxis ihn per Ultraschall korrigiert, nehmt diesen.' },
  conc: { label: 'Der Eisprung ist bekannt', field: 'Datum des Eisprungs', hint: 'Die Befruchtung passiert innerhalb etwa eines Tages danach. Das Datum vom Sex kann bis zu 5 Tage davor liegen.' },
  ivf5: { label: 'Kinderwunsch: Transfer Tag-5-Embryo', field: 'Datum des Transfers', hint: '' },
  ivf3: { label: 'Kinderwunsch: Transfer Tag-3-Embryo', field: 'Datum des Transfers', hint: '' }
};
export function calcEt(method, date, cycle = 28) {
  if (!date) return null;
  if (method === 'et') return date;
  if (method === 'lmp') return addDays(date, 280 + (cycle - 28));
  if (method === 'conc') return addDays(date, 266);
  if (method === 'ivf5') return addDays(date, 261);
  if (method === 'ivf3') return addDays(date, 263);
  return null;
}

// Schwangerschaftsstand
export function preg() {
  if (!state.setup?.et) return null;
  const et = state.setup.et;
  const days = daysBetween(iso(today()), et);       // Tage bis ET
  const since = 280 - days;                          // Tage seit "letzter Periode"
  const w = Math.floor(since / 7), d = ((since % 7) + 7) % 7;
  const tri = w < 13 ? 1 : w < 27 ? 2 : 3;
  return { et, days, since, w, d, tri, pct: Math.min(1, Math.max(0, since / 280)) };
}
// Datum, an dem SSW n+0 beginnt
export const dateOfWeek = n => addDays(state.setup.et, (n - 40) * 7);

/* ---------- Icons (eigene, schlichte Linien) ---------- */
const P = {
  home: '<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z"/>',
  week: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
  plan: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8 12 2.5 2.5L16 9"/>',
  food: '<path d="M7 3v8a2 2 0 0 0 2 2v8M9 3v6M5 3v6M17 21V3c-2.5 1-3.5 4-3.5 7 0 2 1 3 3.5 3"/>',
  more: '<circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  phone: '<path d="M6.5 4h3l1.5 4-2 1.3a10 10 0 0 0 5.7 5.7L16 13l4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4z"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
  trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>',
  edit: '<path d="M5 19h4L19 9l-4-4L5 15z"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  q: '<path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><circle cx="12" cy="17.5" r=".6"/><circle cx="12" cy="12" r="9"/>',
  users: '<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="10" r="2.5"/><path d="M16 14.6A4.5 4.5 0 0 1 21 19"/>',
  heart: '<path d="M12 19s-7-4.3-7-9.5A3.8 3.8 0 0 1 12 7a3.8 3.8 0 0 1 7 2.5C19 14.7 12 19 12 19z"/>',
  baby: '<circle cx="12" cy="12" r="8"/><circle cx="9.5" cy="11" r=".7"/><circle cx="14.5" cy="11" r=".7"/><path d="M9.5 14.5a3.5 3.5 0 0 0 5 0"/>',
  body: '<path d="M12 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM8 21l1-7-2-4 5-1 5 1-2 4 1 7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  alert: '<path d="M12 4 3 20h18z"/><path d="M12 10v4M12 17v.5"/>',
  book: '<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h9"/>',
  bag: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  grid: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>',
  timer: '<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 2M10 3h4"/>',
  gift: '<rect x="4" y="9" width="16" height="4" rx="1"/><path d="M5.5 13v7h13v-7M12 9v11M12 9S8 9 7.5 6.8 9.5 3.5 12 9c2.5-5.5 5-4.4 4.5-2.200S12 9 12 9z"/>',
  cake: '<path d="M4 20h16M5.5 20v-7a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v7M5.5 15.5c2 1.5 3 1.5 4.5 0 1.5 1.5 2.5 1.5 4 0 1.5 1.5 2.5 1.5 4.5 0M12 11V7.5M12 5V4"/>',
  euro: '<path d="M17 6.5A6.5 6.5 0 1 0 17 17.5M5 10.5h8M5 13.5h7"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  upload: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="m8.3 10.8 6.4-3.6M8.3 13.2l6.4 3.6"/>',
  pin: '<path d="M12 21s-6-5.5-6-10.5a6 6 0 0 1 12 0C18 15.5 12 21 12 21z"/><circle cx="12" cy="10.5" r="2"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  sparkle: '<path d="M12 3c.8 4.6 2.4 6.2 7 7-4.6.8-6.2 2.4-7 7-.8-4.6-2.4-6.2-7-7 4.6-.8 6.2-2.4 7-7z"/>',
  leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l7-7"/>',
  camera: '<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H8l1.5-2h5L16 6h1.5A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.5"/>',
  star: '<path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

/* ---------- UI-Helfer ---------- */
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

let toastTimer;
export function toast(msg, undo) {
  $('.toast')?.remove(); clearTimeout(toastTimer);
  const t = document.createElement('div');
  t.className = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button type="button">Rückgängig</button>' : ''}`;
  if (undo) t.querySelector('button').onclick = () => { undo(); t.remove(); };
  document.body.appendChild(t);
  toastTimer = setTimeout(() => t.remove(), undo ? 5000 : 2500);
}

// Bottom-Sheet mit Formular. fields: [{name,label,type,value,options,hint,required,placeholder}]
export function sheet({ title, body = '', fields = [], submit = 'Speichern', onSubmit, onDelete, deleteLabel = 'Löschen' }) {
  const d = document.createElement('dialog');
  d.className = 'sheet';
  const inputs = fields.map(f => {
    const id = 'f_' + f.name;
    let ctl;
    if (f.type === 'select') ctl = `<select id="${id}" name="${f.name}">${f.options.map(([v, l]) => `<option value="${esc(v)}" ${v === f.value ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
    else if (f.type === 'textarea') ctl = `<textarea id="${id}" name="${f.name}" placeholder="${esc(f.placeholder || '')}">${esc(f.value || '')}</textarea>`;
    else ctl = `<input id="${id}" name="${f.name}" type="${f.type || 'text'}" value="${esc(f.value || '')}" placeholder="${esc(f.placeholder || '')}" ${f.required ? 'required' : ''} ${f.type === 'tel' ? 'inputmode="tel"' : ''} autocomplete="${f.autocomplete || 'off'}"${f.minlength ? ` minlength="${f.minlength}"` : ''}>`;
    return `<label class="f" for="${id}"><span>${esc(f.label)}</span>${ctl}${f.hint ? `<div class="hint">${esc(f.hint)}</div>` : ''}</label>`;
  }).join('');
  d.innerHTML = `<div class="grab"></div><div class="hd"><h3>${esc(title)}</h3><button class="iconbtn" data-close aria-label="Schließen">${icon('x')}</button></div>
    <form class="bd" method="dialog">${body}${inputs}
    ${onSubmit ? `<button class="btn block" type="submit">${esc(submit)}</button>` : ''}
    ${onDelete ? `<button class="btn block danger" type="button" data-del style="margin-top:10px">${esc(deleteLabel)}</button>` : ''}</form>`;
  document.body.appendChild(d);
  const close = () => { d.close(); };
  d.addEventListener('close', () => d.remove());
  d.querySelector('[data-close]').onclick = close;
  d.addEventListener('click', e => { if (e.target === d) close(); });
  d.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
    if (!onSubmit) return close();
    const data = Object.fromEntries(new FormData(e.target).entries());
    for (const k in data) data[k] = data[k].trim();
    if (onSubmit(data, d) !== false) close();
  });
  if (onDelete) d.querySelector('[data-del]').onclick = () => { onDelete(); close(); };
  d.showModal();
  const first = d.querySelector('input,textarea,select');
  if (first && !('ontouchstart' in window)) first.focus();
  return d;
}

export function download(name, text, type = 'text/plain') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
