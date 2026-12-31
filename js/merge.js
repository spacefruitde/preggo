// Zusammenführen von Ständen
// mergeState: zweiseitig (Datei-Import, erstes Verbinden mit dem Konto). Nichts geht verloren, a gewinnt bei Einzelwerten.
// merge3: dreiseitig (laufender Sync). Löschungen bleiben Löschungen.

export function mergeState(a, b) {
  const byId = (x = [], y = []) => { const m = new Map(x.map(i => [i.id, i])); y.forEach(i => m.set(i.id, { ...m.get(i.id), ...i })); return [...m.values()]; };
  const orMap = (x = {}, y = {}) => { const r = { ...x }; for (const k in y) r[k] = r[k] || y[k]; return r; };
  const bySt = (x = [], y = []) => { const m = new Map(x.map(i => [i.s, i])); y.forEach(i => m.has(i.s) || m.set(i.s, i)); return [...m.values()].sort((p, q) => p.s - q.s); };
  // Steckt der eine Stand noch in einer Schwangerschaft, die beim anderen schon abgelegt ist, zählt nur der neuere
  const filed = (x, y) => !!y.setup?.et && x.setup?.et !== y.setup.et && (x.past || []).some(p => p.setup?.et === y.setup.et);
  if (filed(a, b)) return { ...a, past: byId(a.past, b.past) };
  if (filed(b, a)) return { ...b, past: byId(b.past, a.past) };
  return {
    ...a,
    past: byId(a.past, b.past),
    loss: { facts: { ...b.loss?.facts, ...a.loss?.facts }, log: byId(a.loss?.log, b.loss?.log), hcg: byId(a.loss?.hcg, b.loss?.hcg) },
    setup: a.setup || b.setup,
    twins: !!(a.twins || b.twins),
    birth: a.birth || b.birth || null,
    ended: a.ended || b.ended || null,
    people: { sie: a.people.sie || b.people?.sie || '', partner: a.people.partner || b.people?.partner || '' },
    tasks: { done: orMap(a.tasks.done, b.tasks?.done), who: { ...b.tasks?.who, ...a.tasks.who }, hidden: orMap(a.tasks.hidden, b.tasks?.hidden), custom: byId(a.tasks.custom, b.tasks?.custom) },
    appts: byId(a.appts, b.appts), questions: byId(a.questions, b.questions), contacts: byId(a.contacts, b.contacts),
    bag: { done: orMap(a.bag.done, b.bag?.done), custom: byId(a.bag.custom, b.bag?.custom) },
    gratis: { done: orMap(a.gratis?.done, b.gratis?.done) },
    party: { date: a.party?.date || b.party?.date || '', done: orMap(a.party?.done, b.party?.done), custom: byId(a.party?.custom, b.party?.custom), guests: byId(a.party?.guests, b.party?.guests) },
    bingo: a.bingo?.cells || !b.bingo ? a.bingo : b.bingo,
    bingoBaby: a.bingoBaby?.cells || !b.bingoBaby ? a.bingoBaby : b.bingoBaby,
    names: { ...a.names, custom: [...new Set([...a.names.custom, ...(b.names?.custom || [])])], pairs: byId(a.names.pairs, b.names?.pairs), votes: { sie: { ...b.names?.votes?.sie, ...a.names.votes.sie }, partner: { ...b.names?.votes?.partner, ...a.names.votes.partner } } },
    contractions: bySt(a.contractions, b.contractions),
    moments: { firsts: { ...b.moments?.firsts, ...a.moments.firsts }, customFirsts: byId(a.moments.customFirsts, b.moments?.customFirsts), letters: byId(a.moments.letters, b.moments?.letters) },
    bucket: byId(a.bucket, b.bucket),
    cravings: byId(b.cravings, a.cravings).map(c => ({ ...c, n: Math.max(c.n, (a.cravings.find(x => x.id === c.id) || {}).n || 0, (b.cravings?.find(x => x.id === c.id) || {}).n || 0) }))
  };
}

const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
const idList = x => Array.isArray(x) && x.every(i => isObj(i) && i.id != null);
const flat = x => Array.isArray(x) && x.every(i => i === null || typeof i !== 'object');
export const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// base = letzter gemeinsamer Stand, local = dieses Gerät, remote = Server.
// Was nur eine Seite geändert hat, wird übernommen. Haben beide denselben Einzelwert geändert, gewinnt dieses Gerät.
export function merge3(base, local, remote) {
  if (same(local, remote)) return local;
  if (same(local, base)) return remote;
  if (same(remote, base)) return local;
  if (isObj(local) && isObj(remote)) {
    const b = isObj(base) ? base : {}, out = {};
    for (const k of new Set([...Object.keys(local), ...Object.keys(remote)])) {
      const inL = k in local, inR = k in remote;
      if (inL && inR) out[k] = merge3(b[k], local[k], remote[k]);
      else {
        const v = inL ? local[k] : remote[k];
        // Fehlt auf einer Seite: dort gelöscht, außer es ist neu oder wurde auf der anderen Seite geändert
        if (!(k in b) || !same(b[k], v)) out[k] = v;
      }
    }
    return out;
  }
  if (idList(local) && idList(remote)) {
    const B = new Map((idList(base) ? base : []).map(i => [i.id, i]));
    const L = new Map(local.map(i => [i.id, i])), R = new Map(remote.map(i => [i.id, i]));
    const out = [];
    for (const id of new Set([...L.keys(), ...R.keys()])) {
      const l = L.get(id), r = R.get(id), b = B.get(id);
      if (l && r) out.push(merge3(b, l, r));
      else { const v = l || r; if (!b || !same(b, v)) out.push(v); }
    }
    return out;
  }
  if (flat(local) && flat(remote) && flat(base) && base.length === local.length && local.length === remote.length) {
    // Gleich lange Listen (z. B. Bingo-Karte): Feld für Feld
    return local.map((v, i) => (same(v, base[i]) ? remote[i] : v));
  }
  if (flat(local) && flat(remote) && flat(base)) {
    // Einfache Listen (z. B. eigene Namen): Hinzugefügtes und Entferntes beider Seiten
    const add = local.filter(x => !base.includes(x)), del = base.filter(x => !local.includes(x));
    return [...add.filter(x => !remote.includes(x)), ...remote.filter(x => !del.includes(x))];
  }
  return local;
}
