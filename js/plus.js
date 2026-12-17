// Preggo Plus in der Web-App: gleiche Zählgrenzen wie in der nativen App (preggo-app, src/lib/limits.ts).
// Kaufen geht nur in der App (App Store / Google Play). Plus gilt für den ganzen Haushalt,
// die Web-App fragt es mit Konto über my_plus ab (sync.js). Freundescodes lassen sich hier einlösen.
import * as sync from './sync.js';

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
  'Bauchfotos jede Woche und euer Erinnerungsbuch als PDF',
  'Alle kommenden Wochen schon jetzt lesen',
  'Unbegrenzt To-dos, Termine, Bucket-Liste, Gelüste, erste Male und Briefe',
  'Ein Abo für euch beide, auf iPhone, Android und im Web'
];

export const plusUntil = () => sync.acct.plus?.until || null;
export const hasPlus = () => {
  if (!PAYWALL_ACTIVE) return true;
  const u = plusUntil();
  return !!u && (u === 'infinity' || new Date(u) > new Date());
};
export const can = (k, used) => hasPlus() || used < LIMITS[k];
export const freeLeft = (k, used) => {
  const left = LIMITS[k] - used;
  return !hasPlus() && left > 0 && left <= 2 ? `<p class="tiny muted center">Noch ${left} gratis, danach geht's mit Preggo Plus weiter.</p>` : '';
};
