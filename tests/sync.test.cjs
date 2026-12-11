// Ende-zu-Ende-Test des Abgleichs mit drei Geräten gegen ein simuliertes Supabase (Playwright)
const { chromium } = require('playwright');
const fs = require('fs');
// Start: python3 -m http.server 8765 im Repo, dann node tests/sync.test.cjs
const BASE = process.env.BASE || 'http://localhost:8765/';
const fake = fs.readFileSync(__dirname + '/fake-supabase.js', 'utf8');
// ---------- Fake-Backend ----------
const db = { users: [], households: [], members: [], hstate: [], photos: [], storage: {} };
let n = 0; const uuid = () => 'id' + (++n);
const pages = [];
const mine = uid => db.members.find(m => m.user_id === uid)?.household_id;
function broadcast(table, row, except) { for (const p of pages) if (p !== except) p.evaluate(([t, r]) => window.__rt && window.__rt(t, r), [table, row]).catch(() => {}); }
function backend(page) {
  let session = null;
  return async (op, raw) => {
    const p = JSON.parse(raw); const uid = session?.user.id; const err = m => JSON.stringify({ data: null, error: { message: m } });
    const ok = d => JSON.stringify({ data: d, error: null });
    switch (op) {
      case 'getSession': return JSON.stringify(session);
      case 'signUp': { if (db.users.some(u => u.email === p.email)) return err('User already registered'); const u = { id: uuid(), email: p.email, pw: p.password }; db.users.push(u); session = { user: { id: u.id, email: u.email } }; return ok({ user: session.user, session }); }
      case 'signIn': { const u = db.users.find(u => u.email === p.email && u.pw === p.password); if (!u) return err('Invalid login credentials'); session = { user: { id: u.id, email: u.email } }; return ok({ user: session.user, session }); }
      case 'signOut': session = null; return ok(null);
      case 'updateUser': db.users.find(u => u.id === uid).pw = p.password; return ok({});
      case 'rpc': {
        const a = p.args;
        if (p.name === 'create_household') { let h = mine(uid); if (h) return ok(h); h = uuid(); db.households.push({ id: h, invite_code: 'CODE' + n }); db.members.push({ household_id: h, user_id: uid }); db.hstate.push({ household_id: h, data: {}, rev: 0 }); return ok(h); }
        if (p.name === 'join_household') { const h = db.households.find(x => x.invite_code === a.p_code); if (!h) return err('invalid invite code'); db.members = db.members.filter(m => m.user_id !== uid); db.members.push({ household_id: h.id, user_id: uid }); return ok(h.id); }
        if (p.name === 'push_state') { const s = db.hstate.find(x => x.household_id === mine(uid)); if (s.rev !== a.p_base) return ok({ ok: false, rev: s.rev, data: s.data }); s.rev++; s.data = a.p_data; broadcast('household_state', { household_id: s.household_id, rev: s.rev }, page); return ok({ ok: true, rev: s.rev }); }
        return err('unknown rpc');
      }
      case 'query': {
        const h = mine(uid);
        const T = { households: db.households.filter(x => x.id === h), household_members: db.members.filter(x => x.household_id === h), household_state: db.hstate.filter(x => x.household_id === h), photos: db.photos.filter(x => x.household_id === h) }[p.table];
        const match = r => p.filters.every(([k, v]) => r[k] === v);
        if (p.op === 'select') { const rows = T.filter(match); if (p.opts?.count) return JSON.stringify({ data: null, count: rows.length, error: null }); if (p.single === 'single') return rows.length === 1 ? ok(rows[0]) : err('not single'); if (p.single === 'maybe') return ok(rows[0] || null); return ok(rows); }
        if (p.table !== 'photos') return err('denied');
        if (p.op === 'delete') { db.photos = db.photos.filter(r => !(r.household_id === h && match(r))); broadcast('photos', {}, page); return ok(null); }
        if (p.op === 'upsert') { if (p.values.household_id !== h) return err('rls'); db.photos = db.photos.filter(r => !(r.household_id === h && r.id === p.values.id)); db.photos.push(p.values); broadcast('photos', {}, page); return ok(null); }
        if (p.op === 'update') { db.photos.filter(r => r.household_id === h && match(r)).forEach(r => Object.assign(r, p.values)); broadcast('photos', {}, page); return ok(null); }
      }
      case 'upload': if (!p.path.startsWith(mine(uid) + '/')) return err('rls'); db.storage[p.path] = p.data; return ok({});
      case 'download': return db.storage[p.path] && p.path.startsWith(mine(uid) + '/') ? ok(db.storage[p.path]) : err('not found');
      case 'remove': p.paths.forEach(x => delete db.storage[x]); return ok({});
    }
  };
}
async function device(browser) {
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type() === 'error' || m.text().includes('preggo-sync')) errs.push(m.text()); });
  await page.route('**/js/vendor/supabase.js', r => r.fulfill({ contentType: 'text/javascript', body: fake }));
  await page.route('**/js/config.js', r => r.fulfill({ contentType: 'text/javascript', body: "export const SUPABASE_URL='x', SUPABASE_KEY='y', AUTH_GOOGLE=false, AUTH_EMAIL_CODE=false;" }));
  await page.route('**/sw.js', r => r.fulfill({ status: 404, body: '' }));
  await page.exposeFunction('__sb', backend(page));
  pages.push(page); page.errs = errs;
  return page;
}
const st = p => p.evaluate(() => JSON.parse(localStorage.getItem('preggo.v2')));
const wait = ms => new Promise(r => setTimeout(r, ms));
const check = (c, m) => { console.log((c ? 'OK   ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
async function addPhoto(page, d) {
  return page.evaluate(async d => { const m = await import('./js/photos.js'); const c = document.createElement('canvas'); c.width = c.height = 20; const blob = await new Promise(r => c.toBlob(r, 'image/jpeg')); await m.putPhoto({ id: 'p' + Math.random().toString(36).slice(2, 7), d, t: Date.now(), blob }); }, d);
}
const photoList = p => p.evaluate(async () => (await import('./js/photos.js')).photos.map(x => ({ id: x.id, d: x.d, up: x.up })));
async function login(page, email, signup) {
  await page.goto(BASE + '#/einstellungen'); await wait(400);
  await page.click('[data-act=login]', { timeout: 3000 }).catch(async e => { console.log('CFG', await page.evaluate(async () => { const m = await import('./js/sync.js'); return [m.enabled, JSON.stringify(m.acct)]; }), 'TEXT', (await page.textContent('body')).slice(0, 500), page.errs); throw e; }); await wait(300);
  if (signup) { await page.click('[data-su]'); await wait(400); }
  await page.fill('dialog input[name=email]', email); await page.fill('dialog input[name=pw]', 'geheim1234');
  await page.click('dialog button[type=submit]'); await wait(1200);
}
(async () => {
  const b = await chromium.launch();
  // Gerät A: Ben nutzt die App schon lokal
  const A = await device(b);
  await A.goto(BASE + '#/setup'); await wait(200);
  await A.evaluate(() => { localStorage.setItem('preggo.v2', JSON.stringify({ setup: { et: '2027-06-01', method: 'et', input: '2027-06-01' }, appts: [{ id: 'a1', title: 'Vorsorge', date: '2026-12-20' }], questions: [{ id: 'q1', text: 'Frage A', done: false }] })); });
  await A.reload(); await wait(300);
  await addPhoto(A, '2026-12-01');
  await login(A, 'ben@test', true);
  check(db.hstate[0]?.rev >= 1 && db.hstate[0].data.appts?.length === 1, 'A: lokaler Stand beim ersten Login hochgeladen');
  check(Object.keys(db.storage).length === 1 && db.photos.length === 1, 'A: Bauchfoto hochgeladen');
  check((await st(A)).appts.length === 1, 'A: lokale Daten noch da');
  check(!!(await A.evaluate(() => localStorage.getItem('preggo.backup'))), 'A: Sicherheitskopie angelegt');
  const code = db.households[0].invite_code;
  const txt = await A.textContent('#app'); check(txt.includes(code), 'A: Einladungscode angezeigt');

  // Gerät B: Elena hat auf ihrem Handy eigene lokale Daten
  const B = await device(b);
  await B.goto(BASE);
  await B.evaluate(() => localStorage.setItem('preggo.v2', JSON.stringify({ setup: { et: '2027-06-03', method: 'et', input: '2027-06-03' }, questions: [{ id: 'q2', text: 'Frage B', done: false }] })));
  await B.reload(); await wait(300);
  await addPhoto(B, '2026-12-05');
  // Elena nutzt den Einladungslink: Code ist vorausgefüllt, Konto und Beitritt in einem Schritt
  await B.goto(BASE + '?invite=' + code.toLowerCase() + '#/einstellungen'); await wait(800);
  await B.click('[data-act=invite]'); await wait(400);
  check((await B.inputValue('dialog input[name=code]')) === code, 'B: Code aus dem Link vorausgefüllt');
  await B.fill('dialog input[name=email]', 'elena@test'); await B.fill('dialog input[name=pw]', 'geheim1234');
  await B.click('dialog button[type=submit]'); await wait(2500);
  check(db.households.length === 1, 'B: kein eigener leerer Haushalt angelegt');
  let sb_ = await st(B);
  check(sb_.questions.length === 2 && sb_.appts.length === 1, 'B: nach Beitritt beide Fragen und Bens Termin');
  check(sb_.setup.et === '2027-06-01', 'B: ET aus dem gemeinsamen Stand');
  check(db.photos.filter(p => p.household_id === db.households[0].id).length === 2, 'Server: beide Fotos im Haushalt');
  check((await photoList(B)).length === 2, 'B: beide Fotos lokal');
  await A.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await wait(1500);
  check((await st(A)).questions.length === 2, 'A: bekommt Elenas Frage');
  check((await photoList(A)).length === 2, 'A: bekommt Elenas Foto');

  // Gleichzeitige Änderungen: A löscht Termin, B fügt Frage hinzu und hakt Aufgabe ab
  await A.evaluate(async () => { const c = await import('./js/core.js'); c.state.appts = []; c.save(); });
  await B.evaluate(async () => { const c = await import('./js/core.js'); c.state.questions.push({ id: 'q3', text: 'Frage C' }); c.state.tasks.done.t1 = true; c.save(); });
  await wait(2500);
  await A.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await B.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await wait(1500);
  const a2 = await st(A), b2 = await st(B), srv = db.hstate[0].data;
  check(a2.appts.length === 0 && b2.appts.length === 0 && srv.appts.length === 0, 'Löschen kommt überall an');
  check(a2.questions.length === 3 && b2.questions.length === 3, 'Neue Frage kommt überall an');
  check(a2.tasks.done.t1 && srv.tasks.done.t1, 'Abgehakt kommt überall an');

  // Foto löschen auf B
  const pid = (await photoList(B))[0].id;
  await B.evaluate(async id => (await import('./js/photos.js')).delPhoto(id), pid); await wait(1500);
  await A.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await wait(1500);
  check((await photoList(A)).length === 1 && db.photos.filter(p => p.household_id === db.households[0].id).length === 1, 'Foto-Löschung kommt an');

  // Neues Gerät für Ben: Login holt alles
  const C = await device(b);
  await C.goto(BASE); await wait(300);
  await C.click('[data-act=login]'); await wait(300);
  await C.fill('dialog input[name=email]', 'ben@test'); await C.fill('dialog input[name=pw]', 'geheim1234'); await C.click('dialog button[type=submit]'); await wait(2000);
  const c2 = await st(C);
  check(c2.setup?.et === '2027-06-01' && c2.questions.length === 3, 'Neues Gerät: Login vom Willkommensbildschirm holt alles');
  check((await photoList(C)).length === 1, 'Neues Gerät: Fotos geladen');
  check(C.url().includes('#/heute'), 'Neues Gerät: landet auf Heute');

  // Falsches Passwort
  const D = await device(b); await D.goto(BASE + '#/einstellungen'); await wait(300); await D.click('[data-act=login]'); await wait(300);
  await D.fill('dialog input[name=email]', 'ben@test'); await D.fill('dialog input[name=pw]', 'falsch12345'); await D.click('dialog button[type=submit]'); await wait(600);
  check((await D.textContent('dialog .err')).includes('stimmt nicht'), 'Falsches Passwort: verständliche Meldung');

  for (const p of [A, B, C, D]) if (p.errs.length) console.log('Konsole', p.errs);
  await b.close();
})();
