// node tests/loss.test.mjs
import assert from 'node:assert/strict';
import { lossAlert, lossAsk, lossFacts, lossReport, hcgOk, tempOk, startNew, reopenPast, pregOf, pastTitle, weekAt } from '../js/data/loss.js';
import { mergeState, merge3 } from '../js/merge.js';

const base = (x = {}) => ({ setup: { et: '2027-08-01', method: 'et', input: '2027-08-01' }, twins: false, birth: null, ended: null, loss: { facts: {}, log: [], hcg: [] }, past: [],
  people: { sie: 'A', partner: 'B' }, tasks: { done: {}, who: {}, hidden: {}, custom: [] }, appts: [], questions: [], contacts: [], bag: { done: {}, custom: [] }, gratis: { done: {} },
  party: { date: '', done: {}, custom: [], guests: [] }, bingo: { marked: [], custom: [], counts: {}, tally: {} }, bingoBaby: { marked: [], custom: [], counts: {}, tally: {} },
  names: { votes: { sie: { Ida: 1 }, partner: {} }, custom: [], pairs: [] }, contractions: [], moments: { firsts: {}, customFirsts: [], letters: [] }, bucket: [], cravings: [], ...x });

/* Hinweis anzurufen: nur bei aktuellen, deutlichen Zeichen */
const L = (...log) => base({ loss: { facts: {}, log, hcg: [] } });
for (const x of [{ b: 'stark' }, { p: 'stark' }, { t: '38' }, { t: '38,4' }, { t: '38.0' }]) assert.ok(lossAlert(L({ id: '1', d: '2027-01-10', ...x }), '2027-01-10'), JSON.stringify(x));
for (const x of [{ b: 'mittel' }, { t: '37,9' }, { n: 'stark' }]) assert.ok(!lossAlert(L({ id: '1', d: '2027-01-10', ...x }), '2027-01-10'));
assert.ok(lossAlert(L({ d: '2027-01-09', b: 'stark' }), '2027-01-10') && !lossAlert(L({ d: '2027-01-08', b: 'stark' }), '2027-01-10'));
assert.ok(hcgOk('1250') && hcgOk('1.250,5') && hcgOk('<5') && !hcgOk('hoch') && tempOk('') && tempOk('37,2') && !tempOk('372'));

/* Bericht und Fragen */
const lost = base({ ended: { date: '2027-01-12' }, loss: { facts: { bleed: '2027-01-10', how: 'warten', rh: 'neg' }, log: [{ id: 'b', d: '2027-01-11', b: 'leicht' }, { id: 'a', d: '2027-01-10', b: 'mittel' }], hcg: [] } });
assert.equal(weekAt(lost, '2027-01-10'), 'SSW 11+0');
assert.deepEqual(lossFacts(lost).map(x => x[1]), ['10. Januar 2027', 'Abwarten', 'Negativ']);
assert.deepEqual(lossReport(lost).log.map(x => x.id), ['a', 'b'], 'im PDF vom ältesten zum neuesten');
assert.ok(lossReport(lost).facts.some(([, v]) => v === 'SSW 11+0'));
const q = s => lossAsk(s).flatMap(g => g.items.map(x => x[0])).join();
assert.ok(!/Milch|Mutterschutz/.test(q(lost)), 'früh: keine Fragen zu Milcheinschuss und Mutterschutz');
assert.ok(/Milch/.test(q(base({ ended: { date: '2027-04-10' } }))) && /Mutterschutz/.test(q(base({ ended: { date: '2027-04-10' } }))));
assert.ok(!/Fehlgeburt|Ausschabung|hCG/.test(q(base({ birth: { date: '2027-07-20' }, ended: { date: '2027-07-22' } }))));

/* Neu anfangen: nichts geht verloren, nichts von damals gilt weiter */
lost.tasks.done.hebamme = true; lost.appts = [{ id: 'x', title: 'Kontrolle', date: '2027-01-20' }, { id: 'y', title: 'Ultraschall', date: '2027-07-01' }];
lost.contacts = [{ id: 'k' }]; lost.questions = [{ id: 'f', text: '?' }];
const S2 = { et: '2028-02-10', method: 'et', input: '2028-02-10' }, neu = startNew(lost, { setup: S2, twins: false }, 'p1', '2027-06-20');
assert.deepEqual([neu.ended, neu.birth, neu.tasks.done, neu.questions, neu.loss.log], [null, null, {}, [], []]);
assert.deepEqual([neu.appts.map(a => a.id), neu.past[0].appts.map(a => a.id)], [['y'], ['x']]);
assert.deepEqual([neu.contacts, neu.names.votes.sie, neu.people], [lost.contacts, { Ida: 1 }, lost.people]);
assert.equal(neu.past[0].loss.facts.rh, 'neg');
assert.equal(pastTitle(neu.past[0]), 'Schwangerschaft bis Januar 2027');
assert.equal(pastTitle(startNew(base({ birth: { date: '2027-07-20', name: 'Ida' } }), { setup: S2 }, 'p', '2028-01-01').past[0]), 'Ida');
assert.deepEqual([pregOf(neu, '2027-01-02'), pregOf(neu, '2027-06-20'), pregOf(lost, '2020-01-01')], ['p1', '', '']);

/* Wieder öffnen */
const { setup, loss, ended, past, tasks } = reopenPast(neu, 'p1', 'p2', '2027-06-21');
assert.deepEqual([setup, loss, ended, past, tasks], [lost.setup, lost.loss, lost.ended, [], lost.tasks]);
const back = reopenPast({ ...neu, questions: [{ id: 'n' }] }, 'p1', 'p2', '2027-06-21');
assert.deepEqual([back.past.map(p => p.id), back.past[0].questions, back.appts.map(a => a.id)], [['p2'], [{ id: 'n' }], ['x', 'y']]);

/* Abgleich */
const m = mergeState(neu, lost), m2 = mergeState(lost, neu);
for (const x of [m, m2]) assert.deepEqual([x.ended, x.setup.et, x.past.length, x.tasks.done], [null, '2028-02-10', 1, {}], 'alter Stand holt den Verlust nicht zurück');
assert.deepEqual(mergeState(base(), lost).loss.log.length, 2);
const r = merge3(lost, neu, { ...lost, contacts: [{ id: 'k' }, { id: 'k2' }] });
assert.deepEqual([r.ended, r.past.length, r.contacts.length, r.tasks.done], [null, 1, 2, {}]);
const a = { ...lost, loss: { ...lost.loss, log: [...lost.loss.log, { id: 'c', d: '2027-01-12' }] } }, b = { ...lost, loss: { ...lost.loss, hcg: [{ id: 'h', d: '2027-01-12', v: '900' }] } };
const ab = merge3(lost, a, b).loss;
assert.deepEqual([ab.log.length, ab.hcg.length], [3, 1], 'beide Handys tragen gleichzeitig ein');
console.log('ok');
