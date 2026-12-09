# Preggo

Ruhige Schwangerschafts-App für zwei. Leitprinzip: Ruhe und Vorfreude statt To-do-Druck.

Statische PWA ohne Build-Schritt und ohne Server: Alle Daten bleiben lokal im Browser (localStorage). Kein Konto, kein Tracking, keine Drittanbieter (Schriften liegen im Repo).

## Funktionen
- **Heute:** SSW aus dem ET, Fortschrittsring, Babygröße, die 3 wichtigsten Aufgaben oder „Gerade ist nichts zu tun“, nächster Termin, Tipp für Partner:in
- **ET-Rechner:** letzte Periode (mit Zykluslänge), bekannter ET, Eisprung, Embryotransfer
- **Woche:** Seiten für SSW 4 bis 41 mit Baby, Körper, Für Partner:in, Gut zu wissen, Wann anrufen
- **Planen:** ca. 35 Aufgaben mit Zeitfenstern (Jetzt, Bald, Später, Erledigt), Zuständigkeit, eigene To-dos; Termine mit Kalender-Export (.ics) inkl. Meilensteinen; Fragenliste; Kontakte mit Anruf-Knopf
- **Essen:** ca. 380 Lebensmittel, Gewürze, Tees, Getränke und Gerichte in 15 Kategorien und Gerichte mit Antwort in einem Satz, Kategorien, 5 Regeln, „Schon gegessen, was nun?“ mit Folgefragen
- **Mehr:** Ist das normal? (3 Stufen), Mythen & Sorgen (Faktencheck und häufige Sorgen erklärt), Elterngeld & Co., Erinnerungen (Erste Male, Briefe ans Baby, Erinnerungsbuch als PDF), Bucket-Liste zu zweit, Gelüste-Hitliste, Kliniktasche, Wehen-Timer, Namen-Swipe für zwei, Bullshit-Bingo
- **Teilen:** Export/Import als Datei, mit Zusammenführen

## Struktur
- `js/core.js` Speicher, Datum, Icons, Sheets
- `js/app.js` Router und Ansichten
- `js/data/` Inhalte (Wochen, Aufgaben, Lebensmittel, Extras) – Entwürfe nach familienplanung.de, BfR, Netzwerk Gesund ins Leben, familienportal.de. Bitte gegenlesen.

## Lokal starten
```
python3 -m http.server 8000
```
