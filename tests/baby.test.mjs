// Prüft Inhalte und Rechnung für die Zeit nach der Geburt. Start: node tests/baby.test.mjs
import assert from 'node:assert/strict';
import { TASKS } from '../js/data/tasks.js';
import { FIRSTS } from '../js/data/moments.js';
import { twinTasks } from '../js/data/twins.js';
import { BABY_SOURCES, BABY_WEEKS, BABY_NORMAL, MUM_NORMAL, BABY_BINGO, BABY_FIRSTS, QUIET, EARLY_NOTE,
  lifePhase, dueBase, babyAge, bornEarly, mutterschutzEnd, babyTasks, babyMilestones } from '../js/data/baby.js';
import { mergeState, merge3 } from '../js/merge.js';

/* Inhalte: vollständig und belegt */
assert.deepEqual(Object.keys(BABY_WEEKS).map(Number), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
for (const [n, w] of Object.entries(BABY_WEEKS)) {
  for (const k of ['t', 'baby', 'body', 'partner', 'know', 'call']) assert.ok(w[k], `Woche ${n}: ${k} fehlt`);
  assert.ok(w.up.length && w.ask.length === 2, `Woche ${n}`);
  assert.ok(w.ask.every(([, c]) => ['Hebamme', 'Praxis', 'Klinik', 'Kinderarzt'].includes(c)));
}
for (const x of [...Object.values(BABY_WEEKS), ...BABY_NORMAL, ...MUM_NORMAL]) {
  assert.ok(x.src.length, `${x.t || x.n}: keine Quelle`);
  for (const k of x.src) assert.ok(BABY_SOURCES[k], `${x.t || x.n}: Quelle ${k} fehlt`);
}
for (const n of [...BABY_NORMAL, ...MUM_NORMAL]) assert.ok(n.g || n.r, n.n);
assert.ok(new Set(BABY_BINGO).size >= 24);
const firstIds = [...FIRSTS, ...BABY_FIRSTS].flatMap(g => g.items.map(i => i[0]));
assert.equal(new Set(firstIds).size, firstIds.length, 'IDs der Ersten Male sind eindeutig');
assert.ok(!/[–—]/.test(JSON.stringify([BABY_WEEKS, BABY_NORMAL, MUM_NORMAL, BABY_BINGO, BABY_FIRSTS, QUIET, EARLY_NOTE])), 'keine Gedankenstriche');

/* Phasen: nie automatisch umschalten */
const S = (birth, et = '2026-12-20', x = {}) => ({ setup: { et }, birth: birth ? { date: birth } : null, ended: null, twins: false, ...x });
assert.equal(lifePhase(S(null), '2027-01-03'), 'preg');
assert.equal(lifePhase(S(null), '2027-01-04'), 'late');
assert.equal(lifePhase(S('2026-12-10'), '2026-12-10'), 'baby');
assert.equal(lifePhase(S('2026-12-10', undefined, { ended: { date: '2026-12-11' } }), '2026-12-12'), 'ended');
assert.equal(dueBase(S(null)), '2026-12-20');
assert.equal(dueBase(S('2026-12-10')), '2026-12-10');

/* Alter */
assert.deepEqual([babyAge('2026-12-10', '2026-12-16').week, babyAge('2026-12-10', '2026-12-17').week], [1, 2]);
assert.equal(babyAge('2026-11-30', '2027-02-28').months, 3);
assert.equal(babyAge('2026-12-10', '2027-06-01').page, 12);

/* Mutterschutz: 8 Wochen, früh oder Zwillinge 12, nicht genutzte Tage davor kommen dazu */
assert.equal(mutterschutzEnd(S('2026-12-25')), '2027-02-19');
assert.equal(mutterschutzEnd(S('2026-12-10')), '2027-02-14');
assert.equal(bornEarly(S('2026-11-29')), false, '37+0 ist nicht zu früh');
assert.equal(bornEarly(S('2026-11-28')), true);
assert.equal(mutterschutzEnd(S('2026-11-28')), '2027-03-14');
assert.equal(mutterschutzEnd(S('2026-12-20', undefined, { twins: true })), '2027-03-14');

/* Aufgaben */
for (const birth of ['2026-12-10', '2026-05-02', '2026-09-20', '2026-03-31']) {
  const s = S(birth, birth), l = babyTasks(TASKS, s), by = id => l.find(t => t.id === id);
  assert.equal(new Set(l.map(t => t.id)).size, l.length);
  for (const t of TASKS) assert.ok(by(t.id), 'keine Aufgabe geht verloren');
  for (const t of l) if (!t.old) assert.ok(t.from < t.until, `${birth} ${t.id}`);
  assert.ok(by('kinderwagen').old && !by('standesamt').old && !by('kinderarzt').old);
}
assert.equal(babyTasks(TASKS, S('2026-05-02')).find(t => t.id === 'b_rsv').from > 50, true, 'im Mai geboren: RSV-Schutz erst im Herbst');
assert.equal(babyTasks(TASKS, S('2026-12-10')).find(t => t.id === 'b_rsv').from, 40);
const mid = babyTasks(TASKS, S('2026-12-10', undefined, { tasks: { done: { hebamme: true } } })).map(t => t.id), noMid = babyTasks(TASKS, S('2026-12-10')).map(t => t.id);
assert.ok(mid.includes('b_hebamme') && !noMid.includes('b_hebamme'), 'Bescheid geben nur mit Hebamme');
const u3 = l => l.find(t => t.id === 'u3').from;
assert.equal(u3(twinTasks(TASKS, true)), u3(TASKS), 'nach der Geburt rücken Zwillings-Fristen nicht vor');
assert.ok(u3(twinTasks(TASKS)) < u3(TASKS));

/* Zeitfenster aus dem Kinderuntersuchungsheft */
const ms = Object.fromEntries(babyMilestones(S('2026-12-10')).map(m => [m.id, m]));
assert.deepEqual([ms.bm_u2.date, ms.bm_u2.to], ['2026-12-12', '2026-12-19']);     // 3. bis 10. Lebenstag
assert.deepEqual([ms.bm_u3.date, ms.bm_u3.to], ['2026-12-31', '2027-01-13']);     // 4. bis 5. Lebenswoche
assert.deepEqual([ms.bm_u4.date, ms.bm_u4.to], ['2027-02-10', '2027-04-09']);     // 3. bis 4. Lebensmonat

/* Verpasste Zeitfenster verschwinden, statt mit fünf Monaten noch zu drängen */
const exp = id => (babyTasks(TASKS, S('2026-12-10')).find(t => t.id === id).expires - 40) * 7;
assert.deepEqual(['u3', 'b_rota', 'b_u4'].map(exp).map(Math.round), [56, 140, 137]);

/* Abgleich */
const empty = { setup: null, people: {}, tasks: { done: {}, who: {}, hidden: {}, custom: [] }, appts: [], questions: [], contacts: [], bag: { done: {}, custom: [] }, names: { votes: { sie: {}, partner: {} }, custom: [], pairs: [] }, contractions: [], moments: { firsts: {}, customFirsts: [], letters: [] }, bucket: [], cravings: [] };
assert.deepEqual(mergeState({ ...empty, birth: null }, { ...empty, birth: { date: '2026-12-10' } }).birth, { date: '2026-12-10' });
assert.equal(mergeState(empty, empty).birth, null);
assert.equal(merge3({ birth: { date: 'x' } }, { birth: { date: 'x' } }, { birth: null }).birth, null, 'Entfernen auf dem anderen Handy kommt an');
console.log('ok');
