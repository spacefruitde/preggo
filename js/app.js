import { state, save, replaceState, resetState, uid, esc, who, WHO_ORDER, today, iso, parse, addDays, daysBetween, fmt, fmtLong, fmtShort,
  METHODS, calcEt, preg, dateOfWeek, icon, $, $$, toast, sheet, download } from './core.js';
import { WEEKS } from './data/weeks.js';
import { WEEK_MORE, WEEK_MORE_SOURCES, WEEK_MORE_STAND } from './data/week-more.js';
import { FRUIT_ART, LEN_MM } from './data/fruits.js';
import { TASKS, MILESTONES } from './data/tasks.js';
import { TWIN_SOURCES, TWIN_GUIDE, TWIN_GUIDE_SOURCES, twinTasks, twinMilestones, twinWeek, bagGroups, namePair } from './data/twins.js';
import { BABY_STAND, BABY_SOURCES, BABY_WEEKS, EARLY_NOTE, BABY_NORMAL, MUM_NORMAL, BABY_PHONES, BABY_BINGO, BABY_FIRSTS, QUIET,
  lifePhase, dueBase, babyAge, babyWeekStart, bornEarly, babyTasks, babyMilestones } from './data/baby.js';
import { LOSS_STAND, LOSS_SOURCES, LOSS_ENTRY, LOSS_FACTS, LOSS_LOG, LOSS_HCG, ALERT_TEXT, NEXT, hcgOk, tempOk, lossOf, lossFacts, lossLog, lossHcg, lossReport,
  lossAlert, lossAsk, lossInfo, weekAt, startNew, reopenPast, pastState, pastTitle, pregOf } from './data/loss.js';
import { FOODS, RULES, CATS, EATEN, FOOD_SOURCES } from './data/foods.js';
import { NORMAL, BINGO, NAMES, BAG, CONTACT_ROLES, GUIDE, GUIDE_SOURCES } from './data/extras.js';
import { GUIDE_FAMILY, GUIDE_FAMILY_SOURCES, FREEBIES, PARTY_STEPS, PARTY_IDEAS, PARTY_FOOD } from './data/family.js';
import { MYTHS, WORRIES } from './data/myths.js';
import { FIRSTS, BUCKET_IDEAS, CRAVING_IDEAS } from './data/moments.js';
import { WHY } from './data/food-why.js';
import { mergeState } from './merge.js';
import * as sync from './sync.js';
import { LIMITS, LIMIT_TEXT, PERKS, can, hasPlus, plusUntil, freeLeft, pregnancyUntil, plusSource, plusMonthly, plusOverride, setPlusOverride } from './plus.js';
import { FEATURES } from './features.js';
import { PRESETS, exportSections, presetPicks, exportName, buildExport } from './export-doc.js';
import { norm, buildIndex, search, marks, IDEAS } from './search.js';
import { photos, photoUrl, loadPhotos, putPhoto, delPhoto, clearPhotos, sharePhoto, exportPhotos, importPhotos, addFromFile, openCamera } from './photos.js';

const app = $('#app');
const ui = { inviteCode: (new URLSearchParams(location.search).get('invite') || '').toUpperCase(), planTab: 'aufgaben', foodQ: '', foodCat: null, setupMethod: null, timerTick: null };

/* ================= Router ================= */
const routes = {
  heute: () => viewToday(),
  woche: n => viewWeek(n),
  planen: t => viewPlan(t),
  essen: () => viewFood(),
  mehr: () => viewMore(),
  normal: a => viewNormal(a),
  bingo: a => viewBingo(a),
  namen: () => viewNames(),
  tasche: () => viewBag(),
  wehen: () => viewTimer(),
  geld: a => viewGuide(a),
  gratis: () => viewFree(),
  babyparty: () => viewParty(),
  wissen: a => viewWissen(a),
  momente: a => viewMoments(a),
  bucket: () => viewBucket(),
  gelueste: () => viewCravings(),
  einstellungen: () => viewSettings(),
  verlust: () => viewLoss(),
  frueher: () => viewPast(),
  export: a => viewExport(a),
  suche: () => viewSearch(),
  setup: a => viewSetup(a)
};
const TAB_OF = { heute: 'heute', woche: 'woche', planen: 'planen', essen: 'essen', mehr: 'mehr', normal: 'mehr', bingo: 'mehr', namen: 'mehr', tasche: 'mehr', wehen: 'mehr', geld: 'mehr', gratis: 'mehr', babyparty: 'mehr', wissen: 'mehr', momente: 'mehr', bucket: 'mehr', gelueste: 'mehr', einstellungen: 'mehr', export: 'mehr', suche: 'mehr', verlust: 'heute', frueher: 'mehr' };

/* ================= Schwanger, Baby da oder stiller Weg ================= */
const phase = () => lifePhase(state, iso(today()));
const born = () => phase() === 'baby';
const age = () => babyAge(state.birth.date, iso(today()));
// Auf dem stillen Weg bleibt nur, was nichts zählt und an nichts erinnert
const QUIET_ROUTES = ['heute', 'planen', 'mehr', 'momente', 'einstellungen', 'export', 'suche', 'setup', 'verlust', 'frueher'];
const babyName = () => state.birth?.name || (state.twins ? 'Eure Babys' : 'Euer Baby');

function route() {
  const [name, arg] = location.hash.replace(/^#\/?/, '').split('/');
  let r = name || 'heute';
  if (!state.setup?.et && r !== 'setup') r = 'setup';
  const quiet = phase() === 'ended';
  if (quiet && !QUIET_ROUTES.includes(r) || r === 'verlust' && !quiet) r = 'heute';
  clearInterval(ui.timerTick);
  document.body.classList.toggle('quiet', quiet);
  document.body.classList.toggle('no-tabs', r === 'setup');
  $$('nav.tabs a').forEach(a => { if (a.dataset.tab === TAB_OF[r]) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  app.innerHTML = (routes[r] || routes.heute)(arg);
  after[r]?.(arg);
  document.title = 'Preggo';
}
const after = {};
const go = h => { if (location.hash === h) route(); else location.hash = h; };
window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#/export')) ui.exp = null; route(); scrollTo(0, 0); showFocus(); const m = location.hash.match(/^#\/geld\/(\w+)$/); if (m) document.getElementById('g-' + m[1])?.scrollIntoView(); });

const top = (title, back = '#/mehr', extra = '') => `<div class="top"><a class="iconbtn" href="${back}" aria-label="Zurück">${icon('back')}</a><div class="grow"></div>${extra}</div><h1>${title}</h1>`;

/* ================= Preggo Plus ================= */
// Gesperrter Inhalt: echt dahinter, unscharf, darüber Hinweis. Antippen öffnet die Plus-Infos.
const locked = (f, inner, title = 'Ab hier mit Preggo Plus') => `<button class="locked" data-act="plus" data-f="${f}" aria-label="Mit Preggo Plus freischalten. ${esc(LIMIT_TEXT[f])}">
  <div class="blurred" aria-hidden="true">${inner}</div>
  <div class="lockmsg"><span class="pbadge">Plus</span><h2>${esc(title)}</h2><p class="small">${esc(LIMIT_TEXT[f])}</p><span class="btn sm">${icon('sparkle')} Plus ansehen</span></div></button>`;
// true = frei, sonst Plus-Infos zeigen
function gate(f, used) { if (can(f, used)) return true; plusSheet(f); return false; }
const fmtYear = d => fmt(d.slice(0, 10), { day: 'numeric', month: 'long', year: 'numeric' });
function plusSheet(f) {
  const u = plusUntil(), on = hasPlus(), src = plusSource();
  const end = fmtYear(pregnancyUntil(new Date(), state.setup?.et, state.birth?.date).toISOString());
  const acc = sync.enabled && sync.acct.user;
  const d = sheet({ title: 'Preggo Plus', body: `
    ${f && !on ? `<div class="card soft"><p style="margin:0">${esc(LIMIT_TEXT[f])}</p></div>` : ''}
    ${on ? `<div class="card tint"><h3>Ihr habt Plus 💛</h3><p style="margin:0">${src === 'monthly' ? 'Über euer Monatsabo. Es läuft, bis ihr es kündigt.' : src === 'pregnancy' ? `Für die ganze Schwangerschaft${u && u !== 'infinity' ? `, bis ${fmtYear(u)}` : ''}. Verlängert sich nicht.` : `Freigeschaltet mit einem Code${u && u !== 'infinity' ? `, bis ${fmtYear(u)}` : ''}.`}</p></div>` : ''}
    ${on && src !== 'monthly' && plusMonthly() ? '<div class="card sun"><p style="margin:0">Euer Monatsabo läuft noch weiter. Kündigt es, sonst zahlt ihr doppelt. Wer es abgeschlossen hat, kündigt es in den Abo-Einstellungen von App Store oder Google Play.</p></div>' : ''}
    <ul class="perks">${PERKS.map(t => `<li>${icon('check')}<span>${esc(t)}</span></li>`).join('')}</ul>
    <p class="small muted">Darf ich das essen?, Ist das normal?, Wann anrufen und eure aktuelle Woche bleiben immer gratis.</p>
    ${on ? '' : `<div class="card sun"><p style="margin:0 0 8px"><b>Einmal 19,99 € für die ganze Schwangerschaft.</b> Kein Abo, nichts zu kündigen. Gilt bis ${end}, also 3 Monate nach eurem Geburtstermin. Kommt es anders, nehmt ihr ihn in eure nächste Schwangerschaft mit.</p><p style="margin:0 0 8px">Oder <b>2,99 € im Monat</b>, jederzeit kündbar.</p><p class="small" style="margin:0">Gilt für euren ganzen Haushalt. Kaufen geht in der Preggo-App für iPhone und Android, mit Konto habt ihr Plus danach auch hier.</p></div>`}
    ${acc ? '' : `<p class="small">Plus-Codes gelten für euren Haushalt, dafür braucht ihr ein Konto.</p><button type="button" class="btn line block" data-act="login" onclick="this.closest('dialog').close()">Anmelden oder Konto erstellen</button>`}
    <p class="err small" role="alert"></p>
    <p class="tiny muted center"><a href="https://preggoapp.de/agb/" target="_blank" rel="noopener">AGB</a> · <a href="https://preggoapp.de/datenschutz/" target="_blank" rel="noopener">Datenschutz</a></p>`,
    fields: acc ? [{ name: 'code', label: 'Plus-Code', placeholder: 'z. B. PREGGO2027' }] : [],
    submit: 'Code einlösen',
    onSubmit: acc ? (x, dlg) => {
      if (!x.code) return false;
      formBusy(dlg, true);
      sync.redeemPlus(x.code).then(until => { dlg.close(); route(); toast(until === 'infinity' ? 'Code eingelöst. Ihr habt Plus 💛' : `Code eingelöst. Ihr habt Plus bis ${fmtYear(String(until))} 💛`); },
        e => formBusy(dlg, false, sync.niceError(e)));
      return false;
    } : null });
  return d;
}

/* ================= Setup ================= */
// #/setup/neu: neue Schwangerschaft nach einem Verlust oder nach der Geburt. Auf dem stillen Weg ist ein Termin immer ein neuer.
const setupNew = () => !!state.setup?.et && (phase() === 'ended' || location.hash === '#/setup/neu' && born());
function viewSetup() {
  const neu = setupNew(), s = neu ? {} : state.setup || {}, first = !state.setup?.et;
  const m = ui.setupMethod || s.method || 'lmp';
  ui.setupMethod = m;
  const info = METHODS[m];
  return `<section class="welcome">
    <img class="logo" src="icon.svg?v=4" alt="">
    <h1>${neu ? 'Neue Schwangerschaft' : s.et ? 'Termin anpassen' : 'Willkommen bei Preggo'}</h1>
    <p class="muted">${neu ? esc(NEXT.text) : 'Ruhig planen, mit Vorfreude. Ohne Werbung, ohne Tracking.'}</p>
    ${first && sync.enabled && !sync.acct.user ? `<div class="card flat"><p class="small" style="margin-top:0"><b>Hat dein:e Partner:in Preggo schon eingerichtet?</b> Dann gib den Einladungscode ein, du bekommst sofort euren gemeinsamen Stand.</p><button class="btn block" data-act="invite">Ich habe einen Einladungscode</button><button class="btn block line" data-act="login" style="margin-top:10px">Ich habe schon ein Konto</button></div>
    ${first && sync.enabled && !sync.acct.user ? '<p class="eyebrow center" style="margin:22px 0 0">Oder neu starten</p>' : ''}` : ''}
    <div class="card">
      <p class="eyebrow">Wovon geht ihr aus?</p>
      <div class="methods" role="radiogroup">
        ${Object.entries(METHODS).map(([k, v]) => `<label class="method"><input type="radio" name="method" value="${k}" ${k === m ? 'checked' : ''} data-act="method"> ${esc(v.label)}</label>`).join('')}
      </div>
      <label class="f"><span>${esc(info.field)}</span><input type="date" id="sdate" value="${s.method === m ? esc(s.input || '') : ''}" max="${iso(addDays(iso(today()), m === 'et' ? 300 : 0))}"></label>
      ${m === 'lmp' ? `<label class="f"><span>Durchschnittliche Zykluslänge</span><input type="number" id="scycle" inputmode="numeric" min="20" max="45" value="${esc(s.cycle || 28)}"><div class="hint">Meist 28 Tage. Bei längerem Zyklus verschiebt sich der Termin nach hinten.</div></label>` : ''}
      ${info.hint ? `<p class="hint">${esc(info.hint)}</p>` : ''}
      <div class="preview" id="spreview" aria-live="polite"></div>
      <p class="eyebrow" style="margin-top:14px">Wie heißt ihr? <span style="text-transform:none;letter-spacing:0;font-weight:600">(optional)</span></p>
      <div class="row"><label class="f"><span class="small">Schwangere</span><input type="text" id="s_sie" value="${esc(state.people.sie)}" placeholder="Name" autocomplete="given-name"></label>
      <label class="f"><span class="small">Partner:in</span><input type="text" id="s_partner" value="${esc(state.people.partner)}" placeholder="Name" autocomplete="off"></label></div>
      <label class="twintoggle"><input class="check" type="checkbox" id="s_twins" ${state.twins && !neu ? 'checked' : ''}> <span>Wir erwarten Zwillinge</span></label>
      <button class="btn block" data-act="saveSetup">${neu ? 'Neu anfangen' : s.et ? 'Speichern' : 'Los geht’s'}</button>
      ${!first ? `<button class="btn block ghost" style="margin-top:10px" data-act="cancelSetup">Abbrechen</button>` : ''}
    </div>
    <p class="tiny muted center">Die SSW wird immer ab dem ersten Tag der letzten Periode gezählt, egal wie ihr den Termin bestimmt. Weicht der Ultraschall ab, legt die Praxis den ET neu fest. Dann einfach „Wir kennen den ET schon“ wählen.</p>
  </section>`;
}
function setupEt() {
  const d = $('#sdate')?.value; if (!d) return null;
  const c = Math.min(45, Math.max(20, parseInt($('#scycle')?.value || 28, 10) || 28));
  return { et: calcEt(ui.setupMethod, d, c), input: d, cycle: c };
}
function updatePreview() {
  const r = setupEt(), el = $('#spreview'); if (!el) return;
  if (!r) { el.textContent = ''; return; }
  const diff = daysBetween(iso(today()), r.et);
  const since = 280 - diff;
  el.innerHTML = diff < -30 || since < 0 ? '<span class="small muted">Das Datum passt nicht ganz, bitte prüfen.</span>' :
    `ET: ${fmt(r.et, { day: 'numeric', month: 'long', year: 'numeric' })} <span class="small muted">· heute SSW ${Math.floor(since / 7)}+${since % 7}</span>`;
}
after.setup = () => { updatePreview(); };

/* ================= Zwillings-Modus ================= */
// Inhalte je nach Modus. Die Zwillings-Fassung liegt in data/twins.js
const weekData = n => state.twins ? twinWeek(n, WEEKS[n], WEEK_MORE[n]) : [WEEKS[n], WEEK_MORE[n]];
const milestones = () => state.twins ? twinMilestones(MILESTONES) : MILESTONES;

/* ================= Aufgaben-Logik ================= */
function allTasks() {
  const base = phase() === 'ended' ? [] : born() ? babyTasks(state.twins ? twinTasks(TASKS, true) : TASKS, state) : state.twins ? twinTasks(TASKS) : TASKS;
  return base.filter(t => !state.tasks.hidden[t.id]).concat(state.tasks.custom.map(c => ({ ...c, custom: true })));
}
// Nach der Geburt zählen Aufgaben ab dem echten Geburtstag: 40 ist der Tag der Geburt, Bruchteile sind einzelne Tage
const taskPos = () => born() ? { w: 40 + age().days / 7 } : preg();
const taskDate = n => addDays(dueBase(state), Math.round((n - 40) * 7));
// Eigene To-dos mit Datum: bis 4 Wochen vorher unter Jetzt, bis 8 Wochen unter Bald, sonst Später
function customStatus(t) {
  if (!t.due) return { g: 'now', cls: '', label: 'eigenes To-do' };
  const d = daysBetween(iso(today()), t.due), when = fmtShort(t.due);
  if (d < 0) return { g: 'now', cls: 'now', label: `war bis ${when}` };
  if (d === 0) return { g: 'now', cls: 'now', label: 'heute' };
  if (d <= 7) return { g: 'now', cls: 'soon', label: `bis ${when}` };
  if (d <= 28) return { g: 'now', cls: 'ok', label: `in Ruhe bis ${when}` };
  return { g: d <= 56 ? 'soon' : 'later', cls: '', label: `bis ${when}` };
}
// Sortierschlüssel in Schwangerschaftswochen, damit eigene To-dos mit Datum zwischen den festen Aufgaben landen
const taskUntil = t => t.due ? 40 - daysBetween(t.due, dueBase(state)) / 7 : (t.until ?? 99);
function taskStatus(t, p) {
  if (state.tasks.done[t.id]) return { g: 'done' };
  if (t.custom) return customStatus(t);
  if (t.from == null) return { g: 'now', cls: '', label: 'eigenes To-do' };
  if (t.old || (t.expires && p.w > t.expires)) return { g: 'old', cls: '', label: t.old ? 'aus der Schwangerschaft' : 'Zeitfenster vorbei' };
  const untilDate = taskDate(t.until), waits = t.after && !born();
  if (p.w < t.from) {
    const inW = t.from - p.w;
    return { g: inW <= 4 ? 'soon' : 'later', cls: '', label: waits ? 'nach der Geburt' : `ab ${fmtShort(taskDate(t.from))}` };
  }
  if (waits) return { g: 'soon', cls: '', label: 'nach der Geburt' };
  if (p.w >= t.until) return { g: 'now', cls: 'now', label: 'am besten jetzt' };
  if (t.until - p.w <= 2) return { g: 'now', cls: 'soon', label: `bis ${fmtShort(untilDate)}` };
  return { g: 'now', cls: 'ok', label: `in Ruhe bis ${fmtShort(untilDate)}` };
}
function taskItem(t, p, { compact = false } = {}) {
  const st = taskStatus(t, p), done = st.g === 'done';
  const w = state.tasks.who[t.id] || t.who || 'beide';
  return `<li class="item ${done ? 'done' : ''}">
    <input class="check" type="checkbox" ${done ? 'checked' : ''} data-act="toggleTask" data-id="${t.id}" aria-label="${esc(t.t)} erledigt">
    <div class="body"><div class="title">${esc(t.t)}</div>
      <div class="meta">
        ${done ? '<span class="pill ok">erledigt</span>' : `<span class="pill ${st.cls}">${esc(st.label)}</span>`}
        ${t.early && !done ? '<span class="pill early">lieber früh</span>' : ''}
        <button class="whobtn ${w}" data-act="cycleWho" data-id="${t.id}" aria-label="Zuständig: ${esc(who(w))}, tippen zum Ändern">${esc(who(w))}</button>
      </div>
      ${!compact && t.custom ? `<button class="linkbtn small" data-act="editCustom" data-id="${t.id}" style="margin-top:4px">Ändern oder löschen</button>` : ''}
      ${!t.custom && (t.why || t.cond) ? `<details class="more"><summary>Warum, wann?</summary><div class="inner">${t.cond ? `<p><b>Nur relevant:</b> ${esc(t.cond)}</p>` : ''}${esc(t.why || '')}${t.link ? ` <a href="${t.link}" target="_blank" rel="noopener">Mehr</a>` : ''}${t.go ? `<p><a href="#/${t.go[0]}${t.go[2] ? '/' + t.go[2] : ''}">${esc(t.go[1])} ›</a></p>` : ''}${t.more ? `<details class="more"><summary>${esc(t.more[0])}</summary><div class="inner">${esc(t.more[1])} <a href="${t.more[2]}" target="_blank" rel="noopener">Mehr</a></div></details>` : ''}
        ${t.cond ? `<p><button class="linkbtn" data-act="hideTask" data-id="${t.id}">Betrifft uns nicht, ausblenden</button></p>` : ''}</div></details>` : ''}
    </div></li>`;
}

/* ================= Heute ================= */
function ring(p) {
  const r = 52, c = 2 * Math.PI * r;
  return `<div class="ring" role="img" aria-label="${Math.round(p.pct * 100)} Prozent geschafft">
    <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="10"/>
    <circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--accent)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p.pct)}"/></svg>
    <div class="lbl"><div><b>${p.w}+${p.d}</b><br><span>SSW</span></div></div></div>`;
}
function babyCard(wk, link = true) {
  const [W] = weekData(Math.min(41, Math.max(4, wk))), z = state.twins;
  return `<${link ? `a href="#/woche/${wk}" class="card tint cardlink"` : 'div class="card tint"'}>
    <div class="baby"><div class="fruit${z ? ' two' : ''}" aria-hidden="true">${(FRUIT_ART[W.f] || W.e).repeat(z ? 2 : 1)}</div>
    <div><div class="eyebrow">${z ? 'Eure Babys sind jeweils etwa so groß wie' : 'Euer Baby ist etwa so groß wie'}</div><h3 style="font-size:24px;margin:2px 0 0">${esc(W.f.charAt(0).toUpperCase() + W.f.slice(1))}</h3>
    <div class="facts"><span>Länge <b>${W.len}</b></span>${W.wt ? `<span>Gewicht${z ? ' je' : ''} <b>${W.wt}</b></span>` : ''}</div></div></div>
    ${link ? `<p class="small" style="margin-top:12px">${esc(W.baby)}</p><span class="small" style="font-weight:800;color:var(--accent-ink)">Diese Woche lesen ›</span>` : ''}
  </${link ? 'a' : 'div'}>`;
}
const searchBtn = () => `<button class="iconbtn" data-act="openSearch" aria-label="In Preggo suchen">${icon('search')}</button>`;
const dateLine = () => `<div class="dateline"><p class="muted small">${phase() === 'ended' ? '' : fmtLong(iso(today()))}</p>${searchBtn()}</div>`;
function greeting() {
  const h = new Date().getHours();
  const n = [state.people.sie, state.people.partner].filter(Boolean).join(' & ');
  return (h < 11 ? 'Guten Morgen' : h < 18 ? 'Hallo' : 'Guten Abend') + (n ? ', ' + esc(n) : '');
}
const apptCard = () => {
  const appt = state.appts.filter(a => a.date >= iso(today())).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
  const openQ = appt ? questionsFor(appt).length : 0;
  return appt ? `<a class="card flat cardlink" href="#/planen/termine" data-act="showAppt" data-id="${appt.id}"><span class="chev">${icon('next')}</span><p class="eyebrow">Nächster Termin</p><h3>${esc(appt.title)}</h3><p class="muted small" style="margin:0">${fmtLong(appt.date)}${appt.time ? ', ' + appt.time + ' Uhr' : ''}${openQ ? ` · ${openQ} offene Frage${openQ > 1 ? 'n' : ''}${apptCat(appt) ? ' für ' + esc(apptCat(appt)) : ''}` : ''}</p></a>` : '';
};
function tasksCard() {
  const p = taskPos(), all = allTasks().map(t => [t, taskStatus(t, p)]);
  const tasks = all.filter(([, s]) => s.g === 'now').sort((a, b) => (born() ? (b[0].cat === 'Gesundheit') - (a[0].cat === 'Gesundheit') : 0) || taskUntil(a[0]) - taskUntil(b[0]));   // mit Baby zuerst, was die Gesundheit betrifft
  const next = all.filter(([t, s]) => (s.g === 'soon' || s.g === 'later') && t.from != null && (born() || !t.after)).sort((a, b) => a[0].from - b[0].from)[0];
  return `<div class="group-h"><h2>Gerade dran</h2></div>
    <div class="card">
      ${tasks.length ? `<ul class="list">${tasks.slice(0, 3).map(([t]) => taskItem(t, p, { compact: true })).join('')}</ul>
        ${tasks.length > 3 ? `<p class="small" style="margin-top:8px"><a href="#/planen/aufgaben">${tasks.length - 3} weitere ansehen ›</a></p>` : ''}`
      : `<div class="empty" style="padding:8px"><div class="big">🌿</div><p><b>Gerade ist nichts zu tun.</b></p>${next ? `<p class="small">Als Nächstes ab ${fmt(taskDate(next[0].from))}: ${esc(next[0].t)}</p>` : ''}</div>`}
    </div>`;
}
const partnerCard = t => `<div class="card sage"><div class="sec"><div class="ic">${icon('heart')}</div><div><p class="eyebrow">Für ${esc(who('partner'))}</p><p style="margin:0">${esc(t)}</p></div></div></div>`;

/* --- Heute mit Baby --- */
function viewTodayBaby() {
  const a = age(), W = BABY_WEEKS[a.page], done = a.week > 12, name = esc(babyName());
  return `
    ${dateLine()}
    <div class="hero"><div><div class="bigweek" aria-hidden="true">${a.months >= 3 ? a.months : a.week}<small>${a.months >= 3 ? 'Monate' : 'Woche'}<br>mit Baby</small></div><h1>${greeting()}</h1><p class="muted" style="margin:0">${name} ${state.twins ? 'sind' : 'ist'} ${a.text}. <button class="etlink" data-act="birth">Angaben ändern</button></p></div></div>
    ${done ? `<a class="card tint cardlink" href="#/woche/12"><p class="eyebrow">Die ersten zwölf Wochen</p><h3 style="font-size:24px;margin:2px 0 0">Geschafft. Alle.</h3><p class="small" style="margin-top:10px">Aufgaben, Termine und „Ist das normal?“ laufen weiter. Die Wochenseiten könnt ihr jederzeit nachlesen.</p></a>`
      : `<a class="card tint cardlink" href="#/woche/${a.week}"><p class="eyebrow">Woche ${a.week}</p><h3 style="font-size:24px;margin:2px 0 0">${esc(W.t)}</h3><p class="small" style="margin-top:10px">${esc(W.baby)}</p><span class="small" style="font-weight:800;color:var(--accent-ink)">Diese Woche lesen ›</span></a>`}
    ${tasksCard()}
    ${apptCard()}
    ${done ? '' : partnerCard(W.partner)}
    ${done ? '' : `<div class="callout"><b>Wann anrufen:</b> ${esc(W.call)}</div>`}
    <div class="tiles">
      <a class="tile sage" href="#/normal"><div class="ic">${icon('q')}</div><b>Ist das normal?</b><span>Bei Baby und Mutter, mit Nummern</span></a>
      <a class="tile sun" href="#/bingo"><div class="ic">${icon('grid')}</div><b>Wochenbett-Bingo</b><span>Kaffee dreimal aufgewärmt?</span></a>
    </div>
    <a class="card rose cardlink" href="#/momente/erste"><span class="chev">${icon('next')}</span><div class="sec"><div class="ic">${icon('heart')}</div><div><p class="eyebrow">Erste Male mit Baby</p><p style="margin:0">Das erste Bad, der erste Spaziergang: antippen und festhalten.</p></div></div></a>`;
}

/* --- Mehr als zwei Wochen über dem Termin, nichts eingetragen: neutral fragen, nicht weiterzählen --- */
const quietLink = (t = LOSS_ENTRY.link) => `<p class="small center"><button class="linkbtn" data-act="quiet">${t}</button></p>`;
function viewTodayLate() {
  return `
    ${dateLine()}
    <div class="hero"><div><h1>${greeting()}</h1><p class="muted" style="margin:0">Euer errechneter Termin war am ${fmt(state.setup.et)}.</p></div></div>
    <div class="card"><h3>${state.twins ? 'Sind eure Babys schon da?' : 'Ist euer Baby schon da?'}</h3><p>Dann tragt den Geburtstag ein. Alle Fristen, die U-Untersuchungen und die Wochenseiten richten sich ab da nach dem echten Datum.</p>
      <button class="btn block" data-act="birth">Geburt eintragen</button></div>
    <div class="callout"><b>Noch schwanger?</b> Dann ruft bitte heute in der Klinik oder Praxis an, falls ihr dort nicht ohnehin schon engmaschig betreut werdet. Stimmt der Termin nicht, könnt ihr ihn <a href="#/setup">hier ändern</a>.</div>
    ${apptCard()}
    ${quietLink()}`;
}

/* --- Stiller Weg --- */
function viewQuiet() {
  return `${dateLine()}<div class="hero"><div><h1>${esc(QUIET.title)}</h1><p style="margin:0">${esc(QUIET.text)}</p></div></div>
    ${!state.birth && lossAlert(state, iso(today())) ? `<div class="callout"><b>Bitte nicht abwarten.</b> ${esc(ALERT_TEXT)}</div>` : ''}
    ${chevCard('#/verlust', 'plan', 'Für den nächsten Termin', lossCount() || (state.birth ? 'Fragen für Praxis und Hebamme' : 'Blutung, Werte und Fragen festhalten'), 'sage')}
    ${apptCard()}
    <div class="card"><ul class="list">${QUIET.help.map(([t, d, u]) => `<li class="item"><div class="body"><div class="title">${esc(t)}</div><p class="small" style="margin:4px 0 0">${esc(d)}</p><p class="small" style="margin:4px 0 0"><a href="${u}" ${u.startsWith('tel:') ? '' : 'target="_blank" rel="noopener"'}>${u.startsWith('tel:') ? 'Anrufen' : 'Mehr dazu'} ›</a></p></div></li>`).join('')}</ul></div>
    <div class="callout"><b>Wann anrufen:</b> ${esc(QUIET.call)}</div>
    ${nextCard(NEXT.quiet)}
    <p class="small center muted">Versehentlich hier gelandet? <button class="linkbtn" data-act="unquiet">Rückgängig machen</button></p>`;
}

const chevCard = (href, ic, t, d, cls = '') => `<a class="card ${cls} cardlink" href="${href}"><span class="chev">${icon('next')}</span><div class="sec"><div class="ic">${icon(ic)}</div><div><h3 style="margin:0">${esc(t)}</h3><p class="small muted" style="margin:0">${esc(d)}</p></div></div></a>`;
// Plus-Satz nur, wenn der Haushalt den Einmalkauf hat oder hatte (gilt bis 24 Monate ab Kauf weiter, siehe plus.js)
const nextCard = text => `<div class="card flat"><h3>${NEXT.title}</h3><p class="small">${esc(text)}${sync.acct.plus?.source === 'pregnancy' ? ' Habt ihr Preggo Plus für die ganze Schwangerschaft gekauft, nehmt ihr es in die nächste mit.' : ''}</p><a class="btn sm ghost" href="#/setup/neu">${NEXT.button}</a></div>`;
const lossCount = () => { const l = lossOf(state), n = lossFacts(state).length + l.log.length + l.hcg.length, q = state.questions.filter(x => !x.done).length;
  return [n && `${n} ${n === 1 ? 'Eintrag' : 'Einträge'}`, q && `${q} offene ${q === 1 ? 'Frage' : 'Fragen'}`].filter(Boolean).join(' · '); };

/* --- Für den Kontrolltermin: Angaben, Verlauf, hCG, Fragen. Alles freiwillig --- */
function viewLoss() {
  const l = lossOf(state), facts = lossFacts(state), log = lossLog(state), hcg = lossHcg(state), late = !!state.birth, on = t => state.questions.some(q => !q.done && q.text === t);
  const li = (title, meta, act, id = '', note = '') => `<li class="item"><div class="body"><div class="title">${esc(title)}</div>${meta ? `<div class="meta">${esc(meta)}</div>` : ''}${note ? `<p class="small muted" style="margin:4px 0 0">${esc(note)}</p>` : ''}</div>${act ? `<button class="iconbtn" data-act="${act}" data-id="${id}" aria-label="Bearbeiten">${icon('edit')}</button>` : ''}</li>`;
  const ul = x => x.length ? `<ul class="list">${x.join('')}</ul>` : '';
  return `${top('Für den Termin', '#/heute')}
    <p class="muted">${late ? 'Fragen, die beim nächsten Gespräch helfen können. Sucht euch aus, was passt.' : 'Hier sammelt ihr, was die Praxis beim Kontrolltermin wissen will. Alles ist freiwillig, lasst weg, was ihr nicht wisst.'}${sync.acct.hid ? ' Ihr seht es beide.' : ''}</p>
    ${!late && lossAlert(state, iso(today())) ? `<div class="callout" role="status"><b>Bitte nicht abwarten.</b> ${esc(ALERT_TEXT)}</div>` : ''}
    ${late ? '' : `
    <div class="card"><h3>Das Wichtigste</h3>${ul(facts.map(([k, v]) => li(v, k)))}
      ${facts.length ? '' : '<p class="small muted">Erste Blutung, Behandlung, Rhesusfaktor: Danach wird oft gefragt.</p>'}
      <button class="btn sm ${facts.length ? 'ghost' : ''}" data-act="lossFacts">${facts.length ? 'Ändern oder ergänzen' : 'Ausfüllen'}</button></div>
    <div class="card"><h3>Tag für Tag</h3>${ul(log.map(x => li(fmtLong(x.d), x.meta, 'lossLog', x.id, x.n)))}
      ${log.length ? '' : '<p class="small muted">Blutung, Schmerzen, Temperatur. Ein Eintrag am Tag reicht völlig.</p>'}
      <button class="btn sm ghost" data-act="lossLog">${icon('plus')} Tag eintragen</button></div>
    <div class="card"><h3>hCG-Werte</h3>${ul(hcg.map(x => li(`${x.v} U/l`, fmtLong(x.d), 'lossHcg', x.id, x.n)))}
      ${hcg.length ? '' : '<p class="small muted">Nur, wenn eure Praxis den Wert kontrolliert. Nicht jede macht das.</p>'}
      <button class="btn sm ghost" data-act="lossHcg">${icon('plus')} Wert eintragen</button></div>`}
    <div class="group-h"><h2>Fragen, die ihr stellen könnt</h2></div>
    <p class="small muted" style="margin-top:0">Antippen setzt eine Frage auf eure Liste. <a href="#/planen/fragen">Zur Liste</a></p>
    ${lossAsk(state).map((g, i) => `<details class="acc" ${i ? '' : 'open'}><summary><span class="grow">${esc(g.t)}</span>${icon('next', 'chev')}</summary><div class="inner"><ul class="list">${g.items.map(([t, c]) => `<li><button class="first ${on(t) ? 'on' : ''}" data-act="lossAsk" data-t="${esc(t)}" data-cat="${c}" aria-pressed="${on(t)}"><span class="dotc">${on(t) ? icon('check') : ''}</span><span class="body"><span class="title">${esc(t)}</span></span></button></li>`).join('')}</ul></div></details>`).join('')}
    <div class="card sage"><h3>Alles auf einem Blatt</h3><p class="small">${late ? 'Termine und Fragen' : 'Angaben, Verlauf, Werte und Fragen'} als PDF, zum Ausdrucken oder Vorzeigen.</p><a class="btn sm" href="#/export/termin">Als PDF</a></div>
    <div class="group-h"><h2>Gut zu wissen</h2></div>
    ${lossInfo(state).map(x => `<details class="acc"><summary><span class="grow">${esc(x.t)}</span>${icon('next', 'chev')}</summary><div class="inner"><p class="small" style="margin:0">${esc(x.a)}</p><p class="tiny muted">Quelle: ${x.src.map(k => `<a href="${LOSS_SOURCES[k][1]}" target="_blank" rel="noopener">${esc(LOSS_SOURCES[k][0])}</a>`).join(' · ')}</p></div></details>`).join('')}
    <div class="callout"><b>Wann anrufen:</b> ${esc(QUIET.call)}</div>
    <p class="disclaimer">Stand ${LOSS_STAND}. Allgemeine Information, keine Diagnose. Preggo wertet eure Einträge nicht aus, das macht die Praxis. Grenze für starke Blutung: <a href="${LOSS_SOURCES.mayo[1]}" target="_blank" rel="noopener">${LOSS_SOURCES.mayo[0]}</a>.</p>`;
}
const setLoss = f => { state.loss = f(structuredClone(lossOf(state))); save(); route(); };
const cleaned = d => Object.fromEntries(Object.entries(d).filter(([, v]) => v));
function lossFactsSheet() {
  const f = lossOf(state).facts;
  sheet({ title: 'Das Wichtigste', body: '<p class="small muted" style="margin-top:0">Alles freiwillig.</p>', fields: LOSS_FACTS.map(x => ({ ...x, value: f[x.name] || '' })), onSubmit: d => setLoss(l => ({ ...l, facts: cleaned(d) })) });
}
// kind: 'log' (Tag) oder 'hcg' (Wert)
function lossEntrySheet(kind, id) {
  const old = lossOf(state)[kind].find(x => x.id === id), fields = kind === 'log' ? LOSS_LOG : LOSS_HCG;
  sheet({ title: kind === 'log' ? 'Wie war der Tag?' : 'hCG-Wert', submit: old ? 'Speichern' : 'Eintragen',
    fields: fields.map(x => ({ ...x, value: old?.[x.name] || (x.name === 'd' ? iso(today()) : '') })),
    onSubmit: d => {
      if (!d.d || d.d > iso(today())) { toast('Bitte ein Datum bis heute wählen'); return false; }
      if (kind === 'hcg' && !hcgOk(d.v)) { toast('Bitte den Wert als Zahl eintragen'); return false; }
      if (kind === 'log' && !tempOk(d.t)) { toast('Die Temperatur bitte so: 37,2'); return false; }
      if (kind === 'log' && !d.b && !d.p && !d.t && !d.n) { toast('Bitte etwas eintragen'); return false; }
      const x = { id: old?.id || 'l' + uid(), ...cleaned(d) };
      setLoss(l => ({ ...l, [kind]: old ? l[kind].map(y => y.id === x.id ? x : y) : [...l[kind], x] }));
    },
    onDelete: old ? () => { setLoss(l => ({ ...l, [kind]: l[kind].filter(x => x.id !== old.id) })); toast('Gelöscht', () => setLoss(l => ({ ...l, [kind]: [...l[kind], old] }))); } : null });
}

/* --- Frühere Schwangerschaften (state.past) --- */
function viewPast() {
  const list = state.past;
  return `${top('Früher')}
    <p class="muted">${list.length ? 'Eure früheren Schwangerschaften, mit allem, was ihr damals eingetragen habt.' : 'Hier ist nichts abgelegt.'}</p>
    ${list.map(p => { const n = photos.filter(x => pregOf(state, x.d) === p.id); return `<div class="card"><h3>${esc(pastTitle(p))}</h3>
      ${n.length ? `<div class="pgrid">${n.map(x => `<button class="ph" data-act="photo" data-id="${x.id}"><img src="${photoUrl(x)}" alt="Bauchfoto vom ${fmtShort(x.d)}" loading="lazy"><span><small>${fmtShort(x.d)}</small></span></button>`).join('')}</div>` : ''}
      <div class="btnrow"><a class="btn sm ghost" href="#/export/${p.id}">Ansehen als PDF</a><button class="btn sm ghost" data-act="reopen" data-id="${p.id}">Wieder öffnen</button><button class="btn sm danger" data-act="delPast" data-id="${p.id}">Löschen</button></div></div>`; }).join('')}`;
}
function reopenSheet(id) {
  const p = state.past.find(x => x.id === id);
  if (p) sheet({ title: 'Wieder öffnen?', submit: 'Wieder öffnen', body: `<p style="margin-top:0">Preggo zeigt dann wieder „${esc(pastTitle(p))}“. Was ihr seitdem eingetragen habt, wird hier abgelegt und geht nicht verloren.${sync.acct.hid ? ' Das gilt für beide Handys.' : ''}</p>`,
    onSubmit: () => { replaceState(reopenPast(structuredClone(state), id, 'v' + uid(), iso(today()))); go('#/heute'); scrollTo(0, 0); } });
}
function delPastSheet(id) {
  const p = state.past.find(x => x.id === id);
  if (p) sheet({ title: 'Endgültig löschen?', body: `<p style="margin-top:0">Alle Einträge aus „${esc(pastTitle(p))}“ werden gelöscht${sync.acct.hid ? ', auf beiden Handys' : ''}. Das lässt sich nicht rückgängig machen. Bauchfotos bleiben, ihr könnt sie einzeln löschen.</p>`, deleteLabel: 'Endgültig löschen',
    onDelete: () => { state.past = state.past.filter(x => x.id !== id); save(); route(); toast('Gelöscht'); } });
}

function viewToday() {
  const ph = phase();
  if (ph === 'ended') return viewQuiet();
  if (ph === 'baby') return viewTodayBaby();
  if (ph === 'late') return viewTodayLate();
  const p = preg();
  const wk = Math.min(41, Math.max(4, p.w));
  const [W] = weekData(wk);
  const daysTxt = p.days > 1 ? `noch ${p.days} Tage bis zum ET` : p.days === 1 ? 'morgen ist ET' : p.days === 0 ? 'heute ist ET' : `${-p.days} Tage über ET${state.twins ? ', bitte in der Klinik melden, falls eure Babys noch nicht da sind' : ', ganz normal'}`;
  const tri = ['', 'Erstes Drittel', 'Zweites Drittel', 'Letztes Drittel'][p.tri];
  return `
    ${dateLine()}
    <div class="hero">${ring(p)}<div><p class="eyebrow">${tri}</p><div class="bigweek" aria-hidden="true">${p.w}<span class="plus">+${p.d}</span><small>SSW</small></div><h1>${greeting()}</h1><div class="progress" aria-hidden="true"><span style="width:${(p.pct * 100).toFixed(0)}%"></span></div><p class="muted" style="margin:0">${p.w} Wochen und ${p.d} ${p.d === 1 ? 'Tag' : 'Tage'} schwanger, also in der ${p.w + 1}. Woche · <button class="etlink" data-act="etInfo">${daysTxt}${p.days > 1 ? ` am ${fmt(p.et)}` : ''}</button></p><button class="linkbtn" data-act="sswInfo">${icon('info')} Wie wird gezählt?</button></div></div>
    ${babyCard(wk)}
    ${p.w >= (state.twins ? 32 : 36) ? `<button class="card flat cardlink" style="width:100%;text-align:left;font:inherit;color:inherit;cursor:pointer" data-act="birth"><span class="chev">${icon('next')}</span><div class="sec"><div class="ic">${icon('baby')}</div><div><h3 style="margin:0">${state.twins ? 'Sind eure Babys da?' : 'Baby ist da?'}</h3><p class="small muted" style="margin:0">Geburt eintragen, dann schaltet Preggo um.</p></div></div></button>` : ''}
    ${tasksCard()}
    ${apptCard()}
    ${partnerCard(W.partner)}
    ${W.call ? `<div class="callout"><b>Wann anrufen:</b> ${esc(W.call)}</div>` : ''}
    <div class="tiles">
      <a class="tile" href="#/essen"><div class="ic">${icon('food')}</div><b>Darf ich das essen?</b><span>Antwort in einem Satz</span></a>
      <a class="tile sage" href="#/normal"><div class="ic">${icon('q')}</div><b>Ist das normal?</b><span>Beschwerden ruhig einordnen</span></a>
    </div>
    ${!FEATURES.letters || state.moments.letters.some(l => l.w === p.w) ? '' : `<a class="card rose cardlink" href="#/momente/briefe"><span class="chev">${icon('next')}</span><div class="sec"><div class="ic">${icon('heart')}</div><div><p class="eyebrow">Brief der Woche</p><p style="margin:0">Ein Satz an ${state.twins ? 'eure Babys' : 'euer Baby'} in SSW ${p.w}?</p></div></div></a>`}`;
}

/* ================= Woche ================= */
// Mit Baby: #/woche/3 ist Woche 3 mit Baby, #/woche/s24 bleibt SSW 24 zum Nachlesen
const srcLine = (keys, all, stand) => `Quellen dieser Seite, Stand ${stand}: ${[...new Set(keys)].map(k => all[k]).filter(Boolean).map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}`;
function viewBabyWeek(arg) {
  const a = age(), n = Math.min(12, Math.max(1, parseInt(arg || a.page, 10) || a.page)), W = BABY_WEEKS[n];
  const start = babyWeekStart(state.birth.date, n), sec = (ic, h, body, cls = '') => `<div class="card ${cls}"><div class="sec"><div class="ic">${icon(ic)}</div><div><h3>${h}</h3>${body}</div></div></div>`;
  return `
    <div class="weekstrip" id="wstrip">${Object.keys(BABY_WEEKS).map(k => `<a href="#/woche/${k}" class="${+k === a.week ? 'cur' : ''}" ${+k === n ? 'aria-current="true"' : ''}><small>Woche</small>${k}</a>`).join('')}</div>
    <div class="weeknav">
      <a class="iconbtn" href="#/woche/${n - 1}" aria-label="Vorherige Woche" ${n === 1 ? 'style="visibility:hidden"' : ''}>${icon('back')}</a>
      <div class="grow"><p class="eyebrow">${n === a.week ? 'Diese Woche mit Baby' : n < a.week ? 'Schon geschafft' : 'Kommt noch'}</p><h1 style="margin:2px 0">Woche ${n}</h1><p class="muted small" style="margin:0">${fmtShort(start)} bis ${fmtShort(addDays(start, 6))}</p></div>
      <a class="iconbtn" href="#/woche/${n + 1}" aria-label="Nächste Woche" ${n === 12 ? 'style="visibility:hidden"' : ''}>${icon('next')}</a>
    </div>
    <h2 class="center" style="margin:14px 0 4px">${esc(W.t)}</h2>
    ${n > a.week && !hasPlus() ? locked('weeksAhead', sec('baby', state.twins ? 'Eure Babys' : 'Baby', `<p>${esc(W.baby)}</p>`) + sec('body', 'Dein Körper', `<p>${esc(W.body)}</p>`), `Woche ${n} mit Plus lesen`) : `
    ${sec('baby', state.twins ? 'Eure Babys' : 'Baby', `<p>${esc(W.baby)}</p>`)}
    ${bornEarly(state) ? sec('info', 'Zu früh geboren', `<p>${esc(EARLY_NOTE)}</p>`, 'sun') : ''}
    ${sec('body', 'Dein Körper', `<p>${esc(W.body)}</p>`)}
    ${sec('heart', `Für ${esc(who('partner'))}`, `<p>${esc(W.partner)}</p>`, 'sage')}
    ${sec('cal', 'Was ansteht', `<ul class="dots">${W.up.map(t => `<li>${esc(t)}</li>`).join('')}</ul><p class="small"><a href="#/planen/aufgaben">Zu euren Aufgaben ›</a></p>`)}
    ${askCard('b' + n, W.ask)}
    ${sec('info', 'Gut zu wissen', `<p>${esc(W.know)}</p>`, 'sun')}
    <div class="callout"><b>Wann anrufen:</b> ${esc(W.call)}</div>`}
    <p class="small center" style="margin-top:16px"><a href="#/woche/s${Math.min(41, Math.max(4, Math.floor((280 - daysBetween(state.birth.date, state.setup.et)) / 7)))}">Schwangerschaftswochen nachlesen ›</a></p>
    <p class="disclaimer">Preggo informiert, ersetzt aber keine Hebamme oder Ärztin. Jedes Baby hat sein eigenes Tempo. Bei Unsicherheit lieber einmal zu viel anrufen.<br>${srcLine([...W.src, ...(bornEarly(state) ? ['korr', 'dgk'] : [])], BABY_SOURCES, BABY_STAND)}</p>`;
}
const askCard = (w, ask) => `<div class="card"><div class="sec"><div class="ic">${icon('q')}</div><div><h3>Fragen für den Termin</h3><p class="small muted" style="margin:0">Antippen, dann landen sie in eurer Fragenliste unter Planen.</p></div></div>
      <ul class="list weekq">${ask.map(([t, cat], i) => { const on = weekQOn(t); return `<li><button class="item" data-act="weekQ" data-w="${w}" data-i="${i}" aria-pressed="${on}"><span class="body"><span class="title">${esc(t)}</span><span class="meta">${on ? 'Auf der Liste · ' : ''}für ${esc(cat)}</span></span><span class="qadd">${icon(on ? 'check' : 'plus')}</span></button></li>`; }).join('')}</ul></div>`;
function viewWeek(arg) {
  const back = born();
  if (back && !/^s\d+$/.test(arg || '')) return viewBabyWeek(arg);
  if (back) arg = arg.slice(1);
  const link = k => `#/woche/${back ? 's' : ''}${k}`;
  const p = preg();
  const cur = Math.min(41, Math.max(4, p.w));
  const n = Math.min(41, Math.max(4, parseInt(arg || cur, 10) || cur));
  const [W, M] = weekData(n), z = state.twins;
  const myth = MYTHS.find(m => m.q === M.myth);
  const src = { ...WEEK_MORE_SOURCES, ...TWIN_SOURCES };
  const lock = n > cur && !hasPlus(); // aktuelle und vergangene Wochen frei, Vorblättern mit Plus
  const range = `${fmtShort(dateOfWeek(n))} bis ${fmtShort(addDays(dateOfWeek(n), 6))}`;
  const strip = Object.keys(WEEKS).map(k => `<a href="${link(k)}" class="${!back && +k === cur ? 'cur' : ''}" ${+k === n ? 'aria-current="true"' : ''}><small>SSW</small>${k}</a>`).join('');
  return `
    ${back ? '<p class="small center"><a href="#/woche">‹ Zurück zu den Wochen mit Baby</a></p>' : ''}
    <div class="weekstrip" id="wstrip">${strip}</div>
    <div class="weeknav">
      <a class="iconbtn" href="${link(Math.max(4, n - 1))}" aria-label="Vorherige Woche" ${n === 4 ? 'style="visibility:hidden"' : ''}>${icon('back')}</a>
      <div class="grow"><p class="eyebrow">${back ? 'Zum Nachlesen' : n === cur ? 'Diese Woche' : n < cur ? 'Schon geschafft' : 'Kommt noch'}</p><h1 style="margin:2px 0">SSW ${n}</h1><p class="muted small" style="margin:0">${range}</p></div>
      <a class="iconbtn" href="${link(Math.min(41, n + 1))}" aria-label="Nächste Woche" ${n === 41 ? 'style="visibility:hidden"' : ''}>${icon('next')}</a>
    </div>
    ${lock ? locked('weeksAhead', `${babyCard(n, false)}<div class="card"><div class="sec"><div class="ic">${icon('baby')}</div><div><h3>${z ? 'Eure Babys' : 'Baby'}</h3><p>${esc(W.baby)}</p></div></div></div><div class="card"><div class="sec"><div class="ic">${icon('body')}</div><div><h3>Körper</h3><p>${esc(W.body)}</p></div></div></div>`, `SSW ${n} mit Plus lesen`) : `
    ${babyCard(n, false)}
    ${realSize(n)}
    ${z && M.note ? `<div class="card sun"><div class="sec"><div class="ic">${icon('users')}</div><div><h3>Bei Zwillingen</h3><p>${esc(M.note)}</p></div></div></div>` : ''}
    <div class="card"><div class="sec"><div class="ic">${icon('baby')}</div><div><h3>${z ? 'Eure Babys' : 'Baby'}</h3><p>${esc(W.baby)}</p></div></div></div>
    <div class="card"><div class="sec"><div class="ic">${icon('star')}</div><div><h3>${z ? 'Was eure Babys jetzt können' : 'Was euer Baby jetzt kann'}</h3><p>${esc(M.can)}</p></div></div></div>
    <div class="card"><div class="sec"><div class="ic">${icon('body')}</div><div><h3>Körper</h3><p>${esc(W.body)}</p></div></div></div>
    <div class="card sage"><div class="sec"><div class="ic">${icon('heart')}</div><div><h3>Für ${esc(who('partner'))}</h3><p>${esc(W.partner)}</p></div></div></div>
    <div class="card"><div class="sec"><div class="ic">${icon('cal')}</div><div><h3>Vorsorge jetzt</h3><ul class="dots">${M.care.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div></div></div>
    ${back ? '' : askCard(n, M.ask)}
    <div class="card sun"><div class="sec"><div class="ic">${icon('info')}</div><div><h3>Gut zu wissen</h3><p>${esc(W.know)}</p></div></div></div>
    ${myth ? `<div class="card rose"><div class="sec"><div class="ic">${icon('sparkle')}</div><div><h3>Stimmt das?</h3><p style="margin:0 0 6px"><b>„${esc(myth.q)}“</b></p><span class="pill ${VERDICT[myth.v][1]}">${VERDICT[myth.v][0]}</span><p>${esc(myth.a)}</p></div></div></div>` : ''}
    ${W.call ? `<div class="callout"><b>Wann anrufen:</b> ${esc(W.call)}</div>` : ''}`}
    <p class="disclaimer">Preggo informiert, ersetzt aber keine Hebamme oder Ärztin. Bei Unsicherheit lieber einmal zu viel anrufen.<br>Quellen dieser Seite, Stand ${WEEK_MORE_STAND}: ${M.src.map(k => src[k]).filter(Boolean).map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</p>`;
}
// Fragen der Wochenseite: antippen legt sie in die Fragenliste, nochmal antippen nimmt sie wieder raus
const weekQOn = t => state.questions.some(q => !q.done && q.text === t);
function toggleWeekQ(w, i) {
  const [t, cat] = (w[0] === 'b' ? BABY_WEEKS[w.slice(1)] : weekData(+w)[1]).ask[i];
  if (weekQOn(t)) { state.questions = state.questions.filter(q => !(q.text === t && !q.done)); toast('Von der Fragenliste genommen'); }
  else { state.questions.unshift({ id: uid(), text: t, for: cat, done: false }); toast('Auf der Fragenliste'); }
  save(); route();
}
after.woche = () => { const a = $('#wstrip a[aria-current]'); a?.scrollIntoView({ inline: 'center', block: 'nearest' }); };

// Originalgröße: ungefähr 6 CSS-Pixel pro Millimeter auf Handys, 3,78 am Computer
const pxPerMm = () => (matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 700) ? 6.05 : 3.78;
function ruler(mm, px) {
  const w = Math.ceil(mm * px) + 1, ticks = [];
  for (let i = 0; i <= mm; i++) ticks.push(`<line x1="${(i * px + .5).toFixed(1)}" y1="0" x2="${(i * px + .5).toFixed(1)}" y2="${i % 10 === 0 ? 14 : i % 5 === 0 ? 10 : 6}" stroke="currentColor" stroke-width="1"/>`);
  const labels = []; for (let c = 0; c * 10 <= mm; c++) labels.push(`<text x="${c * 10 * px + .5}" y="26" font-size="10" text-anchor="${c ? 'middle' : 'start'}" fill="currentColor">${c}</text>`);
  return `<svg class="ruler" width="${w + 12}" height="30" viewBox="0 0 ${w + 12} 30" aria-hidden="true">${ticks.join('')}${labels.join('')}<text x="${w + 2}" y="26" font-size="10" fill="currentColor">cm</text></svg>`;
}
function realSize(n) {
  const W = WEEKS[n], L = LEN_MM[n], px = pxPerMm(), size = L * px / 0.9;
  if (L * px <= 760) {
    const rmm = Math.max(10, Math.ceil(L / 10) * 10);
    return `<div class="card realsize"><p class="eyebrow">In Originalgröße</p>
      <div class="rs-scroll ${L * px > 300 ? 'wide' : ''}"><div class="rs-inner"><div class="rs-stage"><div class="rs-art" style="width:${size.toFixed(1)}px;height:${size.toFixed(1)}px">${FRUIT_ART[W.f]}</div></div>
      <div class="rs-ruler">${ruler(rmm, px)}</div></div></div>
      ${L * px > 300 ? '<p class="tiny muted" style="margin:4px 0 0">Passt nicht ganz aufs Display, zum Ansehen seitlich wischen.</p>' : ''}
      <p class="tiny muted" style="margin:6px 0 0">Ungefähr so groß ist ${state.twins ? 'jedes eurer Babys' : 'euer Baby'} gerade wirklich${L <= 4 ? ', winzig, aber schon da' : ''}. Die Darstellung hängt etwas vom Bildschirm ab.</p></div>`;
  }
  const phones = (L / 147).toFixed(1).replace('.', ',');
  return `<div class="card realsize"><p class="eyebrow">In Originalgröße</p><p style="margin:0">Zu groß für den Bildschirm: ${state.twins ? 'Jedes eurer Babys' : 'Euer Baby'} ist jetzt etwa <b>${(L / 10).toFixed(0)} cm</b> lang, das sind etwa <b>${phones}</b> Handylängen hintereinander.</p></div>`;
}

/* ================= Planen ================= */
const PLAN_TABS = [['aufgaben', 'Aufgaben'], ['termine', 'Termine'], ['fragen', 'Fragen'], ['kontakte', 'Kontakte']];
function viewPlan(t) {
  ui.planTab = PLAN_TABS.some(([k]) => k === t) ? t : ui.planTab;
  const body = { aufgaben: planTasks, termine: planAppts, fragen: planQuestions, kontakte: planContacts }[ui.planTab]();
  return `<div class="h1row"><h1>Planen</h1>${searchBtn()}</div>
    <div class="seg" role="tablist">${PLAN_TABS.map(([k, l]) => `<button role="tab" aria-selected="${k === ui.planTab}" data-act="planTab" data-tab="${k}">${l}</button>`).join('')}</div>
    ${body}`;
}
function planTasks() {
  const p = taskPos();
  if (phase() === 'ended') return `<p class="muted small">Hier stehen nur noch To-dos, die ihr selbst eintragt.</p>${allTasks().length ? `<div class="card"><ul class="list">${allTasks().map(t => taskItem(t, p)).join('')}</ul></div>` : ''}
    <button class="fab" data-act="addTask" aria-label="Eigenes To-do hinzufügen">${icon('plus')}</button>`;
  const list = allTasks().map(t => [t, taskStatus(t, p)]);
  const by = g => list.filter(([, s]) => s.g === g).sort((a, b) => taskUntil(a[0]) - taskUntil(b[0]) || (a[0].from ?? 0) - (b[0].from ?? 0));
  const now = by('now'), soon = by('soon'), later = by('later').sort((a, b) => (a[0].from ?? taskUntil(a[0])) - (b[0].from ?? taskUntil(b[0]))), done = by('done'), old = by('old');
  const sect = (title, arr, hint, open = true) => arr.length ? `<details class="acc" ${open ? 'open' : ''}><summary><span class="grow">${title} <span class="muted small">${arr.length}</span></span>${icon('next', 'chev')}</summary><div class="inner">${hint ? `<p class="small muted">${hint}</p>` : ''}<ul class="list">${arr.map(([t]) => taskItem(t, p)).join('')}</ul></div></details>` : '';
  const hidden = Object.keys(state.tasks.hidden).filter(k => state.tasks.hidden[k]).length;
  return `<p class="muted small">Jede Aufgabe hat ein Zeitfenster: ab wann sie sinnvoll ist und bis wann es entspannt reicht.</p>
    ${now.length ? sect('Jetzt', now, '') : `<div class="card sage"><p style="margin:0"><b>Gerade ist nichts zu tun.</b> Genießt die Zeit.</p></div>`}
    ${sect('Bald', soon, born() ? 'In den nächsten Wochen.' : 'In den nächsten Wochen oder rund um die Geburt.')}
    ${sect('Später', later, 'Noch kein Thema. Die App zeigt sie, wenn es so weit ist.', false)}
    ${sect('Aus der Schwangerschaft', old, 'Hat sich mit der Geburt erledigt oder ist nicht mehr dran. Hier geht nichts verloren.', false)}
    ${sect('Erledigt', done, '', false)}
    ${hidden ? `<p class="small center"><button class="linkbtn" data-act="unhideAll">${hidden} ausgeblendete Aufgabe${hidden > 1 ? 'n' : ''} wieder zeigen</button></p>` : ''}
    <button class="fab" data-act="addTask" aria-label="Eigenes To-do hinzufügen">${icon('plus')}</button>`;
}
// Feste Termine: vor der Geburt aus dem ET, danach die Zeitfenster ab dem Geburtstag
const fixedDates = () => phase() === 'ended' ? [] : born() ? babyMilestones(state)
  : milestones().map(m => ({ ...m, date: addDays(state.setup.et, m.offset) })).sort((a, b) => a.date.localeCompare(b.date));
function planAppts() {
  const t = iso(today());
  const sorted = state.appts.slice().sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
  const up = sorted.filter(a => a.date >= t), past = sorted.filter(a => a.date < t).reverse();
  const item = a => { const cat = apptCat(a), n = a.date >= t ? questionsFor(a).length : 0; return `<li class="item"><div class="body" data-act="showAppt" data-id="${a.id}" style="cursor:pointer">
      ${cat ? `<div class="eyebrow">${esc(cat)}</div>` : ''}<div class="title">${esc(a.title)}</div><div class="meta">${icon('cal', '').replace('<svg', '<svg width="15" height="15"')} ${fmtLong(a.date)}${a.time ? ', ' + esc(a.time) + ' Uhr' : ''}${a.place ? ` · ${esc(a.place)}` : ''}${n ? ` · ${n} offene Frage${n > 1 ? 'n' : ''}` : ''}</div>
      ${a.note ? `<p class="small muted" style="margin:6px 0 0">${esc(a.note)}</p>` : ''}</div>
      <button class="iconbtn" data-act="editAppt" data-id="${a.id}" aria-label="Bearbeiten">${icon('edit')}</button></li>`; };
  const ms = fixedDates().filter(m => (m.to || m.date) >= t);
  return `
    ${up.length ? `<div class="card"><ul class="list">${up.map(item).join('')}</ul></div>` : `<div class="card empty"><div class="big">📅</div><p>${phase() === 'ended' ? 'Keine Termine eingetragen.' : born() ? 'Noch keine Termine. Tragt U-Untersuchungen, Impfungen und den Nachsorgetermin ein, dann habt ihr beide alles im Blick.' : 'Noch keine Termine. Tragt Vorsorge, Kurse und Infoabende ein, dann habt ihr beide alles im Blick.'}</p></div>`}
    ${ms.length ? `<div class="card flat"><p class="eyebrow">${born() ? 'Feste Zeitfenster' : 'Feste Meilensteine'}</p><ul class="list">${ms.map(m => `<li class="item"><div class="body"><div class="title">${esc(m.t)}</div><div class="meta">${m.to ? `${fmtShort(m.date)} bis ${fmtShort(m.to)}` : fmtLong(m.date)}</div></div></li>`).join('')}</ul>${born() ? '<p class="tiny muted">Gerechnet ab dem Geburtstag. Beim Mutterschutz gilt, was Krankenkasse und Arbeitgeber bestätigen.</p>' : ''}</div>` : ''}
    <button class="btn block line" data-act="exportIcs">${icon('download')} In den Kalender übernehmen</button>
    <p class="tiny muted center" style="margin-top:6px">Erstellt eine Kalenderdatei mit euren Terminen, den Meilensteinen und den Fristen offener Aufgaben. Auf dem iPhone öffnen und „Alle hinzufügen“ tippen.</p>
    ${past.length ? `<details class="acc"><summary><span class="grow">Vergangen <span class="muted small">${past.length}</span></span>${icon('next', 'chev')}</summary><div class="inner"><ul class="list">${past.map(item).join('')}</ul></div></details>` : ''}
    <button class="fab" data-act="addAppt" aria-label="Termin hinzufügen">${icon('plus')}</button>`;
}
function planQuestions() {
  const open = state.questions.filter(q => !q.done), done = state.questions.filter(q => q.done);
  const t = iso(today());
  const appt = state.appts.filter(a => a.date >= t).sort((a, b) => a.date.localeCompare(b.date))[0];
  const item = q => `<li class="item ${q.done ? 'done' : ''}"><input class="check" type="checkbox" ${q.done ? 'checked' : ''} data-act="toggleQ" data-id="${q.id}" aria-label="Gefragt">
    <div class="body"><div class="title">${esc(q.text)}</div>${q.for ? `<div class="meta">für ${esc(q.for)}</div>` : ''}</div>
    <button class="iconbtn" data-act="delQ" data-id="${q.id}" aria-label="Löschen">${icon('trash')}</button></li>`;
  return `<p class="muted small">Sammelt hier alles, was ihr beim nächsten Termin fragen wollt, und hakt es dort ab.${appt ? ` Nächster Termin: <b>${esc(appt.title)}</b>, ${fmt(appt.date)}.` : ''}</p>
    <form class="card" data-act="addQ" style="display:flex;gap:8px;align-items:center;padding:10px">
      <input type="text" id="qtext" placeholder="${phase() === 'ended' ? 'Neue Frage' : 'Neue Frage, z. B. Darf ich noch joggen?'}" style="border:0;min-height:44px" autocomplete="off">
      <select id="qfor" style="width:auto;min-height:44px" aria-label="Für wen"><option value="">für alle</option>${Q_CATS.map(c => `<option>${c}</option>`).join('')}</select>
      <button class="btn sm" type="submit" aria-label="Hinzufügen">${icon('plus')}</button>
    </form>
    ${open.length ? `<div class="card"><ul class="list">${open.map(item).join('')}</ul></div>` : `<div class="empty"><div class="big">💬</div><p>${phase() === 'ended' ? 'Keine offenen Fragen.' : 'Keine offenen Fragen. Die kommen meistens nachts um drei, dann einfach hier notieren.'}</p></div>`}
    ${phase() === 'ended' ? '<p class="small center"><a href="#/verlust">Vorschläge für Praxis und Hebamme ›</a></p>' : ''}
    ${done.length ? `<details class="acc"><summary><span class="grow">Schon gefragt <span class="muted small">${done.length}</span></span>${icon('next', 'chev')}</summary><div class="inner"><ul class="list">${done.map(item).join('')}</ul></div></details>` : ''}`;
}
function planContacts() {
  const roleName = r => (CONTACT_ROLES.find(([k]) => k === r) || [, 'Kontakt'])[1];
  const list = state.contacts.slice().sort((a, b) => CONTACT_ROLES.findIndex(([k]) => k === a.role) - CONTACT_ROLES.findIndex(([k]) => k === b.role));
  return `${list.length ? `<div class="card"><ul class="list">${list.map(c => `<li class="item">
      <div class="body" data-act="editContact" data-id="${c.id}" style="cursor:pointer"><div class="eyebrow">${esc(roleName(c.role))}</div><div class="title">${esc(c.name || roleName(c.role))}</div>${c.note ? `<div class="meta">${esc(c.note)}</div>` : ''}</div>
      <div class="actions">${c.phone ? `<a class="iconbtn" href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}" aria-label="${esc(c.name)} anrufen" style="color:var(--sage-ink)">${icon('phone')}</a>` : ''}${c.email ? `<a class="iconbtn" href="mailto:${esc(c.email)}" aria-label="E-Mail an ${esc(c.name)}">${icon('mail')}</a>` : ''}</div></li>`).join('')}</ul></div>`
    : `<div class="card empty"><div class="big">📞</div><p>Hebamme, Praxis, Kreißsaal, Kinderarzt: Mit einem Tipp anrufen, wenn es drauf ankommt.</p></div>`}
    <div class="card rose"><p style="margin:0"><b>Notruf 112</b> · Ärztlicher Bereitschaftsdienst <a href="tel:116117">116 117</a></p></div>
    <button class="fab" data-act="addContact" aria-label="Kontakt hinzufügen">${icon('plus')}</button>`;
}

/* ================= Essen ================= */
function viewFood() {
  return `<h1 style="margin-top:14px">Darf ich das essen?</h1>
    ${born() ? `<div class="card sun"><p style="margin:0"><b>Diese Liste gilt für die Schwangerschaft.</b> Wer stillt: kein Alkohol, nicht rauchen und höchstens zwei bis drei mittlere Tassen Kaffee am Tag. Alles andere klärt ihr am besten mit der Hebamme. <a href="${BABY_SOURCES.essen[1]}" target="_blank" rel="noopener">Quelle</a></p></div>` : ''}
    <div class="search" style="margin:14px 0">${icon('search')}<input type="search" id="fq" placeholder="z. B. Sushi, Mozzarella, Tiramisu" value="${esc(ui.foodQ)}" aria-label="Lebensmittel suchen" autocomplete="off" enterkeyhint="search"><button class="sclear" data-act="clearSearch" aria-label="Suche leeren" ${ui.foodQ ? '' : 'hidden'}>${icon('x')}</button></div>
    <div id="fcats" ${ui.foodQ ? 'hidden' : ''}><div class="chips" role="group" aria-label="Kategorie">${CATS.map(([k, l]) => `<button class="chip" aria-pressed="${ui.foodCat === k}" data-act="foodCat" data-i="${k}">${l}</button>`).join('')}</div></div>
    <div id="fres">${foodResults()}</div>
    <details class="acc" ${ui.foodQ || ui.foodCat ? '' : 'open'} style="background:var(--accent-soft);box-shadow:none"><summary><span class="grow">Das Wichtigste in 5 Regeln</span>${icon('next', 'chev')}</summary>
      <div class="inner"><ol class="rules">${RULES.map(([t, d]) => `<li><b>${esc(t)}.</b> ${esc(d)}</li>`).join('')}</ol></div></details>
    <p class="disclaimer">Quellen: ${FOOD_SOURCES.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}. Allgemeine Information, keine medizinische Beratung.</p>`;
}
function foodResults() {
  const q = norm(ui.foodQ.trim());
  let list = FOODS;
  if (ui.foodCat) list = list.filter(f => f.c === ui.foodCat);
  if (q) list = list.filter(f => norm(f.n + ' ' + f.alt).includes(q)).sort((a, b) => { const r = f => { const i = norm(f.n).indexOf(q); return i < 0 ? 999 : i; }; return r(a) - r(b) || a.n.length - b.n.length; });
  if (!q && !ui.foodCat) {
    const pop = ['Sushi mit rohem Fisch', 'Mozzarella', 'Räucherlachs (kalt geräuchert)', 'Kaffee / Filterkaffee', 'Salami', 'Tiramisu', 'Weichgekochtes Ei', 'Camembert / Brie', 'Fencheltee / Anistee / Kümmeltee', 'Ingwer'];
    list = pop.map(n => FOODS.find(f => f.n === n)).filter(Boolean);
  }
  const lbl = { ja: 'Ja', wenn: 'Ja, wenn …', nein: 'Lieber nicht' };
  if (!list.length) return `<div class="card empty"><p><b>Nicht in der Liste.</b> Die 5 Regeln unten helfen fast immer weiter. Im Zweifel: durchgegart, pasteurisiert, frisch.</p>${searchAll(ui.foodQ)}</div>`;
  return `${!q && !ui.foodCat ? `<p class="eyebrow" style="margin:14px 4px 0">Häufig gefragt · ${FOODS.length} Einträge insgesamt</p>` : `<p class="eyebrow" style="margin:14px 4px 0">${list.length} Treffer</p>`}<div class="card">${list.map(f => `<div class="food tap" data-act="food" data-id="${f.id}" role="button" tabindex="0">
      <div class="name"><span style="flex:1">${esc(f.n)}</span><span class="verdict ${f.v}">${lbl[f.v]}</span></div>
      <p>${esc(f.a)}</p>
      <span class="more">Warum? Mehr erfahren ›</span>
      ${f.v !== 'ja' && f.x.length ? `<button class="btn sm ghost eaten" data-act="eaten" data-id="${f.id}">Schon gegessen, was nun?</button>` : ''}
    </div>`).join('')}</div>`;
}
const whyOf = f => WHY.filter(w => w.k.some(k => f.x.includes(k)) || ((!w.cat || w.cat === f.c) && w.re.test(f.n + ' ' + f.a))).slice(0, 3);
function foodSheet(f) {
  const lbl = { ja: 'Ja', wenn: 'Ja, wenn …', nein: 'Lieber nicht' };
  const why = whyOf(f);
  const cat = (CATS.find(([k]) => k === f.c) || [])[1];
  const block = w => `<div class="why"><h4>${esc(w.t)}</h4>
    <p><b>Was ist das?</b> ${esc(w.what)}</p><p><b>Warum aufpassen?</b> ${esc(w.why)}</p><p><b>Wie viel ist okay?</b> ${esc(w.much)}</p></div>`;
  const d = sheet({ title: f.n, body: `<p style="margin:0 0 6px"><span class="verdict ${f.v}">${lbl[f.v]}</span>${cat ? ` <span class="small muted">· ${esc(cat)}</span>` : ''}</p>
    <p style="font-size:18px;margin:8px 0 14px"><b>${esc(f.a)}</b></p>
    ${why.length ? why.map(block).join('') : `<div class="card sage" style="margin:0"><p style="margin:0">${f.v === 'ja' ? 'Hier gibt es nichts Besonderes zu beachten. Wie immer gilt: frisch, gut gewaschen, gut durchgegart und abwechslungsreich.' : 'Im Zweifel helfen die 5 Regeln: durchgegart, pasteurisiert, frisch. Bei Unsicherheit kurz bei Hebamme oder Praxis nachfragen.'}</p></div>`}
    ${f.v !== 'ja' && f.x.length ? `<button type="button" class="btn line block" data-eaten style="margin-top:14px">Schon gegessen, was nun?</button>` : ''}
    <p class="tiny muted" style="margin-top:14px">Allgemeine Information nach BfR, Netzwerk Gesund ins Leben und Embryotox. Keine medizinische Beratung.</p>` });
  const btn = d.querySelector('[data-eaten]');
  if (btn) btn.onclick = () => { d.close(); setTimeout(() => showEaten(f), 200); };
}
function showEaten(f) {
  const body = f.x.map(k => EATEN[k]).filter(Boolean).map(e => `
    ${f.x.length > 1 ? `<p class="eyebrow" style="margin-top:10px">${esc(e.t)}</p>` : ''}
    <ol class="steps">${e.steps.map(s => { const [h, ...r] = s.split(': '); return `<li><b>${esc(h)}:</b> ${esc(r.join(': '))}</li>`; }).join('')}</ol>
    ${e.faq.map(([q, a]) => `<details class="acc" style="box-shadow:none;border:1px solid var(--line)"><summary><span class="grow" style="font-weight:700;font-size:15px">${esc(q)}</span>${icon('next', 'chev')}</summary><div class="inner small">${esc(a)}</div></details>`).join('')}`).join('<hr>');
  sheet({ title: f.n + ' gegessen?', body: `<div class="card sage" style="margin-top:0"><p style="margin:0"><b>Erst mal durchatmen.</b> Das passiert sehr vielen und geht fast immer gut.</p></div>${body}<p class="tiny muted" style="margin-top:14px">Allgemeine Information, keine Diagnose. Bei Unsicherheit die Praxis oder Hebamme anrufen.</p>` });
}

/* ================= Suche ================= */
const searchAll = q => q ? `<p class="center"><button class="linkbtn" data-act="openSearch" data-q="${esc(q)}">${icon('search')} In ganz Preggo suchen</button></p>` : '';
function searchCtx() {
  const ph = phase(), t = iso(today()), p = taskPos();
  return { s: state, phase: ph, today: t, roles: CONTACT_ROLES,
    firsts: [...(state.birth ? BABY_FIRSTS : []), ...FIRSTS].flatMap(g => g.items),
    ...(ph === 'ended' ? { loss: { facts: state.birth ? [] : lossFacts(state), ask: lossAsk(state), info: lossInfo(state),
      rows: state.birth ? [] : [...lossLog(state).map(x => ({ t: fmtLong(x.d), s: [x.meta, x.n].filter(Boolean).join(' · ') })), ...lossHcg(state).map(x => ({ t: `${x.v} U/l`, s: ['hCG-Wert', fmtLong(x.d), x.n].filter(Boolean).join(' · ') }))] } } : {
      weeks: Object.keys(WEEKS).map(n => { const [W, M] = weekData(+n); return { n: +n, W, M }; }), week: Math.min(41, Math.max(4, preg().w)),
      babyWeeks: ph === 'baby' ? Object.entries(BABY_WEEKS).map(([n, W]) => ({ n: +n, W })) : [], babyWeek: ph === 'baby' ? age().week : 0,
      tasks: allTasks().filter(x => !x.custom).map(x => { const st = taskStatus(x, p); return { t: x, label: st.g === 'done' ? 'erledigt' : st.label }; }),
      fixed: fixedDates().filter(m => (m.to || m.date) >= t), guide: [...(state.twins ? [TWIN_GUIDE] : []), ...GUIDE, ...GUIDE_FAMILY], bag: bagGroups(BAG, state.twins) }) };
}
const SEARCH_DATA = { FOODS, NORMAL, BABY_NORMAL, MUM_NORMAL, MYTHS, WORRIES, FREEBIES, PARTY_STEPS, PARTY_IDEAS, QUIET };
function viewSearch() {
  ui.sIndex = buildIndex(SEARCH_DATA, searchCtx());
  return `<div class="top"><button class="iconbtn" data-act="backSearch" aria-label="Zurück">${icon('back')}</button><div class="grow"></div></div><h1>Suche</h1>
    <div class="search" style="margin:12px 0">${icon('search')}<input type="search" id="sq" placeholder="${phase() === 'ended' ? 'Eure Einträge durchsuchen' : 'z. B. Sushi, Elterngeld, Hebamme'}" value="${esc(ui.sQ || '')}" aria-label="In Preggo suchen" autocomplete="off" enterkeyhint="search"><button class="sclear" data-act="clearSearch" aria-label="Suche leeren" ${ui.sQ ? '' : 'hidden'}>${icon('x')}</button></div>
    <div id="sres">${searchResults()}</div>`;
}
function searchResults() {
  const q = (ui.sQ || '').trim(), ph = phase(), quiet = ph === 'ended';
  if (q.length < 2) {
    const ideas = IDEAS[ph === 'late' ? 'preg' : ph];
    return `<p class="muted">${quiet ? 'Durchsucht eure Einträge, Fragen für den nächsten Termin und Hilfe.' : 'Durchsucht alles auf einmal: Lebensmittel, Beschwerden, Aufgaben, Wochen, Geld und eure eigenen Einträge.'}</p>
      ${ideas.length ? `<p class="eyebrow" style="margin-top:18px">Zum Beispiel</p><div class="chips">${ideas.map(t => `<button class="chip" data-act="searchIdea" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : ''}`;
  }
  const r = search(ui.sIndex, q);
  ui.sHits = [];
  const bold = t => marks(t, q).map(([x, on]) => on ? `<mark>${esc(x)}</mark>` : esc(x)).join('');
  const lbl = { ja: 'Ja', wenn: 'Ja, wenn …', nein: 'Lieber nicht' };
  const row = h => `<li><button class="item hit" data-act="hit" data-i="${ui.sHits.push(h) - 1}"><span class="body"><span class="title">${bold(h.t)}</span>${h.s ? `<span class="hs">${bold(h.s)}</span>` : ''}</span>${h.v ? `<span class="verdict ${h.v}">${lbl[h.v]}</span>` : h.soon ? '<span class="pill">kommt noch</span>' : icon('next', 'chev')}</button></li>`;
  const group = g => { const all = ui.sOpen?.has(g.k) || g.hits.length <= 5, hits = all ? g.hits : g.hits.slice(0, 4);
    return `<div class="group-h">${icon(g.icon)}<h2>${esc(g.title)}</h2><span class="count">${g.hits.length}</span></div><div class="card hits"><ul class="list">${hits.map(row).join('')}</ul>${all ? '' : `<button class="linkbtn" data-act="moreHits" data-k="${g.k}">Alle ${g.hits.length} zeigen</button>`}</div>`; };
  const ask = `<div class="card rose" style="margin-top:18px"><p style="margin:0">${quiet ? '<b>Beschwerden?</b> Ruft in der Praxis oder Klinik an.' : '<b>Beschwerden, die euch Sorgen machen?</b> Nicht lange suchen, lieber anrufen: Hebamme, Praxis oder Kreißsaal.'} Notruf <a href="tel:112">112</a>, Bereitschaftsdienst <a href="tel:116117">116 117</a>.</p></div>`;
  if (!r.n) return `<div class="empty"><div class="big">🔍</div><p><b>Dazu steht hier noch nichts.</b></p><p>Probiert ein anderes Wort oder merkt es euch als Frage für den nächsten Termin.</p></div>
    <div class="btnrow"><button class="btn line" data-act="askSearch">${icon('plus')} Auf die Fragenliste</button></div>${ask}`;
  return `<p class="eyebrow" style="margin:14px 4px 0" role="status">${r.loose ? 'Nicht alles zusammen gefunden, aber das hier' : `${r.n} Treffer`}</p>${r.groups.map(group).join('')}${ask}`;
}
function openHit({ go: g }) {
  if (g.p === 'food') return foodSheet(FOODS.find(f => f.id === g.id));
  if (g.p === 'termin') return showAppt(state.appts.find(a => a.id === g.id));
  ui.focus = g.f || null;
  if (g.p === 'neu') return go('#/setup/neu');
  go(`#/${[g.p, g.tab || g.id].filter(Boolean).join('/')}`);
}
// Nach dem Sprung aus der Suche: Eintrag aufklappen, hinscrollen, kurz hervorheben
function showFocus() {
  const f = ui.focus; ui.focus = null;
  if (!f) return;
  const same = sel => $$(sel, app).find(x => x.textContent.trim() === f.trim()), el = same('summary .grow, .title') || same('.card > h3'); if (!el) return;
  const box = el.closest('.item, .first, .acc') || el.closest('.card') || el;
  for (let d = el.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
  const more = box.matches('.item') && box.querySelector('details.more'); if (more) more.open = true;
  box.classList.add('found');
  box.scrollIntoView({ block: box.matches('.acc') ? 'start' : 'center' });
}

/* ================= Mehr ================= */
function viewMore() {
  const tiles = [
    ['normal', 'q', 'Ist das normal?', 'Beschwerden in drei Stufen', 'sage'],
    ['wissen', 'book', 'Mythen & Sorgen', 'Faktencheck, ruhig erklärt', 'rose'],
    ['geld', 'euro', 'Geld & Behörden', 'Elterngeld, Versicherungen, Sparen', 'sun'],
    ['gratis', 'gift', 'Gratis fürs Baby', 'Was es wann umsonst gibt', 'sage'],
    ['momente', 'heart', 'Erinnerungen', FEATURES.letters ? 'Erste Male, Briefe, Bauchfotos' : 'Erste Male und Bauchfotos', 'rose'],
    ['bucket', 'sparkle', 'Bucket-Liste', 'Was ihr vorher noch erleben wollt', 'sage'],
    ['gelueste', 'food', 'Gelüste', 'Eure Heißhunger-Hitliste', 'sun'],
    ['tasche', 'bag', 'Kliniktasche', 'Packliste zum Abhaken', ''],
    ['babyparty', 'cake', 'Babyparty', 'Planen, einladen, feiern', 'rose'],
    ['wehen', 'timer', 'Wehen-Timer', 'Abstände und Dauer', 'rose'],
    ['namen', 'star', 'Namen finden', 'Treffer nur bei doppeltem Ja', ''],
    ['bingo', 'grid', 'Bullshit-Bingo', 'Für gut gemeinte Sprüche', 'sun'],
    ['verlust', 'plan', 'Für den nächsten Termin', 'Verlauf, Werte und Fragen', 'sage']
  ].filter(t => t[0] !== 'verlust' || phase() === 'ended');
  const grid = l => `<div class="tiles">${l.map(([h, i, t, s, c]) => `<a class="tile ${c}" href="#/${h}"><div class="ic">${icon(i)}</div><b>${t}</b><span>${s}</span></a>`).join('')}</div>`;
  const ph = phase(), pick = (...ks) => ks.map(k => tiles.find(t => t[0] === k));
  if (ph === 'baby') {
    const set = (k, t, s) => { const x = tiles.find(y => y[0] === k); if (t) x[2] = t; x[3] = s; };
    set('normal', '', 'Bei Baby und Mutter'); set('momente', '', 'Erste Male mit Baby, Fotos'); set('bingo', 'Wochenbett-Bingo', 'Kaffee dreimal aufgewärmt?');
  }
  const body = ph === 'ended' ? grid(pick('verlust', 'momente')) : ph === 'baby'
    ? `${grid(pick('normal', 'momente', 'bingo', 'geld', 'gratis', 'wissen'))}<div class="group-h"><h2>Aus der Schwangerschaft</h2></div>${grid(pick('namen', 'bucket', 'gelueste', 'tasche', 'babyparty', 'wehen'))}` : grid(tiles);
  return `<h1 style="margin-top:14px">Mehr</h1>
    <button class="searchlink" data-act="openSearch">${icon('search')}<span>In Preggo suchen</span></button>
    ${body}
    ${ph === 'ended' || ph === 'baby' ? chevCard('#/setup/neu', 'sparkle', NEXT.title, 'Neuen Termin eintragen und neu anfangen', 'flat') : ''}
    ${state.past.length ? chevCard('#/frueher', 'book', 'Frühere Schwangerschaften', state.past.map(pastTitle).join(', '), 'flat') : ''}
    <a class="card flat cardlink" href="#/einstellungen"><span class="chev">${icon('next')}</span><div class="sec"><div class="ic">${icon('gear')}</div><div><h3 style="margin:0">Einstellungen & Teilen</h3><p class="small muted" style="margin:0">${sync.enabled ? 'Konto, ' : ''}Namen, Termin, Geburt oder Verlust, mit Partner:in teilen</p></div></div></a>
    <a class="card flat cardlink" href="#/export"><span class="chev">${icon('next')}</span><div class="sec"><div class="ic">${icon('download')}</div><div><h3 style="margin:0">Als PDF exportieren</h3><p class="small muted" style="margin:0">Eure Einträge, ihr wählt aus, was hineinkommt</p></div></div></a>`;
}

const lvl = (n, mid) => `<details class="acc"><summary><span class="grow">${esc(n.n)}</span>${icon('next', 'chev')}</summary><div class="inner">
    ${n.g ? `<div class="lvl g"><span class="dot"></span><div><b>Typisch:</b> ${esc(n.g)}</div></div>` : ''}
    ${n.y ? `<div class="lvl y"><span class="dot"></span><div><b>${mid}:</b> ${esc(n.y)}</div></div>` : ''}
    ${n.r ? `<div class="lvl r"><span class="dot"></span><div><b>Sofort anrufen:</b> ${esc(n.r)}</div></div>` : ''}
    ${n.src ? `<p class="tiny muted" style="margin:8px 0 0">Quelle: ${n.src.map(k => BABY_SOURCES[k]).map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</p>` : ''}</div></details>`;
function viewNormalBaby(tab) {
  const t = tab === 'mutter' ? 'mutter' : 'baby';
  const own = [['hebamme', 'Hebamme'], ['kinderarzt', 'Kinderarztpraxis'], ['frauenarzt', 'Frauenarztpraxis']].flatMap(([r, l]) => state.contacts.filter(c => c.role === r && c.phone).slice(0, 1).map(c => [l, c.phone, c.phone.replace(/[^\d+]/g, ''), c.name]));
  const tel = [...own, ...BABY_PHONES].map(([n, show, dial, note]) => `<li><a class="item" href="tel:${esc(dial)}" style="text-decoration:none;color:inherit"><span class="body"><span class="title">${esc(n)} · ${esc(show)}</span>${note ? `<span class="meta">${esc(note)}</span>` : ''}</span><span style="color:var(--sage-ink)">${icon('phone', 'tel')}</span></a></li>`).join('');
  return `${top('Ist das normal?')}
    <div class="card phones" style="padding:4px 18px"><ul class="list">${tel}</ul></div>
    ${own.length < 2 ? '<p class="tiny muted">Tipp: Speichert Hebamme und Kinderarztpraxis unter Planen, <a href="#/planen/kontakte">Kontakte</a>. Dann stehen sie hier ganz oben.</p>' : ''}
    <div class="seg" role="tablist">${[['baby', state.twins ? 'Babys' : 'Baby'], ['mutter', 'Mutter']].map(([k, l]) => `<button role="tab" aria-selected="${t === k}" data-act="normalTab" data-tab="${k}">${l}</button>`).join('')}</div>
    ${(t === 'baby' ? BABY_NORMAL : MUM_NORMAL).map(n => lvl(n, 'Bald ansprechen')).join('')}
    <div class="card rose" style="margin-top:18px"><p style="margin:0"><b>Im Zweifel immer anrufen.</b> Ihr kennt euer Baby am besten. Ein ungutes Gefühl reicht als Grund.</p></div>
    <p class="disclaimer">Stand ${BABY_STAND}, die Quelle steht bei jedem Eintrag. Allgemeine Information, keine Diagnose.</p>`;
}
function viewNormal(tab) {
  if (born()) return viewNormalBaby(tab);
  const p = preg();
  const rel = NORMAL.filter(n => p.w >= n.w[0] && p.w <= n.w[1]);
  const rest = NORMAL.filter(n => !rel.includes(n));
  const item = n => lvl(n, 'Beim nächsten Termin ansprechen');
  return `${top('Ist das normal?')}
    <p class="muted">Häufige Beschwerden ruhig eingeordnet: <span style="color:var(--sage-ink);font-weight:800">typisch</span>, <span style="color:var(--sun-ink);font-weight:800">ansprechen</span> oder <span style="color:var(--rose-ink);font-weight:800">sofort anrufen</span>.</p>
    <p class="eyebrow" style="margin-top:18px">Häufig in SSW ${p.w}</p>${rel.map(item).join('')}
    ${rest.length ? `<p class="eyebrow" style="margin-top:18px">Andere Zeiten</p>${rest.map(item).join('')}` : ''}
    <div class="card rose" style="margin-top:18px"><p style="margin:0"><b>Im Zweifel immer anrufen.</b> Kreißsäle sind rund um die Uhr erreichbar und freuen sich über einen Anruf zu viel lieber als einen zu wenig. Notruf 112.</p></div>
    <p class="disclaimer">Allgemeine Information nach familienplanung.de und den Mutterschafts-Richtlinien. Keine Diagnose.</p>`;
}

function viewGuide(id) {
  const all = [...(state.twins ? [TWIN_GUIDE] : []), ...GUIDE, ...GUIDE_FAMILY];
  return `${top('Geld & Behörden')}
    <div class="card tint"><p style="margin:0"><b>Erst mal durchatmen.</b> Fast alles hier hat Zeit bis kurz vor oder nach der Geburt.</p></div>
    ${all.map((g, i) => `<details class="acc" ${g.id ? `id="g-${g.id}"` : ''} ${(id ? g.id === id : i === 0) ? 'open' : ''}><summary><span class="grow">${esc(g.t)}</span>${icon('next', 'chev')}</summary><div class="inner">
      ${g.calm ? `<p class="small" style="background:var(--sage-soft);color:var(--sage-ink);padding:8px 12px;border-radius:12px"><b>Beruhigung:</b> ${esc(g.calm)}</p>` : ''}${g.body}</div></details>`).join('')}
    <p class="disclaimer">Stand Dezember 2026. Keine Steuer-, Rechts- oder Versicherungsberatung. Links ohne Provision. Quellen: ${[...new Map([...GUIDE_SOURCES, ...(state.twins ? TWIN_GUIDE_SOURCES : []), ...GUIDE_FAMILY_SOURCES].map(x => [x[1], x])).values()].map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</p>`;
}

/* --- Gratis fürs Baby --- */
function viewFree() {
  const all = FREEBIES.flatMap(g => g.items), done = state.gratis.done;
  const row = i => `<li class="item ${done[i.id] ? 'done' : ''}">
    <input class="check" type="checkbox" ${done[i.id] ? 'checked' : ''} data-act="toggleFree" data-id="${i.id}" aria-label="${esc(i.n)} erledigt">
    <div class="body"><div class="title">${esc(i.n)}</div><p class="small" style="margin:4px 0 0">${esc(i.what)}</p>
      <div class="meta"><span class="pill wrap">${esc(i.w)}</span></div>
      <details class="more"><summary>So geht’s</summary><div class="inner"><p>${esc(i.how)}</p><p><b>Gut zu wissen:</b> ${esc(i.tip)}</p>${i.url ? `<p><a href="${i.url}" target="_blank" rel="noopener">Zum Angebot ›</a></p>` : ''}</div></details></div></li>`;
  return `${top('Gratis fürs Baby')}
    <p class="muted">Was es wann umsonst gibt. ${all.filter(i => done[i.id]).length} von ${all.length} abgehakt. Alles freiwillig, ihr verpasst nichts Wichtiges.</p>
    <div class="card sun"><p style="margin:0"><b>Bezahlt wird mit Werbung.</b> Die Clubs wollen eure Daten und schicken Post. Legt euch dafür am besten eine eigene E-Mail-Adresse an und meldet euch nur dort an, wo ihr sowieso einkauft.</p></div>
    ${FREEBIES.map(g => `<div class="group-h"><h2>${esc(g.g)}</h2></div><p class="small muted" style="margin:0">${esc(g.hint)}</p><div class="card" style="padding:4px 18px"><ul class="list">${g.items.map(row).join('')}</ul></div>`).join('')}
    <p class="disclaimer">Stand Dezember 2026. Inhalte und Bedingungen ändern sich oft, es gilt, was der Anbieter auf seiner Seite schreibt. Links ohne Provision.</p>`;
}

/* --- Babyparty --- */
const GUEST = { '': ['offen', ''], ja: ['kommt', 'ok'], nein: ['kommt nicht', 'now'] };
function viewParty() {
  const p = state.party, t = iso(today());
  const steps = [...PARTY_STEPS, ...p.custom.map(c => ({ ...c, custom: true }))];
  const when = s => {
    if (!p.date || s.d == null) return '';
    const day = addDays(p.date, -s.d);
    return `<div class="meta"><span class="pill ${!p.done[s.id] && day <= t ? 'now' : ''}">${s.d < 0 ? 'nach der Party' : day <= t ? 'am besten jetzt' : `bis ${fmtShort(day)}`}</span></div>`;
  };
  const step = s => `<li class="item ${p.done[s.id] ? 'done' : ''}"><input class="check" type="checkbox" ${p.done[s.id] ? 'checked' : ''} data-act="toggleParty" data-id="${s.id}" aria-label="${esc(s.t)}"><div class="body"><div class="title">${esc(s.t)}</div>${when(s)}</div>
    ${s.custom ? `<button class="iconbtn" data-act="delParty" data-id="${s.id}" aria-label="Löschen">${icon('trash')}</button>` : ''}</li>`;
  const yes = p.guests.filter(g => g.s === 'ja').length;
  return `${top('Babyparty')}
    <p class="muted">Eine gute Zeit ist etwa zwei Monate vor dem Termin, bei euch um den <b>${fmt(addDays(state.setup.et, -60))}</b>. Dann ist der Bauch schön rund und Feiern noch nicht zu anstrengend.</p>
    <div class="card tint"><div style="display:flex;gap:10px;align-items:center;justify-content:space-between"><div><p class="eyebrow" style="margin:0">Termin</p><b>${p.date ? fmtLong(p.date) : 'Noch offen'}</b></div><button class="btn sm line" data-act="partyDate">${icon('cal')} ${p.date ? 'Ändern' : 'Festlegen'}</button></div></div>
    <div class="group-h"><h2>Schritt für Schritt</h2></div>
    <div class="card" style="padding:4px 18px"><ul class="list">${steps.map(step).join('')}</ul></div>
    <div class="btnrow"><button class="btn line" data-act="addParty">${icon('plus')} Eigener Punkt</button></div>
    <div class="group-h"><h2>Gäste</h2>${p.guests.length ? `<span class="count">${yes} von ${p.guests.length} kommen</span>` : ''}</div>
    ${p.guests.length ? `<div class="card" style="padding:4px 18px"><ul class="list">${p.guests.map(g => `<li class="item"><div class="body"><div class="title">${esc(g.n)}</div></div><button class="pill ${GUEST[g.s || ''][1]}" style="border:0;cursor:pointer" data-act="guest" data-id="${g.id}" aria-label="${esc(g.n)}: ${GUEST[g.s || ''][0]}, tippen zum Ändern">${GUEST[g.s || ''][0]}</button><button class="iconbtn" data-act="delGuest" data-id="${g.id}" aria-label="Löschen">${icon('trash')}</button></li>`).join('')}</ul></div>` : '<p class="small muted" style="margin:0">Noch niemand auf der Liste.</p>'}
    <div class="btnrow"><button class="btn line" data-act="addGuest">${icon('plus')} Gast hinzufügen</button></div>
    <div class="group-h"><h2>Ideen</h2></div>
    ${PARTY_IDEAS.map(([a, b]) => `<details class="acc"><summary><span class="grow">${esc(a)}</span>${icon('next', 'chev')}</summary><div class="inner"><p style="margin:0">${esc(b)}</p></div></details>`).join('')}
    <div class="card sage"><p><b>Buffet für alle.</b> ${esc(PARTY_FOOD)}</p><p><a href="#/essen">Einzelne Lebensmittel nachschlagen ›</a></p></div>`;
}

/* --- Mythen & Sorgen --- */
const VERDICT = { mythos: ['Mythos', 'now'], teils: ['Teils wahr', 'soon'], stimmt: ['Stimmt', 'ok'] };
function srcLinks(keys) {
  const l = (keys || []).map(k => WEEK_MORE_SOURCES[k]).filter(Boolean);
  return l.length ? `<p class="small muted" style="margin:6px 0 0">Quelle: ${l.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</p>` : '';
}
function wissenResults() {
  const q = norm(ui.wissenQ || '');
  if (ui.wissenTab === 'sorgen') {
    const list = WORRIES.filter(w => !q || norm([w.t, w.what, w.often, w.check, w.help, w.calm].join(' ')).includes(q));
    if (!list.length) return `<p class="muted" style="text-align:center;margin:24px 0">Dazu haben wir noch nichts. Notiert es euch für die nächste Vorsorge.</p>${searchAll(ui.wissenQ)}`;
    const row = (l, t) => t ? `<p class="small" style="margin:10px 0 0"><b>${l}</b><br>${esc(t)}</p>` : '';
    return list.map(w => `<details class="acc"><summary><span class="grow">${esc(w.t)}</span>${icon('next', 'chev')}</summary><div class="inner">
      ${w.calm ? `<p class="small" style="background:var(--sage-soft);color:var(--sage-ink);padding:8px 12px;border-radius:12px;margin:0"><b>Beruhigung:</b> ${esc(w.calm)}</p>` : ''}
      ${row('Was ist das?', w.what)}${row('Wie häufig?', w.often)}${row('Wie wird es erkannt?', w.check)}${row('Was hilft?', w.help)}${srcLinks(w.src)}${/^Fehlgeburt|Windei/.test(w.t) && !born() ? `<p class="small" style="margin:12px 0 0">Ist es euch passiert? <button class="linkbtn" data-act="quiet">${LOSS_ENTRY.link}</button></p>` : ''}</div></details>`).join('');
  }
  const list = MYTHS.filter(m => !q || norm(m.q + ' ' + m.a).includes(q));
  if (!list.length) return `<p class="muted" style="text-align:center;margin:24px 0">Diesen Spruch kennen wir noch nicht. Ab damit ins Bingo.</p>${searchAll(ui.wissenQ)}`;
  return list.map(m => { const [l, c] = VERDICT[m.v]; return `<details class="acc"><summary><span class="grow">„${esc(m.q)}“</span><span class="pill ${c}">${l}</span></summary><div class="inner"><p class="small" style="margin:0">${esc(m.a)}</p>${srcLinks(m.src)}</div></details>`; }).join('');
}
function viewWissen(tab) {
  ui.wissenTab = tab === 'sorgen' ? 'sorgen' : 'mythen';
  const t = ui.wissenTab;
  return `${top('Mythen & Sorgen')}
    <p class="muted">Gut gemeinte Ratschläge im Faktencheck und bekannte Sorgen, ruhig erklärt. Das meiste davon ist selten oder gut behandelbar.</p>
    <div class="seg" role="tablist"><button role="tab" aria-selected="${t === 'mythen'}" data-act="wissenTab" data-tab="mythen">Mythen · ${MYTHS.length}</button><button role="tab" aria-selected="${t === 'sorgen'}" data-act="wissenTab" data-tab="sorgen">Sorgen erklärt · ${WORRIES.length}</button></div>
    <div class="search" style="margin:12px 0">${icon('search')}<input type="search" id="wq" placeholder="${t === 'sorgen' ? 'z. B. Diabetes, Kaiserschnitt' : 'z. B. Kaffee, Katze, Fliegen'}" value="${esc(ui.wissenQ || '')}" aria-label="Suchen" autocomplete="off" enterkeyhint="search"><button class="sclear" data-act="clearSearch" aria-label="Suche leeren" ${ui.wissenQ ? '' : 'hidden'}>${icon('x')}</button></div>
    <div id="wres">${wissenResults()}</div>
    <div class="card rose" style="margin-top:18px"><p style="margin:0"><b>Eure Sorge ist nicht dabei?</b> Schreibt sie auf die Fragenliste für die nächste Vorsorge. Bei akuten Beschwerden lieber einmal zu oft anrufen.</p>
      <div class="btnrow"><a class="btn line" href="#/planen/fragen">${icon('q')} Zur Fragenliste</a></div></div>
    <p class="disclaimer">Jede Mythen-Antwort und jede Sorge ist belegt, die Quelle steht beim Eintrag. Allgemeine Information, keine Diagnose.</p>`;
}

function viewBag() {
  const all = bagGroups(BAG, state.twins);
  if (state.bag.custom.length) all.push({ title: 'Eigene', items: state.bag.custom.map(c => ({ id: c.id, t: c.t, custom: true })) });
  const total = all.reduce((s, g) => s + g.items.length, 0), done = all.reduce((s, g) => s + g.items.filter(i => state.bag.done[i.id]).length, 0);
  return `${top('Kliniktasche')}
    <p class="muted">${done} von ${total} eingepackt. Ab etwa SSW ${state.twins ? 30 : 34} griffbereit, aber kein Stress.</p>
    <div style="height:8px;background:var(--surface-2);border-radius:8px;overflow:hidden;margin:8px 0 4px"><div style="height:100%;width:${total ? done / total * 100 : 0}%;background:var(--sage);border-radius:8px"></div></div>
    ${all.map(g => `<div class="group-h"><h2>${esc(g.title)}</h2></div><div class="card"><ul class="list">${g.items.map(i => `<li class="item ${state.bag.done[i.id] ? 'done' : ''}">
      <input class="check" type="checkbox" ${state.bag.done[i.id] ? 'checked' : ''} data-act="toggleBag" data-id="${esc(i.id)}" aria-label="${esc(i.t)}"><div class="body"><div class="title">${esc(i.t)}</div></div>
      ${i.custom ? `<button class="iconbtn" data-act="delBag" data-id="${i.id}" aria-label="Löschen">${icon('trash')}</button>` : ''}</li>`).join('')}</ul></div>`).join('')}
    <div class="btnrow"><button class="btn line" data-act="addBag">${icon('plus')} Eigenes hinzufügen</button>${done ? `<button class="btn ghost" data-act="resetBag">Zurücksetzen</button>` : ''}</div>`;
}

/* --- Erinnerungen --- */
const sswOf = d => { const old = state.past.find(p => p.id === pregOf(state, d)); if (old) return weekAt(old, d) || 'früher'; if (state.birth?.date && d >= state.birth.date) return `Woche ${babyAge(state.birth.date, d).week} mit Baby`; if (state.ended && d > state.ended.date) return ''; const x = 280 - daysBetween(d, state.setup.et); return x < 0 ? 'vor SSW 0' : `SSW ${Math.floor(x / 7)}+${x % 7}`; };
const curPhotos = () => photos.filter(p => !pregOf(state, p.d));   // ältere liegen unter „Frühere Schwangerschaften“
const allFirsts = () => born() ? [...BABY_FIRSTS, ...FIRSTS] : FIRSTS;
const firstTitle = k => [...BABY_FIRSTS, ...FIRSTS].flatMap(g => g.items).find(([key]) => key === k)?.[1] || state.moments.customFirsts.find(c => c.id === k)?.t || '';
function viewMoments(tab) {
  const tabs = [['erste', 'Erste Male'], ['briefe', 'Briefe'], ['fotos', 'Bauch'], ['buch', 'Buch']].filter(([k]) => (k !== 'briefe' || FEATURES.letters) && (k !== 'buch' || FEATURES.book));
  const t = tabs.some(([k]) => k === tab) ? tab : 'erste';
  const m = state.moments, ph = phase(), ask = ph === 'preg' || ph === 'late';   // Fotos und Briefe nur in der Schwangerschaft anregen
  const nFirst = Object.keys(m.firsts).length, photos = curPhotos();
  const seg = `<div class="seg no-print" role="tablist">${tabs.map(([k, l]) => `<button role="tab" aria-selected="${t === k}" data-act="momTab" data-tab="${k}">${l}</button>`).join('')}</div>`;
  let body = '';
  if (t === 'erste') {
    const row = (k, title, custom) => { const f = m.firsts[k]; return `<li><button class="first ${f ? 'on' : ''}" data-act="first" data-id="${esc(k)}"><span class="dotc">${f ? icon('check') : ''}</span><span class="body"><span class="title">${esc(title)}</span>${f ? `<span class="meta">${[fmtLong(f.d), sswOf(f.d)].filter(Boolean).join(' · ')}${f.note ? ` · ${esc(f.note)}` : ''}</span>` : ''}</span></button></li>`; };
    const groups = [...allFirsts().map(g => ({ g: g.g, items: g.items.filter(([k]) => ph !== 'ended' || m.firsts[k]) })).filter(g => g.items.length)];
    if (m.customFirsts.length) groups.push({ g: 'Eure eigenen', items: m.customFirsts.map(c => [c.id, c.t, true]) });
    body = `<p class="muted">${ph === 'ended' ? (nFirst ? 'Alles, was ihr festgehalten habt.' : 'Hier ist nichts festgehalten.') : nFirst ? `${nFirst} Momente festgehalten.` : 'Tippt einen Moment an, wenn er passiert ist. Datum und ein Satz dazu reichen.'}</p>
      ${groups.map(g => `<div class="group-h"><h2>${esc(g.g)}</h2></div><div class="card" style="padding:4px 18px"><ul class="list">${g.items.map(([k, ti, c]) => row(k, ti, c)).join('')}</ul></div>`).join('')}
      <div class="btnrow"><button class="btn line" data-act="addFirst">${icon('plus')} Eigenen Moment hinzufügen</button></div>${freeLeft('firsts', nFirst)}`;
  } else if (t === 'briefe') {
    const list = [...m.letters].sort((a, b) => b.d.localeCompare(a.d));
    const w = preg().w;
    const mine = list.some(l => l.w === w);
    body = `${!ask ? '' : `<div class="card tint"><p class="eyebrow">SSW ${w}</p><p style="margin:0 0 12px">${mine ? 'Diese Woche habt ihr schon geschrieben. Noch ein Satz geht immer.' : 'Ein Satz an euer Baby diese Woche? Was ihr gerade fühlt, was passiert ist, was ihr euch wünscht.'}</p>
      <button class="btn" data-act="addLetter">${icon('edit')} Brief schreiben</button></div>`}
      ${list.length ? list.map(l => `<button class="card letter" data-act="editLetter" data-id="${l.id}"><p class="eyebrow">SSW ${l.w} · von ${esc(who(l.by))} · ${fmtShort(l.d)}</p><p class="lt">${esc(l.t)}</p></button>`).join('') : `<div class="empty"><div class="big">💌</div><p>${ask ? 'Noch keine Briefe. Der erste ist der schönste.' : 'Keine Briefe.'}</p></div>`}`;
  } else if (t === 'fotos') {
    const w = preg().w, has = photos.some(p => p.d >= addDays(iso(today()), -6));
    body = `${!ask ? '' : `<div class="card tint"><p class="eyebrow">SSW ${w}</p><p style="margin:0 0 12px">${has ? 'Diese Woche gibt es schon ein Bauchfoto.' : photos.length ? 'Zeit für das Bauchfoto dieser Woche? Das letzte liegt halbtransparent über dem Kamerabild, so trefft ihr Haltung und Ausschnitt wieder.' : 'Jede Woche ein Foto, immer gleich: gleicher Ort, gleiche Haltung, gleiches Licht. Ab dem zweiten Foto hilft die Überblendung.'}</p>
      <div class="btnrow"><button class="btn" data-act="camera">${icon('camera')} Foto aufnehmen</button>${can('photos', photos.length) ? `<label class="btn ghost" style="cursor:pointer">${icon('upload')} Aus Mediathek<input type="file" accept="image/*" multiple data-act="photoFile" class="sr"></label>` : `<button class="btn ghost" data-act="plus" data-f="photos">${icon('upload')} Aus Mediathek</button>`}</div>${freeLeft('photos', photos.length)}</div>`}
      ${photos.length ? `<div class="pgrid">${photos.map(p => `<button class="ph" data-act="photo" data-id="${p.id}"><img src="${photoUrl(p)}" alt="Bauchfoto ${sswOf(p.d)}" loading="lazy"><span>${sswOf(p.d).replace(/\+\d+$/, '')}<small>${fmtShort(p.d)}</small></span></button>`).join('')}</div>
      <p class="tiny muted">Die Fotos liegen nur in Preggo auf diesem Handy. Mit „In Fotos sichern“ landen sie zusätzlich in eurer Mediathek.</p>`
      : `<div class="empty"><div class="big">🤰</div><p>${ask ? 'Noch keine Bauchfotos.' : 'Keine Bauchfotos.'}</p></div>`}`;
  } else {
    const items = [
      ...Object.entries(m.firsts).map(([k, f]) => ({ d: f.d, kind: 'first', t: firstTitle(k), note: f.note })),
      ...m.letters.map(l => ({ d: l.d, kind: 'letter', t: l.t, by: l.by })),
      ...photos.map(p => ({ d: p.d, kind: 'photo', t: photoUrl(p) }))
    ].filter(i => i.t).sort((a, b) => a.d.localeCompare(b.d));
    const names = [state.people.sie, state.people.partner].filter(Boolean).join(' & ');
    body = `<div class="book">
      <div class="bookcover"><p class="eyebrow">Unser Erinnerungsbuch</p><h2>Auf dem Weg zu dir</h2>${names ? `<p class="muted">${esc(names)}</p>` : ''}<p class="small muted">Errechneter Termin ${fmtLong(state.setup.et)}</p></div>
      ${items.length ? `<ol class="timeline">${items.map(i => `<li class="tl-${i.kind}"><span class="when">${fmtLong(i.d)} · ${sswOf(i.d)}</span>${i.kind === 'photo' ? `<img class="tl-img" src="${i.t}" alt="Bauchfoto">` : i.kind === 'first' ? `<b>${esc(i.t)}</b>${i.note ? `<p>${esc(i.note)}</p>` : ''}` : `<p class="lt">„${esc(i.t)}“</p><span class="small muted">von ${esc(who(i.by))}</span>`}</li>`).join('')}</ol>`
        : `<div class="empty"><div class="big">📖</div><p>Das Buch füllt sich mit euren ersten Malen, Briefen und Bauchfotos.</p></div>`}
      </div>
      ${items.length ? `<div class="btnrow no-print"><button class="btn" data-act="printBook">${icon('download')} Als PDF sichern oder drucken${hasPlus() ? '' : ' (Plus)'}</button></div>` : ''}`;
  }
  return `${top('Erinnerungen')}${seg}${body}`;
}
function firstSheet(k) {
  const f = state.moments.firsts[k];
  const custom = state.moments.customFirsts.find(c => c.id === k);
  sheet({ title: firstTitle(k), submit: f ? 'Speichern' : 'Festhalten', fields: [
      { name: 'd', label: 'Wann?', type: 'date', value: f?.d || iso(today()) },
      { name: 'note', label: 'Ein Satz dazu (optional)', type: 'textarea', value: f?.note || '', placeholder: 'z. B. Beim Frühstück, wir mussten beide lachen.' }],
    onSubmit: d => { state.moments.firsts[k] = { d: d.d || iso(today()), note: d.note }; save(); route(); toast('Festgehalten 💛'); },
    onDelete: f || custom ? () => { const old = f; delete state.moments.firsts[k]; if (custom && !f) state.moments.customFirsts = state.moments.customFirsts.filter(c => c.id !== k); save(); route(); toast(f ? 'Entfernt' : 'Gelöscht', () => { if (old) state.moments.firsts[k] = old; else state.moments.customFirsts.push(custom); save(); route(); }); } : null });
}
function letterSheet(l) {
  const isNew = !l;
  sheet({ title: isNew ? `Brief in SSW ${preg().w}` : `Brief aus SSW ${l.w}`, submit: isNew ? 'Speichern' : 'Ändern', fields: [
      { name: 't', label: 'Liebes Baby, …', type: 'textarea', value: l?.t || '', placeholder: 'Heute haben wir dich zum ersten Mal …' },
      { name: 'by', label: 'Von', type: 'select', value: l?.by || 'beide', options: WHO_ORDER.map(k => [k, who(k)]) }],
    onSubmit: d => { if (!d.t) return false; if (isNew) state.moments.letters.push({ id: 'l' + uid(), w: preg().w, d: iso(today()), t: d.t, by: d.by }); else Object.assign(l, { t: d.t, by: d.by }); save(); route(); },
    onDelete: isNew ? null : () => { const i = state.moments.letters.indexOf(l); state.moments.letters.splice(i, 1); save(); route(); toast('Brief gelöscht', () => { state.moments.letters.splice(i, 0, l); save(); route(); }); } });
}

function photoSheet(p) {
  if (!p) return;
  sheet({ title: `Bauchfoto ${sswOf(p.d)}`, submit: 'Speichern',
    body: `<img class="ph-big" src="${photoUrl(p)}" alt=""><button type="button" class="btn block line" id="phShare" style="margin:10px 0 14px">${icon('download')} In Fotos sichern</button>`,
    fields: [{ name: 'd', label: 'Aufgenommen am', type: 'date', value: p.d }],
    onSubmit: d => { if (d.d && d.d !== p.d) putPhoto({ ...p, d: d.d }).then(route); },
    onDelete: () => delPhoto(p.id).then(() => { route(); toast('Foto gelöscht', () => putPhoto(p).then(route)); }) });
  $('#phShare').onclick = () => sharePhoto(p, `bauch-${sswOf(p.d).toLowerCase().replace(/\W+/g, '-')}`);
}

/* --- Bucket-Liste --- */
function viewBucket() {
  const b = state.bucket, open = b.filter(i => !i.done), done = b.filter(i => i.done);
  const have = new Set(b.map(i => i.t.toLowerCase()));
  const ideas = BUCKET_IDEAS.filter(t => !have.has(t.toLowerCase()));
  const w = preg().w, left = Math.max(0, 40 - w);
  const row = i => `<li class="item ${i.done ? 'done' : ''}"><input class="check" type="checkbox" ${i.done ? 'checked' : ''} data-act="toggleBucket" data-id="${i.id}" aria-label="${esc(i.t)}"><div class="body"><div class="title">${esc(i.t)}</div>${i.done ? `<div class="meta">erlebt am ${fmtShort(i.d)}</div>` : ''}</div><button class="iconbtn" data-act="delBucket" data-id="${i.id}" aria-label="Löschen">${icon('trash')}</button></li>`;
  return `${top('Bucket-Liste')}
    <p class="muted">${born() ? 'Eure Liste von vor der Geburt. Nachholen zählt auch.' : 'Was wollt ihr zu zweit noch erleben, bevor ihr zu dritt seid?'} ${left && !born() ? `Noch etwa ${left} Wochen Zeit, ganz ohne Druck.` : ''}</p>
    ${b.length ? `<div class="card" style="padding:4px 18px"><ul class="list">${open.map(row).join('')}${done.map(row).join('')}</ul></div>` : `<div class="empty"><div class="big">✨</div><p>Noch leer. Tippt unten eine Idee an oder schreibt eure eigene.</p></div>`}
    <div class="btnrow"><button class="btn" data-act="addBucket">${icon('plus')} Eigener Wunsch</button></div>${freeLeft('bucket', b.length)}
    ${ideas.length ? `<p class="eyebrow" style="margin-top:22px">Ideen zum Antippen</p><div class="chips">${ideas.map(t => `<button class="chip" data-act="bucketIdea" data-t="${esc(t)}">+ ${esc(t)}</button>`).join('')}</div>` : ''}`;
}

/* --- Gelüste --- */
function viewCravings() {
  const c = [...state.cravings].sort((a, b) => b.n - a.n || a.t.localeCompare(b.t));
  const max = c[0]?.n || 1;
  return `${top('Gelüste')}
    ${c.length ? '<p class="muted">Jeder Heißhunger zählt. Bei jedem neuen Mal +1 tippen, oben steht eure Hitliste.</p>' : ''}
    ${c.length ? `<div class="card" style="padding:4px 18px"><ul class="list">${c.map((i, n) => `<li class="item crave"><span class="rank">${n < 3 ? ['🥇', '🥈', '🥉'][n] : n + 1}</span><div class="body"><div class="title">${esc(i.t)}</div><div class="bar"><span style="width:${i.n / max * 100}%"></span></div></div><button class="cntbtn" data-act="craveMinus" data-id="${i.id}" aria-label="Eins weniger">−</button><b class="num">${i.n}</b><button class="cntbtn plus" data-act="cravePlus" data-id="${i.id}" aria-label="Noch einmal">+1</button></li>`).join('')}</ul></div>`
      : `<div class="empty frech"><div class="big">🥒</div><h2>Gurke mit Nutella?<br>Wir urteilen nicht.</h2><p>Hier landet eure Heißhunger-Hitliste. Was war das Seltsamste bisher?</p></div>`}
    <div class="btnrow"><button class="btn" data-act="addCrave">${icon('plus')} ${c.length ? 'Neues Gelüst' : 'Erstes Gelüst beichten'}</button></div>${freeLeft('cravings', c.length)}
    <p class="small muted" style="margin-top:16px">Heißhunger ist normal. Nur Lust auf Erde, Kreide oder Eis am Stück (Pica) bitte in der Praxis erwähnen, das kann auf Eisenmangel hindeuten.</p>`;
}
function addCrave(t) {
  const ex = state.cravings.find(c => c.t.toLowerCase() === t.toLowerCase());
  if (!ex && !gate('cravings', state.cravings.length)) return;
  if (ex) ex.n++; else state.cravings.push({ id: 'g' + uid(), t, n: 1 });
  save(); route();
}

/* --- Wehen-Timer --- */
const mmss = ms => { const s = Math.round(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
function viewTimer() {
  const c = state.contractions, running = c.length && !c[c.length - 1].e;
  const fin = c.filter(x => x.e);
  const hour = fin.filter(x => x.s > Date.now() - 3600e3);
  const intervals = hour.slice(1).map((x, i) => x.s - hour[i].s);
  const avgI = intervals.length ? intervals.reduce((a, b) => a + b) / intervals.length : 0;
  const avgD = hour.length ? hour.reduce((a, x) => a + (x.e - x.s), 0) / hour.length : 0;
  return `${top('Wehen-Timer')}
    <p class="muted">Tippe, wenn eine Wehe beginnt, und wieder, wenn sie vorbei ist.</p>
    <div class="timer"><button class="bigbtn ${running ? 'on' : ''}" data-act="contraction" id="cbtn">${running ? `Wehe läuft<br><span id="clive" style="font-size:30px">0:00</span>` : 'Wehe beginnt'}</button></div>
    <div class="stats"><div><b>${hour.length}</b><span>in 1 Stunde</span></div><div><b>${avgI ? mmss(avgI) : '–'}</b><span>Ø Abstand</span></div><div><b>${avgD ? mmss(avgD) : '–'}</b><span>Ø Dauer</span></div></div>
    <div class="card sun" style="margin-top:16px"><p style="margin:0;font-size:15px"><b>Faustregel vieler Kliniken beim ersten Kind:</b> Wehen etwa alle 5 Minuten, jeweils rund 1 Minute lang, über etwa eine Stunde, dann im Kreißsaal anrufen. Bei Blasensprung, Blutung oder wenn ihr unsicher seid: sofort anrufen.</p></div>
    ${fin.length ? `<div class="group-h"><h2>Verlauf</h2><span class="grow"></span><button class="linkbtn" data-act="clearContractions">Löschen</button></div>
    <div class="card"><ul class="list">${fin.slice(-12).reverse().map((x, i, arr) => `<li class="item"><div class="body"><div class="title">${new Date(x.s).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</div><div class="meta">Dauer ${mmss(x.e - x.s)}${arr[i + 1] ? ` · Abstand ${mmss(x.s - arr[i + 1].s)}` : ''}</div></div></li>`).join('')}</ul></div>` : ''}`;
}
after.wehen = () => {
  const c = state.contractions, last = c[c.length - 1];
  if (last && !last.e) ui.timerTick = setInterval(() => { const el = $('#clive'); if (el) el.textContent = mmss(Date.now() - last.s); }, 500);
};

/* --- Namen --- */
function namePool() {
  const f = state.names.filter;
  const base = f === 'm' ? NAMES.m : f === 'w' ? NAMES.w : f === 'n' ? NAMES.n : [...NAMES.w, ...NAMES.m, ...NAMES.n];
  const pool = [...new Set([...state.names.custom, ...base])];
  // stabil gemischt
  return pool.map(n => [n, [...n].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7)]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
}
// Namenspaare: aus allen Treffern, unabhängig vom Filter, damit auch Mädchen- und Jungenname zusammenpassen
function pairCard() {
  const v = state.names.votes, all = Object.keys(v.sie).filter(n => v.sie[n] && v.partner[n]);
  if (!all.includes(ui.pairFirst)) ui.pairFirst = null;
  const pairs = state.names.pairs;
  return `<div class="group-h"><h2>Namenspaare</h2><span class="count">${pairs.length}</span></div>
    <div class="card">${all.length > 1 ? `<p class="small muted" style="margin-top:0">${ui.pairFirst ? `${esc(ui.pairFirst)} und …? Tippt den zweiten Namen an.` : 'Tippt zwei Treffer an, dann werden sie ein Paar. Sagt sie auch mal laut zusammen.'}</p>
      <div class="chips">${all.map(n => `<button class="chip" aria-pressed="${n === ui.pairFirst}" data-act="pairPick" data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div>` : '<p class="muted small" style="margin:0">Sobald ihr zwei Treffer habt, könnt ihr sie hier zu Paaren zusammenstellen.</p>'}
      ${pairs.length ? `<ul class="list">${pairs.map(p => `<li class="item"><div class="body"><div class="title">${esc(p.a)} & ${esc(p.b)}</div>${p.a[0] === p.b[0] ? '<div class="meta">Gleicher Anfangsbuchstabe: hübsch, aber bei Post und Terminen leicht zu verwechseln.</div>' : ''}</div><button class="iconbtn" data-act="delPair" data-id="${esc(p.id)}" aria-label="${esc(p.a)} und ${esc(p.b)} löschen">${icon('trash')}</button></li>`).join('')}</ul>` : ''}</div>`;
}
function viewNames() {
  const turn = state.names.turn, votes = state.names.votes;
  const pool = namePool();
  const next = pool.find(n => !(n in votes[turn]));
  const swiped = Object.keys(votes[turn]).length;
  const matches = pool.filter(n => votes.sie[n] && votes.partner[n]);
  return `${top('Namen finden')}
    <p class="muted">Ihr swipet getrennt. Ein Treffer entsteht nur, wenn ihr beide Ja sagt.</p>
    <div class="seg" role="tablist" aria-label="Wer swipet?">${['sie', 'partner'].map(k => `<button role="tab" aria-selected="${turn === k}" data-act="nameTurn" data-k="${k}">${esc(who(k))}</button>`).join('')}</div>
    <div class="chips">${[['alle', 'Alle'], ['w', 'Mädchen'], ['m', 'Jungen'], ['n', 'Neutral']].map(([k, l]) => `<button class="chip" aria-pressed="${state.names.filter === k}" data-act="nameFilter" data-k="${k}">${l}</button>`).join('')}</div>
    <div class="swipe">${next ? `<div class="namecard" id="ncard" data-name="${esc(next)}"><span class="eyebrow">${esc(who(turn))} entscheidet</span><b>${esc(next)}</b></div>` : `<div class="namecard"><span class="big">✨</span><b style="font-size:26px">Alle durch!</b><span class="muted small">Fügt eigene Namen hinzu oder wechselt den Filter.</span></div>`}</div>
    ${freeLeft('names', swiped)}
    ${next ? `<div class="swipebtns"><button class="round no" data-act="vote" data-v="0" aria-label="Nein">${icon('x')}</button><button class="round yes" data-act="vote" data-v="1" aria-label="Ja">${icon('heart')}</button></div>` : ''}
    <div class="group-h"><h2>Eure Treffer</h2><span class="count">${matches.length}</span></div>
    <div class="card">${matches.length ? `<div class="chips">${matches.map(n => `<span class="chip" style="cursor:default">💛 ${esc(n)}</span>`).join('')}</div>` : '<p class="muted small" style="margin:0">Noch keine. Beide müssen swipen, auf einem Handy nacheinander oder auf zwei Handys und dann teilen.</p>'}</div>
    ${state.twins ? pairCard() : ''}
    <div class="btnrow"><button class="btn line" data-act="addName">${icon('plus')} Eigener Name</button><button class="btn ghost" data-act="resetNames">Neu starten</button></div>`;
}
after.namen = () => {
  const card = $('#ncard'); if (!card) return;
  let x0 = null, y0 = 0, dx = 0;
  // Über der Gratis-Grenze: Karte zurück in die Mitte und Plus-Infos zeigen
  const end = commit => { card.style.transition = ''; if (commit && Math.abs(dx) > 90 && gate('names', Object.keys(state.names.votes[state.names.turn]).length)) vote(dx > 0); else card.style.transform = ''; x0 = null; dx = 0; };
  card.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; card.setPointerCapture(e.pointerId); card.style.transition = 'none'; });
  card.addEventListener('pointermove', e => {
    if (x0 == null) return;
    dx = e.clientX - x0;
    // Eher senkrecht gewischt: Seite scrollen lassen, Karte nicht bewegen
    if (Math.abs(dx) < 10 && Math.abs(e.clientY - y0) > 10) { x0 = null; dx = 0; card.style.transition = ''; card.style.transform = ''; return; }
    card.style.transform = `translateX(${dx}px) rotate(${dx / 20}deg)`;
  });
  card.addEventListener('pointerup', () => end(true));
  // Übernimmt der Browser die Geste (z. B. zum Scrollen), kommt kein pointerup: Karte zurück in die Mitte statt am Rand hängen
  card.addEventListener('pointercancel', () => end(false));
  card.addEventListener('lostpointercapture', () => { if (x0 != null) end(false); });
};
function vote(yes) {
  const card = $('#ncard'); if (!card) return;
  const n = card.dataset.name, turn = state.names.turn;
  // Inline-Transform vom Ziehen würde die Ausflug-Klasse überdecken
  card.style.transition = ''; card.style.transform = '';
  card.classList.add(yes ? 'out-r' : 'out-l');
  state.names.votes[turn][n] = yes ? 1 : 0;
  const other = turn === 'sie' ? 'partner' : 'sie';
  save();
  if (yes && state.names.votes[other][n]) toast(`Treffer: ${n} 💛`);
  setTimeout(route, 220);
}

/* --- Bingo --- */
// Zwei Karten: Sprüche aus der Schwangerschaft (state.bingo) und Wochenbett (state.bingoBaby)
const bingoKey = () => (ui.bingoTab || (born() ? 'wochenbett' : 'sprueche')) === 'wochenbett' && born() ? 'bingoBaby' : 'bingo';
function bingoCard() {
  const b = state[bingoKey()];
  if (!b.cells || b.cells.length !== 24) {
    b.cells = [...(bingoKey() === 'bingoBaby' ? BABY_BINGO : BINGO), ...b.custom].sort(() => Math.random() - .5).slice(0, 24);
    b.marked = []; b.counts = {}; save();
  }
  b.counts ||= {}; b.tally ||= {};
  const c = b.cells.slice(); c.splice(12, 0, '★');
  return c;
}
function hasBingo(m) {
  const set = new Set([...m, 12]);
  const lines = [];
  for (let i = 0; i < 5; i++) { lines.push([0, 1, 2, 3, 4].map(j => i * 5 + j)); lines.push([0, 1, 2, 3, 4].map(j => j * 5 + i)); }
  lines.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);
  return lines.some(l => l.every(x => set.has(x)));
}
function viewBingo(tab) {
  if (tab) ui.bingoTab = tab;
  const wb = bingoKey() === 'bingoBaby', cells = bingoCard(), b = state[bingoKey()], cnt = b.counts;
  const top5 = Object.entries(b.tally).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).slice(0, 5);
  return `${top(wb ? 'Wochenbett-Bingo' : 'Bullshit-Bingo')}
    ${born() ? `<div class="seg" role="tablist">${[['wochenbett', 'Wochenbett'], ['sprueche', 'Schwangerschaft']].map(([k, l]) => `<button role="tab" aria-selected="${(k === 'wochenbett') === wb}" data-act="bingoTab" data-tab="${k}">${l}</button>`).join('')}</div>` : ''}
    <p class="muted">${wb ? 'Passiert? Feld antippen. Jedes weitere Mal zählt mit. Fünf in einer Reihe: Bingo, und die andere Person macht die nächste Windel.' : 'Für all die gut gemeinten Sprüche. Wer einen hört, tippt das Feld an, jedes weitere Mal zählt mit. Fünf in einer Reihe: Bingo, und ihr dürft euch etwas Schönes gönnen.'}</p>
    <div class="bingo">${cells.map((t, i) => i === 12 ? `<button class="free" disabled>Preggo</button>` : `<button aria-pressed="${(cnt[i] || 0) > 0}" data-act="bingo" data-i="${i}" aria-label="${esc(t)}, ${cnt[i] || 0} Mal ${wb ? 'passiert' : 'gehört'}">${esc(t)}${cnt[i] > 1 ? `<span class="cnt">×${cnt[i]}</span>` : ''}</button>`).join('')}</div>
    <div class="btnrow"><button class="btn line" data-act="addBingo">${icon('plus')} ${wb ? 'Eigenes Feld' : 'Eigener Spruch'}</button><button class="btn ghost" data-act="newBingo">Neue Karte${hasPlus() ? '' : ' (Plus)'}</button></div>
    ${top5.length ? `<div class="group-h"><h2>Eure Hitliste</h2></div><div class="card"><ol class="rules">${top5.map(([t, n]) => `<li><b>${esc(t)}</b> <span class="muted small">· ${n}×</span></li>`).join('')}</ol></div>` : ''}`;
}

/* --- Einstellungen --- */
const twinToggle = () => `<label class="twintoggle"><input class="check" type="checkbox" data-act="toggleTwins" ${state.twins ? 'checked' : ''}> <span>${born() ? 'Wir haben Zwillinge' : 'Wir erwarten Zwillinge'}</span></label>`;
function viewSettings() {
  const p = preg();
  return `${top('Einstellungen')}
    <div class="card"><h3>Eure Namen</h3><p class="small muted">Optional, nur für die Anzeige.${sync.acct.hid ? '' : ' Bleibt auf diesem Gerät.'}</p>
      <div class="row"><label class="f"><span>Schwangere</span><input type="text" id="n_sie" value="${esc(state.people.sie)}" placeholder="Schwangere"></label>
      <label class="f"><span>Partner:in</span><input type="text" id="n_partner" value="${esc(state.people.partner)}" placeholder="Partner:in"></label></div>
      <button class="btn sm" data-act="saveNames">Speichern</button></div>
    ${phase() === 'ended' ? `<div class="card"><h3>Preggo ist leise gestellt</h3><p class="small">Es wird nichts gezählt und an nichts erinnert.</p><button class="btn sm ghost" data-act="unquiet">Rückgängig machen</button></div>${nextCard(NEXT.quiet)}` : `
    <div class="card"><h3>Geburt</h3>${state.birth ? `<p>${state.birth.name ? `<b>${esc(state.birth.name)}</b>, g` : 'G'}eboren am <b>${fmt(state.birth.date, { day: 'numeric', month: 'long', year: 'numeric' })}</b></p>${[state.birth.weight, state.birth.length].filter(Boolean).length ? `<p class="small muted">${[state.birth.weight, state.birth.length].filter(Boolean).map(esc).join(' · ')}</p>` : ''}` : `<p class="small">${state.twins ? 'Sind eure Babys da?' : 'Ist euer Baby da?'} Dann rechnen alle Fristen ab dem echten Geburtstag, und Preggo zeigt die ersten zwölf Wochen mit Baby. Was ihr eingetragen habt, bleibt.</p>`}
      <button class="btn sm ${state.birth ? 'ghost' : ''}" data-act="birth">${state.birth ? 'Ändern' : 'Geburt eintragen'}</button></div>
    <div class="card"><h3>${state.birth ? 'Euer Baby ist gestorben' : LOSS_ENTRY.title}</h3><p class="small">${state.birth ? 'Preggo hört dann auf zu zählen und zeigt keine Aufgaben und keine Wochen mehr.' : esc(LOSS_ENTRY.text)}</p><button class="btn sm ghost" data-act="quiet">${state.birth ? 'Preggo leise stellen' : 'Eintragen'}</button></div>
    ${born() ? nextCard(NEXT.text) : ''}
    <div class="card"><h3>Geburtstermin</h3><p>ET: <b>${fmt(p.et, { day: 'numeric', month: 'long', year: 'numeric' })}</b> ${phase() === 'preg' ? ` · heute SSW ${p.w}+${p.d}` : ''}</p><a class="btn sm ghost" href="#/setup">Termin ändern</a></div>
    <div class="card"><h3>Zwillinge</h3>${twinToggle()}<p class="small muted" style="margin-bottom:0">Passt Wochenseiten, Vorsorge, Fristen, Kliniktasche und Namen an. Ihr könnt jederzeit zurückschalten, eure Einträge bleiben erhalten.</p></div>
    <div class="card"><h3>Preggo Plus</h3><p class="small">${hasPlus() ? `Ihr habt Plus${plusSource() === 'monthly' ? ' im Monatsabo' : plusUntil() && plusUntil() !== 'infinity' ? ` bis ${fmtYear(plusUntil())}` : ''}. Gilt für euren ganzen Haushalt.` : 'Für euch beide zusammen: mehr Namen, Bauchfotos, Vorblättern und alles ohne Grenze. Einmal für die ganze Schwangerschaft oder monatlich. Plus-Codes löst du hier ein.'}</p>
      <button class="btn sm ghost" data-act="plus">${hasPlus() ? 'Details' : 'Plus ansehen oder Code einlösen'}</button></div>`}
    ${sync.acct.admin ? `<div class="card"><h3>Admin</h3><label class="twintoggle"><input class="check" type="checkbox" data-act="togglePlusOverride" ${hasPlus() ? 'checked' : ''}> <span>Plus-Modus</span></label>
      <p class="small muted">Nur für dich sichtbar. Schaltet Plus auf diesem Gerät an oder aus, damit du beide Varianten testen kannst. Käufe und Codes bleiben, wie sie sind.</p>
      ${plusOverride() ? '<button class="btn sm ghost" data-act="plusOverrideReset">Echten Stand zeigen</button>' : ''}</div>` : ''}
    ${state.past.length ? chevCard('#/frueher', 'book', 'Frühere Schwangerschaften', state.past.map(pastTitle).join(', ')) : ''}
    ${accountCard()}
    ${sync.acct.hid ? `<div class="card"><h3>Sicherung als Datei</h3><p class="small">Alles inklusive Bauchfotos als eine Datei, zum Aufbewahren. Ein Import wird mit eurem gemeinsamen Stand zusammengeführt.</p>` : `<div class="card"><h3>Mit Partner:in teilen</h3>
      <p class="small">Preggo speichert alles nur auf diesem Gerät. Um euren Stand zu teilen, exportiert eine Datei und schickt sie euch, zum Beispiel per AirDrop oder Messenger. Auf dem anderen Handy importieren und „Zusammenführen“ wählen, dann kommen eure Aufgaben, Termine, Fragen, Kontakte, Namen-Stimmen und Bauchfotos zusammen. Mit vielen Fotos wird die Datei ein paar MB groß.</p>`}
      <div class="btnrow"><button class="btn" data-act="exportData">${icon('share')} Exportieren</button><label class="btn ghost" style="cursor:pointer">${icon('upload')} Importieren<input type="file" accept=".json,application/json" data-act="importData" class="sr"></label></div></div>
    <div class="card"><h3>Datenschutz</h3><p class="small">${sync.acct.hid ? 'Eure Daten und Fotos liegen in eurem eigenen Supabase-Projekt in Frankfurt und sind nur für eure beiden Konten lesbar. Keine Analyse-Tools, keine Werbung.' : 'Ohne Konto bleibt alles auf diesem Gerät. Keine Analyse-Tools, keine Werbung. Die App lädt nichts von Dritten nach. Löscht ihr die App oder die Browserdaten, sind auch die Daten weg, also ab und zu exportieren.'}</p>
      <div class="btnrow"><a class="btn sm ghost" href="#/export">Als PDF exportieren</a></div>
      <button class="btn sm danger" data-act="resetAll">Alle Daten löschen</button></div>
    <p class="disclaimer">Preggo informiert, ersetzt aber keine Hebamme oder Ärztin. Inhalte sind Entwürfe nach öffentlichen Quellen, Stand Dezember 2026.</p>`;
}

/* ================= Export als PDF ================= */
// Auswahl gilt, bis man die Seite verlässt. Layout und Bereiche: export-doc.js, dieselbe Datei wie in der nativen App.
function exportCtx() {
  const p = taskPos(), groups = { now: [], soon: [], later: [], done: [], old: [] }; // old: abgelaufen, bleibt draußen
  allTasks().map(t => [t, taskStatus(t, p)]).sort((a, b) => taskUntil(a[0]) - taskUntil(b[0]))
    .forEach(([t, st]) => groups[st.g].push({ t: t.t, who: who(state.tasks.who[t.id] || t.who || 'beide'), label: st.label }));
  return { s: state, today: iso(today()), photos: curPhotos().map(x => ({ id: x.id, d: x.d, src: photoUrl(x) })), tasks: groups, loss: state.ended && !state.birth ? lossReport(state) : null,
    bag: bagGroups(BAG, state.twins), apptCat, FIRSTS, BABY_FIRSTS, CONTACT_ROLES, PARTY_STEPS, FREEBIES };
}
// Frühere Schwangerschaft: derselbe Export mit dem abgelegten Stand. Vorgegebene Aufgaben sind dort nicht mehr sinnvoll.
function exportPast(p) {
  const s = pastState(state, p), own = done => s.tasks.custom.filter(t => !!s.tasks.done[t.id] === done).map(t => ({ t: t.t, who: who(s.tasks.who[t.id] || t.who), label: '' }));
  return { ...exportCtx(), s, photos: photos.filter(x => pregOf(state, x.d) === p.id).map(x => ({ id: x.id, d: x.d, src: photoUrl(x) })), tasks: { now: own(false), soon: [], later: [], done: own(true) },
    loss: s.ended && !s.birth ? lossReport(s) : null, bag: bagGroups(BAG, s.twins) };
}
const expCtx = () => { const id = location.hash.split('/')[2], p = state.past.find(x => x.id === id); return p ? exportPast(p) : exportCtx(); };
function viewExport(arg) {
  const c = expCtx(), old = state.past.some(p => p.id === arg), all = exportSections(c), show = all.filter(x => x.n || x.always && !old), empty = old ? [] : all.filter(x => !x.n && !x.always);
  if (ui.expFor !== (arg || '')) { ui.exp = null; ui.expFor = arg || ''; }
  ui.exp ||= presetPicks(c, arg === 'termin' && presetPicks(c, 'termin').length ? 'termin' : 'alles');
  const same = k => { const a = presetPicks(c, k); return a.length === ui.exp.length && a.every(x => ui.exp.includes(x)); };
  const cur = PRESETS.find(([k]) => same(k))?.[0];
  return `${top('Als PDF', old ? '#/frueher' : arg === 'termin' ? '#/verlust' : '#/mehr')}
    <p class="muted">Ein ordentliches Dokument mit euren Einträgen, zum Ausdrucken, Mitnehmen oder Aufheben. Was hineinkommt, entscheidet ihr.</p>
    <div class="chips">${PRESETS.filter(([k]) => presetPicks(c, k).length).map(([k, l]) => `<button class="chip" aria-pressed="${cur === k}" data-act="expPreset" data-k="${k}">${l}</button>`).join('')}</div>
    <div class="card" style="padding:4px 18px"><ul class="list">${show.map(x => `<li class="item"><input class="check" type="checkbox" id="x_${x.id}" ${ui.exp.includes(x.id) ? 'checked' : ''} data-act="expPick" data-id="${x.id}"><label class="body" for="x_${x.id}" style="cursor:pointer"><div class="title">${esc(x.title)}</div><div class="meta">${esc(x.sub)}</div></label></li>`).join('')}</ul></div>
    ${empty.length ? `<p class="small muted">Noch ohne Einträge: ${empty.map(x => esc(x.title)).join(', ')}.</p>` : ''}
    <button class="btn block" data-act="printExport" ${ui.exp.length ? '' : 'disabled'}>${icon('download')} PDF erstellen</button>
    <p class="tiny muted" style="margin-top:10px">Es öffnet sich der Druckdialog. Am Computer wählt ihr dort „Als PDF sichern“, auf dem Handy teilt oder sichert ihr die Vorschau. Das Dokument entsteht auf diesem Gerät und wird nirgends hochgeladen.</p>`;
}
// Das Dokument steckt in einem Shadow Root, damit die Styles der App nicht hineinwirken. Es bleibt bis zum nächsten
// Antippen stehen, weil iOS „afterprint“ meldet, bevor die Vorschau fertig ist.
async function printExport() {
  const c = expCtx(), x = buildExport(c, ui.exp), title = document.title;
  $('#print')?.remove();
  const el = document.createElement('div'), page = document.createElement('style');
  el.id = 'print'; page.textContent = x.page;
  const root = el.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>${x.css}</style>${x.body}`;
  el.prepend(page); document.body.append(el);
  document.body.classList.add('printing');
  await Promise.all([...root.querySelectorAll('img')].map(i => i.decode().catch(() => {})));
  await Promise.all(['600 20px Fraunces', '400 14px Nunito', '700 14px Nunito', '800 14px Nunito'].map(f => document.fonts.load(f))).catch(() => {});
  const done = () => { el.remove(); document.body.classList.remove('printing'); document.title = title; removeEventListener('pointerdown', done, true); removeEventListener('hashchange', done); };
  addEventListener('pointerdown', done, true); addEventListener('hashchange', done);
  document.title = exportName(c); // wird zum Dateinamen
  window.print();
}

/* ================= ICS ================= */
function ics() {
  const pos = taskPos();
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const escI = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  const day = d => d.replace(/-/g, '');
  const ev = [];
  const add = (id, summary, date, time, desc = '', loc = '') => {
    const lines = ['BEGIN:VEVENT', `UID:${id}@preggo`, `DTSTAMP:${stamp}`];
    if (time) { const [h, m] = time.split(':'); lines.push(`DTSTART:${day(date)}T${h}${m}00`, `DURATION:PT1H`); }
    else lines.push(`DTSTART;VALUE=DATE:${day(date)}`, `DTEND;VALUE=DATE:${day(addDays(date, 1))}`);
    lines.push(`SUMMARY:${escI(summary)}`);
    if (desc) lines.push(`DESCRIPTION:${escI(desc)}`);
    if (loc) lines.push(`LOCATION:${escI(loc)}`);
    lines.push('END:VEVENT'); ev.push(lines.join('\r\n'));
  };
  state.appts.forEach(a => add(a.id, a.title, a.date, a.time, a.note, a.place));
  fixedDates().forEach(m => add(m.id, m.t + (m.to ? ` (bis ${fmtShort(m.to)})` : ''), m.date, '', 'Preggo-Meilenstein'));
  allTasks().filter(t => !state.tasks.done[t.id] && t.until && (born() || !t.after) && taskStatus(t, pos).g !== 'old' && taskDate(t.until) >= iso(today()))
    .forEach(t => add('task-' + t.id, 'Spätestens: ' + t.t, taskDate(t.until), '', (t.why || '') + ' (Zuständig: ' + who(state.tasks.who[t.id] || t.who) + ')'));
  state.tasks.custom.filter(t => !state.tasks.done[t.id] && t.due && t.due >= iso(today()))
    .forEach(t => add('task-' + t.id, 'Spätestens: ' + t.t, t.due, '', 'Eigenes To-do (Zuständig: ' + who(state.tasks.who[t.id] || t.who) + ')'));
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Preggo//DE', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Preggo', ...ev, 'END:VCALENDAR'].join('\r\n');
}

/* ================= Events ================= */
// Eigenes To-do anlegen oder ändern, mit optionalem Datum
function customTaskSheet(old) {
  const w = old ? state.tasks.who[old.id] || old.who || 'beide' : 'beide';
  sheet({ title: old ? 'To-do ändern' : 'Eigenes To-do', submit: old ? 'Speichern' : 'Hinzufügen',
    fields: [{ name: 't', label: 'Was ist zu tun?', required: true, value: old?.t },
      { name: 'due', label: 'Bis wann?', type: 'date', value: old?.due, hint: 'Optional. Danach sortiert Preggo das To-do unter Jetzt, Bald oder Später ein.' },
      { name: 'who', label: 'Wer kümmert sich?', type: 'select', value: w, options: WHO_ORDER.map(k => [k, who(k)]) }],
    onDelete: old ? () => { const i = state.tasks.custom.findIndex(t => t.id === old.id); state.tasks.custom.splice(i, 1); save(); route(); toast('Gelöscht', () => { state.tasks.custom.splice(i, 0, old); save(); route(); }); } : null,
    onSubmit: d => {
      if (!d.t) return false;
      const t = { id: old?.id || 'c' + uid(), t: d.t, who: d.who };
      if (d.due) t.due = d.due;
      if (old) { state.tasks.custom = state.tasks.custom.map(x => x.id === old.id ? t : x); delete state.tasks.who[old.id]; }
      else state.tasks.custom.push(t);
      save(); route();
    } });
}
// Geburt eintragen oder ändern. Preggo schaltet nie von selbst um.
function birthSheet() {
  const b = state.birth, z = state.twins;
  sheet({ title: b ? 'Angaben zur Geburt' : z ? 'Eure Babys sind da' : 'Baby ist da', submit: b ? 'Speichern' : 'Eintragen', deleteLabel: 'Eintrag entfernen',
    body: b ? '' : '<p class="small" style="margin-top:0">Ab jetzt zählt der echte Geburtstag. Alles, was ihr in der Schwangerschaft eingetragen habt, bleibt da.</p>',
    fields: [{ name: 'date', label: 'Geboren am', type: 'date', required: true, value: b?.date || iso(today()) },
      { name: 'name', label: z ? 'Namen (optional)' : 'Name (optional)', value: b?.name },
      { name: 'weight', label: 'Gewicht (optional)', value: b?.weight, placeholder: z ? 'z. B. 2400 g und 2550 g' : 'z. B. 3400 g' },
      { name: 'length', label: 'Länge (optional)', value: b?.length, placeholder: z ? 'z. B. 46 cm und 47 cm' : 'z. B. 51 cm' }],
    onSubmit: d => {
      if (!d.date || d.date > iso(today()) || daysBetween(d.date, state.setup.et) > 140 || daysBetween(state.setup.et, d.date) > 60) { toast('Das Datum passt nicht zum errechneten Termin, bitte prüfen'); return false; }
      state.birth = Object.fromEntries(Object.entries(d).filter(([, v]) => v)); save();
      if (b) { route(); toast('Gespeichert'); } else { go('#/heute'); scrollTo(0, 0); toast('Willkommen auf der Welt! 💛'); }
    },
    onDelete: b ? () => { state.birth = null; save(); route(); toast('Eintrag entfernt', () => { state.birth = b; save(); route(); }); } : null });
}
function quietSheet() {
  sheet({ title: state.birth ? 'Preggo leise stellen' : LOSS_ENTRY.title, submit: state.birth ? 'Leise stellen' : 'Eintragen',
    body: `<p style="margin-top:0">${state.birth ? 'Ist euer Baby gestorben, hört Preggo auf zu zählen und zeigt keine Aufgaben und keine Wochen mehr.' : esc(LOSS_ENTRY.text)}</p>${state.birth ? '' : `<p>${esc(LOSS_ENTRY.after)}</p>`}<p>${esc(LOSS_ENTRY.safe)}${sync.acct.hid ? ' Es gilt für beide Handys.' : ''}</p>`,
    onSubmit: () => { state.ended = { date: iso(today()) }; save(); go('#/heute'); scrollTo(0, 0); } });
}
function cycleWho(id) {
  const t = allTasks().find(x => x.id === id);
  const cur = state.tasks.who[id] || t?.who || 'beide';
  state.tasks.who[id] = WHO_ORDER[(WHO_ORDER.indexOf(cur) + 1) % 3];
  save(); route();
}
// Kategorien wie bei den Fragen. Ein Termin zeigt die offenen Fragen seiner Kategorie und die „für alle“.
const Q_CATS = ['Hebamme', 'Praxis', 'Klinik', 'Kinderarzt'];
const apptSugg = () => phase() === 'ended' ? [...(state.birth ? [] : [['Kontrolltermin', 'Praxis'], ['hCG-Kontrolle', 'Praxis']]), ['Hebamme', 'Hebamme'], ['Beratung', '']] : born() ? [['U-Untersuchung', 'Kinderarzt'], ['Impfung', 'Kinderarzt'], ['Hebamme', 'Hebamme'], ['Nachsorge', 'Praxis'], ['Rückbildung', 'Hebamme']] : [['Vorsorge', 'Praxis'], ['Ultraschall', 'Praxis'], ['Hebamme', 'Hebamme'], ['Kurs', 'Hebamme'], ['Infoabend Klinik', 'Klinik']];
// Termine von vor der Kategorie bekommen eine aus dem Titel geratene, bis man sie einmal speichert
function apptCat(a) {
  if (typeof a.for === 'string') return a.for;
  const t = a.title || '';
  if (/klinik|kreiß|kreiss|krankenhaus|geburtsanmeldung/i.test(t)) return 'Klinik';
  if (/kinderarzt|kinderärzt|\bU\d\b/i.test(t)) return 'Kinderarzt';
  if (/hebamme|kurs|geburtsvorbereitung/i.test(t)) return 'Hebamme';
  if (/kontroll|hcg|vorsorge|ultraschall|praxis|frauenarzt|frauenärzt|gyn|ctg|screening|feindiagnostik|blutabnahme/i.test(t)) return 'Praxis';
  return '';
}
function questionsFor(a) {
  const cat = apptCat(a);
  return state.questions.filter(q => !q.done && (!cat || !q.for || q.for === cat));
}
function showAppt(a) {
  if (!a) return;
  const cat = apptCat(a), qs = questionsFor(a);
  const d = sheet({
    title: a.title, submit: 'Frage hinzufügen',
    body: `<p style="margin:0">${icon('cal', '').replace('<svg', '<svg width="15" height="15"')} <b>${fmtLong(a.date)}</b>${a.time ? ', ' + esc(a.time) + ' Uhr' : ''}${a.place ? ` · ${esc(a.place)}` : ''}</p>
      ${a.note ? `<p class="small muted">${esc(a.note)}</p>` : ''}
      <p class="eyebrow" style="margin-top:16px">${cat ? `Fragen für ${esc(cat)}` : 'Eure offenen Fragen'}</p>
      ${qs.length ? `<div class="card" style="margin:6px 0 12px"><ul class="list">${qs.map(q => `<li class="item"><input class="check" type="checkbox" data-act="toggleQ" data-id="${q.id}" aria-label="Gefragt"><div class="body"><div class="title">${esc(q.text)}</div>${q.for ? '' : '<div class="meta">für alle</div>'}</div></li>`).join('')}</ul></div>
        <p class="tiny muted" style="margin-top:0">Abhaken, sobald gefragt.${cat ? ` Fragen für andere Termine stehen unter Planen, Fragen.` : ''}</p>`
      : `<p class="small muted">${cat ? `Keine offenen Fragen für ${esc(cat)}.` : 'Keine offenen Fragen.'} Fällt euch noch etwas ein, schreibt es hier dazu.</p>`}`,
    fields: [{ name: 'q', label: 'Neue Frage für diesen Termin', placeholder: phase() === 'ended' ? '' : 'z. B. Darf ich noch joggen?' }],
    onSubmit: v => { if (!v.q) return; state.questions.unshift({ id: uid(), text: v.q, for: cat, done: false }); save(); route(); setTimeout(() => showAppt(a), 0); }
  });
  const row = document.createElement('div'); row.className = 'btnrow';
  row.innerHTML = `<button type="button" class="btn line block">${icon('edit')} Termin bearbeiten</button>`;
  row.firstChild.onclick = () => { d.close(); apptSheet(a); };
  d.querySelector('form').appendChild(row);
}
function apptSheet(a = {}) {
  const isNew = !a.id;
  sheet({
    title: isNew ? 'Neuer Termin' : 'Termin bearbeiten', submit: isNew ? 'Hinzufügen' : 'Speichern',
    body: isNew ? `<div class="chips" style="margin-top:0">${apptSugg().map(([t, c]) => `<button type="button" class="chip" data-fill="${t}" data-cat="${c}">${t}</button>`).join('')}</div>` : '',
    fields: [
      { name: 'title', label: 'Was?', value: a.title, required: true, placeholder: phase() === 'ended' ? '' : 'z. B. Vorsorge bei der Praxis' },
      { name: 'for', label: 'Kategorie', hint: 'Wie bei den Fragen. Der Termin zeigt dann die passenden offenen Fragen.', type: 'select', value: isNew ? '' : apptCat(a), options: [['', 'Allgemein, alle Fragen'], ...Q_CATS.map(c => [c, c])] },
      { name: 'date', label: 'Datum', type: 'date', value: a.date || iso(today()), required: true },
      { name: 'time', label: 'Uhrzeit (optional)', type: 'time', value: a.time },
      { name: 'place', label: 'Wo? (optional)', value: a.place },
      { name: 'note', label: 'Notiz (optional)', type: 'textarea', value: a.note, placeholder: 'z. B. Mutterpass mitnehmen' }
    ],
    onSubmit: d => { if (!d.title || !d.date) return false; if (isNew) state.appts.push({ id: uid(), ...d }); else Object.assign(state.appts.find(x => x.id === a.id), d); save(); route(); toast(isNew ? 'Termin gespeichert' : 'Gespeichert'); },
    onDelete: isNew ? null : () => { const i = state.appts.findIndex(x => x.id === a.id), old = state.appts[i]; state.appts.splice(i, 1); save(); route(); toast('Termin gelöscht', () => { state.appts.splice(i, 0, old); save(); route(); }); }
  });
  $$('[data-fill]').forEach(b => b.onclick = () => { $('#f_title').value = b.dataset.fill; $('#f_for').value = b.dataset.cat; $('#f_title').focus(); });
}
function contactSheet(c = {}) {
  const isNew = !c.id;
  sheet({
    title: isNew ? 'Neuer Kontakt' : 'Kontakt bearbeiten', submit: isNew ? 'Hinzufügen' : 'Speichern',
    fields: [
      { name: 'role', label: 'Rolle', type: 'select', value: c.role || 'hebamme', options: CONTACT_ROLES },
      { name: 'name', label: 'Name', value: c.name, placeholder: 'z. B. Hebammenpraxis Sonnenschein' },
      { name: 'phone', label: 'Telefon', type: 'tel', value: c.phone },
      { name: 'email', label: 'E-Mail (optional)', type: 'email', value: c.email },
      { name: 'note', label: 'Notiz (optional)', value: c.note, placeholder: 'z. B. Sprechzeiten Mo bis Fr 8 bis 12 Uhr' }
    ],
    onSubmit: d => { if (!d.name && !d.phone) return false; if (isNew) state.contacts.push({ id: uid(), ...d }); else Object.assign(state.contacts.find(x => x.id === c.id), d); save(); route(); },
    onDelete: isNew ? null : () => { const i = state.contacts.findIndex(x => x.id === c.id), old = state.contacts[i]; state.contacts.splice(i, 1); save(); route(); toast('Kontakt gelöscht', () => { state.contacts.splice(i, 0, old); save(); route(); }); }
  });
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act, id = el.dataset.id;
  switch (act) {
    case 'plusOverrideReset': setPlusOverride(null); route(); toast('Echter Plus-Stand'); break;
    case 'saveSetup': { const r = setupEt(); if (!r) { toast('Bitte ein Datum wählen'); $('#sdate').focus(); return; } const setup = { ...r, method: ui.setupMethod }, twins = $('#s_twins').checked; if (setupNew()) replaceState(startNew(structuredClone(state), { setup, twins }, 'v' + uid(), iso(today()))); else { state.setup = setup; state.twins = twins; } state.people.sie = $('#s_sie').value.trim(); state.people.partner = $('#s_partner').value.trim(); ui.setupMethod = null; save(); go('#/heute'); scrollTo(0, 0); break; }
    case 'birth': birthSheet(); break;
    case 'quiet': quietSheet(); break;
    case 'lossFacts': lossFactsSheet(); break;
    case 'lossLog': lossEntrySheet('log', id); break;
    case 'lossHcg': lossEntrySheet('hcg', id); break;
    case 'lossAsk': { const t = el.dataset.t, i = state.questions.findIndex(q => !q.done && q.text === t); if (i >= 0) state.questions.splice(i, 1); else state.questions.push({ id: 'q' + uid(), text: t, for: el.dataset.cat, done: false }); save();
      const add = i < 0; el.classList.toggle('on', add); el.setAttribute('aria-pressed', add); el.querySelector('.dotc').innerHTML = add ? icon('check') : ''; break; }
    case 'reopen': reopenSheet(id); break;
    case 'delPast': delPastSheet(id); break;
    case 'unquiet': state.ended = null; save(); go('#/heute'); break;
    case 'normalTab': go('#/normal/' + el.dataset.tab); break;
    case 'bingoTab': go('#/bingo/' + el.dataset.tab); break;
    case 'cancelSetup': ui.setupMethod = null; history.back(); break;
    case 'cycleWho': e.preventDefault(); cycleWho(id); break;
    case 'planTab': go('#/planen/' + el.dataset.tab); break;
    case 'wissenTab': go('#/wissen/' + el.dataset.tab); break;
    case 'etInfo': { const q = preg(), m = METHODS[state.setup.method]; sheet({ title: 'Errechneter Termin', body: `<p class="bigdate">${fmtLong(q.et)} ${parse(q.et).getFullYear()}</p>
      <p class="muted small" style="margin-top:0">ET heißt errechneter Entbindungstermin, das ist der Tag 40+0.${m ? ` Berechnet aus: ${esc(m.label)}.` : ''}</p>
      <div class="card sage"><p style="margin:0">${state.twins ? `<b>Bei Zwillingen nur ein Rechenwert.</b> Mehr als die Hälfte kommt vor 37+0, bei euch also vor dem <b>${fmt(addDays(q.et, -21))}</b>. Länger als bis 37+6 wird in der Regel nicht gewartet.` : `<b>Nur ein Richtwert.</b> Nur sehr wenige Babys kommen genau am ET. Normal ist alles zwischen 37+0 und 42+0, bei euch also vom <b>${fmt(addDays(q.et, -21))}</b> bis <b>${fmt(addDays(q.et, 14))}</b>.`}</p></div>
      <p class="small">Korrigiert die Praxis den Termin nach dem Ultraschall, tragt ihr einfach den neuen ein. Alle Fristen und To-dos rechnen sich dann neu.</p>
      <a class="btn line block" href="#/setup" onclick="this.closest('dialog').close()">${icon('edit')} Termin ändern</a>` }); break; }
    case 'sswInfo': { const q = preg(); sheet({ title: 'Was heißt ' + q.w + '+' + q.d + '?', body: `<p><b>${q.w}+${q.d}</b> ist die Schreibweise aus Mutterpass und Praxis: <b>${q.w} volle Wochen und ${q.d} ${q.d === 1 ? 'Tag' : 'Tage'}</b>. Damit seid ihr in der <b>${q.w + 1}. Schwangerschaftswoche</b>, so wie man mit 30 Jahren im 31. Lebensjahr ist.</p><p>Gezählt wird ab dem ersten Tag der letzten Periode, nicht ab der Befruchtung. Die liegt meist etwa zwei Wochen später. Deshalb ist das Baby selbst rund zwei Wochen jünger, als die SSW sagt.</p><p class="small muted">Eine Schwangerschaft dauert so gezählt etwa 40 Wochen, der errechnete Termin ist 40+0.</p>` }); break; }
    case 'momTab': go('#/momente/' + el.dataset.tab); break;
    case 'plus': plusSheet(el.dataset.f); break;
    case 'first': if (state.moments.firsts[id] || gate('firsts', Object.keys(state.moments.firsts).length)) firstSheet(id); break;
    case 'addFirst': if (!gate('firsts', Object.keys(state.moments.firsts).length)) break; sheet({ title: 'Eigener Moment', submit: 'Weiter', fields: [{ name: 't', label: 'Was ist passiert?', required: true, placeholder: 'z. B. Erste Spieluhr gekauft' }], onSubmit: d => { if (!d.t) return false; const nid = 'm' + uid(); state.moments.customFirsts.push({ id: nid, t: d.t }); save(); route(); setTimeout(() => firstSheet(nid), 250); } }); break;
    case 'addLetter': if (gate('letters', state.moments.letters.length)) letterSheet(); break;
    case 'editLetter': letterSheet(state.moments.letters.find(l => l.id === id)); break;
    case 'printBook': if (gate('book', 0)) window.print(); break;
    case 'camera': if (!gate('photos', curPhotos().length)) break; openCamera({ ghost: curPhotos()[0] && photoUrl(curPhotos()[0]), label: `SSW ${preg().w}`, onDone: ok => { route(); if (!ok) toast('Kamera nicht verfügbar. Erlaubt den Zugriff oder nehmt „Aus Mediathek“.'); } }).then(ok => { if (!ok) toast('Kamera nicht verfügbar. Nehmt „Aus Mediathek“.'); }); break;
    case 'photo': photoSheet(photos.find(p => p.id === id)); break;
    case 'addBucket': if (!gate('bucket', state.bucket.length)) break; sheet({ title: 'Eigener Wunsch', submit: 'Hinzufügen', fields: [{ name: 't', label: 'Was wollt ihr noch erleben?', required: true }], onSubmit: d => { if (!d.t) return false; state.bucket.push({ id: 'k' + uid(), t: d.t, done: false }); save(); route(); } }); break;
    case 'bucketIdea': if (!gate('bucket', state.bucket.length)) break; state.bucket.push({ id: 'k' + uid(), t: el.dataset.t, done: false }); save(); route(); break;
    case 'delBucket': { const i = state.bucket.findIndex(x => x.id === id), old = state.bucket[i]; state.bucket.splice(i, 1); save(); route(); toast('Gelöscht', () => { state.bucket.splice(i, 0, old); save(); route(); }); break; }
    case 'addCrave': if (!gate('cravings', state.cravings.length)) break; sheet({ title: 'Neues Gelüst', submit: 'Hinzufügen', body: `<div class="chips">${CRAVING_IDEAS.map(t => `<button type="button" class="chip" onclick="this.closest('form').t.value=this.textContent">${esc(t)}</button>`).join('')}</div>`, fields: [{ name: 't', label: 'Worauf hattest du Lust?', required: true }], onSubmit: d => { if (!d.t) return false; addCrave(d.t); } }); break;
    case 'cravePlus': { const c = state.cravings.find(x => x.id === id); c.n++; save(); route(); break; }
    case 'craveMinus': { const i = state.cravings.findIndex(x => x.id === id), c = state.cravings[i]; if (c.n > 1) { c.n--; save(); route(); } else { state.cravings.splice(i, 1); save(); route(); toast('Entfernt', () => { state.cravings.splice(i, 0, c); save(); route(); }); } break; }
    case 'addTask': if (gate('customTasks', state.tasks.custom.length)) customTaskSheet(); break;
    case 'editCustom': customTaskSheet(state.tasks.custom.find(t => t.id === id)); break;
    case 'delCustom': { const i = state.tasks.custom.findIndex(t => t.id === id), old = state.tasks.custom[i]; state.tasks.custom.splice(i, 1); save(); route(); toast('Gelöscht', () => { state.tasks.custom.splice(i, 0, old); save(); route(); }); break; }
    case 'hideTask': state.tasks.hidden[id] = true; save(); route(); toast('Ausgeblendet', () => { delete state.tasks.hidden[id]; save(); route(); }); break;
    case 'unhideAll': state.tasks.hidden = {}; save(); route(); break;
    case 'addAppt': if (gate('appts', state.appts.length)) apptSheet(); break;
    case 'showAppt': e.preventDefault(); showAppt(state.appts.find(a => a.id === id)); break;
    case 'editAppt': apptSheet(state.appts.find(a => a.id === id)); break;
    case 'exportIcs': download('preggo-termine.ics', ics(), 'text/calendar'); toast('Kalenderdatei erstellt'); break;
    case 'weekQ': toggleWeekQ(el.dataset.w, +el.dataset.i); break;
    case 'delQ': { const i = state.questions.findIndex(q => q.id === id), old = state.questions[i]; state.questions.splice(i, 1); save(); route(); toast('Frage gelöscht', () => { state.questions.splice(i, 0, old); save(); route(); }); break; }
    case 'addContact': contactSheet(); break;
    case 'editContact': contactSheet(state.contacts.find(c => c.id === id)); break;
    case 'foodCat': { const i = el.dataset.i; ui.foodCat = ui.foodCat === i ? null : i; $$('[data-act=foodCat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.i === ui.foodCat)); $('#fres').innerHTML = foodResults(); break; }
    case 'eaten': showEaten(FOODS.find(f => f.id === id)); break;
    case 'clearSearch': { const inp = el.parentElement.querySelector('input'); inp.value = ''; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.focus(); break; }
    // Ohne hashchange, damit das Feld noch im Fingertipp den Fokus bekommt und die Tastatur aufgeht
    case 'openSearch': ui.sQ = el.dataset.q || ''; ui.sOpen = null; history.pushState(null, '', '#/suche'); route(); scrollTo(0, 0); $('#sq').focus(); break;
    case 'backSearch': if (history.length > 1) history.back(); else go('#/heute'); break;
    case 'searchIdea': ui.sQ = el.dataset.t; route(); break;
    case 'moreHits': (ui.sOpen ||= new Set()).add(el.dataset.k); $('#sres').innerHTML = searchResults(); break;
    case 'hit': openHit(ui.sHits[+el.dataset.i]); break;
    case 'askSearch': state.questions.unshift({ id: uid(), text: ui.sQ.trim(), for: '', done: false }); save(); ui.focus = ui.sQ.trim(); go('#/planen/fragen'); toast('Steht auf der Fragenliste'); break;
    case 'food': foodSheet(FOODS.find(f => f.id === id)); break;
    case 'addBag': sheet({ title: 'Eigenes für die Tasche', submit: 'Hinzufügen', fields: [{ name: 't', label: 'Was soll mit?', required: true }], onSubmit: d => { if (!d.t) return false; state.bag.custom.push({ id: 'b' + uid(), t: d.t }); save(); route(); } }); break;
    case 'partyDate': sheet({ title: 'Wann feiert ihr?', fields: [{ name: 'date', label: 'Datum', type: 'date', value: state.party.date }], onSubmit: d => { state.party.date = d.date; save(); route(); } }); break;
    case 'addParty': sheet({ title: 'Eigener Punkt', submit: 'Hinzufügen', fields: [{ name: 't', label: 'Was ist zu tun?', required: true }], onSubmit: d => { if (!d.t) return false; state.party.custom.push({ id: 'p' + uid(), t: d.t }); save(); route(); } }); break;
    case 'addGuest': sheet({ title: 'Gast hinzufügen', submit: 'Hinzufügen', fields: [{ name: 'n', label: 'Name', required: true }], onSubmit: d => { if (!d.n) return false; state.party.guests.push({ id: 'g' + uid(), n: d.n, s: '' }); save(); route(); } }); break;
    case 'guest': { const g = state.party.guests.find(x => x.id === id), o = ['', 'ja', 'nein']; g.s = o[(o.indexOf(g.s || '') + 1) % 3]; save(); route(); break; }
    case 'delGuest': case 'delParty': { const l = act === 'delGuest' ? state.party.guests : state.party.custom, i = l.findIndex(x => x.id === id), old = l[i]; l.splice(i, 1); save(); route(); toast('Gelöscht', () => { l.splice(i, 0, old); save(); route(); }); break; }
    case 'delBag': state.bag.custom = state.bag.custom.filter(c => c.id !== id); save(); route(); break;
    case 'resetBag': { const old = state.bag.done; state.bag.done = {}; save(); route(); toast('Liste zurückgesetzt', () => { state.bag.done = old; save(); route(); }); break; }
    case 'contraction': { const c = state.contractions, last = c[c.length - 1]; if (last && !last.e) last.e = Date.now(); else c.push({ s: Date.now() }); if (c.length > 200) c.splice(0, c.length - 200); save(); route(); break; }
    case 'clearContractions': { const old = state.contractions; state.contractions = []; save(); route(); toast('Verlauf gelöscht', () => { state.contractions = old; save(); route(); }); break; }
    case 'nameTurn': state.names.turn = el.dataset.k; save(); route(); break;
    case 'nameFilter': state.names.filter = el.dataset.k; save(); route(); break;
    case 'vote': if (gate('names', Object.keys(state.names.votes[state.names.turn]).length)) vote(el.dataset.v === '1'); break;
    case 'addName': sheet({ title: 'Eigener Name', submit: 'Hinzufügen', fields: [{ name: 'n', label: 'Name', required: true }], onSubmit: d => { if (!d.n) return false; state.names.custom.unshift(d.n); save(); route(); } }); break;
    case 'resetNames': { const old = structuredClone(state.names.votes); state.names.votes[state.names.turn] = {}; save(); route(); toast(`Stimmen von ${who(state.names.turn)} gelöscht`, () => { state.names.votes = old; save(); route(); }); break; }
    case 'pairPick': {
      const n = el.dataset.n;
      if (!ui.pairFirst || ui.pairFirst === n) { ui.pairFirst = ui.pairFirst === n ? null : n; route(); break; }
      const pair = namePair(ui.pairFirst, n); ui.pairFirst = null;
      if (state.names.pairs.some(p => p.id === pair.id)) toast('Das Paar habt ihr schon');
      else { state.names.pairs.unshift(pair); save(); toast(`${pair.a} & ${pair.b} 💛`); }
      route(); break; }
    case 'delPair': { const i = state.names.pairs.findIndex(p => p.id === id), old = state.names.pairs[i]; state.names.pairs.splice(i, 1); save(); route(); toast('Paar gelöscht', () => { state.names.pairs.splice(i, 0, old); save(); route(); }); break; }
    case 'bingo': {
      const i = +el.dataset.i, b = state[bingoKey()], wb = bingoKey() === 'bingoBaby', text = b.cells[i > 12 ? i - 1 : i];
      const had = hasBingo(Object.keys(b.counts).filter(k => b.counts[k] > 0).map(Number));
      b.counts[i] = (b.counts[i] || 0) + 1; b.tally[text] = (b.tally[text] || 0) + 1; save(); route();
      const undo = () => { b.counts[i]--; b.tally[text]--; save(); route(); };
      if (!had && hasBingo(Object.keys(b.counts).filter(k => b.counts[k] > 0).map(Number))) toast(wb ? 'BINGO! 🎉 Windeldienst ist abgegeben.' : 'BINGO! 🎉 Zeit für ein Eis.', undo);
      else toast(b.counts[i] > 1 ? `Schon ${b.counts[i]}× ${wb ? 'passiert' : 'gehört'}` : wb ? 'Willkommen im Club' : 'Gehört!', undo);
      break; }
    case 'newBingo': if (!gate('bingoCards', 1)) break; state[bingoKey()].cells = null; save(); route(); break;
    case 'addBingo': { const b = state[bingoKey()], wb = bingoKey() === 'bingoBaby'; sheet({ title: wb ? 'Eigenes Feld' : 'Eigener Spruch', submit: 'Hinzufügen', fields: [{ name: 't', label: wb ? 'Was ist passiert?' : 'Was habt ihr gehört?', required: true }], onSubmit: d => { if (!d.t) return false; b.custom.push(d.t); const i = Math.floor(Math.random() * 24); if (b.cells) { b.cells[i] = d.t; delete b.counts[i >= 12 ? i + 1 : i]; } save(); route(); } }); break; }
    case 'saveNames': state.people.sie = $('#n_sie').value.trim(); state.people.partner = $('#n_partner').value.trim(); save(); toast('Gespeichert'); break;
    case 'exportData': exportData(); break;
    case 'expPreset': ui.exp = presetPicks(expCtx(), el.dataset.k); route(); break;
    case 'printExport': printExport(); break;
    case 'login': loginSheet(); break;
    case 'invite': inviteSheet(); break;
    case 'logout': sheet({ title: 'Abmelden?', body: '<p>Die Daten bleiben auf diesem Gerät, werden aber nicht mehr mit dem Server und Partner:in abgeglichen. Auf dem Server bleibt alles erhalten.</p>', submit: 'Abmelden', onSubmit: () => { sync.signOut().then(() => { route(); toast('Abgemeldet'); }); } }); break;
    case 'syncNow': sync.syncNow().then(() => toast(sync.acct.status === 'ok' ? 'Abgeglichen' : 'Gerade keine Verbindung')); break;
    case 'shareCode': shareCode(); break;
    case 'joinCode': joinSheet(); break;
    case 'setPw': pwSheet(); break;
    case 'resetAll': sheet({ title: 'Alle Daten löschen?', body: sync.acct.hid ? '<p>Termin, Aufgaben, Termine, Fragen, Kontakte, Bauchfotos und alles andere werden <b>für euch beide</b> gelöscht, auf diesem Gerät, auf dem Server und auf dem Handy von Partner:in. Das lässt sich nicht rückgängig machen. Tipp: Vorher exportieren.</p>' : '<p>Termin, Aufgaben, Termine, Fragen, Kontakte und alles andere werden von diesem Gerät gelöscht. Das lässt sich nicht rückgängig machen. Tipp: Vorher exportieren.</p>', submit: 'Ja, alles löschen', onSubmit: () => { resetState(); clearPhotos(); go('#/setup'); } }); break;
  }
});
document.addEventListener('change', e => {
  const el = e.target, act = el.dataset.act, id = el.dataset.id;
  if (act === 'method') { ui.setupMethod = el.value; const d = $('#sdate')?.value, c = $('#scycle')?.value; route(); if (d) { $('#sdate').value = d; } if (c && $('#scycle')) $('#scycle').value = c; updatePreview(); }
  if (el.id === 'sdate' || el.id === 'scycle') updatePreview();
  if (act === 'toggleTask') { state.tasks.done[id] = el.checked; if (!el.checked) delete state.tasks.done[id]; save(); setTimeout(route, el.checked ? 350 : 0); if (el.checked) toast('Erledigt 🌿', () => { delete state.tasks.done[id]; save(); route(); }); }
  if (act === 'expPick') { ui.exp = el.checked ? [...ui.exp, id] : ui.exp.filter(x => x !== id); route(); $('#x_' + id)?.focus({ preventScroll: true }); }
  if (act === 'togglePlusOverride') { setPlusOverride(el.checked ? 'on' : 'off'); route(); toast(el.checked ? 'Plus-Modus ist an' : 'Plus-Modus ist aus'); }
  if (act === 'toggleTwins') { state.twins = el.checked; save(); toast(el.checked ? 'Zwillings-Modus ist an 💛' : 'Zwillings-Modus ist aus'); }
  if (act === 'toggleQ') { const q = state.questions.find(x => x.id === id); q.done = el.checked; save(); setTimeout(route, 250); }
  if (act === 'toggleBucket') { const b = state.bucket.find(x => x.id === id); b.done = el.checked; b.d = el.checked ? iso(today()) : null; save(); setTimeout(route, 300); if (el.checked) toast('Erlebt ✨'); }
  if (act === 'toggleBag') { if (el.checked) state.bag.done[id] = true; else delete state.bag.done[id]; save(); route(); }
  if (act === 'toggleFree' || act === 'toggleParty') { const m = act === 'toggleFree' ? state.gratis.done : state.party.done; if (el.checked) m[id] = true; else delete m[id]; save(); setTimeout(route, 250); }
  if (act === 'importData' && el.files[0]) importData(el.files[0]);
  if (act === 'photoFile' && el.files.length) Promise.all([...el.files].slice(0, hasPlus() ? undefined : Math.max(0, LIMITS.photos - curPhotos().length)).map(addFromFile)).then(() => { route(); toast(el.files.length > 1 ? 'Fotos hinzugefügt. Datum prüfen per Antippen.' : 'Foto hinzugefügt. Datum prüfen per Antippen.'); }, () => toast('Dieses Bild kann Preggo nicht lesen'));
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && ['fq', 'wq', 'sq'].includes(e.target.id)) { e.preventDefault(); e.target.blur(); }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('tap')) { e.preventDefault(); e.target.click(); }
});
document.addEventListener('input', e => {
  const sc = e.target.parentElement?.querySelector?.('.sclear'); if (sc) sc.hidden = !e.target.value;
  if (e.target.id === 'sdate' || e.target.id === 'scycle') updatePreview();
  if (e.target.id === 'sq') { ui.sQ = e.target.value; ui.sOpen = null; $('#sres').innerHTML = searchResults(); }
  if (e.target.id === 'wq') { ui.wissenQ = e.target.value; $('#wres').innerHTML = wissenResults(); }
  if (e.target.id === 'fq') { ui.foodQ = e.target.value; if (ui.foodQ && ui.foodCat) { ui.foodCat = null; $$('[data-act=foodCat]').forEach(b => b.setAttribute('aria-pressed', 'false')); } $('#fcats').hidden = !!ui.foodQ; $('#fres').innerHTML = foodResults(); }
});
document.addEventListener('submit', e => {
  if (e.target.dataset.act !== 'addQ') return;
  e.preventDefault();
  const t = $('#qtext').value.trim(); if (!t) return;
  state.questions.unshift({ id: uid(), text: t, for: $('#qfor').value, done: false });
  save(); route(); $('#qtext').focus();
});

/* ================= Konto ================= */
const STATUS = { busy: 'Gleiche ab …', offline: 'Offline. Wird nachgeholt, sobald ihr wieder Netz habt.', off: '' };
function statusText() {
  const a = sync.acct;
  if (a.status === 'ok') return 'Abgeglichen' + (a.at ? ' um ' + new Date(a.at).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : '');
  if (a.status === 'error') return 'Abgleich hat nicht geklappt, neuer Versuch folgt. (' + (a.err || '') + ')';
  return STATUS[a.status] || '';
}
function accountCard() {
  if (!sync.enabled) return '';
  const a = sync.acct;
  if (!a.user) return `<div class="card tint"><h3>Konto & Abgleich</h3>
    <p class="small">Mit Konto liegen eure Daten und Bauchfotos geschützt auf dem Server und sind auf beiden Handys gleich. Beim ersten Anmelden wird alles von diesem Gerät übernommen, hier geht nichts verloren.</p>
    <button class="btn block" data-act="login">Anmelden oder Konto erstellen</button>
    <button class="btn block line" data-act="invite" style="margin-top:10px">Ich habe einen Einladungscode</button></div>`;
  return `<div class="card"><h3>Konto & Abgleich</h3>
    <p class="small">Angemeldet als <b>${esc(a.user.email)}</b><br><span class="muted" id="syncStatus">${esc(statusText())}</span></p>
    ${a.hid && a.members < 2 ? `<div class="invite"><p class="small" style="margin-top:0"><b>Partner:in einladen:</b> Preggo öffnen, „Ich habe einen Einladungscode“ tippen und diesen Code eingeben.</p>
      <p class="code" aria-label="Einladungscode">${esc(a.code)}</p><button class="btn sm block" data-act="shareCode">${icon('share')} Code schicken</button></div>` : a.hid ? '<p class="small">Ihr seid zu zweit verbunden. Änderungen erscheinen beim anderen Handy sofort. 💛</p>' : ''}
    <div class="btnrow"><button class="btn sm ghost" data-act="syncNow">Jetzt abgleichen</button>${a.hid && a.members < 2 ? '<button class="btn sm ghost" data-act="joinCode">Code eingeben</button>' : ''}</div>
    <div class="btnrow"><button class="btn sm ghost" data-act="setPw">${sync.codeEnabled() ? 'Passwort festlegen' : 'Passwort ändern'}</button><button class="btn sm ghost" data-act="logout">Abmelden</button></div></div>`;
}
function formBusy(dlg, on, msg = '') {
  const b = dlg.querySelector('button[type=submit]'); if (b) b.disabled = on;
  const e = dlg.querySelector('.err'); if (e) e.textContent = msg;
}
function afterLogin() {
  toast('Angemeldet. Eure Daten werden abgeglichen.');
  if (location.hash.startsWith('#/setup') || !location.hash) go('#/heute'); else route();
}
function loginSheet(email = '', withPw = !sync.codeEnabled(), signup = false) {
  const code = sync.codeEnabled();
  const d = sheet({
    title: signup ? 'Konto erstellen' : 'Anmelden', submit: signup ? 'Konto erstellen' : withPw ? 'Anmelden' : 'Code schicken',
    body: `${!withPw ? '<p class="small" style="margin-top:0">Du bekommst einen Code per E-Mail. Neu hier? Dann entsteht dabei dein Konto, ganz ohne Passwort.</p>' : signup ? '<p class="small" style="margin-top:0">Jede:r von euch bekommt ein eigenes Konto. Danach verbindet ihr euch mit dem Einladungscode.</p>' : ''}
      <label class="f"><span>E-Mail</span><input name="email" type="email" required autocomplete="${signup ? 'username' : 'email'}" inputmode="email" autocapitalize="off" value="${esc(email)}"></label>
      ${withPw ? `<label class="f"><span>Passwort${signup ? ' (mindestens 8 Zeichen)' : ''}</span><input name="pw" type="password" required ${signup ? 'minlength="8" autocomplete="new-password"' : 'autocomplete="current-password"'}></label>` : ''}
      <p class="small err" role="alert"></p>`,
    onSubmit: (v, dlg) => {
      formBusy(dlg, true);
      (signup ? sync.signUp(v.email, v.pw).then(() => { dlg.close(); afterLogin(); })
        : withPw ? sync.signInPassword(v.email, v.pw).then(() => { dlg.close(); afterLogin(); })
        : sync.sendCode(v.email).then(() => { dlg.close(); setTimeout(() => codeSheet(v.email), 250); }))
        .catch(e => formBusy(dlg, false, sync.niceError(e)));
      return false;
    }
  });
  const f = d.querySelector('form');
  const swap = (pw, su) => { const e = f.email.value; d.close(); setTimeout(() => loginSheet(e, pw, su), 250); };
  f.insertAdjacentHTML('beforeend', `${sync.googleEnabled() ? '<button type="button" class="btn block line" data-g style="margin-top:10px">Mit Google anmelden</button>' : ''}
    ${code ? `<button type="button" class="btn block ghost" data-pw style="margin-top:10px">${withPw ? 'Lieber Code per E-Mail' : 'Mit Passwort anmelden'}</button>`
      : `<button type="button" class="btn block ghost" data-su style="margin-top:10px">${signup ? 'Ich habe schon ein Konto' : 'Neues Konto erstellen'}</button>`}`);
  f.querySelector('[data-pw]')?.addEventListener('click', () => swap(!withPw, false));
  f.querySelector('[data-su]')?.addEventListener('click', () => swap(true, !signup));
  f.querySelector('[data-g]')?.addEventListener('click', () => sync.signInGoogle().catch(e => formBusy(d, false, sync.niceError(e))));
}
function inviteSheet(code = ui.inviteCode || '', email = '', has = false) {
  const d = sheet({
    title: 'Mit Einladungscode beitreten', submit: has ? 'Anmelden und beitreten' : 'Konto erstellen und beitreten',
    body: `<p class="small" style="margin-top:0">Den Code findet dein:e Partner:in in Preggo unter Mehr, Einstellungen. ${has ? '' : 'Du bekommst dabei dein eigenes Konto.'}</p>
      <label class="f"><span>Einladungscode</span><input name="code" type="text" required autocapitalize="characters" autocomplete="off" maxlength="12" class="otp" value="${esc(code)}"></label>
      <label class="f"><span>Deine E-Mail</span><input name="email" type="email" required autocomplete="${has ? 'email' : 'username'}" inputmode="email" autocapitalize="off" value="${esc(email)}"></label>
      <label class="f"><span>${has ? 'Passwort' : 'Neues Passwort (mindestens 8 Zeichen)'}</span><input name="pw" type="password" required ${has ? 'autocomplete="current-password"' : 'minlength="8" autocomplete="new-password"'}></label>
      <p class="small err" role="alert"></p>`,
    onSubmit: (v, dlg) => {
      formBusy(dlg, true);
      sync.joinWithAccount(v.email, v.pw, v.code, !has).then(() => { dlg.close(); toast('Verbunden. Ihr seht jetzt denselben Stand. 💛'); go('#/heute'); })
        .catch(e => { formBusy(dlg, false, sync.niceError(e)); if (sync.acct.user) { dlg.close(); route(); toast(sync.niceError(e) + ' Du bist angemeldet, gib den Code unter Einstellungen nochmal ein.'); } });
      return false;
    }
  });
  const f = d.querySelector('form');
  f.insertAdjacentHTML('beforeend', `<button type="button" class="btn block ghost" data-has style="margin-top:10px">${has ? 'Ich brauche ein neues Konto' : 'Ich habe schon ein Konto'}</button>`);
  f.querySelector('[data-has]').onclick = () => { const c = f.code.value, e = f.email.value; d.close(); setTimeout(() => inviteSheet(c, e, !has), 250); };
}
function codeSheet(email) {
  const d = sheet({
    title: 'Code eingeben', submit: 'Anmelden',
    body: `<p class="small" style="margin-top:0">Wir haben einen Code an <b>${esc(email)}</b> geschickt. Schau auch im Spam-Ordner.</p>
      <label class="f"><span>Code aus der E-Mail</span><input name="code" type="text" required inputmode="numeric" autocomplete="one-time-code" maxlength="10" class="otp"></label>
      <p class="small err" role="alert"></p>`,
    onSubmit: (v, dlg) => {
      formBusy(dlg, true);
      sync.verifyCode(email, v.code).then(() => { dlg.close(); afterLogin(); }).catch(e => formBusy(dlg, false, sync.niceError(e)));
      return false;
    }
  });
  d.querySelector('form').insertAdjacentHTML('beforeend', '<button type="button" class="btn block ghost" data-again style="margin-top:10px">Neuen Code schicken</button>');
  d.querySelector('[data-again]').onclick = () => sync.sendCode(email).then(() => toast('Neuer Code ist unterwegs'), e => formBusy(d, false, sync.niceError(e)));
  setTimeout(() => d.querySelector('.otp')?.focus(), 300);
}
function joinSheet() {
  sheet({
    title: 'Einladungscode eingeben', submit: 'Beitreten',
    body: `<p class="small" style="margin-top:0">Den Code findet Partner:in in Preggo unter Einstellungen. Deine Einträge und Fotos von diesem Gerät kommen mit in euren gemeinsamen Stand, es geht nichts verloren.</p>
      <label class="f"><span>Code</span><input name="code" type="text" required autocapitalize="characters" autocomplete="off" maxlength="12" class="otp"></label>
      <p class="small err" role="alert"></p>`,
    onSubmit: (v, dlg) => {
      formBusy(dlg, true);
      sync.joinHousehold(v.code).then(() => { dlg.close(); route(); toast('Verbunden. Ihr seht jetzt denselben Stand. 💛'); }).catch(e => formBusy(dlg, false, sync.niceError(e)));
      return false;
    }
  });
}
function pwSheet() {
  sheet({
    title: sync.codeEnabled() ? 'Passwort festlegen' : 'Passwort ändern', submit: 'Speichern',
    body: `<p class="small" style="margin-top:0">${sync.codeEnabled() ? 'Optional. Damit kannst du dich auf neuen Geräten auch ohne Code anmelden.' : 'Gilt ab sofort für alle Geräte.'}</p>
      <input type="email" name="u" value="${esc(sync.acct.user?.email || '')}" autocomplete="username" hidden>
      <label class="f"><span>Neues Passwort</span><input name="pw" type="password" required minlength="8" autocomplete="new-password"></label>
      <p class="small err" role="alert"></p>`,
    onSubmit: (v, dlg) => {
      formBusy(dlg, true);
      sync.setPassword(v.pw).then(() => { dlg.close(); toast('Passwort gespeichert'); }).catch(e => formBusy(dlg, false, sync.niceError(e)));
      return false;
    }
  });
}
async function shareCode() {
  const url = location.origin + location.pathname + '?invite=' + sync.acct.code;
  const text = `Komm mit in unsere Preggo-App: ${url}\nAm iPhone in Safari öffnen, über Teilen „Zum Home-Bildschirm“ hinzufügen, dann „Ich habe einen Einladungscode“ tippen. Code: ${sync.acct.code}`;
  if (navigator.share) { try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('Einladung kopiert'); } catch { toast('Code: ' + sync.acct.code); }
}

async function exportData() {
  const name = `preggo-${iso(today())}.json`;
  const text = JSON.stringify({ app: 'preggo', v: 2, exported: new Date().toISOString(), data: state, photos: await exportPhotos() });
  const file = new File([text], name, { type: 'application/json' });
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title: 'Preggo-Daten' }); return; } catch (err) { if (err.name === 'AbortError') return; } }
  download(name, text, 'application/json');
}
async function importData(file) {
  let data, pics;
  try { const j = JSON.parse(await file.text()); data = j.data || j; pics = j.photos; if (!data.tasks) throw 0; } catch { toast('Diese Datei kann Preggo nicht lesen'); return; }
  sheet({
    title: 'Daten importieren',
    body: `<p>Wie sollen die Daten übernommen werden?</p><button type="button" class="btn block" id="imMerge">Zusammenführen</button><p class="tiny muted" style="margin:6px 0 14px">Empfohlen. Eure Einträge von beiden Geräten kommen zusammen.</p><button type="button" class="btn block ghost" id="imReplace">Ersetzen</button><p class="tiny muted" style="margin-top:6px">Alles auf diesem Gerät wird durch die Datei ersetzt.</p>`
  });
  $('#imMerge').onclick = async () => { replaceState(mergeState(structuredClone(state), data)); $('dialog.sheet')?.close(); await importPhotos(pics); route(); toast('Zusammengeführt'); };
  $('#imReplace').onclick = async () => { replaceState(data); $('dialog.sheet')?.close(); await importPhotos(pics || [], true); route(); toast('Ersetzt'); };
}

/* ================= Start ================= */
route();
// Neu zeichnen, wenn Daten von Partner:in ankommen, aber nicht mitten im Tippen oder in einem offenen Fenster
function rerender() {
  clearTimeout(ui.rerenderT);
  if (document.querySelector('dialog[open], .cam') || document.activeElement?.matches?.('input, textarea, select')) { ui.rerenderT = setTimeout(rerender, 1500); return; }
  route();
}
let acctSig = '';
loadPhotos().then(() => {
  if (photos.length && location.hash.startsWith('#/momente')) route();
  sync.init({
    changed: rerender,
    refresh: () => {
      const a = sync.acct, sig = [a.user?.id, a.hid, a.members, a.code].join('|');
      if (sig !== acctSig) { acctSig = sig; if (/^#\/(einstellungen|setup)/.test(location.hash)) rerender(); }
      else { const el = $('#syncStatus'); if (el) el.textContent = statusText(); }
    }
  }).then(() => { if (ui.inviteCode && sync.enabled && !sync.acct.user && !state.setup?.et) inviteSheet(); })
    .catch(e => console.warn('[preggo-sync]', e));
});
// Updates: Beim Zurückkehren in die App nach neuer Version schauen und dann einmal neu laden
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !document.querySelector('dialog[open], .cam')) location.reload(); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') r.update(); }));
}
