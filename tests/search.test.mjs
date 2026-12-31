// Prüft die globale Suche: Treffer, Reihenfolge, stiller Weg, Privates. Start: node tests/search.test.mjs
import assert from 'node:assert/strict';
import { FOODS } from '../js/data/foods.js';
import { NORMAL, BAG, GUIDE, CONTACT_ROLES } from '../js/data/extras.js';
import { BABY_NORMAL, MUM_NORMAL, BABY_WEEKS, BABY_FIRSTS, QUIET } from '../js/data/baby.js';
import { MYTHS, WORRIES } from '../js/data/myths.js';
import { FREEBIES, PARTY_STEPS, PARTY_IDEAS, GUIDE_FAMILY } from '../js/data/family.js';
import { FIRSTS } from '../js/data/moments.js';
import { TASKS } from '../js/data/tasks.js';
import { WEEKS } from '../js/data/weeks.js';
import { WEEK_MORE } from '../js/data/week-more.js';
import { bagGroups } from '../js/data/twins.js';
import { lossAsk, lossFacts, lossInfo } from '../js/data/loss.js';
import { buildIndex, search, marks, IDEAS } from '../js/search.js';

const D = { FOODS, NORMAL, BABY_NORMAL, MUM_NORMAL, MYTHS, WORRIES, FREEBIES, PARTY_STEPS, PARTY_IDEAS, QUIET };
const s = {
  appts: [{ id: 'a1', title: 'Feindiagnostik', date: '2027-01-20', time: '10:00', place: 'Praxis Sonnenweg', note: 'Überweisung mitnehmen' }],
  questions: [{ id: 'q1', text: 'Darf ich noch joggen?', for: 'Praxis' }], contacts: [{ id: 'c1', role: 'hebamme', name: 'Frau Beispiel', phone: '0221 1234' }],
  tasks: { done: {}, custom: [{ id: 't1', t: 'Wickeltisch abholen' }] },
  moments: { firsts: { herz: { d: '2026-12-01', note: 'Wir haben geweint' } }, customFirsts: [], letters: [{ id: 'l1', t: 'Geheimer Briefinhalt' }] },
  bucket: [{ id: 'b1', t: 'Nordsee' }], cravings: [{ id: 'g1', t: 'Zitroneneis', n: 3 }], bag: { custom: [], done: {} }, party: { custom: [], guests: [], done: {} },
  names: { votes: { sie: { Emil: 1, Theodora: 1 }, partner: { Emil: 1, Theodora: 0 } } }
};
const firsts = FIRSTS.flatMap(g => g.items);
const ctx = (phase, x = {}) => ({ s, phase, today: '2026-12-30', roles: CONTACT_ROLES, firsts, week: 12, babyWeek: 0, babyWeeks: [], weeks: Object.keys(WEEKS).map(n => ({ n: +n, W: WEEKS[n], M: WEEK_MORE[n] })),
  tasks: TASKS.map(t => ({ t, label: 'x' })), fixed: [], guide: [...GUIDE, ...GUIDE_FAMILY], bag: bagGroups(BAG, false), ...x });
const preg = buildIndex(D, ctx('preg')), baby = buildIndex(D, ctx('baby', { babyWeek: 3, babyWeeks: Object.entries(BABY_WEEKS).map(([n, W]) => ({ n: +n, W })), firsts: [...BABY_FIRSTS.flatMap(g => g.items), ...firsts] }));
const ls = { ...s, setup: { et: '2027-07-01' }, ended: { date: '2026-12-20' }, loss: { facts: { bleed: '2026-12-18', rh: 'neg' }, log: [], hcg: [] } };
const quiet = buildIndex(D, { s: ls, phase: 'ended', today: '2026-12-30', roles: CONTACT_ROLES, firsts, loss: { facts: lossFacts(ls), rows: [{ t: 'Samstag, 19. Dezember', s: 'Blutung: stark' }], ask: lossAsk(ls), info: lossInfo(ls) } });
const first = (ix, q) => { const g = search(ix, q).groups[0]; return g && [g.k, g.hits[0].t]; };
const hits = (ix, q) => search(ix, q).groups.flatMap(g => g.hits);

// Das Naheliegende steht oben
for (const [q, k, t] of [['Sushi', 'essen', /Sushi/], ['darf ich sushi essen', 'essen', /Sushi/], ['Ei', 'essen', /Ei\b/], ['Übelkeit', 'normal', /Übelkeit/], ['uebelkeit', 'normal', /Übelkeit/], ['kotzen', 'normal', /Erbrechen/],
  ['Blutung', 'normal', /blutung/i], ['Hebamme', 'eigen', /Beispiel/], ['0221', 'eigen', /Beispiel/], ['joggen', 'eigen', /joggen/], ['geweint', 'eigen', /Herzschlag/], ['Überweisung', 'eigen', /Fein/], ['Wehen-Timer', 'bereich', /Wehen/], ['Wickeltisch', 'eigen', /Wickeltisch/]]) {
  const r = first(preg, q); assert.ok(r && r[0] === k && t.test(r[1]), `${q}: ${r}`);
}
assert.ok(search(preg, 'Elterngeld').groups.some(g => g.k === 'geld' && g.hits[0].t === 'Elterngeld'));
assert.match(hits(preg, 'Blutung').find(h => h.g === 'normal').s, /^Sofort anrufen/);
// Vorschläge und Alltagswörter führen immer irgendwohin
for (const q of [...IDEAS.preg, 'bauchweh', 'krankenhaus', 'juckreiz', 'papa', 'müde', 'krankschreibung', 'frauenarzt', 'kreißsaal']) assert.ok(search(preg, q).n, q);
for (const q of IDEAS.baby) assert.ok(search(baby, q).n, q);
// Kommende Wochen verraten keinen Text, vergangene schon
const w = hits(preg, 'Hebamme').concat(hits(preg, 'SSW 24'), hits(preg, 'Schlaf')).filter(h => h.g === 'wochen' && h.go.id > 12);
assert.ok(w.length && w.every(h => h.soon && h.s.length < 30));
assert.equal(hits(preg, 'SSW 24')[0].t, 'SSW 24');
assert.ok(hits(baby, 'SSW 24').some(h => h.go.id === 's24' && !h.soon));
assert.ok(hits(baby, 'Fieber').some(h => h.g === 'normal' && ['baby', 'mutter'].includes(h.go.tab)));
// Nur doppeltes Ja, keine Briefe, kein Vater-Bereich ohne Freigabe
assert.ok(hits(preg, 'Emil').length); assert.equal(hits(preg, 'Theodora').length, 0); assert.equal(hits(preg, 'Briefinhalt').length, 0);
assert.ok(!hits(preg, 'Vater werden').some(h => h.go.p === 'vater'));
// Stiller Weg: nur Eigenes, Hilfe und erreichbare Seiten
assert.ok(quiet.every(e => ['eigen', 'bereich', 'hilfe', 'verlust', 'fragen'].includes(e.g) && ['verlust', 'neu', 'planen', 'momente', 'einstellungen', 'export', 'termin', 'heute'].includes(e.go.p)));
assert.ok(hits(quiet, 'Feindiagnostik').length); assert.equal(hits(quiet, 'Sushi').length, 0);
// Nach einem Verlust: Eigenes zuerst, dazu Vorschläge und Wissenswertes. Davor nur der Weg zum Eintragen, nach dem Neuanfang nur die Seite „Früher“
assert.deepEqual(first(quiet, 'Rhesus'), ['eigen', 'Rhesusfaktor']); assert.equal(hits(quiet, 'stark')[0].t, 'Samstag, 19. Dezember');
assert.ok(hits(quiet, 'krankgeschrieben').some(h => h.g === 'fragen')); assert.ok(hits(quiet, 'Standesamt').some(h => h.g === 'verlust'));
assert.ok(hits(preg, 'Fehlgeburt').some(h => h.go.p === 'einstellungen')); assert.ok(!preg.some(e => ['verlust', 'neu', 'frueher'].includes(e.go.p)));
assert.ok(hits(baby, 'wieder schwanger').some(h => h.go.p === 'neu'));
const again = buildIndex(D, ctx('preg', { s: { ...s, past: [ls] } })); assert.deepEqual(hits(again, 'frühere').filter(h => h.go.p === 'frueher').length, 1); assert.ok(!again.some(e => e.go.p === 'verlust'));
for (const q of ['', ' ', 'a', '???', '<b>']) assert.ok(Array.isArray(search(preg, q).groups));
assert.deepEqual(marks('Roher Käse geht', 'kase'), [['Roher ', false], ['Käse', true], [' geht', false]]);
console.log(`ok, ${preg.length} Einträge`);
