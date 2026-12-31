# Preggo

Ruhige Schwangerschafts-App für zwei. Leitprinzip: Ruhe und Vorfreude statt To-do-Druck.

Statische PWA ohne Build-Schritt. Ohne Konto bleiben alle Daten lokal im Browser (localStorage, Fotos in IndexedDB). Mit Konto werden Daten und Bauchfotos über Supabase (EU, Frankfurt) zwischen beiden Handys abgeglichen. Kein Tracking, keine Werbung, Schriften liegen im Repo.

## Funktionen
- **Heute:** SSW aus dem ET, Fortschrittsring, Babygröße, die 3 wichtigsten Aufgaben oder „Gerade ist nichts zu tun“, nächster Termin, Tipp für Partner:in
- **ET-Rechner:** letzte Periode (mit Zykluslänge), bekannter ET, Eisprung, Embryotransfer
- **Woche:** Seiten für SSW 4 bis 41 mit Baby, Körper, Für Partner:in, Gut zu wissen, Wann anrufen
- **Planen:** ca. 50 Aufgaben mit Zeitfenstern (Jetzt, Bald, Später, Erledigt), Zuständigkeit, eigene To-dos; Termine mit Kalender-Export (.ics) inkl. Meilensteinen; Fragenliste; Kontakte mit Anruf-Knopf
- **Essen:** ca. 490 Lebensmittel, Gewürze, Tees, Getränke und Gerichte in 15 Kategorien und Gerichte mit Antwort in einem Satz, Kategorien, 5 Regeln, „Schon gegessen, was nun?“ mit Folgefragen
- **Mehr:** Ist das normal? (3 Stufen), Mythen & Sorgen (Faktencheck und häufige Sorgen erklärt), Geld & Behörden (Elterngeld, Versicherungen, Sparen fürs Kind), Gratis fürs Baby (Babyclubs und Willkommenspakete), Babyparty-Planer, Erinnerungen (Erste Male, Briefe ans Baby, Erinnerungsbuch als PDF), Bucket-Liste zu zweit, Gelüste-Hitliste, Kliniktasche, Wehen-Timer, Namen-Swipe für zwei, Bullshit-Bingo
- **Suche:** eine Suche über Inhalte und eigene Einträge, nur auf dem Gerät (`js/search.js`, dieselbe Datei wie `src/lib/search.js` der nativen App). Kommende Wochen erscheinen ohne Text, auf dem stillen Weg nur Eigenes und Hilfe. Test: `node tests/search.test.mjs`
- **Als PDF:** gestaltetes Dokument mit allen Einträgen, Bereiche einzeln wählbar (`js/export-doc.js`, dieselbe Datei wie `src/lib/export-doc.js` der nativen App)
- **Teilen:** Export/Import als Datei, mit Zusammenführen

## Konto & Abgleich
- Login mit E-Mail und Passwort (ohne Bestätigungsmail). Login per Code aus der E-Mail ist vorbereitet (`AUTH_EMAIL_CODE` in `js/config.js`) und braucht eigenen Mailversand (SMTP) im Supabase-Projekt.
- Ein Haushalt pro Paar, die zweite Person tritt mit dem Einladungscode bei (max. 2).
- Der App-Stand liegt als ein JSON pro Haushalt in `household_state` mit Versionsnummer. Gespeichert wird über `push_state`; passt die Version nicht, führt die App dreiseitig zusammen (`js/merge.js`), Löschungen bleiben Löschungen.
- Bauchfotos liegen im privaten Bucket `photos` unter `<household_id>/<foto-id>.jpg`, Zugriff per RLS nur für den eigenen Haushalt.
- Beim ersten Anmelden auf einem Gerät wird der lokale Stand mit dem Server zusammengeführt, nichts wird gelöscht. Vorher legt die App eine Kopie unter `preggo.backup` an.
- Einrichtung: Schema aus `supabase/migrations/` im SQL Editor ausführen, unter Authentication „Confirm email“ ausschalten, URL und Publishable Key in `js/config.js` eintragen. Ohne Eintrag läuft die App wie bisher nur lokal.
- Test: `python3 -m http.server 8765`, dann `node tests/sync.test.cjs` (Playwright, simuliertes Supabase mit drei Geräten).

## Nach der Geburt
- „Baby ist da“ (Heute ab SSW 36, bei Zwillingen ab 32, und immer in den Einstellungen) setzt `state.birth`. Die App schaltet nie von selbst um. Ab dann zählen alle Fristen ab dem echten Geburtstag, Aufgaben aus der Schwangerschaft rücken in eine eigene Gruppe.
- Mehr als zwei Wochen über dem Termin ohne Eintrag: Die App zählt nicht weiter, sondern fragt neutral nach.
- Stiller Weg (`state.ended`): keine Zählung, keine Aufgaben, keine Hinweise, nur Hilfsangebote. Jederzeit rückgängig.
- Nach einer Fehlgeburt (`state.loss`, `js/data/loss.js`): Eintragen unter Einstellungen > „Schwangerschaft verloren“. Danach lassen sich Angaben, Tage und hCG-Werte für den Kontrolltermin festhalten, dazu Fragen für Praxis und Hebamme und ein PDF. Preggo deutet keine Werte, nur bei starker Blutung, starken Schmerzen oder ab 38 °C steht dort „heute noch anrufen“.
- Neue Schwangerschaft (`#/setup/neu`): legt den bisherigen Stand in `state.past` ab und fängt frisch an. Namen, Kontakte, Bucket-Liste und kommende Termine gehen mit. Unter „Frühere Schwangerschaften“ ansehen, wieder öffnen oder löschen. Test: `node tests/loss.test.mjs`
- Inhalte und Rechnung liegen in `js/data/baby.js`, in der nativen App dieselbe Datei unter `src/content/baby.js`. Jede Aussage nennt ihre Quelle. Test: `node tests/baby.test.mjs`

## Zwillinge
- Schalter „Wir erwarten Zwillinge“ in den Einstellungen und beim Eintragen des Termins (`state.twins`). Inhalte, Fristen und Quellen liegen in `js/data/twins.js`, in der nativen App dieselbe Datei unter `src/content/twins.js`.
- Test: `node tests/twins.test.mjs`.

## Struktur
- `js/core.js` Speicher, Datum, Icons, Sheets
- `js/sync.js` Konto und Abgleich, `js/merge.js` Zusammenführen, `js/config.js` Supabase-Zugang, `js/vendor/supabase.js` supabase-js 2.120 als ESM-Bundle
- `js/app.js` Router und Ansichten
- `js/data/` Inhalte (Wochen, Aufgaben, Lebensmittel, Extras) – Entwürfe nach familienplanung.de, BfR, Netzwerk Gesund ins Leben, familienportal.de. Bitte gegenlesen.

## Lokal starten
```
python3 -m http.server 8000
```
