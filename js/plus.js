// Preggo Plus in der Web-App: gleiche Zählgrenzen wie in der nativen App (preggo-app, src/lib/limits.ts).
// Kaufen geht nur in der App (App Store / Google Play). Plus gilt für den ganzen Haushalt,
// die Web-App fragt es mit Konto über my_plus ab (sync.js). Plus-Codes lassen sich hier einlösen.
import * as sync from './sync.js';
import { state } from './core.js';
import { FEATURES } from './features.js';

export const PAYWALL_ACTIVE = true;
export const LIMITS = { names: 25, photos: 3, customTasks: 5, appts: 5, bucket: 3, cravings: 5, firsts: 5, letters: 1, bingoCards: 1, book: 0, weeksAhead: 0 };
export const LIMIT_TEXT = {
  names: `${LIMITS.names} Namen pro Person sind gratis. Mit Plus swipt ihr, bis ihr euren Namen habt.`,
  photos: `${LIMITS.photos} Bauchfotos sind drin. Mit Plus haltet ihr jede Woche fest.`,
  customTasks: `${LIMITS.customTasks} eigene To-dos sind drin. Mit Plus schreibt ihr alles auf, was euch einfällt.`,
  appts: `${LIMITS.appts} eigene Termine sind drin. Mit Plus plant ihr alle.`,
  bucket: `${LIMITS.bucket} Wünsche stehen auf der Liste. Mit Plus wird sie so lang, wie ihr wollt.`,
  cravings: `${LIMITS.cravings} Gelüste sind gebeichtet. Mit Plus geht die Liste weiter.`,
  firsts: `${LIMITS.firsts} erste Male sind festgehalten. Mit Plus alle weiteren.`,
  letters: 'Ein Brief ans Baby ist drin. Mit Plus schreibt ihr so viele, wie ihr wollt.',
  bingoCards: 'Mit Plus mischt ihr neue Bingo-Karten, so oft ihr wollt.',
  book: 'Mit Plus wird aus Fotos, Momenten und Briefen euer Erinnerungsbuch als PDF.',
  weeksAhead: 'Neugierig, was als Nächstes kommt? Mit Plus blättert ihr in alle kommenden Wochen.'
};
export const PERKS = [
  'Namen swipen, bis ihr euren habt',
  FEATURES.book ? 'Bauchfotos jede Woche und euer Erinnerungsbuch als PDF' : 'Bauchfotos jede Woche',
  'Alle kommenden Wochen schon jetzt lesen',
  `Unbegrenzt To-dos, Termine, Bucket-Liste, Gelüste${FEATURES.letters ? ', erste Male und Briefe' : ' und erste Male'}`,
  'Gilt für euch beide, auf iPhone, Android und im Web'
];

export const plusUntil = () => sync.acct.plus?.until || null;
// Admin-Schalter (nur Konten in der Tabelle admins): Plus zum Testen auf diesem Gerät an ('on') oder aus ('off')
export const plusOverride = () => { const v = sync.acct.admin ? localStorage.getItem('preggo.plusOverride') : null; return v === 'on' || v === 'off' ? v : null; };
export const setPlusOverride = v => { v ? localStorage.setItem('preggo.plusOverride', v) : localStorage.removeItem('preggo.plusOverride'); };
export const hasPlus = () => {
  const o = plusOverride();
  if (o) return o === 'on';
  if (!PAYWALL_ACTIVE) return true;
  if (state.ended) return true;   // stiller Weg: keine Grenzen, keine Paywall, keine Plus-Hinweise
  const u = plusUntil();
  return !!u && (u === 'infinity' || new Date(u) > new Date());
};
export const can = (k, used) => hasPlus() || used < LIMITS[k];
// Dezenter Zähler, von Anfang an sichtbar ("2 von 5 gratis"). Die Plus-Infos kommen erst beim Versuch, mehr anzulegen.
export const freeLeft = (k, used) => {
  if (hasPlus() || !LIMITS[k]) return '';
  const left = LIMITS[k] - used;
  const text = left > 0 ? `${Math.min(used, LIMITS[k])} von ${LIMITS[k]} gratis${left <= 2 ? ", danach geht's mit Preggo Plus weiter" : ''}` : `Alle ${LIMITS[k]} gratis genutzt. Mehr geht mit Preggo Plus.`;
  return `<p class="tiny muted center"><button class="linkbtn freeleft" data-act="plus" data-f="${k}">${text}</button></p>`;
};

// Einmalkauf für die Schwangerschaft: 3 Monate nach dem Geburtstermin, mindestens 1, höchstens 24 Monate ab Kauf.
// Nach dem stillen Weg gilt er so für die nächste Schwangerschaft weiter, nach einer Geburt zählt das Geburtsdatum.
// Gleiche Regel wie pregnancyUntil in der nativen App (src/lib/limits.ts) und plus_pregnancy_until in Supabase.
const addMonths = (d, m) => { const x = new Date(d); x.setMonth(x.getMonth() + m); return x; };
export function pregnancyUntil(bought, et, born) {
  const b = new Date(bought), base = born || et;
  const end = base ? addMonths(new Date(base + 'T23:59:59'), 3) : addMonths(b, 12);
  const min = addMonths(b, 1), max = addMonths(b, 24);
  return end < min ? min : end > max ? max : end;
}
export const plusSource = () => hasPlus() ? (sync.acct.plus?.source || null) : null;
export const plusMonthly = () => !!sync.acct.plus?.monthly;
