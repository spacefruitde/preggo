// Aufgaben mit Zeitfenstern. from/until = SSW (Wochen ab letzter Periode).
// Werte > 40 heißen "nach der Geburt" (40 + Wochen danach, gerechnet ab ET als Näherung).
// who: beide | sie | partner. early: wirklich früh dran. cond: nur für manche relevant.
export const TASKS = [
  // Erstes Drittel
  { id: 'folsaeure', cat: 'Gesundheit', t: 'Folsäure und Jod nehmen', from: 4, until: 13, who: 'sie', why: 'Folsäure (400 µg) schützt die Entwicklung des Nervensystems, am wichtigsten in den ersten 12 Wochen. Jod empfiehlt sich die ganze Schwangerschaft.', link: 'https://www.gesund-ins-leben.de' },
  { id: 'frauenarzt', cat: 'Gesundheit', t: 'Ersten Termin bei der Frauenarztpraxis machen', from: 5, until: 9, who: 'sie', why: 'Beim ersten Termin wird die Schwangerschaft bestätigt und der Mutterpass angelegt.' },
  { id: 'hebamme', cat: 'Menschen', t: 'Hebamme suchen', from: 5, until: 12, who: 'beide', early: true, why: 'Einer der wenigen wirklich frühen Punkte: In vielen Städten sind Hebammen schnell ausgebucht. Die Kasse zahlt Vorsorge, Wochenbett und Stillberatung.', link: 'https://www.hebammensuche.de' },
  { id: 'kasse_angebote', cat: 'Geld', t: 'Leistungen der Krankenkasse checken', from: 8, until: 20, who: 'sie', why: 'Viele Kassen zahlen Extras: Geburtsvorbereitung für Partner, Hebammen-Rufbereitschaft, Kurse, Apps. Einmal nachschauen lohnt sich.' },
  { id: 'arbeitgeber', cat: 'Arbeit', t: 'Arbeitgeber über die Schwangerschaft informieren', from: 12, until: 20, who: 'sie', why: 'Keine Pflicht und keine feste Frist. Mutterschutz und Kündigungsschutz greifen aber praktisch erst, wenn der Arbeitgeber Bescheid weiß.' },
  { id: 'zahnarzt', cat: 'Gesundheit', t: 'Zahnarzt-Check machen', from: 12, until: 28, who: 'sie', why: 'Das Zahnfleisch ist in der Schwangerschaft empfindlicher. Eine Kontrolle im zweiten Drittel ist ideal.' },
  // Zweites Drittel
  { id: 'kurs', cat: 'Kurse', t: 'Geburtsvorbereitungskurs buchen', from: 12, until: 22, who: 'beide', early: true, why: 'Der Kurs selbst läuft um SSW 28 bis 34, die Plätze sind aber früh weg. Paarkurse oder ein Partnerabend lohnen sich.' },
  { id: 'impfung_grippe', cat: 'Gesundheit', t: 'Grippeimpfung besprechen', from: 14, until: 30, who: 'sie', why: 'Die STIKO empfiehlt sie ab dem zweiten Drittel, vor allem in der Grippesaison (Herbst/Winter).' },
  { id: 'namen', cat: 'Vorfreude', t: 'Namen finden, ganz ohne Druck', from: 16, until: 42, who: 'beide', why: 'Notfalls reicht es bis zum Standesamt nach der Geburt. Die Namen-Funktion zeigt eure Treffer.' },
  { id: 'aufteilung', cat: 'Geld', t: 'Grob überlegen, wer wann Elternzeit nimmt', from: 16, until: 28, who: 'beide', why: 'Davon hängen Elterngeld, Anmeldefristen und ggf. die Steuerklasse ab. Der Leitfaden unter Mehr hilft.' },
  { id: 'steuerklasse', cat: 'Geld', t: 'Steuerklassenwechsel prüfen (nur falls sinnvoll)', from: 8, until: 20, who: 'beide', cond: 'Verheiratet, eine Person nimmt deutlich länger Elterngeld', why: 'Zählt nur, wenn die neue Klasse in mindestens 7 der 12 Monate vor dem Mutterschutz galt. Für viele Paare ist es gar nicht relevant.' },
  { id: 'vaterschaft', cat: 'Behörden', t: 'Vaterschaft und gemeinsames Sorgerecht erklären', from: 12, until: 36, who: 'beide', cond: 'Nur wenn ihr nicht verheiratet seid', why: 'Geht kostenlos beim Jugendamt schon vor der Geburt. Danach seid ihr beide gleich sorgeberechtigt.' },
  { id: 'kliniken', cat: 'Geburt', t: 'Kliniken anschauen (Infoabende)', from: 20, until: 30, who: 'beide', why: 'Infoabende und Kreißsaalführungen, teils auch virtuell. Fragt nach Kinderklinik im Haus, Familienzimmern und Hebammen-Betreuung.' },
  { id: 'ausstattung', cat: 'Zuhause', t: 'Erstausstattung: Schlafplatz und Babyschale', from: 22, until: 34, who: 'beide', why: 'Die Babyschale braucht ihr schon für die Heimfahrt aus der Klinik. Vieles andere gibt es gut gebraucht.' },
  { id: 'kinderwagen', cat: 'Zuhause', t: 'Kinderwagen oder Tragehilfe aussuchen', from: 20, until: 34, who: 'partner', why: 'Lieferzeiten können ein paar Wochen betragen. Eine Trageberatung ist oft Gold wert.' },
  { id: 'zuckertest', cat: 'Gesundheit', t: 'Zuckertest (Glukosetoleranztest) machen', from: 24, until: 28, who: 'sie', why: 'Gehört zur Vorsorge und wird von der Kasse bezahlt. Für den ersten, einfachen Test muss man nicht nüchtern sein.' },
  // Drittes Drittel
  { id: 'impfung_pertussis', cat: 'Gesundheit', t: 'Keuchhusten-Impfung besprechen', from: 28, until: 32, who: 'sie', why: 'Die STIKO empfiehlt sie zu Beginn des letzten Drittels, in jeder Schwangerschaft. Die Antikörper schützen das Baby in den ersten Monaten.' },
  { id: 'kinderarzt', cat: 'Menschen', t: 'Kinderarztpraxis suchen', from: 28, until: 36, who: 'partner', why: 'Die U2 macht meist noch die Klinik, ab der U3 (4. bis 5. Woche) braucht ihr eine Praxis. Manche nehmen keine neuen Patienten auf.' },
  { id: 'elternzeit_partner', cat: 'Arbeit', t: 'Elternzeit beim Arbeitgeber anmelden (Partner:in)', from: 24, until: 33, who: 'partner', why: 'Spätestens 7 Wochen vor Beginn, schriftlich und unterschrieben, keine E-Mail. Bei Start zur Geburt also bis etwa SSW 33. Formulierung: „ab dem Tag der Geburt“.' },
  { id: 'klinik', cat: 'Geburt', t: 'In der Geburtsklinik anmelden', from: 30, until: 34, who: 'beide', why: 'Vorher ist es nicht nötig. Ein Geburtshaus möchte meist früher Bescheid wissen.' },
  { id: 'elterngeld_vorbereiten', cat: 'Geld', t: 'Elterngeld vorbereiten', from: 30, until: 38, who: 'beide', why: 'Gehaltsnachweise der letzten 12 Monate, Steuer-IDs und Bankverbindung sammeln. Online lässt sich der Antrag vorab ausfüllen und zwischenspeichern.', link: 'https://familienportal.de/familienportal/rechner-antraege/elterngeldrechner' },
  { id: 'kita', cat: 'Zuhause', t: 'Kita-Bedarf im Portal der Stadt vormerken', from: 30, until: 44, who: 'partner', early: true, why: 'In Großstädten sind U3-Plätze knapp. Viele Kita-Portale erlauben die Anmeldung schon vor oder direkt nach der Geburt.' },
  { id: 'mutterschaftsgeld', cat: 'Geld', t: 'Mutterschaftsgeld bei der Krankenkasse beantragen', from: 33, until: 34, who: 'sie', why: 'Mit der Bescheinigung über den ET von Ärztin oder Hebamme, die es frühestens 7 Wochen vor ET gibt.' },
  { id: 'tasche', cat: 'Geburt', t: 'Kliniktasche packen', from: 33, until: 36, who: 'beide', why: 'Die Packliste unter Mehr hilft. Mutterpass, Versichertenkarte und Ausweise nicht vergessen.' },
  { id: 'weg_klinik', cat: 'Geburt', t: 'Weg zur Klinik klären', from: 34, until: 37, who: 'partner', why: 'Wer fährt, wo parkt man, welcher Eingang ist nachts offen? Einmal abfahren beruhigt.' },
  { id: 'vorkochen', cat: 'Zuhause', t: 'Vorkochen und einfrieren', from: 35, until: 39, who: 'partner', why: 'In den ersten Wochen ist jede fertige Mahlzeit ein Geschenk an euch selbst.' },
  { id: 'urlaub', cat: 'Arbeit', t: 'Resturlaub planen', from: 28, until: 36, who: 'beide', why: 'Urlaub kann vor oder nach der Elternzeit genommen werden. Pro vollem Monat Elternzeit darf der Arbeitgeber ihn um 1/12 kürzen.' },
  // Nach der Geburt
  { id: 'standesamt', cat: 'Behörden', t: 'Geburt beim Standesamt anmelden', from: 40, until: 41, who: 'partner', after: true, why: 'Innerhalb einer Woche. Oft übernimmt die Klinik das, fragt nach. Gleich mehrere Geburtsurkunden mitnehmen (Elterngeld, Kindergeld, Kasse).' },
  { id: 'kasse_baby', cat: 'Behörden', t: 'Baby bei der Krankenkasse anmelden', from: 40, until: 42, who: 'partner', after: true, why: 'Meist reicht ein Anruf oder Online-Formular mit der Geburtsurkunde (Familienversicherung).' },
  { id: 'elterngeld_antrag', cat: 'Geld', t: 'Elterngeld beantragen', from: 41, until: 52, who: 'beide', after: true, why: 'Rückwirkend gibt es nur 3 Monate. Also in den ersten Wochen abschicken, dann ist es erledigt.' },
  { id: 'kindergeld', cat: 'Geld', t: 'Kindergeld beantragen', from: 42, until: 60, who: 'partner', after: true, why: 'Sobald die Steuer-ID des Babys per Post da ist. Rückwirkend bis 6 Monate.' },
  { id: 'elternzeit_sie', cat: 'Arbeit', t: 'Elternzeit anmelden (Schwangere, falls im Anschluss)', from: 40, until: 41, who: 'sie', after: true, why: 'Bei Elternzeit direkt nach dem Mutterschutz muss die Anmeldung 7 Wochen vorher da sein, also etwa eine Woche nach der Geburt.' },
  { id: 'u3', cat: 'Gesundheit', t: 'U3 beim Kinderarzt vereinbaren', from: 41, until: 44, who: 'beide', after: true, why: 'Die U3 ist in der 4. bis 5. Lebenswoche.' },
  { id: 'rueckbildung', cat: 'Gesundheit', t: 'Rückbildungskurs buchen', from: 40, until: 48, who: 'sie', after: true, why: 'Startet meist 6 bis 8 Wochen nach der Geburt. Die Kasse zahlt ihn, wenn er bis zum Ende des 4. Monats beginnt.' }
];

// Feste Meilensteine relativ zum ET (Tage)
export const MILESTONES = [
  { id: 'ms_mutterschutz', t: 'Mutterschutz beginnt', offset: -42 },
  { id: 'ms_mutterschaftsgeld', t: 'Bescheinigung fürs Mutterschaftsgeld möglich', offset: -49 },
  { id: 'ms_reif', t: 'Ab heute gilt das Baby als reif geboren (37+0)', offset: -21 },
  { id: 'ms_et', t: 'Errechneter Geburtstermin', offset: 0 }
];
