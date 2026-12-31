// Konto und Sync mit Supabase.
// Prinzip: Das Gerät bleibt die Arbeitskopie (localStorage + IndexedDB), der Server ist der gemeinsame Stand des Haushalts.
// Änderungen gehen kurz nach dem Speichern hoch, Änderungen der anderen Person kommen per Realtime oder beim Zurückkehren in die App.
import { SUPABASE_URL, SUPABASE_KEY, AUTH_GOOGLE, AUTH_EMAIL_CODE } from './config.js';
import { state, replaceState, onSave, normalize } from './core.js';
import { mergeState, merge3, same } from './merge.js';
import { photos, photoHooks, putPhoto, delPhoto } from './photos.js';

export const enabled = !!(SUPABASE_URL && SUPABASE_KEY);
// status: off | busy | ok | offline | error
export const acct = { user: null, hid: null, code: null, members: 0, status: 'off', at: null, err: null, plus: null };
// Preggo Plus des Haushalts ({ until, source }), zuletzt bekannter Stand für den Start ohne Netz
try { acct.plus = JSON.parse(localStorage.getItem('preggo.plus')); } catch {}

const META = 'preggo.sync';
let meta = (() => { try { return JSON.parse(localStorage.getItem(META)) || {}; } catch { return {}; } })(); // { uid, hid, rev, base, del }
const saveMeta = () => localStorage.setItem(META, JSON.stringify(meta));

let sb, ui = { changed() {}, refresh() {} }, applying = false;
let timer, busy = false, again = false, channel;
let ptimer, pbusy = false, pagain = false;
const BUCKET = 'photos';
const path = id => `${acct.hid}/${id}.jpg`;

function setStatus(s, e) {
  acct.status = s; acct.err = e ? (e.message || String(e)) : null;
  if (s === 'ok') acct.at = Date.now();
  if (e) console.warn('[preggo-sync]', e);
  ui.refresh();
}

export async function init(hooks) {
  ui = hooks;
  if (!enabled) return;
  const { createClient } = await import('./vendor/supabase.js');
  sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce', storageKey: 'preggo.auth' } });
  if (/[?&]code=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);

  onSave(() => { if (!applying && acct.hid) schedule(); });
  photoHooks.changed = p => { if (!acct.hid) return; if (meta.del?.includes(p.id)) { meta.del = meta.del.filter(x => x !== p.id); saveMeta(); } schedulePhotos(); };
  photoHooks.deleted = id => { if (!acct.hid) return; meta.del = [...new Set([...(meta.del || []), id])]; saveMeta(); schedulePhotos(); };

  sb.auth.onAuthStateChange(ev => { if (ev === 'SIGNED_OUT' && acct.user) detach(); });
  document.addEventListener('visibilitychange', () => {
    if (!acct.hid) return;
    if (document.visibilityState === 'hidden') push();
    else { pull(); schedulePhotos(); fetchPlus(); }
  });
  addEventListener('online', () => { if (acct.hid) { push(); pull(); schedulePhotos(); } });

  const { data: { session } } = await sb.auth.getSession();
  if (session) await connect(session.user);
  else ui.refresh();
}

/* ---------- Konto ---------- */
const MSG = [
  [/invalid login credentials/i, 'E-Mail oder Passwort stimmt nicht.'],
  [/token.*(expired|invalid)|otp/i, 'Der Code stimmt nicht oder ist abgelaufen. Lass dir einen neuen schicken.'],
  [/password.*(at least|short|characters)|weak/i, 'Das Passwort ist zu kurz. Bitte mindestens 8 Zeichen.'],
  [/already registered|already been registered/i, 'Für diese E-Mail gibt es schon ein Konto. Bitte anmelden.'],
  [/email not confirmed/i, 'Im Supabase-Projekt ist „Confirm email“ noch eingeschaltet. Bitte dort ausschalten.'],
  [/not authorized|sending/i, 'Die Mail konnte nicht verschickt werden. Der Mailversand ist noch nicht eingerichtet.'],
  [/household full/i, 'Dieser Haushalt hat schon zwei Personen.'],
  [/invalid.*email|email.*invalid/i, 'Diese E-Mail-Adresse sieht nicht gültig aus.'],
  [/rate limit|too many/i, 'Zu viele Versuche. Bitte kurz warten.'],
  [/invite code/i, 'Diesen Einladungscode gibt es nicht.'],
  [/invalid plus code/i, 'Diesen Code gibt es nicht oder er ist abgelaufen.'],
  [/plus code already used/i, 'Diesen Code habt ihr schon eingelöst.'],
  [/plus code used up/i, 'Dieser Code ist leider schon aufgebraucht.'],
  [/fetch|network/i, 'Keine Verbindung. Bitte später nochmal.']
];
export const niceError = e => (MSG.find(([r]) => r.test(e?.message || '')) || [0, 'Das hat nicht geklappt: ' + (e?.message || e)])[1];

// Login per 6-stelligem Code aus der E-Mail. Neue Konten entstehen dabei automatisch.
export async function sendCode(email) {
  const { error } = await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
  if (error) throw error;
}
export async function verifyCode(email, token) {
  const { data, error } = await sb.auth.verifyOtp({ email, token: token.replace(/\s/g, ''), type: 'email' });
  if (error) throw error;
  await connect(data.user);
}
// Optional: Passwort für schnelleres Anmelden auf neuen Geräten
export async function signInPassword(email, password) {
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw error;
  await connect(data.user);
}
export async function setPassword(password) {
  const { error } = await sb.auth.updateUser({ password });
  if (error) throw error;
}
export const googleEnabled = () => enabled && AUTH_GOOGLE;
export const codeEnabled = () => enabled && AUTH_EMAIL_CODE;
export async function signUp(email, password) {
  const { data, error } = await sb.auth.signUp({ email, password });
  if (error) throw error;
  if (!data.session) throw new Error('Email not confirmed');
  await connect(data.user);
}
export async function signInGoogle() {
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
  if (error) throw error;
}
export async function signOut() {
  await push();
  await sb.auth.signOut();
  detach();
}
export async function joinHousehold(code) {
  const { data, error } = await sb.rpc('join_household', { p_code: code.trim().toUpperCase() });
  if (error) throw error;
  channel?.unsubscribe();
  await attach(data);
}
// Neues oder bestehendes Konto und direkt dem Haushalt beitreten (ohne vorher einen eigenen anzulegen)
export async function joinWithAccount(email, password, code, isNew) {
  const { data, error } = isNew ? await sb.auth.signUp({ email, password }) : await sb.auth.signInWithPassword({ email, password });
  if (error) throw error;
  if (!data.session) throw new Error('Email not confirmed');
  acct.user = data.user; setStatus('busy');
  const r = await sb.rpc('join_household', { p_code: code.trim().toUpperCase() });
  if (r.error) { await connect(data.user); throw r.error; }
  try { await attach(r.data); } catch (e) { setStatus(navigator.onLine ? 'error' : 'offline', e); }
}
export const syncNow = async () => { await push(); await pull(); await syncPhotos(); await fetchPlus(); };

/* ---------- Preggo Plus ---------- */
// Plus hängt am Haushalt: Monatsabo oder Einmalkauf aus dem App Store / Play Store (per RevenueCat-Webhook) oder Plus-Code.
export async function fetchPlus() {
  if (!acct.hid) return;
  const { data, error } = await sb.rpc('my_plus');
  if (error) { console.warn('[preggo-plus]', error); return; }
  const next = data?.until ? { until: data.until, source: data.source, monthly: !!data.monthly } : null;
  const changed = JSON.stringify(next) !== JSON.stringify(acct.plus);
  acct.plus = next; localStorage.setItem('preggo.plus', JSON.stringify(next));
  const adm = await sb.rpc('am_admin').then(r => r.data === true, () => false);
  if (changed || adm !== !!acct.admin) { acct.admin = adm; ui.changed(); }
}
export async function redeemPlus(code) {
  const { data, error } = await sb.rpc('redeem_plus_code', { p_code: code.trim() });
  if (error) throw error;
  await fetchPlus();
  return data;
}

function detach() {
  channel?.unsubscribe(); channel = null;
  Object.assign(acct, { user: null, hid: null, code: null, members: 0, plus: null, admin: false });
  localStorage.removeItem('preggo.plus');
  meta = {}; saveMeta();
  setStatus('off');
}

async function connect(user) {
  acct.user = user; setStatus('busy');
  try {
    const { data: m, error } = await sb.from('household_members').select('household_id').eq('user_id', user.id).maybeSingle();
    if (error) throw error;
    let hid = m?.household_id;
    if (!hid) { const r = await sb.rpc('create_household'); if (r.error) throw r.error; hid = r.data; }
    await attach(hid);
  } catch (e) { setStatus(navigator.onLine ? 'error' : 'offline', e); }
}

async function attach(hid) {
  const [{ data: h, error: e1 }, { count }, remote] = await Promise.all([
    sb.from('households').select('invite_code').eq('id', hid).single(),
    sb.from('household_members').select('user_id', { count: 'exact', head: true }).eq('household_id', hid),
    fetchState(hid)
  ]);
  if (e1) throw e1;
  acct.code = h.invite_code; acct.members = count || 1;
  if (meta.hid !== hid || meta.uid !== acct.user.id) {
    // Erstes Verbinden dieses Geräts mit diesem Haushalt: alles zusammenführen, nichts verwerfen.
    // Sicherheitskopie des lokalen Stands, falls doch etwas schiefgeht.
    try { localStorage.setItem('preggo.backup', JSON.stringify({ at: new Date().toISOString(), data: state })); } catch {}
    const local = structuredClone(state);
    const merged = remote.rev === 0 ? local : mergeState(normalize(remote.data), local);
    // Fotos dieses Geräts gelten für diesen Haushalt als noch nicht hochgeladen
    for (const p of [...photos]) if (p.up || p.dirty) await putPhoto({ ...p, up: false, dirty: false }, { silent: true });
    meta = { uid: acct.user.id, hid, rev: remote.rev, base: normalize(remote.data), del: [] }; saveMeta();
    acct.hid = hid;
    apply(merged);
  } else {
    acct.hid = hid;
    await pullWith(remote);
  }
  subscribe();
  fetchPlus();
  await push();
  await syncPhotos();
  if (acct.status === 'busy') setStatus('ok');
}

/* ---------- Daten ---------- */
async function fetchState(hid) {
  const { data, error } = await sb.from('household_state').select('data, rev').eq('household_id', hid).single();
  if (error) throw error;
  return { rev: Number(data.rev), data: data.data };
}

function apply(next) {
  if (same(next, state)) return;
  applying = true;
  try { replaceState(next); } finally { applying = false; }
  ui.changed();
}

async function pull() {
  if (!acct.hid) return;
  try { await pullWith(await fetchState(acct.hid)); if (!busy) setStatus('ok'); }
  catch (e) { setStatus(navigator.onLine ? 'error' : 'offline', e); }
}
async function pullWith(r) {
  if (r.rev === meta.rev) return;
  const remote = normalize(r.data);
  const merged = merge3(meta.base, structuredClone(state), remote);
  meta.rev = r.rev; meta.base = remote; saveMeta();
  apply(merged);
  if (!same(merged, remote)) schedule();
}

function schedule(ms = 800) { clearTimeout(timer); timer = setTimeout(push, ms); }
async function push() {
  clearTimeout(timer);
  if (!acct.hid) return;
  if (busy) { again = true; return; }
  busy = true;
  try {
    const data = structuredClone(state);
    if (!same(data, meta.base)) {
      setStatus('busy');
      const { data: r, error } = await sb.rpc('push_state', { p_data: data, p_base: meta.rev });
      if (error) throw error;
      if (r.ok) { meta.rev = Number(r.rev); meta.base = data; saveMeta(); }
      else { await pullWith({ rev: Number(r.rev), data: r.data }); again = true; }
    }
    setStatus('ok');
  } catch (e) {
    setStatus(navigator.onLine ? 'error' : 'offline', e);
    clearTimeout(timer); timer = setTimeout(push, 30000);
  }
  busy = false;
  if (again) { again = false; schedule(300); }
}

function subscribe() {
  channel?.unsubscribe();
  channel = sb.channel('hh-' + acct.hid)
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'household_state', filter: `household_id=eq.${acct.hid}` }, p => { if (Number(p.new?.rev) !== meta.rev) pull(); })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'photos', filter: `household_id=eq.${acct.hid}` }, () => schedulePhotos())
    .subscribe();
}

/* ---------- Fotos ---------- */
function schedulePhotos(ms = 500) { clearTimeout(ptimer); ptimer = setTimeout(syncPhotos, ms); }
async function syncPhotos() {
  if (!acct.hid) return;
  if (pbusy) { pagain = true; return; }
  pbusy = true;
  let changed = false;
  try {
    // 1. Auf diesem Gerät gelöschte Fotos auch auf dem Server löschen
    for (const id of [...(meta.del || [])]) {
      const { error } = await sb.from('photos').delete().eq('household_id', acct.hid).eq('id', id);
      if (error) throw error;
      await sb.storage.from(BUCKET).remove([path(id)]);
      meta.del = meta.del.filter(x => x !== id); saveMeta();
    }
    const { data: rows, error } = await sb.from('photos').select('id, d, t').eq('household_id', acct.hid);
    if (error) throw error;
    const R = new Map(rows.map(r => [r.id, r]));
    // 2. Neue und geänderte Fotos hochladen, anderswo gelöschte hier entfernen
    for (const p of [...photos]) {
      const r = R.get(p.id);
      if (!p.up) {
        const up = await sb.storage.from(BUCKET).upload(path(p.id), p.blob, { upsert: true, contentType: 'image/jpeg' });
        if (up.error) throw up.error;
        const { error } = await sb.from('photos').upsert({ household_id: acct.hid, id: p.id, d: p.d, t: p.t || 0 });
        if (error) throw error;
        const cur = photos.find(x => x.id === p.id);
        if (cur) await putPhoto({ ...cur, up: true, dirty: cur !== p && !!cur.dirty }, { silent: true });
      } else if (!r) {
        await delPhoto(p.id, { silent: true }); changed = true;
      } else if (p.dirty) {
        const { error } = await sb.from('photos').update({ d: p.d }).eq('household_id', acct.hid).eq('id', p.id);
        if (error) throw error;
        const cur = photos.find(x => x.id === p.id);
        if (cur) await putPhoto({ ...cur, dirty: cur !== p }, { silent: true });
      } else if (r.d !== p.d) {
        await putPhoto({ ...p, d: r.d }, { silent: true }); changed = true;
      }
    }
    // 3. Fotos der anderen Person herunterladen
    for (const r of rows) {
      if (photos.some(p => p.id === r.id) || meta.del?.includes(r.id)) continue;
      const { data: blob, error } = await sb.storage.from(BUCKET).download(path(r.id));
      if (error) { console.warn('[preggo-sync]', error); continue; }
      await putPhoto({ id: r.id, d: r.d, t: Number(r.t) || 0, blob, up: true, dirty: false }, { silent: true });
      changed = true;
    }
    if (!busy) setStatus('ok');
  } catch (e) {
    setStatus(navigator.onLine ? 'error' : 'offline', e);
    schedulePhotos(30000);
  }
  pbusy = false;
  if (changed) ui.changed();
  if (pagain) { pagain = false; schedulePhotos(); }
}
