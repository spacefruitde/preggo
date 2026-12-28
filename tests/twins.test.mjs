// Prüft die Zwillings-Fassung der Inhalte. Start: node tests/twins.test.mjs
import assert from 'node:assert/strict';
import { WEEKS } from '../js/data/weeks.js';
import { WEEK_MORE, WEEK_MORE_SOURCES } from '../js/data/week-more.js';
import { MYTHS } from '../js/data/myths.js';
import { TASKS, MILESTONES } from '../js/data/tasks.js';
import { BAG } from '../js/data/extras.js';
import { TWIN_SOURCES, TWIN_WEEKS, twinTasks, twinMilestones, twinWeek, bagGroups, namePair } from '../js/data/twins.js';
import { mergeState } from '../js/merge.js';

// Texte, in denen „Baby“ oder „es“ im Singular bei Zwillingen richtig ist
const OK = /jedes Baby|erste Baby|zweite Baby|zweiten Babys|vordere Baby|ein Baby\?|einzelnes Baby|mal ein Baby/g;
const all = { ...WEEK_MORE_SOURCES, ...TWIN_SOURCES };
for (const n of Object.keys(WEEKS)) {
  const before = JSON.stringify([WEEKS[n], WEEK_MORE[n]]);
  const [w, m] = twinWeek(n, WEEKS[n], WEEK_MORE[n]);
  assert.equal(JSON.stringify([WEEKS[n], WEEK_MORE[n]]), before, 'Original bleibt unverändert');
  assert.ok(TWIN_WEEKS[n]?.note, `SSW ${n}: Zwillings-Hinweis fehlt`);
  assert.equal(m.ask.length, 2);
  for (const k of m.src) assert.ok(all[k], `SSW ${n}: Quelle ${k} fehlt`);
  if (m.myth) assert.ok(MYTHS.some(x => x.q === m.myth));
  for (const t of [w.baby, w.body, w.partner, w.know, w.call || '', m.can, ...m.care, ...m.ask.map(a => a[0])]) {
    const rest = t.replace(OK, '');
    if (/\b(das|euer|eurem|dem) Baby\b|^Es (?!ist (eng|normal))|^(Sein|Seine|Ihr Baby)\b/i.test(rest)) console.log(`Singular? SSW ${n}: ${t}`), process.exitCode = 1;
  }
}
const ids = l => l.map(t => t.id), tw = twinTasks(TASKS);
assert.equal(new Set(ids(tw)).size, tw.length);
for (const id of ids(TASKS)) assert.ok(ids(tw).includes(id));
for (const t of tw) { assert.ok(t.from < t.until, t.id); if (!t.after && t.id !== 'namen') assert.ok(t.until <= 36, `${t.id} endet erst in SSW ${t.until}`); }
assert.deepEqual(ids(twinMilestones(MILESTONES)), ids(MILESTONES));
const plain = bagGroups(BAG, false).flatMap(g => ids(g.items)), two = bagGroups(BAG, true).flatMap(g => ids(g.items));
assert.deepEqual(plain, BAG.flatMap(g => g.items.map((_, i) => `${g.g}:${i}`)));
for (const id of plain) assert.ok(two.includes(id));
assert.deepEqual(namePair('Paul', 'Emma'), namePair('Emma', 'Paul'));
const st = (twins, pairs) => ({ twins, people: {}, tasks: { done: {}, who: {}, hidden: {}, custom: [] }, appts: [], questions: [], contacts: [], bag: { done: {}, custom: [] }, names: { custom: [], votes: { sie: {}, partner: {} }, pairs }, contractions: [], moments: { firsts: {}, customFirsts: [], letters: [] }, bucket: [], cravings: [] });
const mg = mergeState(st(false, [namePair('A', 'B')]), st(true, [namePair('B', 'A'), namePair('C', 'D')]));
assert.equal(mg.twins, true); assert.equal(mg.names.pairs.length, 2);
if (!process.exitCode) console.log('Zwillinge: alles in Ordnung');
