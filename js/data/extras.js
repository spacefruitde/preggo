// „Ist das normal?“ drei Stufen: g = typisch, y = beim nächsten Termin ansprechen, r = sofort anrufen.
// Allgemeine Information nach familienplanung.de / Mutterschafts-Richtlinien. Keine Diagnose.
export const NORMAL = [
  { n: 'Übelkeit und Erbrechen', w: [5, 16], g: 'Sehr häufig im ersten Drittel, oft nicht nur morgens. Kleine Mahlzeiten, Zwieback vor dem Aufstehen, Ingwer und viel trinken helfen.', y: 'Wenn es dich im Alltag stark einschränkt oder über SSW 16 hinaus anhält.', r: 'Wenn du nichts, auch kein Wasser, bei dir behältst, sehr wenig Urin hast oder abnimmst.' },
  { n: 'Müdigkeit', w: [4, 40], g: 'Im ersten und letzten Drittel ganz typisch. Der Körper leistet Schwerstarbeit, Mittagsschlaf ist erlaubt.', y: 'Wenn du dich ständig erschöpft und blass fühlst, kann ein Eisenmangel dahinterstecken.', r: '' },
  { n: 'Ziehen im Unterleib', w: [6, 24], g: 'Ein seitliches Ziehen oder Stechen, oft bei Lagewechsel, sind meist die Mutterbänder, die mitwachsen.', y: 'Wenn es regelmäßig wiederkommt oder sich wie Periodenschmerzen anfühlt.', r: 'Bei starken, anhaltenden Schmerzen oder Schmerzen mit Blutung.' },
  { n: 'Schmierblutung', w: [4, 40], g: 'Leichte Schmierblutungen, etwa nach Sex oder einer Untersuchung, kommen vor, weil der Muttermund stärker durchblutet ist.', y: 'Jede Blutung beim nächsten Kontakt mit der Praxis erwähnen.', r: 'Bei stärkerer Blutung wie eine Periode, mit Schmerzen, oder jeder Blutung im letzten Drittel: sofort Praxis oder Kreißsaal.' },
  { n: 'Sodbrennen', w: [18, 40], g: 'Sehr häufig, weil die Hormone den Magenschließmuskel lockern und das Baby drückt. Kleine Portionen, Oberkörper hoch lagern, Mandeln oder Milch helfen.', y: 'Wenn Hausmittel nicht reichen. Es gibt Mittel, die in der Schwangerschaft gehen.', r: 'Wenn sich der „Magenschmerz“ eher als Druck im rechten Oberbauch anfühlt, mit Kopfschmerzen oder Übelkeit im letzten Drittel.' },
  { n: 'Verstopfung', w: [6, 40], g: 'Häufig wegen der Hormone und Eisenpräparate. Viel trinken, Ballaststoffe, eingeweichte Leinsamen, Bewegung.', y: 'Wenn es trotz allem länger als ein paar Tage gar nicht geht.', r: '' },
  { n: 'Wadenkrämpfe', w: [18, 40], g: 'Vor allem nachts typisch. Fuß Richtung Schienbein ziehen, dehnen vor dem Schlafen.', y: 'Wenn sie sehr häufig sind, Magnesium ansprechen.', r: 'Wenn eine Wade dauerhaft schmerzt, geschwollen, warm oder gerötet ist (Thrombose ausschließen).' },
  { n: 'Rückenschmerzen und Ischias', w: [16, 40], g: 'Der Schwerpunkt verschiebt sich, die Bänder werden weicher. Wärme, Bewegung, Schwimmen und flache Schuhe helfen.', y: 'Bei starken oder ausstrahlenden Schmerzen, Physiotherapie kann verordnet werden.', r: 'Wenn Rückenschmerzen regelmäßig wellenartig kommen, vor SSW 37 (können Wehen sein).' },
  { n: 'Geschwollene Füße und Hände', w: [24, 40], g: 'Wassereinlagerungen am Abend und bei Wärme sind normal. Beine hoch, Bewegung, Kompressionsstrümpfe.', y: 'Wenn die Schwellung morgens nicht zurückgeht.', r: 'Bei plötzlicher Schwellung im Gesicht, starken Kopfschmerzen, Augenflimmern oder Oberbauchschmerz: sofort anrufen.' },
  { n: 'Kopfschmerzen', w: [4, 40], g: 'Im ersten Drittel häufig. Trinken, frische Luft, Ruhe. Paracetamol nur nach Rücksprache.', y: 'Wenn sie oft kommen.', r: 'Ab der zweiten Hälfte bei starken Kopfschmerzen mit Sehstörungen, Augenflimmern oder Übelkeit: sofort Blutdruck messen lassen.' },
  { n: 'Übungswehen', w: [20, 40], g: 'Der Bauch wird kurz hart und entspannt sich wieder, unregelmäßig und kaum schmerzhaft.', y: 'Wenn sie sehr häufig sind, mehr als etwa 3 pro Stunde.', r: 'Vor SSW 37 bei regelmäßigen, schmerzhaften Wehen, Druck nach unten oder Fruchtwasserabgang.' },
  { n: 'Mehr Ausfluss', w: [4, 40], g: 'Mehr weißlicher, milder Ausfluss ist normal.', y: 'Wenn er juckt, brennt, ungewöhnlich riecht oder sich verfärbt (Pilz oder Infektion möglich).', r: 'Wenn es klar und wässrig läuft oder tröpfelt, kann das Fruchtwasser sein: Kreißsaal anrufen.' },
  { n: 'Juckreiz', w: [12, 40], g: 'Die Haut am Bauch spannt und juckt oft. Eincremen hilft.', y: 'Bei Ausschlag, der sich ausbreitet.', r: 'Starker Juckreiz an Handflächen und Fußsohlen, vor allem nachts, im letzten Drittel: zeitnah anrufen (Leberwerte prüfen).' },
  { n: 'Schwindel', w: [6, 40], g: 'Der Blutdruck ist oft niedriger. Langsam aufstehen, viel trinken, regelmäßig essen. Im letzten Drittel nicht lange flach auf dem Rücken liegen.', y: 'Wenn es häufig passiert.', r: 'Bei Ohnmacht oder Schwindel mit Herzrasen und Atemnot.' },
  { n: 'Verstopfte Nase, Nasenbluten', w: [10, 40], g: 'Die Schleimhäute sind stärker durchblutet. Salzwasserspray und Luftbefeuchter helfen.', y: 'Wenn Nasenbluten häufig und lange ist.', r: '' },
  { n: 'Zahnfleischbluten', w: [8, 40], g: 'Häufig wegen der Hormone. Weiche Zahnbürste, sorgfältige Pflege, Zahnarzt-Check.', y: 'Beim Zahnarzt ansprechen.', r: '' },
  { n: 'Kribbeln in den Händen', w: [24, 40], g: 'Wassereinlagerungen drücken auf Nerven im Handgelenk (Karpaltunnel). Hände nachts nicht abknicken, ausschütteln.', y: 'Wenn es stark stört, eine Schiene kann helfen.', r: '' },
  { n: 'Häufiger Harndrang', w: [6, 40], g: 'Am Anfang und Ende ganz typisch, weil die Gebärmutter auf die Blase drückt.', y: '', r: 'Wenn es brennt, Fieber oder Flankenschmerzen dazukommen (Blasen- oder Nierenentzündung).' },
  { n: 'Schlafprobleme', w: [12, 40], g: 'Seitenlage mit Kissen zwischen den Knien, kühles Zimmer, kein schweres Essen am Abend.', y: 'Wenn Grübeln oder Sorgen dich nicht schlafen lassen.', r: '' },
  { n: 'Stimmungsschwankungen', w: [4, 40], g: 'Hormone und eine große Lebensveränderung, da wechselt die Stimmung schnell. Sprecht darüber.', y: 'Wenn Traurigkeit, Angst oder Leere über zwei Wochen anhalten.', r: 'Bei Gedanken, dir etwas anzutun: sofort Hilfe holen, Telefonseelsorge 0800 111 0 111 (rund um die Uhr, kostenlos).' },
  { n: 'Weniger Kindsbewegungen', w: [26, 42], g: 'Babys haben Schlafphasen, und gegen Ende wird es enger, dann eher Schieben als Treten.', y: '', r: 'Wenn du merkst, dass sich das Baby deutlich weniger bewegt als sonst: nicht bis morgen warten, Kreißsaal anrufen. Das ist nie übertrieben.' },
  { n: 'Fieber', w: [4, 42], g: '', y: 'Leicht erhöhte Temperatur bei einer Erkältung, mit Ruhe und viel Trinken.', r: 'Ab 38,5 °C oder Fieber mit Schmerzen, Ausfluss oder Wehen: Praxis anrufen. Fieber in der Schwangerschaft immer abklären lassen.' }
];

export const BINGO = [
  'Du bist ja riesig!', 'Man sieht ja noch gar nichts', 'Schlaf jetzt noch, solange du kannst', 'Darfst du das überhaupt essen?',
  'So spitz, das wird ein Junge', 'Bei mir hat die Geburt 36 Stunden gedauert', 'Habt ihr schon einen Namen?', 'Na, schon Wehen?',
  'Darf ich mal anfassen?', 'Genieß die Zeit, die kommt nie wieder', 'Stillst du dann auch?', 'Das war bei uns damals ganz anders',
  'Zwillinge?!', 'Ihr werdet euch umgucken', 'Du strahlst ja richtig', 'Rund wie der Bauch ist, wird es ein Mädchen',
  'Wann ist es denn so weit?', 'Bloß keinen Kaiserschnitt', 'Wie, keine Zuckerwatte?', 'Hast du schon Gelüste?',
  'Und wer bleibt zu Hause?', 'Wollt ihr das Geschlecht wissen?', 'Du musst jetzt für zwei essen', 'Pass auf, die Treppe!',
  'Mit Ingwer ging es mir sofort besser', 'Ach, die Hormone', 'Wart’s ab, das Gewicht geht nie wieder runter', 'Ist das Kinderzimmer schon fertig?'
];

export const NAMES = {
  m: ['Noah', 'Emil', 'Leon', 'Paul', 'Theo', 'Finn', 'Matteo', 'Elias', 'Henry', 'Ben', 'Felix', 'Jonas', 'Luca', 'Anton', 'Oskar', 'Jakob', 'Karl', 'Leo', 'Mats', 'Moritz', 'Julius', 'Liam', 'Max', 'Carl', 'Frederik', 'Mika', 'Johann', 'Ole', 'Lias', 'Hannes', 'Vincent', 'Linus', 'Jona', 'Malte', 'Benjamin', 'Leonard', 'Milan', 'Samuel', 'Lio', 'Aaron', 'Levi', 'Rafael', 'Til', 'Ludwig', 'Bruno', 'Arthur', 'Fritz', 'Kalle', 'Jannis', 'Lasse'],
  w: ['Emilia', 'Sophia', 'Mia', 'Hanna', 'Emma', 'Mila', 'Lina', 'Ella', 'Clara', 'Leni', 'Ida', 'Lea', 'Marie', 'Frieda', 'Luisa', 'Mathilda', 'Charlotte', 'Lotta', 'Amelie', 'Nora', 'Paula', 'Greta', 'Ava', 'Johanna', 'Elisa', 'Romy', 'Lia', 'Maja', 'Juna', 'Helena', 'Thea', 'Malia', 'Anni', 'Rosa', 'Martha', 'Isabella', 'Pia', 'Lilly', 'Carla', 'Nele', 'Alma', 'Ronja', 'Zoe', 'Fiona', 'Klara', 'Elif', 'Smilla', 'Antonia', 'Merle', 'Philippa'],
  n: ['Kim', 'Luca', 'Noa', 'Robin', 'Alex', 'Charlie', 'Jona', 'Mika', 'Sascha', 'Toni', 'Lou', 'Malu', 'Nika', 'Eli', 'Juli', 'Kai', 'Rio', 'Sam', 'Ari', 'Mio']
};

export const BAG = [
  { g: 'Dokumente', items: ['Mutterpass', 'Versichertenkarte', 'Personalausweise', 'Familienstammbuch oder Geburtsurkunden/Heiratsurkunde', 'ggf. Vaterschaftsanerkennung', 'Klinik-Anmeldung, Allergiepass', 'Liste mit wichtigen Telefonnummern'] },
  { g: 'Für die Geburt', items: ['Weites T-Shirt oder Nachthemd', 'Warme Socken', 'Bequeme Hausschuhe', 'Haargummi, Lippenpflege', 'Snacks und Traubenzucker', 'Wasserflasche mit Trinkhalm', 'Musik und Kopfhörer', 'Handy-Ladekabel (lang)'] },
  { g: 'Für danach', items: ['Bequeme, weite Kleidung', 'Still-BHs und Stilleinlagen', 'Große Netzunterhosen oder bequeme Slips', 'Kulturbeutel', 'Handtuch', 'Bademantel'] },
  { g: 'Fürs Baby', items: ['Babyschale fürs Auto (eingebaut!)', 'Body und Strampler (Größe 50/56)', 'Mütze und Söckchen', 'Jäckchen', 'Decke oder Fußsack', 'Spucktücher'] },
  { g: 'Für Partner:in', items: ['Kleidung zum Wechseln', 'Snacks und Getränke', 'Kleingeld für Automaten und Parkhaus', 'Powerbank', 'Kamera'] }
];

export const CONTACT_ROLES = [
  ['hebamme', 'Hebamme'], ['frauenarzt', 'Frauenarztpraxis'], ['klinik', 'Klinik / Kreißsaal'], ['kinderarzt', 'Kinderarztpraxis'],
  ['kasse', 'Krankenkasse'], ['elterngeld', 'Elterngeldstelle'], ['arbeit', 'Arbeitgeber'], ['notfall', 'Notfall'], ['sonst', 'Sonstige']
];

// Leitfaden Geld und Behörden. Stand: Dezember 2026. Für jedes Thema: für wen relevant, für wen nicht.
export const GUIDE = [
  { t: 'Auf einen Blick', calm: 'Fast alles hat Zeit bis kurz vor oder nach der Geburt. Früh zählt nur, falls für euch relevant, die Steuerklasse.',
    body: '<ul><li><b>Ab ca. SSW 12:</b> Arbeitgeber informieren, wenn es sich gut anfühlt.</li><li><b>7 Wochen vor ET:</b> Mutterschaftsgeld beantragen, Elternzeit von Partner:in anmelden (falls ab Geburt).</li><li><b>6 Wochen vor ET:</b> Mutterschutz beginnt.</li><li><b>Erste Woche nach Geburt:</b> Standesamt (oft über die Klinik).</li><li><b>In den ersten 3 Monaten:</b> Elterngeld beantragen.</li><li><b>Nach Erhalt der Steuer-ID:</b> Kindergeld beantragen.</li><li><b>Nach Geburt:</b> Baby bei der Krankenkasse anmelden.</li></ul>' },
  { t: 'Mutterschutz und Mutterschaftsgeld', calm: 'Nichts zu optimieren. Antrag stellen, fertig.',
    body: '<p>6 Wochen vor dem ET bis 8 Wochen nach der Geburt muss die Schwangere nicht arbeiten (vorher freiwillig, danach verboten). Bei Früh- oder Mehrlingsgeburten 12 Wochen danach.</p><p>Das Netto läuft praktisch weiter: Die Krankenkasse zahlt bis 13 € pro Tag, der Arbeitgeber stockt auf das durchschnittliche Netto der letzten 3 Monate auf.</p><ul><li>Kündigungsschutz ab Beginn der Schwangerschaft bis 4 Monate nach der Geburt, sobald der Arbeitgeber Bescheid weiß.</li><li>Mutterschaftsgeld wird aufs Elterngeld angerechnet, die ersten ca. 2 Monate zählen als Elterngeld-Monate der Mutter.</li></ul><p><b>Für wen relevant:</b> jede angestellte Schwangere.</p>' },
  { t: 'Elterngeld', calm: 'Wer mehr als ca. 4.400 € brutto verdient, bekommt ohnehin den Höchstbetrag. Da gibt es nichts zu optimieren.',
    body: '<p>Elterngeld ersetzt einen Teil des Einkommens, wenn ihr nach der Geburt weniger oder gar nicht arbeitet: <b>65 % des Elterngeld-Nettos</b> (bei kleinen Einkommen mehr), <b>mindestens 300 €, höchstens 1.800 €</b> im Monat.</p><ul><li><b>Basiselterngeld:</b> bis zu 14 Monate für beide zusammen, eine Person max. 12.</li><li><b>ElterngeldPlus:</b> halber Betrag, doppelt so lange. Lohnt sich bei Teilzeit.</li><li><b>Partnerschaftsbonus:</b> 2 bis 4 extra Plus-Monate, wenn beide gleichzeitig 24 bis 32 Stunden arbeiten.</li><li><b>Gleichzeitig</b> Basiselterngeld nur einen Monat lang, in den ersten 12 Lebensmonaten.</li><li><b>Einkommensgrenze:</b> 175.000 € zu versteuerndes Einkommen zusammen.</li><li><b>Antrag</b> nach der Geburt, rückwirkend nur 3 Monate. Vorab online ausfüllen und zwischenspeichern geht.</li></ul><p><b>Für wen relevant:</b> alle, die nach der Geburt weniger arbeiten.</p><p><a href="https://familienportal.de/familienportal/rechner-antraege/elterngeldrechner" target="_blank" rel="noopener">Elterngeldrechner mit Planer (familienportal.de)</a></p>' },
  { t: 'Elternzeit', calm: 'Die Mutter hat durch den Mutterschutz automatisch Zeit. Ihre Anmeldung muss erst kurz nach der Geburt da sein.',
    body: '<p>Elternzeit ist die unbezahlte Freistellung, das Geld dazu ist das Elterngeld. Beides wird getrennt beantragt.</p><ul><li>Bis zu 3 Jahre pro Elternteil, beide dürfen gleichzeitig.</li><li><b>Anmeldung in Textform (Brief oder E-Mail), spätestens 7 Wochen vor Beginn.</b> Formulierung bei Start zur Geburt: „ab dem Tag der Geburt“.</li><li>Kündigungsschutz ab der Anmeldung, frühestens 8 Wochen vor Beginn.</li><li>Teilzeit bis 32 Stunden pro Woche erlaubt.</li><li>Urlaub darf pro vollem Monat Elternzeit um 1/12 gekürzt werden. Tipp: Resturlaub vorher nehmen oder anhängen.</li></ul>' },
  { t: 'Kindergeld', calm: 'Einmal beantragen, läuft dann bis zum 18. Geburtstag.',
    body: '<p>259 € pro Monat und Kind (2026), für 2027 sind 267 € geplant. Beantragen bei der Familienkasse, sobald das Baby seine Steuer-ID hat (kommt per Post). Rückwirkend bis 6 Monate.</p>' },
  { t: 'Steuerklasse: lohnt sich ein Wechsel?', calm: 'Für viele Paare gar nicht relevant. Nur wenn eine Person deutlich länger Elterngeld nimmt und unter dem Höchstbetrag liegt.',
    body: '<p>Elterngeld richtet sich nach dem Netto. Wechselt die Person, die länger Elterngeld bekommt, in Steuerklasse III (der andere in V), steigt ihr Elterngeld. Die Jahressteuer bleibt gleich, das gleicht die Steuererklärung aus.</p><ul><li>Zählt nur, wenn die neue Klasse in <b>mindestens 7 der 12 Monate</b> vor dem Mutterschutz galt.</li><li>Die neue Klasse gilt ab dem Monat nach dem Antrag (ELSTER).</li><li><b>Nicht relevant:</b> bei gleich langer Aufteilung, wenn beide über ca. 4.400 € brutto liegen oder der ET zu nah ist.</li></ul>' },
  { t: 'Elterngeld-Reform 2027', calm: 'Gilt erst für Geburten ab 1. November 2027 und ist noch nicht beschlossen.',
    body: '<p>Die Bundesregierung hat im November 2026 eine Reform auf den Weg gebracht: 80 % in den ersten 4 Monaten pro Elternteil, danach 50 %, Höchstbetrag 1.900 €, kein Partnerschaftsbonus mehr. Bundestag und Bundesrat stehen noch aus.</p>' },
  { t: 'Tipps, die das Leben leichter machen', calm: '',
    body: '<ul><li>Gleich mehrere Geburtsurkunden beantragen (Elterngeld, Kindergeld, Kasse).</li><li>Elterngeld ist steuerfrei, erhöht aber den Steuersatz (Progressionsvorbehalt). Eine kleine Nachzahlung ist normal.</li><li>Viele Kassen zahlen Extras wie Geburtsvorbereitung für Partner oder Hebammen-Rufbereitschaft.</li><li>Bezahlte Partner-Freistellung direkt nach der Geburt gibt es bisher nicht, Partnermonate und Urlaub sind der übliche Weg.</li></ul>' }
];
export const GUIDE_SOURCES = [
  ['familienportal.de: Elterngeld', 'https://familienportal.de/familienportal/familienleistungen/elterngeld'],
  ['familienportal.de: Elternzeit', 'https://familienportal.de/familienportal/familienleistungen/elternzeit'],
  ['familienportal.de: Mutterschaftsleistungen', 'https://familienportal.de/familienportal/familienleistungen/mutterschaftsleistungen'],
  ['Familienkasse: Kindergeld', 'https://www.arbeitsagentur.de/familie-und-kinder/kindergeld']
];
