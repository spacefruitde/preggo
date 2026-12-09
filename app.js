const $ = s => document.querySelector(s);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('preggo.' + k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem('preggo.' + k, JSON.stringify(v)); }
};
const WHO = { partner: 'Partner:in', sie: 'Schwangere', beide: 'beide' };
let tab = location.hash.slice(1) || 'heute';

function preg() {
  const et = store.get('et');
  if (!et) return null;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const days = Math.round((new Date(et + 'T00:00:00') - today) / 864e5);
  const since = 280 - days;
  return { et, days, w: Math.floor(since / 7), d: ((since % 7) + 7) % 7 };
}

function todoState(t, w) {
  if (w < t.from) return ['later', `ab SSW ${t.from}`];
  if (w >= t.until) return ['now', 'am besten jetzt'];
  if (t.until - w <= 2) return ['soon', `bis SSW ${t.until}`];
  return ['later', `jetzt sinnvoll, bis SSW ${t.until}`];
}

function allTodos() { return TODOS.concat(store.get('custom', [])); }

function todoHTML(t, w) {
  const done = store.get('done', {})[t.id];
  const who = store.get('who', {})[t.id] || t.who;
  const [cls, txt] = t.from != null ? todoState(t, w) : ['later', 'eigenes'];
  return `<div class="todo ${done ? 'done' : ''}">
    <input type="checkbox" data-done="${t.id}" ${done ? 'checked' : ''} aria-label="erledigt">
    <div class="t"><div class="title">${t.t}</div>
      <div class="meta"><span class="pill ${done ? '' : cls}">${done ? 'erledigt' : txt}</span>
      <select class="who" data-who="${t.id}">${Object.entries(WHO).map(([k, v]) => `<option value="${k}" ${k === who ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
      ${t.note ? `<details><summary>Warum, wann?</summary><div class="small">${t.note}</div></details>` : ''}
    </div></div>`;
}

const METHODS = {
  et: ['Ich kenne den ET (z. B. aus dem Mutterpass)', 'Errechneter Geburtstermin'],
  lmp: ['Erster Tag der letzten Periode', 'Erster Tag der letzten Periode'],
  conc: ['Eisprung bekannt (z. B. per Test oder Zyklus-App)', 'Datum des Eisprungs'],
  ivf5: ['Kinderwunschbehandlung: Transfer Tag-5-Embryo', 'Datum des Transfers'],
  ivf3: ['Kinderwunschbehandlung: Transfer Tag-3-Embryo', 'Datum des Transfers']
};
function addDays(iso, n) { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
function calcEt(m, date, cycle) {
  if (m === 'et') return date;
  if (m === 'lmp') return addDays(date, 280 + (cycle - 28)); // erweiterte Naegele-Regel
  if (m === 'conc') return addDays(date, 266);
  if (m === 'ivf5') return addDays(date, 261);
  if (m === 'ivf3') return addDays(date, 263);
}
function setup() {
  const m = store.get('method', 'lmp');
  return `<h1>Willkommen bei Preggo</h1>
  <p class="sub">Ruhig planen, mit Vorfreude. Alles bleibt auf diesem Gerät.</p>
  <div class="card"><label>Wovon wollt ihr ausgehen?<br><select id="method">${Object.entries(METHODS).map(([k, v]) => `<option value="${k}" ${k === m ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></label>
  <p><label>${METHODS[m][1]}<br><input type="date" id="d"></label></p>
  ${m === 'lmp' ? `<p><label>Durchschnittliche Zykluslänge (Tage)<br><input type="number" id="cycle" value="28" min="20" max="45" inputmode="numeric"></label></p>` : ''}
  ${m === 'conc' ? `<p class="small">Die Befruchtung passiert innerhalb etwa eines Tages nach dem Eisprung. Das Datum vom Sex kann bis zu 5 Tage davor liegen, das ist also nicht dasselbe.</p>` : ''}
  <p class="small" id="preview"></p>
  <button class="btn" id="saveEt">Los geht's</button></div>
  <p class="small">Weicht der Ultraschall deutlich ab, legt die Praxis den ET oft neu fest. Dann einfach „Ich kenne den ET“ wählen und den Termin aus dem Mutterpass eintragen.</p>`;
}
function etFromForm() {
  const d = $('#d') && $('#d').value; if (!d) return null;
  const c = parseInt(($('#cycle') || {}).value || 28, 10) || 28;
  return calcEt(store.get('method', 'lmp'), d, Math.min(45, Math.max(20, c)));
}

function heute(p) {
  const wk = Math.min(Math.max(p.w, 4), 40);
  const [name, emoji, size] = BABY[wk];
  const pct = Math.min(100, Math.max(0, (280 - p.days) / 280 * 100));
  const done = store.get('done', {});
  const next = allTodos().filter(t => !done[t.id] && t.from != null && t.from <= p.w).sort((a, b) => a.until - b.until).slice(0, 3);
  const dayTxt = p.days > 1 ? `noch ${p.days} Tage bis zum ET` : p.days === 1 ? 'morgen ist ET' : p.days === 0 ? 'heute ist ET' : `${-p.days} Tage über ET, ganz normal`;
  return `<p class="sub">${new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
  <h1>SSW ${p.w}+${p.d}</h1><p class="sub">${p.w + 1}. Schwangerschaftswoche · ${dayTxt}</p>
  <div class="bar"><i style="width:${pct}%"></i></div>
  <div class="card center"><div class="big">${emoji}</div>
    <div>Euer Baby ist diese Woche etwa so groß wie:</div><div><b>${name}</b></div>
    <div class="small">ca. ${size}${wk < 20 ? ' (Scheitel bis Steiß)' : ' (Scheitel bis Ferse)'}</div></div>
  <h2>Gerade dran</h2>
  <div class="card">${next.length ? next.map(t => todoHTML(t, p.w)).join('') : '<p class="small">Gerade nichts offen. Genießt die Woche.</p>'}</div>
  <p class="small center">ET: ${new Date(p.et).toLocaleDateString('de-DE')} · <button class="link" id="resetEt">ändern</button></p>`;
}

function todos(p) {
  const done = store.get('done', {});
  const list = allTodos().slice().sort((a, b) => (!!done[a.id] - !!done[b.id]) || ((a.until ?? 99) - (b.until ?? 99)));
  return `<h1>To-dos</h1><p class="sub">Mit Zeitfenstern: ab wann es sinnvoll ist und bis wann es entspannt reicht.</p>
  <div class="card">${list.map(t => todoHTML(t, p.w)).join('')}</div>
  <div class="card"><div class="row"><input type="text" id="newTodo" placeholder="Eigenes To-do"></div>
  <button class="btn" id="addTodo">Hinzufügen</button></div>`;
}

function essen() {
  const q = (store.get('q', '') || '').toLowerCase();
  const list = FOODS.filter(f => f.n.toLowerCase().includes(q));
  const lbl = { ok: 'Passt', vorsicht: 'Mit Bedacht', meiden: 'Lieber nicht' };
  return `<h1>Darf ich das essen?</h1>
  <input type="search" id="q" placeholder="z. B. Mozzarella, Sushi" value="${q}">
  <div class="card">${list.length ? list.map(f => `<div class="food"><b><span class="dot ${f.s}"></span>${f.n}</b> <span class="small">· ${lbl[f.s]}</span>
    <div>${f.a}</div>${f.w ? `<details><summary>Schon gegessen, was nun?</summary><div class="small">${f.w}</div></details>` : ''}</div>`).join('')
    : '<p class="small">Nicht in der Liste. Dann helfen die 5 Regeln unten.</p>'}</div>
  <h2>Die 5 Regeln</h2><div class="card"><ol>${RULES.map(r => `<li>${r}</li>`).join('')}</ol></div>
  <p class="small">Quellen: ${SOURCES.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(' · ')}. Keine medizinische Beratung, im Zweifel Hebamme oder Praxis fragen.</p>`;
}

function render() {
  const p = preg();
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  $('#tabs').style.display = p ? 'flex' : 'none';
  $('#app').innerHTML = !p ? setup() : tab === 'todos' ? todos(p) : tab === 'essen' ? essen() : heute(p);
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-tab]');
  if (b) { tab = b.dataset.tab; location.hash = tab; render(); scrollTo(0, 0); }
  if (e.target.id === 'saveEt') { const et = etFromForm(); if (et) { store.set('et', et); render(); } }
  if (e.target.id === 'resetEt') { store.set('et', null); render(); }
  if (e.target.id === 'addTodo') {
    const v = $('#newTodo').value.trim(); if (!v) return;
    store.set('custom', store.get('custom', []).concat({ id: 'c' + Date.now(), t: v, who: 'beide' })); render();
  }
});
document.addEventListener('change', e => {
  if (e.target.id === 'method') { store.set('method', e.target.value); render(); return; }
  if (e.target.id === 'd' || e.target.id === 'cycle') { const et = etFromForm(); $('#preview').textContent = et ? 'Errechneter Termin: ' + new Date(et + 'T12:00:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }) : ''; }
  const id = e.target.dataset.done, w = e.target.dataset.who;
  if (id) { const d = store.get('done', {}); d[id] = e.target.checked; store.set('done', d); render(); }
  if (w) { const m = store.get('who', {}); m[w] = e.target.value; store.set('who', m); }
});
document.addEventListener('input', e => {
  if (e.target.id === 'cycle') { const et = etFromForm(); if (et) $('#preview').textContent = 'Errechneter Termin: ' + new Date(et + 'T12:00:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }); }
  if (e.target.id === 'q') { store.set('q', e.target.value); const pos = e.target.selectionStart; render(); const q = $('#q'); q.focus(); q.setSelectionRange(pos, pos); }
});
render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
