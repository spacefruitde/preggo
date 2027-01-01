// Nach einer Fehlgeburt oder einem späteren Verlust: Verlauf festhalten, Fragen für den Termin, Wissenswertes.
// Dazu der Neustart für die nächste Schwangerschaft (state.past). In beiden Repos identisch halten.
// state.loss = { facts: { bleed, found, how, howDate, stop, rh, antid, period, meds }, log: [{ id, d, b, p, t, n }], hcg: [{ id, d, v, n }] }
// Preggo deutet keine Werte. Einzige Ausnahme ist der Hinweis anzurufen (lossAlert), nach denselben Zeichen wie QUIET.call.
const DAY = 864e5;
const at = iso => new Date(iso + 'T12:00:00');
const diff = (a, b) => Math.round((at(b) - at(a)) / DAY);
const fmt = iso => at(iso).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
const plusDays = (iso, n) => new Date(Date.parse(iso + 'T12:00:00Z') + n * DAY).toISOString().slice(0, 10);

export const LOSS_STAND = 'Dezember 2026';
export const LOSS_SOURCES = {
  awmf: ['AWMF: Frühe Fehlgeburt, Informationsblatt für Patientinnen (Juni 2025)', 'https://register.awmf.org/assets/guidelines/015-076p1_S2k_Frueher-Schwangerschaftsverlust-im-1-Trimenon_2025-06.pdf'],
  mayo: ['Mayo Clinic: Fehlgeburt, Behandlung (englisch)', 'https://www.mayoclinic.org/diseases-conditions/pregnancy-loss-miscarriage/diagnosis-treatment/drc-20354304'],
  stern: ['Familienportal: Eltern von Sternenkindern', 'https://familienportal.de/familienportal/lebenslagen/schwangerschaft-geburt/gesundheit-und-beratung/unterstuetzung-und-informationen-fuer-eltern-von-sternenkindern-200288'],
  pstv: ['Personenstandsverordnung § 31', 'https://www.gesetze-im-internet.de/pstv/__31.html'],
  gesund: ['gesund.bund.de: Fehlgeburt', 'https://gesund.bund.de/wege-im-gesundheitswesen/schwangerschaft-und-geburt/schwangerschaft/fehlgeburt']
};

/* ---------- Eintragen ---------- */
export const LOSS_ENTRY = {
  title: 'Schwangerschaft verloren',
  link: 'Fehlgeburt oder Verlust eintragen',
  text: 'Nach einer Fehlgeburt, einer Totgeburt oder wenn euer Baby gestorben ist. Preggo hört auf zu zählen und zeigt keine Aufgaben und keine Wochen mehr.',
  after: 'Danach könnt ihr hier festhalten, was die Praxis beim nächsten Termin wissen will, wenn ihr das möchtet.',
  safe: 'Es wird nichts gelöscht. Ihr könnt es jederzeit rückgängig machen.'
};
const HOW = [['', 'Noch offen'], ['warten', 'Abwarten'], ['medi', 'Medikamente'], ['op', 'Ausschabung']];
const RH = [['', 'Weiß ich nicht'], ['neg', 'Negativ'], ['pos', 'Positiv']];
const AMOUNT = [['', 'Keine Angabe'], ['keine', 'Keine'], ['leicht', 'Leicht'], ['mittel', 'Mittel'], ['stark', 'Stark']];
export const LOSS_FACTS = [
  { name: 'bleed', label: 'Erste Blutung', type: 'date', optional: true },
  { name: 'found', label: 'Festgestellt am', type: 'date', optional: true, hint: 'Zum Beispiel beim Ultraschall.' },
  { name: 'how', label: 'Wie geht es weiter?', short: 'Behandlung', type: 'select', options: HOW },
  { name: 'howDate', label: 'Medikamente genommen oder Eingriff am', short: 'Medikamente oder Eingriff', type: 'date', optional: true },
  { name: 'stop', label: 'Letzter Tag mit Blutung', type: 'date', optional: true },
  { name: 'rh', label: 'Rhesusfaktor', type: 'select', options: RH, hint: 'Steht im Mutterpass.' },
  { name: 'antid', label: 'Anti-D-Spritze am', type: 'date', optional: true },
  { name: 'period', label: 'Erste Periode danach', type: 'date', optional: true },
  { name: 'meds', label: 'Medikamente und Allergien', type: 'textarea', placeholder: 'Was du nimmst oder nicht verträgst' }
];
export const LOSS_LOG = [
  { name: 'd', label: 'Tag', type: 'date', required: true },
  { name: 'b', label: 'Blutung', type: 'select', options: AMOUNT, hint: 'Mittel heißt: ungefähr wie die Periode.' },
  { name: 'p', label: 'Schmerzen', type: 'select', options: AMOUNT },
  { name: 't', label: 'Temperatur in °C (optional)', placeholder: 'z. B. 37,2' },
  { name: 'n', label: 'Notiz (optional)', type: 'textarea', placeholder: 'z. B. was abgegangen ist oder was du genommen hast' }
];
export const LOSS_HCG = [
  { name: 'd', label: 'Abgenommen am', type: 'date', required: true },
  { name: 'v', label: 'hCG-Wert in U/l', required: true, placeholder: 'z. B. 1250', hint: 'mIU/ml ist dasselbe. Der Wert steht im Laborbefund, die Praxis nennt ihn euch.' },
  { name: 'n', label: 'Notiz (optional)', placeholder: 'z. B. nächste Kontrolle in einer Woche' }
];
export const hcgOk = v => /^[<>]?\s?\d[\d.,]*$/.test(v);
const temp = t => { const n = parseFloat(String(t || '').replace(',', '.')); return n >= 30 && n <= 45 ? n : null; };
export const tempOk = t => !t || temp(t) !== null;

const label = (o, k) => o.find(([x]) => x === k)?.[1] || '';
const byDay = (a, b) => b.d.localeCompare(a.d);
export const emptyLoss = () => ({ facts: {}, log: [], hcg: [] });
export const lossOf = s => ({ ...emptyLoss(), ...(s.loss || {}) });

/** SSW an einem Tag, nur für den Bericht an die Praxis */
export function weekAt(s, d) {
  const x = s.setup?.et ? 280 - diff(d, s.setup.et) : -1;
  return x < 0 || x > 310 ? '' : `SSW ${Math.floor(x / 7)}+${x % 7}`;
}
export const lossDate = s => { const f = lossOf(s).facts; return f.found || f.bleed || s.ended?.date || ''; };

/** Ausgefüllte Angaben als [Name, Wert] */
export function lossFacts(s) {
  const f = lossOf(s).facts;
  return LOSS_FACTS.filter(x => f[x.name]).map(x => [x.short || x.label, x.type === 'date' ? fmt(f[x.name]) : x.options ? label(x.options, f[x.name]) : f[x.name]]);
}
export const lossLog = s => [...lossOf(s).log].sort(byDay).map(x => ({ ...x,
  meta: [x.b && `Blutung: ${label(AMOUNT, x.b).toLowerCase()}`, x.p && `Schmerzen: ${label(AMOUNT, x.p).toLowerCase()}`, x.t && `${x.t} °C`].filter(Boolean).join(' · ') }));
export const lossHcg = s => [...lossOf(s).hcg].sort(byDay);

/** Für das PDF: Angaben mit SSW, Verlauf und Werte vom ältesten zum neuesten */
export function lossReport(s) {
  const f = lossOf(s).facts, first = f.bleed || f.found, w = first && weekAt(s, first);
  return { facts: [...lossFacts(s), ...(w ? [[f.bleed ? 'Stand bei der ersten Blutung' : 'Stand bei der Feststellung', w]] : [])], log: lossLog(s).reverse(), hcg: lossHcg(s).reverse() };
}

/** Klingt der jüngste Eintrag (heute oder gestern) nach „heute noch anrufen“? */
export function lossAlert(s, today) {
  return lossOf(s).log.some(x => x.d >= plusDays(today, -1) && x.d <= today && (x.b === 'stark' || x.p === 'stark' || temp(x.t) >= 38));
}
export const ALERT_TEXT = 'Ruft heute noch in der Praxis oder Klinik an und erzählt, was ihr hier eingetragen habt. Abends und am Wochenende hilft die 116 117, im Notfall die 112.';

/* ---------- Fragen für den Termin ---------- */
// [Frage, für wen, ab SSW]. Mit birth (Baby gestorben) nur die Fragen ohne medizinischen Bezug zur Fehlgeburt.
const ASK = [
  { t: 'Für die Praxis', items: [
    ['Ist alles vollständig abgegangen, oder muss noch etwas gemacht werden?', 'Praxis'],
    ['Abwarten, Medikamente oder Ausschabung: Was passt zu mir, und was spricht dagegen?', 'Praxis'],
    ['Wie lange darf die Blutung dauern, und ab wann soll ich mich melden?', 'Praxis'],
    ['Wird der hCG-Wert kontrolliert, und wie oft?', 'Praxis'],
    ['Bin ich Rhesus-negativ, und brauche ich eine Anti-D-Spritze?', 'Praxis'],
    ['Wird Gewebe untersucht, und wann erfahre ich das Ergebnis?', 'Praxis'],
    ['Weiß man, woran es lag?', 'Praxis'],
    ['Ab wann sind Sex, Sport, Baden und Tampons wieder in Ordnung?', 'Praxis'],
    ['Kann ich krankgeschrieben werden, und wie lange?', 'Praxis'],
    ['Bekomme ich eine Bescheinigung für Mutterschutz und Arbeitgeber?', 'Praxis', 12],
    ['Kann ich eine Bescheinigung über die Fehlgeburt für das Standesamt bekommen?', 'Praxis'],
    ['Wann ist der nächste Kontrolltermin?', 'Praxis']
  ] },
  { t: 'Für die Hebamme', birth: true, items: [
    ['Kannst du uns jetzt weiter begleiten, und wie oft kommst du?', 'Hebamme'],
    ['Was passiert in den nächsten Wochen in meinem Körper?', 'Hebamme'],
    ['Was hilft gegen Krämpfe und Schmerzen?', 'Hebamme'],
    ['Was kann ich tun, wenn Milch einschießt?', 'Hebamme', 14],
    ['Wie können wir Abschied nehmen?', 'Hebamme'],
    ['Kennst du eine Gruppe oder Beratung für Eltern nach einem Verlust?', 'Hebamme']
  ] },
  { t: 'Wenn ihr später an ein nächstes Mal denkt', birth: true, items: [
    ['Ab wann könnten wir es wieder versuchen, und worauf sollten wir warten?', 'Praxis'],
    ['Sollten wir vorher etwas untersuchen lassen?', 'Praxis'],
    ['Was würde in einer nächsten Schwangerschaft anders kontrolliert?', 'Praxis']
  ] }
];
export function lossAsk(s) {
  const d = lossDate(s), w = d && s.setup?.et ? Math.floor((280 - diff(d, s.setup.et)) / 7) : 0;
  return ASK.filter(g => !s.birth || g.birth).map(g => ({ t: g.t, items: g.items.filter(([, , from]) => s.birth || !from || w >= from).map(([t, c]) => [t, c]) }));
}

/* ---------- Gut zu wissen ---------- */
export const LOSS_INFO = [
  { t: 'Wie lange dauert die Blutung?', a: 'Sie ist oft stärker als die Periode und kann bis zu drei Wochen dauern, manchmal länger. Auch nach einer Ausschabung sind leichte Blutungen möglich. Die nächste Periode kommt meist nach etwa fünf bis sechs Wochen.', src: ['awmf'] },
  { t: 'Was passiert beim Kontrolltermin?', a: 'Geht die Schwangerschaft von selbst oder mit Medikamenten ab, wird nach 7 bis 14 Tagen meist per Ultraschall nachgesehen. Ob zusätzlich der hCG-Wert geprüft wird, entscheidet die Praxis. Nehmt den Mutterpass mit, dort stehen auch Blutgruppe und Rhesusfaktor.', src: ['awmf'] },
  { t: 'Rhesus-negativ?', a: 'Dann ist eine Spritze mit Anti-D vorgesehen, damit sich keine Antikörper bilden, die in einer nächsten Schwangerschaft stören. Wartet damit nicht bis zum Kontrolltermin, sondern fragt gleich in der Praxis nach, ob und wann du sie brauchst.', src: ['awmf'] },
  { t: 'Woran lag es?', a: 'Meist an einer zufälligen Veränderung im Erbgut, auf die niemand Einfluss hat. Nach zwei Fehlgeburten kann eine genetische Untersuchung des Gewebes sinnvoll sein, nach etwa drei sind weitere Untersuchungen üblich.', src: ['awmf'] },
  { t: 'Eine Bescheinigung für euer Kind', a: 'Auch eine Fehlgeburt könnt ihr beim Standesamt anzeigen und bekommt auf Wunsch eine Bescheinigung. Zuständig ist das Standesamt am Ort der Fehlgeburt. Ihr braucht einen Ausweis und einen Nachweis, zum Beispiel den Mutterpass. Je nach Land kostet das eine Gebühr.', src: ['stern', 'pstv'] },
  { t: 'Wann ist eine neue Schwangerschaft möglich?', a: 'Körperlich oft schneller, als viele denken: Der nächste Eisprung kommt bei 9 von 10 innerhalb eines Monats, vereinzelt schon nach 8 bis 10 Tagen. Wollt ihr das gerade nicht, denkt an Verhütung. Wollt ihr es, ist nach einem natürlichen Abgang keine Pause nötig, nach einer Ausschabung kann es sinnvoll sein, eine Periode abzuwarten.', src: ['awmf'] },
  { t: 'Trauer sieht bei jedem anders aus', birth: true, a: 'Manche wollen reden, andere brauchen Ruhe oder etwas zu tun. Beides ist in Ordnung, auch gleichzeitig in einer Beziehung. Es trauert auch, wer nicht schwanger war. Wenn die Trauer euch über Wochen fest im Griff hat, holt euch Hilfe, die Beratungsstellen sind genau dafür da.', src: ['awmf', 'gesund'] }
];
export const lossInfo = s => LOSS_INFO.filter(x => !s.birth || x.birth);

/* ---------- Nächste Schwangerschaft ---------- */
export const NEXT = {
  title: 'Wieder schwanger?',
  text: 'Preggo fängt mit euch neu an: neuer Termin, Aufgaben und Wochen von vorn. Kontakte, Namen und Bucket-Liste nehmt ihr mit, alles andere legen wir unter „Frühere Schwangerschaften“ ab.',
  quiet: 'Kein Muss und keine Eile. Falls es irgendwann so weit ist: Preggo fängt dann mit euch neu an. Was ihr bisher eingetragen habt, bleibt aufgehoben.',
  button: 'Neue Schwangerschaft eintragen'
};
const fresh = () => ({
  twins: false, birth: null, ended: null, loss: emptyLoss(),
  tasks: { done: {}, who: {}, hidden: {}, custom: [] }, appts: [], questions: [],
  bag: { done: {}, custom: [] }, gratis: { done: {} }, party: { date: '', done: {}, custom: [], guests: [] },
  bingo: { marked: [], custom: [], counts: {}, tally: {} }, bingoBaby: { marked: [], custom: [], counts: {}, tally: {} },
  contractions: [], moments: { firsts: {}, customFirsts: [], letters: [] }, cravings: []
});
const KEYS = Object.keys(fresh());
const snap = (s, id, today, appts) => ({ id, at: today, setup: s.setup, ...Object.fromEntries(KEYS.map(k => [k, s[k] ?? fresh()[k]])), appts });
const used = p => p.birth || p.ended || KEYS.some(k => !['birth', 'ended', 'twins', 'bingo', 'bingoBaby'].includes(k) && JSON.stringify(p[k]) !== JSON.stringify(fresh()[k]));

/** Neue Schwangerschaft: Bisheriges in state.past ablegen und frisch anfangen. Kommende Termine gehen mit. */
export function startNew(s, { setup, twins }, id, today) {
  return { ...s, ...fresh(), setup, twins, appts: s.appts.filter(a => a.date >= today),
    past: [snap(s, id, today, s.appts.filter(a => a.date < today)), ...(s.past || [])] };
}
/** Frühere Schwangerschaft wieder öffnen. Die aktuelle wird abgelegt, außer es steht noch nichts drin. */
export function reopenPast(s, pid, id, today) {
  const p = (s.past || []).find(x => x.id === pid);
  if (!p) return s;
  const cur = snap(s, id, today, s.appts.filter(a => a.date < today)), rest = s.past.filter(x => x.id !== pid);
  const { id: _i, at: _a, ...back } = p;
  return { ...s, ...fresh(), ...back, appts: [...back.appts, ...s.appts.filter(a => a.date >= today)], past: used(cur) ? [cur, ...rest] : rest };
}
/** Stand einer früheren Schwangerschaft, für das PDF */
export const pastState = (s, p) => ({ ...s, ...fresh(), ...p, past: [], bucket: [], contacts: [], names: { ...s.names, votes: { sie: {}, partner: {} }, custom: [], pairs: [] } });
export function pastTitle(p) {
  if (p.birth?.date) return p.birth.name || `Geburt am ${fmt(p.birth.date)}`;
  const d = p.ended ? lossDate(p) : p.at;
  return `Schwangerschaft bis ${at(d).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}`;
}
/** Zu welcher Schwangerschaft gehört ein Datum (Bauchfotos)? '' = die aktuelle, sonst die id aus past */
export function pregOf(s, d) {
  const past = [...(s.past || [])].filter(p => p.setup?.et).sort((a, b) => b.setup.et.localeCompare(a.setup.et));
  if (!past.length || !s.setup?.et || d >= plusDays(s.setup.et, -280)) return '';
  return (past.find(p => d >= plusDays(p.setup.et, -280)) || past[past.length - 1]).id;
}
