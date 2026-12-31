// Datenexport: baut aus dem App-Stand ein druckfertiges Dokument (HTML), aus dem beide Apps ein PDF machen.
// Dieselbe Datei liegt in der nativen App unter src/lib/export-doc.js. Alles App-Spezifische kommt über ctx herein:
//   s        App-Stand (state)              today    heute als ISO-Datum
//   photos   [{ id, d }]                    tasks    { now, soon, later, done }, je [{ t, who, label }]
//   bag      [{ title, items: [{ id, t }] }]  apptCat  Termin -> Kategorie
//   loss     lossReport(state) aus data/loss.js, nur auf dem stillen Weg
//   FIRSTS, CONTACT_ROLES, PARTY_STEPS, FREEBIES, BABY_FIRSTS (sobald es die Momente mit Baby gibt)
// Nach der Geburt (s.birth) steht das Baby im Kopf statt der SSW. Ist s.ended gesetzt, zählt das Dokument nichts mehr.
// Nicht enthalten und bewusst so: die Väter-Reise. Sie liegt nur auf dem Handy des Partners und bleibt privat.

const DAY = 864e5;
const at = iso => new Date(iso + 'T12:00:00');
const fmt = (iso, o = { day: 'numeric', month: 'long', year: 'numeric' }) => at(iso).toLocaleDateString('de-DE', o);
const fmtDay = iso => fmt(iso, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const n1 = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const vals = (o = {}) => Object.keys(o).filter(k => o[k]);
const byName = (a, b) => a.localeCompare(b, 'de');
const chunk = (a, n) => a.reduce((r, x, i) => (i % n ? r[r.length - 1].push(x) : r.push([x]), r), []);

const since = (s, d) => 280 - Math.round((at(s.setup.et) - at(d)) / DAY);
const ssw = (s, d) => {
  if (s.birth?.date && d >= s.birth.date) return `Woche ${Math.floor(Math.round((at(d) - at(s.birth.date)) / DAY) / 7) + 1}`; // mit Baby
  if (s.ended && d > s.ended.date) return '';
  const x = since(s, d); return x < 0 ? '' : `SSW ${Math.floor(x / 7)}+${x % 7}`;
};
// Vor der Schwangerschaft "davor", nach einem Ende ohne Zählung bleibt die Stelle leer
const stage = (s, d) => ssw(s, d) || (since(s, d) < 0 ? 'davor' : '');
const who = (s, k) => k === 'sie' ? s.people.sie || 'Schwangere' : k === 'partner' ? s.people.partner || 'Partner:in' : 'beide';

/* ---------- Was gibt es? ---------- */
const firsts = c => {
  const titles = new Map([...[...c.FIRSTS, ...(c.BABY_FIRSTS || [])].flatMap(g => g.items), ...c.s.moments.customFirsts.map(x => [x.id, x.t])]);
  return Object.entries(c.s.moments.firsts).filter(([k, f]) => f && titles.has(k)).map(([k, f]) => ({ ...f, t: titles.get(k) })).sort((a, b) => a.d.localeCompare(b.d));
};
const likes = c => {
  const a = vals(c.s.names.votes.sie), b = vals(c.s.names.votes.partner);
  return { match: a.filter(n => b.includes(n)).sort(byName), sie: a.filter(n => !b.includes(n)).sort(byName), partner: b.filter(n => !a.includes(n)).sort(byName) };
};
const pairs = c => c.s.twins ? c.s.names.pairs : [];
const waves = c => c.s.contractions.filter(x => x.e);
const freebies = c => c.FREEBIES.flatMap(g => g.items).filter(i => c.s.gratis.done[i.id]);
const heard = (c, k = 'bingo') => Object.entries(c.s[k]?.tally || {}).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1] || byName(a[0], b[0]));
const unheard = (c, k = 'bingo') => (c.s[k]?.custom || []).filter(t => !(c.s[k].tally[t] > 0));
const partySteps = c => [...c.PARTY_STEPS, ...c.s.party.custom];

// n = Zahl der Einträge, sub = Zeile in der Auswahl. always = auch ohne eigene Einträge als Vorlage nützlich.
// off = nie vorausgewählt.
const SECTIONS = [
  { id: 'verlauf', title: 'Verlauf', n: c => { const l = c.loss; return l ? l.facts.length + l.log.length + l.hcg.length : 0; }, sub: (n, c) => [c.loss.facts.length && 'Angaben', c.loss.log.length && n1(c.loss.log.length, 'Tag', 'Tage'), c.loss.hcg.length && n1(c.loss.hcg.length, 'hCG-Wert', 'hCG-Werte')].filter(Boolean).join(', '), html: course },
  { id: 'termine', title: 'Termine', n: c => c.s.appts.length, sub: n => n1(n, 'Termin', 'Termine') + ' mit Ort und Notizen', html: appts },
  { id: 'fragen', title: 'Fragen', n: c => c.s.questions.length, sub: n => n1(n, 'Frage', 'Fragen') + ', mit Platz für Antworten', html: questions },
  { id: 'kontakte', title: 'Kontakte', n: c => c.s.contacts.length, sub: n => n1(n, 'Kontakt', 'Kontakte'), html: contacts },
  { id: 'aufgaben', title: 'Aufgaben', n: c => c.tasks.done.length + c.s.tasks.custom.filter(t => !c.s.tasks.done[t.id]).length, always: true,
    sub: (n, c) => `${c.tasks.now.length + c.tasks.soon.length + c.tasks.later.length} offen, ${c.tasks.done.length} erledigt`, html: tasks },
  { id: 'namen', title: 'Namen', n: c => likes(c).match.length + pairs(c).length + c.s.names.custom.length, sub: (n, c) => [n1(likes(c).match.length, 'Treffer', 'Treffer'), c.s.names.custom.length && n1(c.s.names.custom.length, 'eigener Vorschlag', 'eigene Vorschläge')].filter(Boolean).join(', '), html: names },
  { id: 'einzeln', title: 'Namen, die nur einer mag', n: c => likes(c).sie.length + likes(c).partner.length, off: true, sub: () => 'Verrät, was der andere gut findet', html: singles },
  { id: 'erste', title: 'Erste Male', n: c => firsts(c).length, sub: n => n1(n, 'Moment', 'Momente'), html: moments },
  { id: 'fotos', title: 'Bauchfotos', n: c => c.photos.length, sub: n => n1(n, 'Foto', 'Fotos'), html: pictures },
  { id: 'briefe', title: 'Briefe', n: c => c.s.moments.letters.length, sub: n => n1(n, 'Brief', 'Briefe'), html: letters },
  { id: 'bucket', title: 'Bucket-Liste', n: c => c.s.bucket.length, sub: n => n1(n, 'Wunsch', 'Wünsche'), html: bucket },
  { id: 'gelueste', title: 'Gelüste', n: c => c.s.cravings.length, sub: n => n1(n, 'Gelüst', 'Gelüste') + ' als Hitliste', html: cravings },
  { id: 'tasche', title: 'Kliniktasche', n: c => vals(c.s.bag.done).length + c.s.bag.custom.length, always: true, sub: () => 'Packliste zum Abhaken', html: bag },
  { id: 'party', title: 'Babyparty', n: c => (c.s.party.date ? 1 : 0) + c.s.party.guests.length + c.s.party.custom.length + vals(c.s.party.done).length, sub: (n, c) => c.s.party.guests.length ? n1(c.s.party.guests.length, 'Gast', 'Gäste') + ' und Planung' : 'Planung', html: party },
  { id: 'gratis', title: 'Gratis fürs Baby', n: c => freebies(c).length, sub: n => `${n} erledigt`, html: free },
  { id: 'wehen', title: 'Wehen', n: c => waves(c).length, sub: n => n1(n, 'Wehe', 'Wehen') + ' mit Dauer und Abstand', html: labour },
  { id: 'bingo', title: 'Bullshit-Bingo', n: c => heard(c).length + unheard(c).length, sub: n => n1(n, 'Spruch', 'Sprüche'), html: bingo },
  { id: 'wochenbett', title: 'Wochenbett-Bingo', n: c => heard(c, 'bingoBaby').length + unheard(c, 'bingoBaby').length, sub: n => n1(n, 'Feld', 'Felder'), html: c => bingo(c, 'bingoBaby') }
];

export const PRESETS = [
  ['alles', 'Alles', null],
  ['termin', 'Für den Termin', ['verlauf', 'termine', 'fragen', 'wehen']],
  ['erinnerungen', 'Erinnerungen', ['namen', 'erste', 'fotos', 'briefe', 'bucket', 'gelueste', 'bingo', 'wochenbett']]
];
/** Bereiche für die Auswahl: { id, title, sub, n, always, off } */
export const exportSections = c => SECTIONS.map(({ id, title, always, off, ...x }) => { const n = x.n(c); return { id, title, n, always: !!always && !c.s.ended, off: !!off, sub: x.sub(n, c) }; });
/** Vorauswahl. "Alles" nimmt jeden Bereich mit Einträgen, außer denen, die etwas verraten. */
export function presetPicks(c, key) {
  const only = PRESETS.find(p => p[0] === key)?.[2];
  return exportSections(c).filter(x => x.n && !x.off && (!only || only.includes(x.id))).map(x => x.id);
}
export const exportName = c => `Preggo-${c.today}`;

/* ---------- Bausteine ---------- */
const box = on => `<span class="bx${on ? ' on' : ''}">${on ? '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}</span>`;
const row = (left, title, meta = '', note = '') => `<div class="r"><div class="l">${left}</div><div class="b"><b>${esc(title)}</b>${meta ? `<span class="m">${esc(meta)}</span>` : ''}${note ? `<p>${esc(note)}</p>` : ''}</div></div>`;
const check = (on, title, meta) => row(box(on), title, meta);
const sub = t => `<h3>${esc(t)}</h3>`;
const cols = (items, n) => chunk(items, n).map(r => `<div class="cols">${r.map(x => `<div class="c${n}">${x}</div>`).join('')}</div>`);
// Überschrift bleibt immer beim ersten Eintrag: break-after wirkt nicht in jedem WebView, break-inside schon.
const group = (head, rows) => rows.length ? [`<div class="keep">${head}${rows[0]}</div>`, ...rows.slice(1)] : [];
const tags = list => [`<div class="tags">${list.map(n => `<span>${esc(n)}</span>`).join('')}</div>`];

/* ---------- Bereiche, jeder liefert eine Liste von Blöcken ---------- */
function course(c) {
  const l = c.loss, tr = (a, b, d) => `<div class="tr"><span>${esc(a)}</span><span>${esc(b)}</span><span>${esc(d)}</span></div>`;
  return [...cols(l.facts.map(([k, v]) => `<div class="card"><i class="eye">${esc(k)}</i><b>${esc(v)}</b></div>`), 2),
    ...(l.hcg.length ? group(sub('hCG-Werte in U/l'), l.hcg.map(x => tr(fmt(x.d), x.v, x.n || ''))) : []),
    ...(l.log.length ? group(sub('Tag für Tag'), l.log.map(x => row(`<span class="d">${esc(fmt(x.d, { day: 'numeric' }))}<i>${esc(fmt(x.d, { month: 'short' }))}</i></span>`, x.meta || 'Notiz', '', x.n))) : [])];
}
function appts(c) {
  const all = [...c.s.appts].sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
  const one = a => row(`<span class="d">${esc(fmt(a.date, { day: 'numeric' }))}<i>${esc(fmt(a.date, { month: 'short' }))}</i></span>`, a.title,
    [fmt(a.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), a.time && a.time + ' Uhr', ssw(c.s, a.date), c.apptCat(a), a.place].filter(Boolean).join(' · '), a.note);
  const next = all.filter(a => a.date >= c.today), past = all.filter(a => a.date < c.today);
  return past.length && next.length ? [...group(sub('Kommt noch'), next.map(one)), ...group(sub('War schon'), past.map(one))] : all.map(one);
}
function questions(c) {
  const open = c.s.questions.filter(q => !q.done), done = c.s.questions.filter(q => q.done), out = [];
  for (const k of [...new Set(open.map(q => q.for || ''))].sort((a, b) => !a - !b || byName(a, b)))
    out.push(...group(sub(k || 'Für alle'), open.filter(q => (q.for || '') === k).map(q => `<div class="q">${check(false, q.text)}<div class="ln"></div></div>`)));
  return [...out, ...group(sub('Schon gefragt'), done.map(q => check(true, q.text, q.for)))];
}
function contacts(c) {
  const i = r => { const x = c.CONTACT_ROLES.findIndex(([k]) => k === r); return x < 0 ? 99 : x; };
  const role = r => c.CONTACT_ROLES[i(r)]?.[1] || 'Kontakt';
  return cols([...c.s.contacts].sort((a, b) => i(a.role) - i(b.role)).map(k => `<div class="card"><i class="eye">${esc(role(k.role))}</i><b>${esc(k.name || role(k.role))}</b>${[k.phone, k.email].filter(Boolean).map(x => `<span class="m">${esc(x)}</span>`).join('')}${k.note ? `<p>${esc(k.note)}</p>` : ''}</div>`), 2);
}
function tasks(c) {
  const one = on => t => check(on, t.t, [t.label, t.who].filter(Boolean).join(' · '));
  return [['Jetzt', 'now'], ['Bald', 'soon'], ['Später', 'later'], ['Erledigt', 'done']].flatMap(([t, k]) => group(sub(t), cols(c.tasks[k].map(one(k === 'done')), 2)));
}
function names(c) {
  const { match } = likes(c), p = pairs(c), own = c.s.names.custom;
  return [...(match.length ? group(sub('Gefällt euch beiden'), tags(match)) : []),
    ...(p.length ? group(sub('Eure Paare'), tags(p.map(x => `${x.a} & ${x.b}`))) : []),
    ...(own.length ? group(sub('Selbst vorgeschlagen'), [`<p class="run">${own.map(esc).join(', ')}</p>`]) : [])];
}
function singles(c) {
  const l = likes(c);
  return ['sie', 'partner'].filter(k => l[k].length).flatMap(k => group(sub(`Nur ${who(c.s, k)}`), [`<p class="run">${l[k].map(esc).join(', ')}</p>`]));
}
function moments(c) { return firsts(c).map(f => row(`<span class="wk">${esc(stage(c.s, f.d))}</span>`, f.t, fmtDay(f.d), f.note)); }
function pictures(c) { return cols([...c.photos].sort((a, b) => a.d.localeCompare(b.d)).map(p => `<figure><img src="${esc(p.src)}" alt=""><figcaption><b>${esc(stage(c.s, p.d))}</b> ${esc(fmt(p.d, { day: 'numeric', month: 'short', year: 'numeric' }))}</figcaption></figure>`), 3); }
function letters(c) { return [...c.s.moments.letters].sort((a, b) => a.d.localeCompare(b.d)).map(l => `<div class="let"><i class="eye">${esc([ssw(c.s, l.d), fmt(l.d), 'von ' + who(c.s, l.by)].filter(Boolean).join(' · '))}</i><p>${esc(l.t)}</p></div>`); }
function bucket(c) { return cols([...c.s.bucket.filter(b => !b.done), ...c.s.bucket.filter(b => b.done)].map(b => check(b.done, b.t, b.done && b.d ? 'erlebt am ' + fmt(b.d) : '')), 2); }
function rank(list) {
  const max = Math.max(...list.map(x => x[1]), 1);
  return list.map(([t, n]) => `<div class="rk"><b>${esc(t)}</b><span class="bar"><span style="width:${Math.round(n / max * 100)}%"></span></span><i>${n}×</i></div>`);
}
function cravings(c) { return rank([...c.s.cravings].sort((a, b) => b.n - a.n || byName(a.t, b.t)).map(x => [x.t, x.n])); }
function bag(c) {
  const g = [...c.bag, ...(c.s.bag.custom.length ? [{ title: 'Eigene', items: c.s.bag.custom }] : [])];
  return g.flatMap(x => group(sub(x.title), cols(x.items.map(i => check(!!c.s.bag.done[i.id], i.t)), 2)));
}
function party(c) {
  const p = c.s.party, R = { ja: 'kommt', nein: 'kann nicht' };
  return [...(p.date ? [`<p class="lead">${esc(fmt(p.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}</p>`] : []),
    ...group(sub('Gäste'), cols(p.guests.map(g => check(g.s === 'ja', g.n, R[g.s] || 'noch offen')), 3)),
    ...group(sub('Planung'), cols(partySteps(c).map(x => check(!!p.done[x.id], x.t)), 2))];
}
function free(c) { return cols(freebies(c).map(i => check(true, i.n)), 3); }
function labour(c) {
  const w = [...waves(c)].sort((a, b) => a.s - b.s), ms = x => { const t = Math.round(x / 1000); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')} min`; };
  const local = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const head = '<div class="tr th"><span>Beginn</span><span>Dauer</span><span>Abstand</span></div>';
  return [...new Set(w.map(x => local(x.s)))].flatMap(d => group(sub(fmtDay(d)) + head, w.map((x, i) => [x, w[i - 1]]).filter(([x]) => local(x.s) === d)
    .map(([x, p]) => `<div class="tr"><span>${esc(new Date(x.s).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }))}</span><span>${ms(x.e - x.s)}</span><span>${p && x.s - p.s < 3 * 36e5 ? ms(x.s - p.s) : '–'}</span></div>`)));
}
function bingo(c, k = 'bingo') { return [...rank(heard(c, k)), ...(unheard(c, k).length ? group(sub('Selbst ergänzt, noch nicht angetippt'), [`<p class="run">${unheard(c, k).map(esc).join(', ')}</p>`]) : [])]; }

/* ---------- Kopf ---------- */
function cover(c) {
  const { s } = c, b = s.birth?.date ? s.birth : null, x = since(s, c.today), w = Math.floor(x / 7), on = !b && !s.ended && x >= 0 && w < 43;
  const names = [s.people.sie, s.people.partner].filter(Boolean).join(' & ');
  const title = b && !s.ended ? b.name || (s.twins ? 'Eure Babys' : 'Euer Baby') : names || 'Unsere Daten';
  const bars = Array.from({ length: 40 }, (_, i) => `<rect x="${i * 10}" y="${i < w ? 0 : 5}" width="6" height="${i < w ? 16 : 6}" rx="3" fill="${i < w ? '#fd8cc5' : '#fff'}" fill-opacity="${i < w ? 1 : .45}"/>`).join('');
  const facts = [
    s.ended && b?.name && ['Name', b.name], b && ['Geboren am', fmt(b.date)], b?.weight && ['Gewicht', b.weight], b?.length && ['Größe', b.length],
    title !== names && names && ['Wer', names], !b && !s.ended && ['Errechneter Termin', fmt(s.setup.et)], !b && !s.ended && s.twins && ['Mit', 'Zwillingen']
  ].filter(Boolean);
  return `<header${s.ended ? ' class="quiet"' : ''}><div class="top"><span>Preggo</span><span>${esc(fmt(c.today))}</span></div>
    ${on ? `<h1><small>SSW</small>${w}+${x % 7}</h1><svg class="weeks" viewBox="0 0 396 16">${bars}</svg>` : `<h1 class="word">${esc(title)}</h1>`}
    ${facts.length ? `<div class="facts">${facts.map(([k, v]) => `<span><i>${k}</i>${esc(v)}</span>`).join('')}</div>` : ''}</header>`;
}

/* ---------- Aussehen: Papier, Mohnrot, Pink, Bordeaux ---------- */
// k = CSS-Pixel je Punkt: 4/3 im Browser und auf Android, 1 auf iOS (dort ist die Druckseite 595 px breit)
const PAGE = '@page{size:A4;margin:14mm 14mm 17mm;@bottom-right{content:counter(page) " / " counter(pages);font:700 8pt Nunito,sans-serif;color:#8a6f72}}';
const css = k => {
  const u = n => (n * k).toFixed(2).replace(/\.?0+$/, '') + 'px';
  return `.px,.px *{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.px{font-family:Nunito,-apple-system,Roboto,sans-serif;font-size:${u(10)};line-height:1.45;color:#2b1419;background:#fff;text-align:left}
.px p,.px h1,.px h2,.px h3,.px figure{margin:0}.px i{font-style:normal}.px b{font-weight:700}
.px header{background:#e0302a;color:#fff;border-radius:${u(16)};padding:${u(18)} ${u(22)} ${u(20)};break-inside:avoid}
.px .top{display:flex;justify-content:space-between;font-weight:700;font-size:${u(9.5)}}
.px h1{font-family:Fraunces,Georgia,serif;font-weight:600;font-size:${u(62)};line-height:1;letter-spacing:-.03em;color:#fff;margin:${u(20)} 0 ${u(14)}}
.px h1 small{font-size:${u(20)};letter-spacing:0;margin-right:${u(8)};color:#ffe4f0;font-weight:inherit}
.px h1.word{font-size:${u(36)};line-height:1.1;letter-spacing:-.02em;margin-bottom:0;overflow-wrap:anywhere}
.px .quiet{background:#faf3f0;color:#2b1419}.px .quiet h1{color:#5b0733}.px .quiet .facts i{color:#8a6f72}
.px .weeks{display:block;width:100%;height:auto}
.px .facts{display:flex;flex-wrap:wrap;margin-top:${u(14)};font-weight:700;font-size:${u(11)}}
.px .facts span{margin-right:${u(28)}}.px .facts i{display:block;font-weight:400;font-size:${u(8.5)};color:#ffe4f0}
.px section{margin-top:${u(26)}}
.px .keep,.px .r,.px .q,.px .card,.px .cols,.px .rk,.px .tr{break-inside:avoid;page-break-inside:avoid}
.px h2{font-family:Fraunces,Georgia,serif;font-weight:600;font-size:${u(21)};line-height:1.15;letter-spacing:-.01em;color:#5b0733;padding-bottom:${u(7)};margin-bottom:${u(4)};border-bottom:${u(1.5)} solid #5b0733}
.px h3{font-size:${u(10)};font-weight:800;color:#c81e19;padding:${u(11)} 0 ${u(3)}}
.px .r{display:flex;padding:${u(5.5)} 0}.px .l{flex:none;margin-right:${u(9)}}.px .b{flex:1;min-width:0;overflow-wrap:anywhere}
.px .b b,.px .card b{display:block}.px .m{display:block;color:#8a6f72;font-size:${u(8.8)}}
.px .b p,.px .card p{white-space:pre-line;margin-top:${u(2)}}
.px .bx{display:block;width:${u(12)};height:${u(12)};margin-top:${u(1.5)};border:${u(1.2)} solid #c9a3a6;border-radius:${u(4)}}
.px .bx.on{background:#d8211b;border-color:#d8211b}.px .bx svg{display:block;width:100%;height:100%}
.px .d{display:block;width:${u(34)};text-align:center;background:#ffe1ee;color:#5b0733;border-radius:${u(8)};padding:${u(4)} 0 ${u(3)};font-weight:800;font-size:${u(14)};line-height:1.05}
.px .d i{display:block;font-size:${u(8)};font-weight:700}
.px .wk{display:block;width:${u(56)};color:#5b0733;font-weight:800}
.px .q .ln{height:${u(20)};margin:0 0 ${u(6)} ${u(21)};border-bottom:${u(.8)} solid #e3cfcb}
.px .cols{display:flex;margin:0 ${u(-7)}}.px .cols>div{padding:0 ${u(7)}}.px .c2{width:50%}.px .c3{width:33.333%}
.px .card{height:100%;background:#faf3f0;border-radius:${u(10)};padding:${u(10)} ${u(12)}}.px .cols:has(.card),.px .cols:has(figure){margin-top:${u(10)}}
.px .eye{display:block;font-size:${u(8.8)};font-weight:700;color:#c81e19}
.px .tags{padding-top:${u(3)}}.px .tags span{display:inline-block;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:${u(14)};color:#5b0733;background:#ffe1ee;border-radius:${u(99)};padding:${u(3)} ${u(12)};margin:0 ${u(5)} ${u(6)} 0}
.px figure img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:${u(10)};background:#f6e9e6}
.px figcaption{font-size:${u(8.8)};color:#8a6f72;padding:${u(4)} 0 ${u(2)}}.px figcaption b{color:#5b0733}
.px .let{padding:${u(9)} 0;border-bottom:${u(.8)} solid #f0deda}.px .let p{white-space:pre-line;font-size:${u(10.5)};line-height:1.55}
.px .rk{display:flex;align-items:center;padding:${u(4)} 0}.px .rk b{width:45%;padding-right:${u(10)};overflow-wrap:anywhere}.px .rk i{width:${u(34)};text-align:right;font-weight:800;color:#5b0733}
.px .bar{flex:1;height:${u(7)};border-radius:${u(7)};background:#f6e9e6;overflow:hidden}.px .bar span{display:block;height:100%;background:#fd8cc5;border-radius:${u(7)}}
.px .tr{display:flex;padding:${u(4)} 0;border-bottom:${u(.8)} solid #f0deda}.px .tr span{width:33.333%;font-variant-numeric:tabular-nums}.px .th{color:#8a6f72;font-size:${u(8.8)}}
.px .lead{font-weight:700;font-size:${u(12)};padding-top:${u(8)}}.px .run{padding:${u(2)} 0}
.px footer{margin-top:${u(28)};padding-top:${u(8)};border-top:${u(.8)} solid #f0deda;font-size:${u(8.5)};color:#8a6f72;break-inside:avoid}`;
};

/** Liefert { page, css, body }, page ist die @page-Regel (Seitenränder und Seitenzahlen, iOS macht das selbst). picks = Liste der Bereichs-ids, ctx.photos braucht hier zusätzlich src. */
export function buildExport(ctx, picks, { k = 4 / 3 } = {}) {
  const body = SECTIONS.filter(x => picks.includes(x.id)).map(x => { const b = x.html(ctx); return b.length ? `<section>${group(`<h2>${esc(x.title)}</h2>`, b).join('')}</section>` : ''; }).join('');
  return { page: PAGE, css: css(k), body: `<div class="px">${cover(ctx)}${body}<footer>Erstellt mit Preggo aus euren eigenen Einträgen. Kein medizinisches Dokument, es gilt, was im Mutterpass steht.</footer></div>` };
}
/** Eigenständige Seite für den PDF-Druck der nativen App */
export const exportPage = (ctx, picks, { fonts = '', k = 4 / 3, page = true } = {}) => { const x = buildExport(ctx, picks, { k }); return `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(exportName(ctx))}</title><style>${fonts}html,body{margin:0;padding:0}${page ? x.page : ''}${x.css}</style></head><body>${x.body}</body></html>`; };
