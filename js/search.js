// Globale Suche: baut aus Inhalten und App-Stand eine Trefferliste. Läuft nur auf dem Gerät, nichts wird gesendet.
// Dieselbe Datei liegt in der nativen App unter src/lib/search.js, bitte gleich halten. Alles App-Spezifische kommt herein:
//   D    Inhalte (FOODS, NORMAL, BABY_NORMAL, MUM_NORMAL, MYTHS, WORRIES, FREEBIES, PARTY_STEPS, PARTY_IDEAS, QUIET)
//   ctx  s         App-Stand (state)             today    heute als ISO-Datum
//        phase     preg | late | baby | ended    partner  true = Vater-Bereich anbieten
//        weeks     [{ n, W, M }]                 week     aktuelle SSW, spätere gelten als „kommt noch“
//        babyWeeks [{ n, W }]                    babyWeek aktuelle Woche mit Baby
//        tasks     [{ t, label }]                fixed    [{ t, date, to }]
//        guide     [{ t, calm, body }]           bag      [{ title, items: [{ id, t }] }]
//        firsts    [[id, Titel]]                 roles    [[id, Rolle]]
//        loss      nur auf dem stillen Weg: { facts: [[Name, Wert]], rows: [{ t, s }], ask: [{ t, items: [[Frage, für wen]] }], info: [{ t, a }] }
// Ein Treffer: { g Gruppe, t Titel, s Text, v Essens-Urteil, soon kommt noch, go Ziel }
//   go: { p Seite, tab Reiter, id Eintrag, f Titel, der auf der Zielseite aufgeklappt und gezeigt wird }
// Bewusst nicht durchsuchbar: Briefe ans Baby (kommen raus), einzelne Namensstimmen (sonst verrät die Suche, was der andere
// gewählt hat) und die Väter-Reise (bleibt privat). Auf dem stillen Weg gibt es nur eigene Einträge, Hilfe und
// was zum Verlust gehört, keine anderen Inhalte. Nach einem Neuanfang ist aus früheren Schwangerschaften nichts mehr zu finden, nur die Seite dazu.

export const norm = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
const flat = s => ` ${norm(s).replace(/[^a-z0-9]+/g, ' ').trim()} `;
const plain = html => String(html ?? '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const day = iso => new Date(iso + 'T12:00:00').toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'long' });
const join = (...a) => a.filter(Boolean).join(' · ');
const text = a => a.filter(Boolean).join(' ');

// Reihenfolge gilt bei gleich guten Treffern
export const GROUPS = [
  ['eigen', 'Eure Einträge', 'heart'], ['bereich', 'Bereiche', 'grid'], ['hilfe', 'Hilfe', 'phone'], ['verlust', 'Gut zu wissen', 'book'], ['fragen', 'Fragen für den Termin', 'q'], ['essen', 'Darf ich das essen?', 'food'],
  ['normal', 'Ist das normal?', 'q'], ['sorgen', 'Sorgen erklärt', 'book'], ['mythen', 'Mythen', 'sparkle'], ['aufgaben', 'Aufgaben', 'plan'],
  ['geld', 'Geld & Behörden', 'euro'], ['gratis', 'Gratis fürs Baby', 'gift'], ['termine', 'Feste Termine', 'cal'], ['wochen', 'Woche für Woche', 'week'],
  ['tasche', 'Kliniktasche', 'bag'], ['erste', 'Erste Male', 'heart'], ['party', 'Babyparty', 'cake']
];

export const IDEAS = {
  preg: ['Sushi', 'Übelkeit', 'Elterngeld', 'Hebamme', 'Kaffee', 'Rückenschmerzen'],
  baby: ['Fieber', 'Stillen', 'Impfung', 'Elterngeld', 'Schlafen', 'Kindergeld'],
  ended: []
};

// Seite, Titel, Suchwörter. Die erste Liste gibt es auch auf dem stillen Weg.
const PAGES_ALWAYS = [
  ['planen', 'Aufgaben', 'todo to-do planen liste', 'aufgaben'], ['planen', 'Termine', 'kalender ics planen', 'termine'],
  ['planen', 'Fragenliste', 'fragen hebamme praxis arzt planen', 'fragen'], ['planen', 'Kontakte', 'telefon nummer anrufen notruf planen', 'kontakte'],
  ['momente', 'Erinnerungen', 'erste male bauchfotos fotos'],
  ['einstellungen', 'Einstellungen & Teilen', 'konto anmelden login abmelden passwort einladungscode partner teilen errechneter termin et ändern namen zwillinge daten löschen'],
  ['export', 'Als PDF exportieren', 'drucken sichern export']
];
const PAGES = [
  ['essen', 'Darf ich das essen?', 'lebensmittel ernährung trinken regeln'], ['normal', 'Ist das normal?', 'beschwerden symptome'],
  ['wissen', 'Mythen & Sorgen', 'faktencheck wissen krankheiten'], ['geld', 'Geld & Behörden', 'anträge elterngeld versicherungen sparen'],
  ['gratis', 'Gratis fürs Baby', 'babyclub proben geschenke umsonst'], ['bucket', 'Bucket-Liste', 'wünsche ideen'], ['gelueste', 'Gelüste', 'heißhunger'],
  ['tasche', 'Kliniktasche', 'packliste krankenhaus koffer'], ['babyparty', 'Babyparty', 'babyshower gäste feiern'],
  ['wehen', 'Wehen-Timer', 'abstand dauer geburt'], ['namen', 'Namen finden', 'vornamen babynamen'], ['bingo', 'Bullshit-Bingo', 'sprüche spiel']
];

export function buildIndex(D, ctx) {
  const { s, phase } = ctx, out = Object.assign([], { baby: phase === 'baby' }), quiet = phase === 'ended', baby = phase === 'baby';
  // alt = weitere Suchwörter (zählen fast wie der Titel), x = Fließtext, aus dem auch der Ausschnitt kommt
  const add = (g, t, go, o = {}) => { if (t) out.push({ g, t, go, s: '', x: '', alt: '', ...o, T: flat(t), A: flat(o.alt), X: flat(o.x) }); };

  for (const a of s.appts) add('eigen', a.title, { p: 'termin', id: a.id }, { s: join('Termin', day(a.date), a.time && `${a.time} Uhr`, a.place, a.note), alt: text([a.place, a.note, a.for, 'termin']), own: 1 });
  for (const q of s.questions) add('eigen', q.text, { p: 'planen', tab: 'fragen', f: q.text }, { s: join(q.for ? `Frage für ${q.for}` : 'Frage', q.done && 'schon gefragt'), alt: text([q.for, 'frage']), own: 1 });
  for (const c of s.contacts) {
    const role = ctx.roles.find(([k]) => k === c.role)?.[1] || 'Kontakt';
    add('eigen', c.name || role, { p: 'planen', tab: 'kontakte', f: c.name || role }, { s: join(role, c.phone, c.note), alt: text([role, c.phone, c.note, 'kontakt']), own: 1 });
  }
  for (const t of s.tasks.custom) add('eigen', t.t, { p: 'planen', tab: 'aufgaben', f: t.t }, { s: join('Aufgabe', s.tasks.done[t.id] ? 'erledigt' : t.due && `bis ${day(t.due)}`), alt: 'aufgabe', own: 1 });
  const names = new Map([...ctx.firsts, ...s.moments.customFirsts.map(c => [c.id, c.t])]);
  for (const [k, f] of Object.entries(s.moments.firsts)) add('eigen', names.get(k), { p: 'momente', tab: 'erste', f: names.get(k) }, { s: join('Erinnerung', day(f.d), f.note), alt: f.note, own: 1 });
  for (const c of s.moments.customFirsts) if (!s.moments.firsts[c.id]) add('eigen', c.t, { p: 'momente', tab: 'erste', f: c.t }, { s: 'Erinnerung', own: 1 });

  const page = ([p, t, alt, tab]) => add('bereich', t, { p, tab }, { alt });
  PAGES_ALWAYS.forEach(page);
  if (s.past?.length) page(['frueher', 'Frühere Schwangerschaften', 'früher archiv']);
  if (quiet || baby) page(['neu', 'Neue Schwangerschaft eintragen', 'wieder schwanger neu anfangen neuer termin']);
  if (quiet) {
    page(['verlust', 'Für den nächsten Termin', 'kontrolltermin verlauf blutung schmerzen temperatur fieber hcg rhesus fehlgeburt verlust fragen']);
    const { facts, rows, ask, info } = ctx.loss, own = new Set(s.questions.map(q => q.text));
    for (const [k, v] of facts) add('eigen', k, { p: 'verlust' }, { s: v, alt: v, own: 1 });
    for (const r of rows) add('eigen', r.t, { p: 'verlust', f: r.t }, { s: r.s, alt: r.s, own: 1 });
    for (const x of info) add('verlust', x.t, { p: 'verlust', f: x.t }, { s: x.a, x: x.a });
    for (const [q, c] of ask.flatMap(g => g.items)) if (!own.has(q)) add('fragen', q, { p: 'verlust', f: q }, { s: `Vorschlag für ${c}`, alt: c });
    for (const [t, d] of D.QUIET.help) add('hilfe', t, { p: 'heute', f: t }, { s: d, x: d });
    return out;
  }
  PAGES.forEach(page);
  if (baby) add('bereich', 'Preggo leise stellen', { p: 'einstellungen', f: 'Euer Baby ist gestorben' }, { alt: 'baby gestorben tod verlust sternenkind' });
  else add('bereich', 'Fehlgeburt oder Verlust eintragen', { p: 'einstellungen', f: 'Schwangerschaft verloren' }, { alt: 'verloren totgeburt sternenkind gestorben leise stellen' });
  if (ctx.partner) add('bereich', 'Vater werden', { p: 'vater' }, { alt: 'papa vaterbild' });

  for (const i of s.bucket) add('eigen', i.t, { p: 'bucket', f: i.t }, { s: join('Bucket-Liste', i.done && 'erlebt'), own: 1 });
  for (const i of s.cravings) add('eigen', i.t, { p: 'gelueste', f: i.t }, { s: `Gelüste · ${i.n}×`, own: 1 });
  for (const i of s.bag.custom) add('eigen', i.t, { p: 'tasche', f: i.t }, { s: join('Kliniktasche', s.bag.done[i.id] && 'eingepackt'), own: 1 });
  for (const i of s.party.custom) add('eigen', i.t, { p: 'babyparty', f: i.t }, { s: 'Babyparty', own: 1 });
  for (const i of s.party.guests) add('eigen', i.n, { p: 'babyparty', f: i.n }, { s: 'Gast bei der Babyparty', own: 1 });
  const { sie, partner } = s.names.votes;
  for (const n of Object.keys(sie)) if (sie[n] && partner[n]) add('eigen', n, { p: 'namen' }, { s: 'Name, den ihr beide mögt', own: 1 });

  for (const f of D.FOODS) add('essen', f.n, { p: 'food', id: f.id }, { s: f.a, x: f.a, alt: f.alt, v: f.v });
  const levels = (n, tab) => join({ baby: 'Beim Baby', mutter: 'Bei der Mutter' }[tab], [n.g && 'typisch', n.y && 'ansprechen', n.r && 'sofort anrufen'].filter(Boolean).join(', ').replace(/, ([^,]+)$/, ' oder $1').replace(/^./, c => c.toUpperCase()));
  const normal = (list, tab) => { for (const n of list) add('normal', n.n, { p: 'normal', tab, f: n.n }, { s: levels(n, tab), x: text([n.r && `Sofort anrufen: ${n.r}`, n.y && `Ansprechen: ${n.y}`, n.g && `Typisch: ${n.g}`]), warn: n.r ? flat(n.r) : '', r: n.r }); };
  if (baby) { normal(D.BABY_NORMAL, 'baby'); normal(D.MUM_NORMAL, 'mutter'); } else normal(D.NORMAL);
  for (const w of D.WORRIES) add('sorgen', w.t, { p: 'wissen', tab: 'sorgen', f: w.t }, { s: w.what || w.calm, x: text([w.what, w.often, w.check, w.help, w.calm]) });
  for (const m of D.MYTHS) add('mythen', `„${m.q}“`, { p: 'wissen', tab: 'mythen', f: `„${m.q}“` }, { s: m.a, x: m.a });
  for (const { t, label } of ctx.tasks) add('aufgaben', t.t, { p: 'planen', tab: 'aufgaben', f: t.t }, { s: label, x: text([t.why, t.cond, t.more?.[0], t.more?.[1]]), alt: t.cat });
  for (const g of ctx.guide) { const b = plain(g.body); add('geld', g.t, { p: 'geld', f: g.t }, { s: g.calm || b, x: text([g.calm, b]) }); }
  for (const i of D.FREEBIES.flatMap(g => g.items)) add('gratis', i.n, { p: 'gratis', f: i.n }, { s: i.what, x: text([i.what, i.how, i.tip]) });
  for (const m of ctx.fixed) add('termine', m.t, { p: 'planen', tab: 'termine', f: m.t }, { s: m.to ? `${day(m.date)} bis ${day(m.to)}` : day(m.date) });
  // Kommende Wochen: nur sagen, dass dort etwas steht. Lesen geht auf der Seite selbst, dort entscheidet sich auch, ob es Plus braucht.
  for (const { n, W } of ctx.babyWeeks) add('wochen', `Woche ${n} mit Baby`, { p: 'woche', id: String(n) }, { s: W.t, alt: W.t, x: text([W.baby, W.body, W.partner, W.know, ...W.up, W.call]), soon: n > ctx.babyWeek });
  for (const { n, W, M } of ctx.weeks) add('wochen', `SSW ${n}`, { p: 'woche', id: baby ? `s${n}` : String(n) }, { s: W.baby, alt: `woche ${n} schwangerschaftswoche`, x: text([W.baby, M.can, W.body, W.partner, ...M.care, W.know, M.note, W.call]), soon: !baby && n > ctx.week });
  for (const i of ctx.bag.flatMap(g => g.items.map(x => ({ ...x, g: g.title })))) add('tasche', i.t, { p: 'tasche', f: i.t }, { s: join(i.g, s.bag.done[i.id] && 'eingepackt') });
  for (const [k, t] of ctx.firsts) if (!s.moments.firsts[k]) add('erste', t, { p: 'momente', tab: 'erste', f: t }, { s: 'Noch nicht festgehalten' });
  for (const i of D.PARTY_STEPS) add('party', i.t, { p: 'babyparty', f: i.t }, { s: s.party.done[i.id] ? 'erledigt' : 'Schritt in der Planung' });
  for (const [t, d] of D.PARTY_IDEAS) add('party', t, { p: 'babyparty', f: t }, { s: d, x: d });
  return out;
}

/* ---------- Suchen ---------- */
const STOP = new Set('darf ich man wir du ihr ist sind das die der den dem ein eine einen in im am an auf und oder wann wie was mit bei fur zu zum zur von es noch jetzt kann soll normal essen trinken schwanger schwangerschaft baby'.split(' '));
// Alltagswörter, die so nicht in den Texten stehen
const SAME = {
  bauchweh: ['unterleib', 'bauchschmerz'], bauchschmerzen: ['unterleib', 'bauchschmerz'], kotzen: ['erbrechen'], brechen: ['erbrechen'], schlecht: ['ubelkeit'],
  mude: ['mudigkeit'], erschopft: ['mudigkeit'], schmierblutung: ['blutung'], krankenhaus: ['klinik'], kreissaal: ['klinik'], frauenarzt: ['frauenarztpraxis', 'praxis'],
  juckreiz: ['juck'], papa: ['partner'], vater: ['partner'], mama: ['mutter'], krankschreibung: ['beschaftigungsverbot'], ruckenschmerzen: ['rucken'], schlafen: ['schlaf']
};
// Jedes Suchwort mit Varianten: [Wort, Aufschlag]
function variants(w) {
  const v = [[w, 0]];
  const uml = w.replace(/([aou])e/g, '$1'); if (uml !== w && uml.length > 2) v.push([uml, .5]);
  if (w.length >= 6) { const st = w.replace(/(en|er|es|e|n|s)$/, ''); if (st !== w && st.length > 3) v.push([st, .5]); }
  for (const x of SAME[w] || []) v.push([x, 1]);
  return v;
}
const words = q => {
  const all = flat(q).trim().split(' ').filter(Boolean), real = all.filter(w => !STOP.has(w));
  return (real.length ? real : all).slice(0, 6).map(variants);
};
// Kurze Wörter zählen fast nur als ganzes Wort, sonst findet „Ei“ jedes „ein“
function rate(e, vs) {
  let best = Infinity;
  for (const [w, plus] of vs) {
    const start = ` ${w}`, long = w.length > 2;
    const n = e.T.includes(` ${w} `) ? 0 : e.T.includes(start) ? (long ? .3 : 2.5) : long && e.T.includes(w) ? 1
      : e.A.includes(long ? start : ` ${w} `) ? 1.5 : long && e.A.includes(w) ? 2
      : e.X.includes(w.length > 3 ? start : ` ${w} `) ? 4 : w.length > 4 && e.X.includes(w) ? 5 : Infinity;
    best = Math.min(best, n + plus);
  }
  return best;
}
const hasWord = (t, ws) => { const n = flat(t); return ws.some(vs => vs.some(([w]) => n.includes(w.length > 3 ? w : ` ${w}`))); };
// Der Satz, in dem das Wort steht, gekürzt auf die Stelle
function snippet(x, ws) {
  const hit = (x.match(/[^.!?]+[.!?]*\s*/g) || [x]).find(p => hasWord(p, ws));
  if (!hit) return '';
  const parts = hit.trim().split(' '), at = parts.findIndex(p => hasWord(p, ws));
  return at > 9 && hit.length > 110 ? `… ${parts.slice(at - 5).join(' ')}` : hit.trim();
}

/** { groups: [{ k, title, icon, hits }], n, loose }. loose = kein Eintrag enthält alle Wörter, gezeigt wird das Naheliegende */
export function search(index, q) {
  const ws = words(q);
  if (!ws.length || norm(q).trim().length < 2) return { groups: [], n: 0, loose: false };
  const run = need => index.map(e => {
    const r = ws.map(vs => rate(e, vs)), ok = r.filter(Number.isFinite);
    return ok.length && (need ? ok.length === ws.length : true) ? [e, ok.reduce((a, b) => a + b, 0) / ok.length + (ws.length - ok.length) * 5 + (e.soon && Math.min(...ok) >= 4 ? .5 : 0)] : null;   // kommende Wochen hinter die lesbaren
  }).filter(Boolean);
  let list = run(true), loose = false;
  if (!list.length && ws.length > 1) { list = run(false); loose = list.length > 0; }
  list.sort((a, b) => a[1] - b[1] || (a[0].g === 'wochen' ? 0 : a[0].t.length - b[0].t.length));
  const groups = GROUPS.map(([k, title, icon], i) => {
    const hits = list.filter(([e]) => e.g === k);
    // Eigenes steht vorn. Beschwerden rücken eine Stufe hoch, dort steht, wann man anrufen soll
    return hits.length && { k, title: k === 'essen' && index.baby ? 'Essen in der Schwangerschaft' : title, icon, rank: (k === 'eigen' ? -2 : Math.floor(hits[0][1]) - (k === 'normal')) * 100 + i, hits: hits.map(([e, n]) => show(e, n, ws)) };
  }).filter(Boolean).sort((a, b) => a.rank - b.rank);
  return { groups, n: list.length, loose };
}
function show(e, n, ws) {
  const h = { g: e.g, t: e.t, s: e.s, go: e.go };
  if (e.v) h.v = e.v;
  if (e.soon) { h.soon = true; h.s = n >= 4 ? 'Hier steht etwas dazu' : ''; return h; }
  // Bei Beschwerden geht die Warnung vor, wenn das Wort dort vorkommt
  if (e.warn && ws.some(vs => vs.some(([w]) => e.warn.includes(` ${w}`)))) h.s = `Sofort anrufen: ${snippet(e.r, ws) || e.r}`;
  else if (n >= 4 && !e.own && e.g !== 'essen') h.s = snippet(e.x, ws) || e.s;
  return h;
}
/** Text in Stücke [Text, trifft zu] teilen, damit die App die Fundstelle fett zeigen kann */
export function marks(t, q) {
  const ws = words(q), out = [];
  for (const p of String(t ?? '').split(/(\s+)/)) {
    const on = !!p.trim() && hasWord(p, ws), last = out[out.length - 1];
    if (last && last[1] === on) last[0] += p; else out.push([p, on]);
  }
  return out;
}
