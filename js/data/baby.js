// Die ersten drei Monate mit Baby: Wochenseiten, „Ist das normal?“, Fristen ab der Geburt, Bingo, Erste Male.
// Texte sprechen von „Babys“ allgemein, damit sie auch bei Zwillingen stimmen. In beiden Repos identisch halten.
// Jede medizinische Aussage ist mit einer Quelle aus src belegt. Belegliste: project-files/nach-der-geburt/belege.md
export const BABY_STAND = 'Dezember 2026';

export const BABY_SOURCES = {
  gba: ['G-BA: Kinderuntersuchungsheft (Juni 2026)', 'https://www.g-ba.de/downloads/17-98-4160/2026-06-18_G-BA_Kinderuntersuchungsheft_WEB_WZ_PW.pdf'],
  stiko: ['RKI: STIKO-Empfehlungen 2026', 'https://edoc.rki.de/bitstream/handle/176904/13181/EB-4-2026.pdf?sequence=1'],
  menb: ['RKI: Meningokokken B, Sicherheit der Impfung', 'https://www.rki.de/SharedDocs/FAQs/DE/Impfen/Meningokokken/FAQ_MenB_Sicherheit_und_Wirksamkeit.html'],
  frueh: ['RKI: Impfen bei Frühgeborenen', 'https://www.rki.de/DE/Themen/Infektionskrankheiten/Impfen/Impfthemen-A-Z/F/Fruehgeburtlichkeit.html'],
  hilfe: ['gesund.bund.de: Unterstützung nach der Geburt', 'https://gesund.bund.de/unterstuetzung-fuer-familien-nach-der-geburt'],
  wb: ['gesund.bund.de: Wochenbett', 'https://gesund.bund.de/wege-im-gesundheitswesen/schwangerschaft-und-geburt/nach-der-geburt/wochenbett'],
  wbd: ['gesund.bund.de: Wochenbettdepression', 'https://gesund.bund.de/wochenbettdepression'],
  fieber: ['BIÖG: Fieber bei Kindern', 'https://www.kindergesundheit-info.de/fileadmin/user_upload/kindergesundheit-info.de/Infografiken/Infografiken_als_PDF/Fieber-bei-Kindern_BIOEG_kindergesundheit-info.pdf'],
  arzt: ['BIÖG: Wann ein Arztbesuch zwingend ist', 'https://www.kindergesundheit-info.de/themen/krankes-kind/krankheitszeichen/arztbesuch-zwingend/'],
  erbr: ['BIÖG: Erbrechen bei Babys', 'https://www.kindergesundheit-info.de/themen/krankes-kind/krankheitszeichen/erbrechen-von-babys-und-kleinkindern/'],
  msde: ['MSD Manual: Erbrechen bei Säuglingen', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-kindern/symptome-bei-s%C3%A4uglingen-und-kindern/erbrechen-bei-s%C3%A4uglingen-und-kindern'],
  schrei: ['BIÖG: Schreientwicklung', 'https://www.kindergesundheit-info.de/fileadmin/user_upload/kindergesundheit-info.de/Infografiken/Infografiken_als_PDF/Schreientwicklung-Babys_BIOEG_kindergesundheit-info.pdf'],
  schreigv: ['gesundheit.gv.at: Schreibaby', 'https://www.gesundheit.gv.at/leben/eltern/nach-der-geburt/schreibaby.html'],
  schuett: ['LGL Bayern: Schütteltrauma', 'https://www.lgl.bayern.de/gesundheit/praevention/kindergesundheit/schuetteltrauma/index.htm'],
  gewicht: ['BIÖG: Gewichtsentwicklung', 'https://www.kindergesundheit-info.de/themen/ernaehrung/0-12-monate/gewichtsentwicklung/'],
  still: ['BIÖG: Stillstart', 'https://www.kindergesundheit-info.de/themen/ernaehrung/stillen/stillstart/'],
  milch: ['Gesund ins Leben: Habe ich genug Milch?', 'https://www.gesund-ins-leben.de/fuer-familien/das-1-lebensjahr/habe-ich-genug-milch-beim-stillen/'],
  schlaf: ['BIÖG: Babyschlaf', 'https://www.kindergesundheit-info.de/themen/schlafen/0-12-monate/babyschlaf/'],
  muede: ['BIÖG: Schlafmangel der Eltern', 'https://www.kindergesundheit-info.de/themen/schlafen/alltagstipps/0-12-monate/schlafmangel-eltern/'],
  sicher: ['LGL Bayern: Sicherer Babyschlaf', 'https://www.lgl.bayern.de/gesundheit/praevention/kindergesundheit/sicherer_babyschlaf/index.htm'],
  beweg: ['BIÖG: Bewegungsentwicklung', 'https://www.kindergesundheit-info.de/themen/entwicklung/0-12-monate/bewegungsentwicklung/'],
  aufg: ['BIÖG: Entwicklungsaufgaben', 'https://www.kindergesundheit-info.de/themen/entwicklung/0-12-monate/entwicklungsaufgaben/'],
  tk: ['TK: Zweiter bis sechster Lebensmonat', 'https://www.tk.de/techniker/gesundheit-foerdern/schwangerschaft-und-geburt/zweiter-bis-sechster-lebensmonat-2060002'],
  neu: ['NHS Healthier Together: Neugeborene, was ist normal? (englisch)', 'https://healthiertogether.westlondon.nhs.uk/national/worried-your-baby-unwell-under-3-months/worried-about-your-baby-whats-normal-and-whats-not'],
  gelb: ['NHS: Gelbsucht bei Neugeborenen (englisch)', 'https://www.nhs.uk/conditions/jaundice-in-babies/'],
  gelbmsd: ['MSD Manual: Gelbsucht beim Neugeborenen', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-kindern/erkrankungen-der-verdauungsorgane-und-der-leber-bei-neugeborenen/gelbsucht-beim-neugeborenen'],
  nabel: ['Apotheken Umschau: Nabelpflege', 'https://www.apotheken-umschau.de/familie/kindergesundheit/richtige-nabelpflege-bei-neugeborenen-791743.html'],
  haut: ['Apotheken Umschau: Pickelchen beim Baby', 'https://www.apotheken-umschau.de/familie/kindergesundheit/pickelchen-beim-baby-was-steckt-dahinter-792799.html'],
  vitd: ['BfR: Vitamin D bei Säuglingen', 'https://www.bfr.bund.de/mitteilung/vitamin-d-vergiftung-bei-saeuglingen/'],
  trage: ['Apotheken Umschau: Tragetücher und Tragehilfen', 'https://www.apotheken-umschau.de/familie/freizeit-alltag/ausstattung/tragetuecher-und-tragehilfen-was-beachten-791883.html'],
  korr: ['Raising Children Network: Korrigiertes Alter (englisch)', 'https://raisingchildren.net.au/newborns/premature-babies-sick-babies/development/corrected-age'],
  fluss: ['familienplanung.de: Wochenfluss', 'https://www.familienplanung.de/schwangerschaft/nach-der-geburt/das-wochenbett-von-a-bis-z/die-mutter-im-wochenbett/wochenfluss/'],
  nachw: ['familienplanung.de: Nachwehen', 'https://www.familienplanung.de/schwangerschaft/nach-der-geburt/das-wochenbett-von-a-bis-z/die-mutter-im-wochenbett/nachwehen/'],
  gebm: ['familienplanung.de: Rückbildung der Gebärmutter', 'https://www.familienplanung.de/schwangerschaft/nach-der-geburt/das-wochenbett-von-a-bis-z/die-mutter-im-wochenbett/gebaermutter-rueckbildung/'],
  fiebm: ['familienplanung.de: Fieber im Wochenbett', 'https://www.familienplanung.de/schwangerschaft/nach-der-geburt/das-wochenbett-von-a-bis-z/die-mutter-im-wochenbett/fieber/'],
  thromb: ['familienplanung.de: Thrombosen', 'https://www.familienplanung.de/schwangerschaft/nach-der-geburt/das-wochenbett-von-a-bis-z/die-mutter-im-wochenbett/thrombosen/'],
  blues: ['familienplanung.de: Baby-Blues', 'https://www.familienplanung.de/schwangerschaft/nach-der-geburt/das-wochenbett-von-a-bis-z/die-mutter-im-wochenbett/baby-blues/'],
  psych: ['familienplanung.de: Psychische Erkrankungen im Wochenbett', 'https://www.familienplanung.de/schwangerschaft/nach-der-geburt/das-wochenbett-von-a-bis-z/die-mutter-im-wochenbett/psychische-erkrankungen/'],
  becken: ['familienplanung.de: Beckenboden', 'https://www.familienplanung.de/schwangerschaft/nach-der-geburt/das-wochenbett-von-a-bis-z/die-mutter-im-wochenbett/beckenboden/'],
  ksnaht: ['familienplanung.de: Kaiserschnitt, Wundheilung', 'https://www.familienplanung.de/schwangerschaft/nach-der-geburt/das-wochenbett-von-a-bis-z/die-mutter-im-wochenbett/kaiserschnitt-wundheilung/'],
  sport: ['familienplanung.de: Sport nach der Geburt', 'https://www.familienplanung.de/schwangerschaft/nach-der-geburt/das-wochenbett-von-a-bis-z/die-mutter-im-wochenbett/sport/'],
  verh: ['familienplanung.de: Verhütung nach der Geburt', 'https://www.familienplanung.de/verhuetung/verhuetungsthemen/verhuetung-nach-der-geburt/'],
  msdm: ['MSD Manual: Versorgung nach der Geburt', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-frauen/versorgung-nach-der-geburt/%C3%BCbersicht-%C3%BCber-die-versorgung-nach-der-geburt'],
  nhsb: ['NHS: Dein Körper nach der Geburt (englisch)', 'https://www.nhs.uk/pregnancy/labour-and-birth/your-body/'],
  verletz: ['familienplanung.de: Geburtsverletzungen', 'https://www.familienplanung.de/schwangerschaft/geburt/rund-um-die-geburt/verletzungen/'],
  blase: ['familienplanung.de: Blasenschwäche nach der Geburt', 'https://www.familienplanung.de/schwangerschaft/nach-der-geburt/das-wochenbett-von-a-bis-z/die-mutter-im-wochenbett/blasenschwaeche-inkontinenz/'],
  brust: ['gesundheit.gv.at: Brustentzündung in der Stillzeit', 'https://www.gesundheit.gv.at/leben/eltern/nach-der-geburt/baby/brustentzuendung-stillzeit1.html'],
  haar: ['Patient.info: Haarausfall nach der Geburt', 'https://de.patient.info/news-and-features/how-to-cope-with-postpartum-hair-loss'],
  vater: ['aponet.de: Depression bei Vätern nach der Geburt', 'https://www.aponet.de/artikel/wochenbettdepression-bei-vaetern-hilfe-wenn-papa-leidet-32170'],
  essen: ['gesundheit.gv.at: Ernährung in der Stillzeit', 'https://www.gesundheit.gv.at/leben/eltern/nach-der-geburt/baby/ernaehrung-stillen.html'],
  praee: ['MSD Manual: Präeklampsie und Eklampsie', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-frauen/schwangerschaftskomplikationen/pr%C3%A4eklampsie-und-eklampsie'],
  mschutz: ['Familienportal des Bundes: Mutterschutzfrist', 'https://familienportal.de/familienportal/familienleistungen/mutterschutz/wie-lange-besteht-der-mutterschutz-vor-und-nach-der-geburt--125046']
};

// Lange gültige Warnzeichen, stehen auf mehreren Seiten gleich
const CALL_BABY = 'Fieber ab 38 °C in den ersten drei Monaten, kaum Trinken, sehr wenig nasse Windeln oder ein Baby, das ungewöhnlich schlapp ist: gleich in die Kinderarztpraxis, abends und am Wochenende 116 117. Bei Atemnot, blauen Lippen oder wenn es sich nicht wecken lässt: 112.';
const CALL_MUM = 'Eine Binde pro Stunde über mehr als zwei Stunden, Fieber ab 38 °C, übel riechender Wochenfluss, ein schmerzendes geschwollenes Bein oder starke Kopfschmerzen mit Sehstörungen: sofort anrufen. Bei Atemnot oder Brustschmerz 112.';

/* ---------- Zwölf Wochenseiten ---------- */
// Woche 1 = die ersten sieben Tage. up: was ansteht. Woche n beginnt am Tag (n - 1) * 7 nach der Geburt.
export const BABY_WEEKS = {
  1: { t: 'Ankommen', baby: 'Neugeborene trinken oft, 8 bis 12 Mal in 24 Stunden ist üblich, gern abends und nachts am Stück. Dass sie zuerst etwas abnehmen, gehört dazu. Der erste Stuhl ist schwarzgrün und klebrig, nach ein paar Tagen wird er gelb.',
    body: 'Der Milcheinschuss kommt meist zwischen dem 2. und 4. Tag. Der Wochenfluss ist am Anfang blutig, und Nachwehen können beim Stillen stärker sein. Wärme hilft oft, nach Schmerzmitteln darfst du fragen.',
    partner: 'Du bist jetzt Türsteher:in. Besuch darf warten, auch der nette. Wickeln, kochen und das Handy beantworten sind deine Bühne.',
    know: 'In den ersten zehn Tagen darf die Hebamme bis zu 20 Mal kommen. Ihr müsst dafür nicht aufräumen.',
    up: ['U2 zwischen dem 3. und 10. Lebenstag, oft noch in der Klinik', 'Für Babys, die zwischen Oktober und März geboren werden: RSV-Schutz möglichst jetzt', 'Geburt beim Standesamt melden, falls das nicht die Klinik macht'],
    ask: [['Trinken und Gewicht: Passt alles so?', 'Hebamme'], ['Wie pflege ich die Naht am besten?', 'Hebamme']],
    call: CALL_MUM, src: ['still', 'gewicht', 'neu', 'fluss', 'nachw', 'hilfe', 'gba', 'stiko', 'msdm', 'nhsb'] },
  2: { t: 'Baby Blues oder mehr?', baby: 'Jetzt sollte das Geburtsgewicht ungefähr wieder erreicht sein, das prüft die Hebamme beim Wiegen. Volle Windeln sind das beste Zeichen: 6 bis 8 nasse in 24 Stunden heißen, es kommt genug an. Der Nabelrest fällt meist um den zehnten Tag ab.',
    body: 'Grundloses Weinen in den ersten Tagen ist meist der Baby Blues, und der zieht von allein weiter. Hält es länger als zwei Wochen an, sprich es an. Der Wochenfluss wird langsam bräunlich.',
    partner: 'Frag nicht „Alles gut?“, sondern „Wie war heute für dich?“. Und achte auch auf dich: Etwa jeder zehnte Vater rutscht rund um die Geburt selbst in eine Depression.',
    know: 'Schonen heißt liegen, nicht nur sitzen und dabei Wäsche falten. Schafft ihr den Haushalt nicht, kann es mit ärztlicher Bescheinigung eine Haushaltshilfe von der Krankenkasse geben.',
    up: ['Termin für die U3 ausmachen, falls noch nicht passiert', 'Nachsorgetermin in der Frauenarztpraxis ausmachen'],
    ask: [['Ist das Geburtsgewicht wieder erreicht?', 'Hebamme'], ['Ich bin oft traurig. Ist das noch der Baby Blues?', 'Hebamme']],
    call: 'Bei Gedanken, dir oder dem Baby etwas anzutun, bei großer Angst oder Verwirrtheit: nicht bis morgen warten. 112, oder die Telefonseelsorge unter 0800 111 0 111, rund um die Uhr.', src: ['gewicht', 'neu', 'blues', 'wbd', 'psych', 'fluss', 'vater', 'hilfe', 'wb'] },
  3: { t: 'Es wird lauter', baby: 'Viele Babys schreien ab der zweiten Woche mehr, vor allem in den ersten zwei Monaten. Das liegt nicht an euch. Sie müssen erst lernen, zwischen Wachsein und Schlafen zu wechseln.',
    body: 'Der Wochenfluss wird heller. Etwa zwei Wochen nach der Geburt ist die Gebärmutter von außen nicht mehr zu tasten.',
    partner: 'Übernimm die Schreischicht, bevor jemand darum bitten muss. Kopfhörer sind erlaubt, solange du das Baby im Blick hast.',
    know: 'Schreien ist kein Zeugnis. Auch gesunde Babys schreien im Schnitt zwei bis drei Stunden am Tag.',
    up: ['Elterngeld-Antrag anfangen: Rückwirkend gibt es nur drei Monate', 'Fragen für die U3 sammeln'],
    ask: [['Was beruhigt beim Schreien wirklich?', 'Hebamme'], ['Welche Griffe helfen bei Bauchweh?', 'Hebamme']],
    call: CALL_BABY, src: ['schrei', 'schreigv', 'schuett', 'fluss', 'gebm', 'arzt', 'fieber', 'neu'] },
  4: { t: 'Die U3', baby: 'In der 4. bis 5. Woche ist die U3. Dabei wird auch die Hüfte per Ultraschall angeschaut, und ihr sprecht über die ersten Impfungen. Den Kopf können Babys in dem Alter noch nicht selbst halten, also immer stützen.',
    body: 'Zwischen drei und acht Wochen nach der Geburt ist der Nachsorgetermin in der Frauenarztpraxis. Nach einem Kaiserschnitt oder Verletzungen geht das auch früher.',
    partner: 'Geh mit zur U3. Eine Person hört zu, die andere zieht das Baby an, das spontan wieder nackt sein möchte.',
    know: 'Schreibt Fragen vorher auf. Nach drei Nächten ohne Schlaf erinnert sich niemand an irgendwas.',
    up: ['U3 mit Hüft-Ultraschall und Impfberatung', 'Das gelbe Heft und den Impfausweis einpacken'],
    ask: [['Ist mit der Hüfte alles in Ordnung?', 'Kinderarzt'], ['Wann beginnen wir mit welchen Impfungen?', 'Kinderarzt']],
    call: CALL_BABY, src: ['gba', 'wb', 'beweg', 'arzt', 'fieber', 'neu'] },
  5: { t: 'Schlaf, irgendwie', baby: 'Babys schlafen in den ersten drei Monaten 16 bis 18 Stunden am Tag, nur eben nicht am Stück. Mit vier bis sechs Wochen wird es langsam etwas regelmäßiger. Mehrmals nachts aufzuwachen bleibt völlig normal.',
    body: 'Schlafmangel ist anstrengend, das bildest du dir nicht ein. Leg dich hin, wenn das Baby schläft. Die Spülmaschine läuft nicht weg.',
    partner: 'Teilt die Nacht in Schichten. Vier Stunden am Stück für jede:n von euch schlagen acht Stunden, in denen beide halb wach liegen.',
    know: 'Sicher schlafen heißt: immer auf dem Rücken, im eigenen Bett in eurem Zimmer, im Schlafsack, ohne Kissen und lose Decke, rauchfrei und bei höchstens etwa 18 °C. Mit Baby auf dem Sofa einzuschlafen ist besonders riskant.',
    up: ['U3, falls noch offen: bis zum Ende dieser Woche', 'Kindergeld beantragen, sobald die Steuer-ID da ist'],
    ask: [['Schläft das Baby so sicher, wie wir es machen?', 'Hebamme'], ['Wie lange geben wir Vitamin D?', 'Kinderarzt']],
    call: CALL_BABY, src: ['schlaf', 'muede', 'sicher', 'gba', 'arzt', 'fieber', 'neu'] },
  6: { t: 'Der Schrei-Gipfel', baby: 'Um die sechste Woche schreien die meisten Babys am meisten. Danach wird es bei den meisten weniger. Zur Entschädigung kommt um diese Zeit oft das erste Lächeln, das wirklich euch meint.',
    body: 'Der Wochenfluss hört etwa jetzt auf. Mit anstrengendem Sport und Schwimmen wartest du am besten bis nach den ersten sechs Wochen, Spazieren geht vorher.',
    partner: 'Wenn du merkst, dass die Wut kommt: Baby auf den Rücken ins Bett legen, Zimmer verlassen, durchatmen, Hilfe holen. Das ist kein Versagen, sondern genau richtig.',
    know: 'Ein Baby niemals schütteln, auch nicht kurz. Das kann lebensgefährlich sein. Wird es zu viel: Elterntelefon 0800 111 0 550. Schreiambulanzen in eurer Nähe findet ihr über elternsein.info.',
    up: ['Rotavirus-Impfung: ab sechs Wochen möglich, also Termin machen', 'Nachsorgetermin, falls noch offen'],
    ask: [['Gibt es in der Nähe eine Schreiambulanz?', 'Kinderarzt'], ['Welche Rotavirus-Impfung nehmen Sie, und wann ist die nächste Dosis?', 'Kinderarzt']],
    call: 'Schreit das Baby anders als sonst, schrill oder ohne Pause, trinkt es schlecht oder hat es Fieber ab 38 °C: Kinderarztpraxis oder 116 117. Wurde es geschüttelt, sofort 112.', src: ['schrei', 'schreigv', 'schuett', 'tk', 'fluss', 'sport', 'hilfe', 'stiko', 'fieber'] },
  7: { t: 'Wieder ein Körper', baby: 'Babys sind jetzt länger wach und schauen Gesichter an. Mehr Programm als euer Gesicht braucht es nicht. Auf dem Wickeltisch immer eine Hand am Baby lassen, die erste Drehung kommt unangekündigt.',
    body: 'Beim Nachsorgetermin geht es um Heilung, Beckenboden und Verhütung. Ohne Stillen kann der erste Eisprung schon nach vier bis sechs Wochen kommen, also noch vor der ersten Periode. Auch Stillen schützt nur unter strengen Bedingungen.',
    partner: 'Sex hat keinen Stichtag. Die Lust kommt bei jeder und jedem in eigenem Tempo zurück. Fragen ist gut, drängen nicht, und kuscheln zählt.',
    know: 'Beim Husten oder Niesen etwas Urin zu verlieren ist nach der Geburt häufig. Sprich es an, das lässt sich trainieren.',
    up: ['Erste Rotavirus-Impfung, ab sechs Wochen', 'Nachsorgetermin bis acht Wochen nach der Geburt', 'Rückbildungskurs: üblich ist der Start nach sechs bis acht Wochen'],
    ask: [['Ist alles gut verheilt, und was darf ich wieder?', 'Praxis'], ['Welche Verhütung passt zum Stillen?', 'Praxis']],
    call: CALL_MUM, src: ['beweg', 'wb', 'verh', 'becken', 'nhsb', 'sport', 'stiko', 'msdm'] },
  8: { t: 'Mutterschutz endet', baby: 'Viele Babys lächeln jetzt zurück. Rund um zwei Monate steht die erste große Impfrunde an: Sechsfach, Pneumokokken und Meningokokken B.',
    body: 'Der Mutterschutz endet normalerweise acht Wochen nach der Geburt. Bei Früh- und Mehrlingsgeburten sind es zwölf. Kam das Baby vor dem errechneten Termin, werden die fehlenden Tage hinten angehängt.',
    partner: 'Merkt euch den Impftermin beide und haltet danach den Tag frei. Ein müdes, quengeliges Baby auf dir ist dann ein guter Plan.',
    know: 'Nach der Impfung gegen Meningokokken B ist Fieber häufig. Deshalb wird vorbeugend Paracetamol empfohlen. Lasst euch in der Praxis sagen, wie viel und wann.',
    up: ['Impftermin für zwei Monate ausmachen', 'Rückbildungskurs starten: Kasse zahlt, wenn er bis Ende des vierten Monats beginnt', 'Prüfen, ob die Elternzeit angemeldet ist'],
    ask: [['Wie viel Paracetamol geben wir nach der Impfung, und wann?', 'Kinderarzt'], ['Ist mein Bauch bereit für den Rückbildungskurs?', 'Hebamme']],
    call: CALL_BABY, src: ['tk', 'stiko', 'menb', 'mschutz', 'sport', 'arzt', 'fieber', 'neu'] },
  9: { t: 'Wer macht was?', baby: 'Bei der ersten großen Impfrunde bekommen Babys mehrere Impfungen an einem Termin. Haltet es dabei im Arm und nehmt etwas zu trinken mit.',
    body: 'Der Körper hat neun Monate gebraucht und darf auch fürs Zurück seine Zeit nehmen. Beckenbodenübungen helfen am besten regelmäßig, nicht heldenhaft.',
    partner: 'Nimm dir ganze Aufgaben, nicht einzelne Handgriffe. „Ich mache die Wäsche“ heißt auch, zu merken, dass keine Bodys mehr da sind.',
    know: 'Setzt euch zehn Minuten hin und schreibt auf, wer woran denkt. Nicht, wer was tut. Der Unterschied ist meistens die Überraschung des Abends.',
    up: ['Impfungen mit zwei Monaten: Sechsfach, Pneumokokken, Meningokokken B', 'Aufgaben neu verteilen, unter Planen geht das mit einem Tipp auf den Namen'],
    ask: [['Wann ist die nächste Impfrunde?', 'Kinderarzt'], ['Wie erkenne ich, dass der Beckenboden noch Hilfe braucht?', 'Hebamme']],
    call: 'Fieber kurz nach der Impfung ist häufig. Hält es länger als 48 Stunden an, trinkt das Baby schlecht, wirkt es krank oder seid ihr unsicher: anrufen. Bei Atemnot oder starker Schlappheit 112.', src: ['stiko', 'menb', 'becken', 'neu', 'arzt'] },
  10: { t: 'Raus aus der Wohnung', baby: 'Viele Babys mögen Bewegung und Nähe, beides gibt es in der Trage. Der Kopf soll frei beweglich sein, die Nase frei, die Beine angehockt und leicht gespreizt. Mit dem Gesicht nach vorn erst ab etwa fünf bis sechs Monaten.',
    body: 'Zieht oder drückt es beim Tragen nach unten, ist das ein Zeichen für mehr Pause. Frag im Rückbildungskurs oder deine Hebamme, wie du beckenbodenschonend hebst.',
    partner: 'Eine Runde nur ihr zwei, du und das Baby. Zwei Stunden, ohne Zwischenfragen per Handy. Das tut allen gut.',
    know: 'Plant die Zeit zum Losgehen großzügig. Die letzte volle Windel kommt immer an der Haustür.',
    up: ['Offene Hebammentermine nutzen, das geht bis zwölf Wochen nach der Geburt', 'Termin für die U4 ausmachen'],
    ask: [['Sitzt das Baby in der Trage richtig?', 'Hebamme'], ['Wie hebe ich, ohne den Beckenboden zu belasten?', 'Hebamme']],
    call: CALL_BABY, src: ['trage', 'becken', 'hilfe', 'gba', 'arzt', 'fieber', 'neu'] },
  11: { t: 'Paar bleiben', baby: 'Babys probieren jetzt ihre Stimme aus. Antwortet ruhig, ein Gespräch aus lauter „Agu“ ist auch eins.',
    body: 'Fallen dir bald die Haare aus, ist das keine Katastrophe. Das passiert oft drei bis vier Monate nach der Geburt und gibt sich in der Regel von allein.',
    partner: 'Ihr braucht keinen Date-Abend mit Reservierung. Zehn Minuten Sofa ohne Handy und ohne Logistik reichen für den Anfang.',
    know: 'Ihr seid nicht zerstritten, ihr seid müde. Schwierige Themen auf morgen Vormittag zu verschieben ist kein Ausweichen.',
    up: ['Hebamme: die letzten Fragen sammeln', 'U4 im dritten bis vierten Lebensmonat'],
    ask: [['Was sollten wir noch besprechen, bevor die Betreuung endet?', 'Hebamme'], ['Ich bin seit Wochen erschöpft. Was kann dahinterstecken?', 'Praxis']],
    call: 'Seid ihr seit mehr als zwei Wochen nur noch traurig, leer oder gereizt, dann holt euch Hilfe. Das gilt für euch beide. Hausarztpraxis, Hebamme oder 116 117.', src: ['tk', 'haar', 'wbd', 'vater', 'hilfe', 'gba'] },
  12: { t: 'Blick zurück', baby: 'Das Schreien lässt gegen Ende des dritten Monats meist nach. Mit etwa drei Monaten können Babys den Kopf in Bauchlage halten, und die meisten haben einen eigenen Rhythmus für Tag und Nacht. Manche brauchen länger, auch das ist in Ordnung.',
    body: 'Die Hebamme begleitet bis zwölf Wochen nach der Geburt, bei Stillfragen auch länger. Alles, was noch zieht, drückt oder dich beschäftigt, darf in dieses letzte Gespräch.',
    partner: 'Sag heute laut, was gut gelaufen ist. Fang bei der anderen Person an.',
    know: 'Zwölf Wochen. Ihr habt vermutlich hunderte Windeln gewechselt und seid immer noch da. Das ist die ganze Statistik, die zählt.',
    up: ['U4 im dritten bis vierten Lebensmonat', 'Zweite Impfrunde mit vier Monaten vormerken', 'Elterngeld abgeschickt? Rückwirkend gibt es nur drei Monate'],
    ask: [['Ist die Entwicklung so, wie sie sein soll?', 'Kinderarzt'], ['Liegt der Kopf oft auf einer Seite: Müssen wir etwas tun?', 'Kinderarzt']],
    call: CALL_BABY, src: ['schreigv', 'beweg', 'aufg', 'hilfe', 'gba', 'stiko', 'arzt', 'fieber', 'neu'] }
};
// Hinweis auf den Wochenseiten, wenn das Baby mehr als drei Wochen vor dem Termin kam
export const EARLY_NOTE = 'Kam ein Baby deutlich früher, rechnet man bei der Entwicklung die fehlenden Wochen ab. Lächeln oder Kopfheben kommen dann entsprechend später. Impfungen richten sich trotzdem nach dem echten Geburtstag, bei sehr frühen Babys kann eine Dosis dazukommen. Den genauen Plan macht die Kinderarztpraxis.';

/* ---------- Ist das normal? ---------- */
// g = typisch, y = bald ansprechen, r = sofort anrufen
export const BABY_NORMAL = [
  { n: 'Fieber', g: '', y: 'Kommt es in den ersten 48 Stunden nach einer Impfung, ist das häufig. Ruft trotzdem an, wenn ihr unsicher seid.', r: 'In den ersten drei Monaten ab 38 °C immer sofort in die Praxis, abends und am Wochenende 116 117. Nicht erst abwarten, ob es sinkt.', src: ['fieber', 'arzt', 'neu'] },
  { n: 'Schreit viel', g: 'Zwei bis drei Stunden am Tag sind Durchschnitt. Meist wird es bis zur sechsten Woche mehr und danach weniger.', y: 'Wenn ihr nicht mehr könnt oder euch Sorgen macht. Hebamme, Kinderarztpraxis und Schreiambulanzen kennen das gut.', r: 'Bei schrillem, ungewohntem Schreien, mit Fieber oder wenn das Baby nicht trinkt. Merkst du, dass du die Beherrschung verlierst: Baby auf den Rücken ins Bett legen, rausgehen, Hilfe holen. Nie schütteln.', src: ['schrei', 'schreigv', 'schuett', 'arzt'] },
  { n: 'Trinkt wenig oder ständig', g: '8 bis 12 Mal in 24 Stunden ist üblich, abends oft fast ohne Pause. 6 bis 8 nasse Windeln am Tag zeigen, dass genug ankommt.', y: 'Wenn das Geburtsgewicht nach etwa zwei Wochen nicht wieder erreicht ist oder das Stillen weh tut.', r: 'Wenn das Baby nicht trinken will, weniger als alle acht Stunden eine nasse Windel hat oder Lippen und Zunge trocken sind.', src: ['still', 'gewicht', 'milch', 'arzt'] },
  { n: 'Spucken', g: 'Kleine Mengen nach dem Trinken, gern auf das frische Shirt, sind normal.', y: 'Wenn viel Milch wieder herauskommt oder das Gewicht nicht steigt.', r: 'Bei kräftigem, wiederholtem Erbrechen, bei grünem oder blutigem Erbrochenen oder wenn Fieber oder Durchfall dazukommen.', src: ['erbr', 'msde', 'neu'] },
  { n: 'Farbe vom Stuhl', g: 'Erst schwarzgrün und klebrig, dann grünlich, nach etwa einer Woche gelb. Mit Muttermilch weich und körnig, mit Pre-Nahrung fester.', y: 'Wenn ihr unsicher seid: Windel fotografieren, das ist in Praxen ein völlig normales Foto.', r: 'Bei weißem oder sehr blassem, cremefarbenem Stuhl noch am selben Tag anrufen, bei mehr als vier Durchfällen in 24 Stunden auch.', src: ['gelbmsd', 'gelb', 'neu', 'arzt'] },
  { n: 'Gelbe Haut', g: 'Mehr als die Hälfte der Neugeborenen wird etwas gelb, am stärksten um den dritten Tag. Nach etwa zwei Wochen ist es meist weg.', y: 'Zeigt es der Hebamme beim nächsten Besuch, auch wenn alles gut wirkt.', r: 'Wenn es am ersten Tag auftritt, stärker wird, länger als zwei Wochen bleibt, der Stuhl blass oder der Urin dunkel ist: noch am selben Tag anrufen. Ist das Baby dazu schlapp oder trinkt schlecht: sofort in die Klinik.', src: ['gelbmsd', 'gelb', 'neu'] },
  { n: 'Nabel', g: 'Der Rest trocknet und fällt meist um den zehnten Tag ab. Sauber und trocken halten reicht.', y: 'Wenn er nach zwei Wochen noch dran ist.', r: 'Wenn die Haut drumherum rot wird oder anschwillt, wenn es blutet, eitert oder unangenehm riecht: am selben Tag zeigen.', src: ['nabel', 'neu'] },
  { n: 'Pickel und Ausschlag', g: 'Rote Flecken mit hellem Punkt in den ersten zehn Tagen sind meist harmlos und verschwinden. Babyakne im Gesicht auch. Nicht ausdrücken, keine fettigen Cremes.', y: 'Wenn der Ausschlag nach ein paar Tagen nicht weggeht oder sehr stark ist.', r: 'Bei Ausschlag mit Fieber oder wenn das Baby krank wirkt.', src: ['haut', 'fieber'] },
  { n: 'Schluckauf, Niesen, Zucken', g: 'Alles sehr häufig. Neugeborene niesen, strecken sich und haben Schluckauf, ganz ohne Erkältung.', y: '', r: 'Wenn Arme oder Beine rhythmisch zucken und nicht aufhören, sobald ihr sie sanft haltet: 112.', src: ['neu'] },
  { n: 'Atmet unregelmäßig', g: 'Kurze Pausen von ein paar Sekunden sind bei Neugeborenen normal. Mit etwa sechs Wochen wird die Atmung gleichmäßiger.', y: '', r: 'Bei dauerhaft sehr schneller Atmung (über 70 Atemzüge pro Minute), Stöhnen bei jedem Atemzug, geblähten Nasenflügeln oder blauen Lippen: 112.', src: ['neu'] },
  { n: 'Verklebte Augen', g: 'Häufig, weil die Tränenkanäle noch nicht fertig sind.', y: 'Bei gelbem oder grünem Sekret, Rötung oder Schwellung in der Praxis zeigen.', r: '', src: ['neu'] },
  { n: 'Schläft kaum oder dauernd', g: '16 bis 18 Stunden am Tag, verteilt auf viele kurze Stücke. Mehrmals nachts wach zu werden ist normal.', y: 'Wenn euch der Schlafmangel an die Grenze bringt. Dafür gibt es Hilfe.', r: 'Wenn sich das Baby nicht wecken lässt: 112. Ist es viel schlapper als sonst: sofort in die Praxis.', src: ['schlaf', 'muede', 'neu', 'arzt'] }
];
export const MUM_NORMAL = [
  { n: 'Wochenfluss', g: 'Dauert etwa sechs Wochen: erst blutig, dann bräunlich, später gelblich und weißlich.', y: 'Wenn du unsicher bist, ob Menge oder Farbe passen, frag die Hebamme.', r: 'Wenn du über mehr als zwei Stunden jede Stunde eine Binde brauchst, bei sehr großen Blutklumpen oder wenn er plötzlich übel riecht.', src: ['fluss', 'msdm'] },
  { n: 'Nachwehen', g: 'Ein paar Tage lang, beim Stillen oft stärker. Wärme hilft vielen.', y: 'Wenn du ein Schmerzmittel brauchst: fragen, es gibt welche, die zum Stillen passen.', r: 'Bei starken Bauchschmerzen mit Fieber oder übel riechendem Wochenfluss.', src: ['nachw', 'fiebm', 'msdm'] },
  { n: 'Fieber', g: '', y: '', r: 'Ab 38 °C immer gleich Hebamme oder Praxis anrufen. Dahinter kann eine Entzündung an Gebärmutter, Brust oder Naht stecken, die behandelt werden muss.', src: ['fiebm', 'msdm'] },
  { n: 'Naht nach Riss oder Schnitt', g: 'Zieht und spannt am Anfang. Die Fäden lösen sich meist von selbst auf. Täglich mit Wasser waschen reicht.', y: 'Wenn sie nach ein paar Tagen eher mehr weh tut als weniger.', r: 'Bei Eiter, starker Rötung, zunehmenden Schmerzen oder Fieber.', src: ['verletz', 'msdm', 'fiebm', 'nhsb'] },
  { n: 'Kaiserschnittnaht', g: 'Die Hebamme schaut regelmäßig drauf. Duschen geht, sobald der Verband ab ist.', y: 'Wenn du dir beim Heben, Tragen oder beim Sport unsicher bist.', r: 'Bei starker Rötung, starken Schmerzen, Flüssigkeit aus der Wunde oder Fieber.', src: ['ksnaht', 'sport'] },
  { n: 'Harte oder rote Brust', g: 'Spannen beim Milcheinschuss ist normal. Eine harte, schmerzende Stelle ohne Fieber ist meist ein Milchstau. Weiter stillen oder abpumpen hilft.', y: 'Zeig es noch am selben Tag der Hebamme.', r: 'Mit Fieber, Schüttelfrost oder Gliederschmerzen ist es wahrscheinlich eine Entzündung: anrufen und trotzdem weiter stillen, wenn es geht.', src: ['still', 'brust', 'msdm'] },
  { n: 'Weinen und Stimmung', g: 'In den ersten Tagen kippt die Stimmung oft ohne Grund. Meist ist das nach Stunden oder Tagen vorbei.', y: 'Wenn Traurigkeit, Leere oder Angst zwei Wochen anhalten. Bis zu 15 von 100 Müttern bekommen eine Wochenbettdepression, und sie lässt sich gut behandeln.', r: 'Bei Gedanken, dir oder dem Baby etwas anzutun, bei Wahnvorstellungen oder starker Verwirrtheit: 112. Telefonseelsorge 0800 111 0 111, rund um die Uhr.', src: ['blues', 'wbd', 'psych'] },
  { n: 'Stimmung bei Partner:in', g: 'Müde, überfordert, gereizt: Das kennen fast alle.', y: 'Wenn es länger als zwei bis drei Wochen so bleibt, wenn Rückzug oder viel Arbeit dazukommen. Etwa jeder zehnte Vater ist betroffen.', r: 'Bei Gedanken an Selbstverletzung: 112 oder Telefonseelsorge 0800 111 0 111.', src: ['vater'] },
  { n: 'Urin verlieren', g: 'Beim Husten, Lachen oder Niesen in den ersten Wochen sehr häufig.', y: 'Wenn es bleibt: Beim Nachsorgetermin ansprechen, Beckenbodentraining hilft.', r: 'Wenn es beim Wasserlassen brennt und Fieber dazukommt.', src: ['blase', 'becken', 'msdm', 'nhsb'] },
  { n: 'Hämorrhoiden', g: 'Nach der Geburt häufig, meist nach Tagen oder wenigen Wochen weg. Viel trinken, Ballaststoffe, nicht pressen.', y: 'Wenn sie bluten oder stark schmerzen.', r: '', src: ['nhsb'] },
  { n: 'Kopfschmerzen', g: 'Schlafmangel und zu wenig trinken reichen als Erklärung oft aus.', y: 'Wenn sie häufig wiederkommen.', r: 'Bei starken Kopfschmerzen mit Sehstörungen sofort anrufen. Eine Präeklampsie kann auch noch in den ersten Wochen nach der Geburt auftreten.', src: ['praee', 'nhsb'] },
  { n: 'Schmerzen im Bein', g: '', y: '', r: 'Ist ein Bein geschwollen, gespannt oder bläulich, kann das eine Thrombose sein: sofort anrufen. Mit Atemnot oder Brustschmerz 112.', src: ['thromb', 'msdm', 'nhsb'] },
  { n: 'Haarausfall', g: 'Beginnt oft drei bis vier Monate nach der Geburt und gibt sich von allein. Kann ein paar Monate dauern.', y: 'Wenn es nach sechs bis acht Monaten nicht besser wird.', r: '', src: ['haar'] }
];
// Nummern ganz oben auf der Seite: [Name, Nummer zum Anzeigen, Nummer zum Wählen, Zusatz]
export const BABY_PHONES = [
  ['Notruf', '112', '112', 'Atemnot, blaue Lippen, nicht weckbar'],
  ['Ärztlicher Bereitschaftsdienst', '116\u00a0117', '116117', 'abends, nachts und am Wochenende'],
  ['Elterntelefon', '0800\u00a0111\u00a00\u00a0550', '08001110550', 'wenn alles zu viel wird, Mo bis Fr'],
  ['Telefonseelsorge', '0800\u00a0111\u00a00\u00a0111', '08001110111', 'rund um die Uhr, kostenlos']
];

/* ---------- Bingo und Erste Male ---------- */
// \u00AD trennt lange Wörter sauber auf den kleinen Feldern
export const BABY_BINGO = [
  'Body bis zum Nacken durch\u00ADgeweicht', 'Kaffee dreimal auf\u00ADgewärmt', 'Um 15 Uhr noch im Schlaf\u00ADanzug', '„Schläft es schon durch?“', 'Schlüssel im Kühl\u00ADschrank gefunden',
  'Beim Wickeln getroffen worden', 'Frisch gewickelt, sofort wieder voll', 'Über Stuhl\u00ADfarben beim Essen geredet', '„Ganz der Papa!“', '„Ganz die Mama!“',
  'Spuck\u00ADfleck erst draußen bemerkt', 'Im Stehen geschlafen', 'Auf Zehen\u00ADspitzen raus, Diele knarrt', 'Paketbote klingelt beim Ein\u00ADschlafen', 'Den Kinder\u00ADwagen leer geschau\u00ADkelt',
  '„Ihr müsst schlafen, wenn das Baby schläft“', 'Windel\u00ADtasche dabei, Windeln nicht', 'Druck\u00ADknöpfe falsch zugemacht, nochmal', 'Nachts um vier gegoogelt', '„Früher haben wir das auch so gemacht“',
  'Einhändig gegessen', 'Socke verloren, immer nur eine', 'Geduscht und stolz darauf', 'Schlaf\u00ADlied mit erfun\u00ADdenem Text', '„Hat es Hunger?“',
  'Haustür erst beim dritten Anlauf geschafft', 'Den Wochentag nicht gewusst', '„Genießt es, die Zeit geht so schnell“'
];
export const BABY_FIRSTS = [
  { g: 'Mit Baby', items: [
    ['b_heim', 'Zum ersten Mal mit Baby zu Hause'], ['b_windel', 'Die erste Windel, die wirklich zählt'], ['b_bad', 'Das erste Bad'], ['b_raus', 'Der erste Spaziergang'],
    ['b_laecheln', 'Das erste Lächeln, das euch meint'], ['b_nacht', 'Zum ersten Mal mehr als vier Stunden am Stück geschlafen'], ['b_cafe', 'Zum ersten Mal im Café mit Baby'], ['b_lachen', 'Das erste laute Lachen'],
    ['b_paar', 'Zehn Minuten nur ihr zwei'], ['b_groesse', 'Der erste Strampler, der zu klein ist'] ] }
];

/* ---------- Fristen ab der Geburt ---------- */
const DAY = 864e5;
const D = iso => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));
const plus = (iso, n) => new Date(D(iso) + n * DAY).toISOString().slice(0, 10);
const diff = (a, b) => Math.round((D(b) - D(a)) / DAY);
const plusMonths = (iso, n) => {
  const y = +iso.slice(0, 4), m = +iso.slice(5, 7) - 1 + n, last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(+iso.slice(8, 10), last))).toISOString().slice(0, 10);
};
/** Aufgaben rechnen in Wochen ab letzter Periode, 40 ist der Tag der Geburt */
const wk = days => 40 + days / 7;

/** Wo steht der Haushalt? preg = schwanger, late = mehr als zwei Wochen über ET ohne Eintrag, baby, ended = stiller Weg */
export function lifePhase(s, today) {
  if (s.ended) return 'ended';
  if (s.birth?.date) return 'baby';
  return s.setup?.et && diff(s.setup.et, today) > 14 ? 'late' : 'preg';
}
/** Ab wann die Fristen zählen: echter Geburtstag, sonst der errechnete Termin */
export const dueBase = s => s.birth?.date || s.setup?.et;

export function babyAge(birth, today) {
  const days = Math.max(0, diff(birth, today)), week = Math.floor(days / 7) + 1, w = Math.floor(days / 7), d = days % 7;
  let months = 0; while (plusMonths(birth, months + 1) <= today) months++;
  const text = days === 0 ? 'heute geboren' : days < 14 ? `${days} ${days === 1 ? 'Tag' : 'Tage'} alt`
    : months < 3 ? `${w} Wochen${d ? ` und ${d} ${d === 1 ? 'Tag' : 'Tage'}` : ''} alt` : `${months} Monate alt`;
  return { days, week, months, page: Math.min(12, week), text };
}
export const babyWeekStart = (birth, n) => plus(birth, (n - 1) * 7);
export const bornEarly = s => !!s.birth?.date && !!s.setup?.et && diff(s.birth.date, s.setup.et) > 21;

/** Letzter Tag im Mutterschutz: 8 Wochen, bei Früh- und Mehrlingsgeburten 12, dazu die vor dem ET nicht genutzten Tage */
export function mutterschutzEnd(s) {
  const early = Math.max(0, diff(s.birth.date, s.setup.et));
  return plus(s.birth.date, (s.twins || bornEarly(s) ? 84 : 56) + Math.min(42, early));
}

const RSV = 'Der RSV-Schutz ist eine einzelne Spritze mit fertigen Antikörpern. Die STIKO empfiehlt sie für alle Babys. ';
const NEW_TASKS = [
  { id: 'b_hebamme', cat: 'Menschen', t: 'Hebamme Bescheid geben', from: 40, until: wk(2), expires: 42, who: 'partner', why: 'Dann kann sie die Hausbesuche planen. In den ersten zehn Tagen darf sie bis zu 20 Mal kommen, danach bis zwölf Wochen nach der Geburt noch bis zu 16 Mal.', link: BABY_SOURCES.hilfe[1] },
  { id: 'b_u2', cat: 'Gesundheit', t: 'U2 machen', from: 40, until: wk(9), expires: 42, who: 'beide', why: 'Zwischen dem 3. und 10. Lebenstag, oft noch in der Klinik. Seid ihr früher zu Hause oder war es keine Klinikgeburt, macht sie die Kinderarztpraxis.', link: BABY_SOURCES.gba[1] },
  { id: 'b_vitd', cat: 'Gesundheit', t: 'Vitamin D fürs Baby besprechen', from: 40, until: wk(14), expires: wk(91), who: 'beide', why: 'Empfohlen sind 400 bis 500 I.E. am Tag. Nehmt nur ein Mittel, das für Säuglinge gedacht ist und genau diese Tagesdosis hat, keine hoch dosierten Tropfen aus dem Internet. Den Start klärt ihr mit Klinik, Hebamme oder Kinderarztpraxis.', link: BABY_SOURCES.vitd[1] },
  { id: 'b_nachsorge', cat: 'Gesundheit', t: 'Nachsorgetermin in der Frauenarztpraxis machen', from: 41, until: wk(56), expires: wk(91), who: 'sie', why: 'Drei bis acht Wochen nach der Geburt. Nach einem Kaiserschnitt oder bei Verletzungen geht das auch früher. Gute Themen: Heilung, Beckenboden, Stimmung und Verhütung.', link: BABY_SOURCES.wb[1] },
  { id: 'b_rota', cat: 'Gesundheit', t: 'Erste Rotavirus-Impfung', from: wk(42), until: wk(63), expires: wk(140), who: 'beide', why: 'Eine Schluckimpfung, die ab einem Alter von sechs Wochen geht. Je nach Impfstoff sind es zwei oder drei Dosen, und die Reihe muss mit 24 oder 32 Wochen fertig sein. Deshalb lohnt es sich, früh anzufangen.', link: BABY_SOURCES.stiko[1] },
  { id: 'b_impf', cat: 'Gesundheit', t: 'Erste große Impfrunde mit zwei Monaten', from: wk(56), until: wk(75), who: 'beide', why: 'Sechsfach, Pneumokokken und Meningokokken B, meist an einem Termin. Bei Meningokokken B wird vorbeugend Paracetamol empfohlen, weil Fieber danach häufig ist. Die Praxis sagt euch, wie viel. Weiter geht es mit vier Monaten.', link: BABY_SOURCES.stiko[1] },
  { id: 'b_hebamme2', cat: 'Menschen', t: 'Offene Hebammentermine nutzen', from: wk(56), until: wk(84), expires: wk(91), who: 'sie', why: 'Die Kasse zahlt die Betreuung bis zwölf Wochen nach der Geburt. Bei Fragen zum Stillen oder zur Ernährung geht es auch danach noch weiter.', link: BABY_SOURCES.hilfe[1] },
  { id: 'b_u4', cat: 'Gesundheit', t: 'U4 beim Kinderarzt vereinbaren', from: wk(56), until: wk(84), expires: wk(137), who: 'beide', why: 'Die U4 ist im dritten bis vierten Lebensmonat. Oft lässt sie sich mit einer Impfung verbinden.', link: BABY_SOURCES.gba[1] }
];
// Aufgaben aus der Schwangerschaft, die nach der Geburt noch zählen, mit neuer Frist und passendem Text
const STILL_OPEN = {
  hebamme: { until: 41, expires: wk(84), why: 'Noch keine Hebamme? Es lohnt sich auch jetzt noch: Die Kasse zahlt bis zwölf Wochen nach der Geburt. Fragt in der Klinik, bei eurer Krankenkasse oder über die Suche.' },
  kinderarzt: { until: 41, why: 'Spätestens zur U3 in der 4. bis 5. Woche braucht ihr eine Praxis. Sagt am Telefon gleich, dass das Baby schon da ist. Findet ihr keine, hilft der Terminservice unter 116 117.' },
  elternzeit_partner: { until: 41, expires: wk(84), why: 'Elternzeit muss sieben Wochen vor Beginn angemeldet sein, in Textform. Ein Brief ohne Unterschrift oder eine E-Mail reicht.' },
  elternzeit_sie: { why: 'Soll die Elternzeit direkt an den Mutterschutz anschließen, muss sie sieben Wochen vorher angemeldet sein. Das Datum hier ist für euch ausgerechnet. Eine E-Mail an den Arbeitgeber reicht.' },
  mutterschaftsgeld: { until: 42, expires: wk(56) },
  vaterschaft: { until: 44, why: 'Geht auch nach der Geburt noch, kostenlos beim Jugendamt oder für die Vaterschaft beim Standesamt. Ohne die Erklärung hat zunächst nur die Mutter das Sorgerecht.' },
  rueckbildung: { until: wk(49), expires: wk(122), why: 'Üblich ist der Start sechs bis acht Wochen nach der Geburt. Die Kasse zahlt, wenn der Kurs bis zum Ende des 4. Monats beginnt.' },
  absicherung: { until: wk(91) },
  kita: { until: wk(91), why: 'In vielen Städten zählt die Wartezeit ab der Anmeldung. Mit der Geburtsurkunde könnt ihr euch jetzt überall eintragen.' },
  zw_hilfe: { until: 44, expires: wk(84) }
};

/** Aufgaben nach der Geburt. Rest aus der Schwangerschaft bekommt old: true und rutscht nach hinten. */
export function babyTasks(tasks, s) {
  const b = s.birth.date, m = +b.slice(5, 7), y = +b.slice(0, 4), winter = m >= 10 || m <= 3;
  const rsv = { id: 'b_rsv', cat: 'Gesundheit', t: 'RSV-Schutz fürs Baby', who: 'beide', link: BABY_SOURCES.stiko[1],
    ...(winter ? { from: 40, until: wk(9), why: RSV + 'Babys, die zwischen Oktober und März geboren werden, sollen sie möglichst schnell nach der Geburt bekommen, am besten bei der Entlassung oder spätestens zur U2.' }
      : { from: wk(diff(b, `${y}-09-01`) > 0 ? diff(b, `${y}-09-01`) : 0), until: wk(diff(b, `${y}-10-31`)), why: RSV + 'Babys, die zwischen April und September geboren werden, bekommen sie im Herbst vor ihrem ersten Winter. Fragt bei einer der nächsten U-Untersuchungen danach.' }) };
  // Ohne Hebamme zählt nur die Suche, mit Hebamme nur das Bescheidgeben
  const midwife = !!(s.tasks?.done?.hebamme || s.contacts?.some(c => c.role === 'hebamme'));
  const ezUntil = wk(diff(b, mutterschutzEnd(s)) + 1 - 49);
  return tasks.map(t => t.id === 'u3' ? { ...t, expires: wk(56) } : t.after ? t : STILL_OPEN[t.id] && !(t.id === 'hebamme' && midwife)
    ? { ...t, early: false, from: 40, ...STILL_OPEN[t.id], ...(t.id === 'elternzeit_sie' ? { until: ezUntil, expires: ezUntil + 7 } : {}) }
    : { ...t, old: true }).concat(NEW_TASKS.filter(t => midwife || !t.id.startsWith('b_hebamme')), rsv);
}

/** Feste Zeitfenster ab der Geburt: [{ id, t, date, to? }] */
export function babyMilestones(s) {
  const b = s.birth.date;
  return [
    { id: 'bm_u2', t: 'U2', date: plus(b, 2), to: plus(b, 9) },
    { id: 'bm_u3', t: 'U3 mit Hüft-Ultraschall', date: plus(b, 21), to: plus(b, 34) },
    { id: 'bm_nachsorge', t: 'Nachsorgetermin in der Frauenarztpraxis', date: plus(b, 21), to: plus(b, 56) },
    { id: 'bm_rota', t: 'Rotavirus-Impfung möglich', date: plus(b, 42) },
    { id: 'bm_mutterschutz', t: 'Mutterschutz endet (voraussichtlich)', date: mutterschutzEnd(s) },
    { id: 'bm_impf', t: 'Erste große Impfrunde', date: plusMonths(b, 2) },
    { id: 'bm_u4', t: 'U4', date: plusMonths(b, 2), to: plus(plusMonths(b, 4), -1) },
    { id: 'bm_hebamme', t: 'Hebammenbetreuung endet, bei Stillfragen geht es weiter', date: plus(b, 84) }
  ].sort((x, z) => x.date.localeCompare(z.date));
}

/* ---------- Stiller Weg ---------- */
export const QUIET = {
  title: 'Es tut uns leid.',
  text: 'Preggo zählt nicht mehr weiter und erinnert euch an nichts mehr. Alles, was ihr eingetragen habt, bleibt da, bis ihr es selbst löscht. Ihr müsst jetzt nichts entscheiden.',
  help: [
    ['Hebamme', 'Auch jetzt habt ihr Anspruch auf eine Hebamme. Sie hilft beim Abschied und mit allem, was der Körper gerade macht. Die Krankenkasse zahlt.', 'https://gesund.bund.de/wege-im-gesundheitswesen/schwangerschaft-und-geburt/schwangerschaft/fehlgeburt'],
    ['Mutterschutz', 'Nach einer Fehlgeburt ab der 13. Schwangerschaftswoche gibt es Mutterschutz: zwei Wochen, ab der 17. Woche sechs, ab der 20. Woche acht. Nach einer Totgeburt sind es acht Wochen. Früher wieder arbeiten geht nur, wenn du das selbst ausdrücklich willst.', 'https://familienportal.de/familienportal/familienleistungen/mutterschutz/welche-regelungen-gelten-bei-fehl-und-totgeburten--125128'],
    ['Beratung', 'Schwangerschaftsberatungsstellen begleiten auch nach einem Verlust, kostenlos und vertraulich.', 'https://www.familienplanung.de/beratung/beratungsstelle-finden/'],
    ['Jemand zum Reden, jetzt', 'Telefonseelsorge 0800 111 0 111, rund um die Uhr und kostenlos.', 'tel:08001110111']
  ],
  call: 'Bei starker Blutung, starken Schmerzen, Fieber ab 38 °C, übel riechendem Ausfluss oder wenn dir schwindelig wird, bitte sofort in der Praxis oder Klinik anrufen, im Notfall 112. Stark heißt: mehr als zwei Binden in einer Stunde, länger als zwei Stunden.'
};
