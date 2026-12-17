// Vertiefung der Wochenseiten. Index = vollendete SSW wie in weeks.js (12 = 12+0 bis 12+6).
// can: Was euer Baby jetzt kann · care: Vorsorge jetzt (Mutterschafts-Richtlinien des G-BA, STIKO)
// ask: zwei Fragen für den Termin [Text, für wen] · myth: passender Eintrag aus myths.js (genauer Wortlaut von q)
// src: Quellen dieser Seite (Schlüssel aus WEEK_MORE_SOURCES). In beiden Repos identisch halten. Gegenlesen!
export const WEEK_MORE_STAND = 'Dezember 2026';

export const WEEK_MORE_SOURCES = {
  fp: ['familienplanung.de: Schwangerschaft', 'https://www.familienplanung.de/schwangerschaft/'],
  gba: ['G-BA: Mutterschafts-Richtlinien', 'https://www.g-ba.de/richtlinien/19/'],
  gesund: ['gesund.bund.de: Schwangerschaftsvorsorge', 'https://gesund.bund.de/schwangerschaftsvorsorge'],
  stiko: ['RKI/STIKO: Impfen in der Schwangerschaft', 'https://www.rki.de/DE/Themen/Infektionskrankheiten/Impfen/Impfungen-A-Z/Schwangerschaft/schwangerschaft-node.html']
};

export const WEEK_MORE = {
  4: {
    can: 'Sehen kann man noch nichts, aber die Zellen teilen sich ununterbrochen und sortieren sich schon: Aus einer Schicht werden später Haut und Nerven, aus einer anderen Herz und Muskeln.',
    care: ['Noch kein Termin nötig. Viele Praxen sehen euch erst um SSW 6 bis 8, weil man vorher im Ultraschall kaum etwas erkennt.'],
    ask: [['Welche Nahrungsergänzung brauche ich wirklich?', 'Praxis'], ['Ab wann sollen wir zum ersten Termin kommen?', 'Praxis']],
    myth: 'Stress der Mutter kann eine Fehlgeburt auslösen.',
    src: ['fp', 'gba']
  },
  5: {
    can: 'Die ersten Herzzellen fangen an, sich im Takt zusammenzuziehen, noch bevor das Herz fertig gebaut ist.',
    care: ['Jetzt den ersten Termin ausmachen. Die Vorsorge können Frauenärztin oder Hebamme übernehmen, die Krankenkasse zahlt beides.'],
    ask: [['Nehme ich Medikamente, die ich jetzt umstellen sollte?', 'Praxis'], ['Ist bei mir etwas zu beachten, weil es meine erste Schwangerschaft ist?', 'Praxis']],
    myth: 'Kaffee ist komplett tabu.',
    src: ['fp', 'gba']
  },
  6: {
    can: 'Sein Herz schlägt schon, etwa 100 bis 120 Mal pro Minute. In den nächsten Wochen wird es noch schneller.',
    care: ['Erster Termin: ein ausführliches Gespräch über Gesundheit, Vorerkrankungen und Medikamente. Oft folgt ein erster Ultraschall, der zeigt, ob die Schwangerschaft gut in der Gebärmutter sitzt.'],
    ask: [['Wann ist der errechnete Termin, und wie sicher ist er?', 'Praxis'], ['Was hilft mir gegen die Übelkeit, und ab wann sollte ich mich melden?', 'Praxis']],
    myth: 'Schwangere müssen für zwei essen.',
    src: ['fp', 'gba', 'gesund']
  },
  7: {
    can: 'Erste Nervenzellen verknüpfen sich. Hände und Füße sehen noch aus wie kleine Paddel, aus denen bald Finger und Zehen werden.',
    care: [
      'Beim ersten Termin wird Blut abgenommen: Blutgruppe und Rhesusfaktor, Antikörpersuchtest, Hepatitis B, Syphilis und Röteln-Schutz, falls keine zwei Impfungen belegt sind. Ein HIV-Test wird angeboten, er ist freiwillig.',
      'Eine Urinprobe wird auf Chlamydien getestet, weil die Infektion oft keine Beschwerden macht.'
    ],
    ask: [['Bin ich gegen Röteln und Windpocken geschützt?', 'Praxis'], ['Welche Ergebnisse stehen später im Mutterpass?', 'Praxis']],
    myth: 'Ein Glas Wein ab und zu schadet nicht.',
    src: ['gba', 'gesund']
  },
  8: {
    can: 'Erste kleine Bewegungen: Das Baby zuckt und streckt sich, ganz von selbst. Spüren könnt ihr das noch viele Wochen nicht.',
    care: ['Das erste Ultraschall-Screening liegt zwischen 8+0 und 11+6. Geschaut wird, ob das Herz schlägt, wie viele Babys es sind und ob die Größe zum Termin passt.', 'Spätestens jetzt bekommt ihr den Mutterpass.'],
    ask: [['Passt die Größe im Ultraschall zum errechneten Termin?', 'Praxis'], ['Können wir ein Ultraschallbild mitnehmen?', 'Praxis']],
    myth: 'Ultraschall schadet dem Baby.',
    src: ['gba', 'gesund']
  },
  9: {
    can: 'Es bewegt Arme und Beine und hat schon Hand- und Fußgelenke. Die Finger lösen sich gerade voneinander.',
    care: ['Bei jedem Termin: Gewicht, Blutdruck und Urin auf Eiweiß und Zucker. Klingt nach wenig, verrät aber früh, wenn etwas aus dem Takt gerät.', 'Wer möchte, informiert sich jetzt über Tests auf Trisomien. Alle sind freiwillig, und auch Nichtwissen ist eine gute Entscheidung.'],
    ask: [['Welche Tests auf Trisomien gibt es, und was sagen sie aus?', 'Praxis'], ['Welche Untersuchungen zahlen wir selbst, und welche brauchen wir wirklich?', 'Praxis']],
    myth: 'Die Katze muss weg.',
    src: ['gba', 'gesund']
  },
  10: {
    can: 'Es dreht sich, streckt sich und hat manchmal sogar Schluckauf.',
    care: ['Der Bluttest auf Trisomie 13, 18 und 21 (NIPT) ist ab etwa SSW 10 möglich. Die Kasse zahlt ihn, wenn ihr nach ärztlicher Beratung gemeinsam zu dem Schluss kommt, dass er für euch sinnvoll ist.'],
    ask: [['Ist der Bluttest auf Trisomien für uns sinnvoll?', 'Praxis'], ['Was passiert, wenn ein Test auffällig ist?', 'Praxis']],
    myth: 'Haare färben schadet dem Baby.',
    src: ['gba', 'gesund']
  },
  11: {
    can: 'Es öffnet den Mund, schluckt Fruchtwasser und gähnt ab und zu.',
    care: ['Das Ersttrimester-Screening (Nackenfalte plus Blutwerte) ist zwischen 11+0 und 13+6 möglich und meist eine Selbstzahlerleistung.', 'Falls noch offen: Das erste Ultraschall-Screening sollte bis 11+6 stattfinden.'],
    ask: [['Brauchen wir das Ersttrimester-Screening, wenn wir schon andere Tests machen?', 'Praxis'], ['Wie oft sehen wir uns ab jetzt?', 'Praxis']],
    myth: 'Sex kann dem Baby schaden.',
    src: ['gba', 'gesund']
  },
  12: {
    can: 'Erste Reflexe sind da: Berührt etwas die Handfläche, schließen sich die Finger.',
    care: ['Bis SSW 32 seht ihr die Praxis oder Hebamme ungefähr alle vier Wochen. Mehr ist nur nötig, wenn es einen Grund gibt.'],
    ask: [['Welcher Sport ist für mich gut, und worauf soll ich achten?', 'Praxis'], ['Können wir Vorsorgetermine auch bei der Hebamme machen?', 'Hebamme']],
    myth: 'Sport ist in der Schwangerschaft gefährlich.',
    src: ['gba', 'fp']
  },
  13: {
    can: 'Seine Nieren arbeiten schon: Es scheidet Urin ins Fruchtwasser aus, das dadurch laufend erneuert wird.',
    care: ['Hebammenhilfe gehört zur Vorsorge: Die Kasse zahlt Hebammenbesuche schon in der Schwangerschaft, zum Beispiel bei Beschwerden oder Fragen.'],
    ask: [['Welche Schmerzmittel darf ich nehmen, falls ich welche brauche?', 'Praxis'], ['Wann sollen wir uns für einen Geburtsvorbereitungskurs anmelden?', 'Hebamme']],
    myth: 'Zum Zahnarzt erst nach der Geburt.',
    src: ['fp', 'gba']
  },
  14: {
    can: 'Es wechselt ständig die Position, mal Kopf oben, mal unten. Platz ist noch reichlich.',
    care: ['Grippeimpfung: Gesunden Schwangeren empfiehlt die STIKO sie ab dem zweiten Drittel, in der Grippesaison. Bei Vorerkrankungen schon früher.', 'Ansonsten Regeltermin mit Gewicht, Blutdruck, Urin und Herztönen.'],
    ask: [['Welche Impfungen empfehlen Sie mir in dieser Schwangerschaft?', 'Praxis'], ['Ist bei mir eine Grippeimpfung jetzt sinnvoll?', 'Praxis']],
    myth: 'Impfen in der Schwangerschaft schadet dem Baby.',
    src: ['stiko', 'gba']
  },
  15: {
    can: 'Es streckt und zieht die Beine kräftig an, als würde es schon Radfahren üben.',
    care: ['Eine Fruchtwasseruntersuchung ist ab etwa SSW 15 möglich. Sie kommt nur infrage, wenn es dafür einen Grund gibt, und wird vorher ausführlich besprochen.'],
    ask: [['Gibt es bei uns einen Grund für weitere Untersuchungen?', 'Praxis'], ['Woran merke ich, dass mein Eisenwert zu niedrig ist?', 'Praxis']],
    myth: 'Jedes Kind kostet einen Zahn.',
    src: ['gba', 'fp']
  },
  16: {
    can: 'Es hält den Kopf schon ziemlich gerade und bewegt sich so kräftig, dass manche bald ein erstes Blubbern im Bauch spüren.',
    care: ['Regeltermin. Ab jetzt tastet die Praxis bei jedem Termin, wie hoch die Gebärmutter steht. So sieht man, ob das Baby gut wächst.'],
    ask: [['Ab wann spüre ich das Baby, und wie fühlt sich das an?', 'Hebamme'], ['Ist mein Gewicht bisher im normalen Bereich?', 'Praxis']],
    myth: 'Handy und WLAN schaden dem Baby.',
    src: ['gba', 'fp']
  },
  17: {
    can: 'Es nuckelt am Daumen. Manche Babys haben dafür schon eine Lieblingsseite.',
    care: ['Termin für das zweite Ultraschall-Screening ausmachen. Es liegt zwischen 18+0 und 21+6.'],
    ask: [['Machen wir den normalen oder den erweiterten Ultraschall?', 'Praxis'], ['Dürfen wir beim Ultraschall das Geschlecht erfahren, wenn wir wollen?', 'Praxis']],
    myth: 'Saunagänge sind verboten.',
    src: ['gba', 'gesund']
  },
  18: {
    can: 'Es bewegt die Augen unter den geschlossenen Lidern hin und her.',
    care: ['Zweites Ultraschall-Screening (18+0 bis 21+6): Größe, Herzschlag, Bewegungen und Lage der Plazenta. Wahlweise als erweiterter Ultraschall mit genauerem Blick auf die Organe.'],
    ask: [['Wo liegt die Plazenta, und ist das in Ordnung so?', 'Praxis'], ['Ist alles so gewachsen, wie es soll?', 'Praxis']],
    myth: 'An der Bauchform erkennt man das Geschlecht.',
    src: ['gba', 'gesund']
  },
  19: {
    can: 'Es schlägt Purzelbäume: Noch ist so viel Platz, dass es sich mehrmals am Tag komplett dreht.',
    care: ['Feindiagnostik, also ein besonders gründlicher Organ-Ultraschall bei Spezialist:innen, ist um SSW 20 bis 22 möglich. Die Kasse zahlt sie bei Auffälligkeiten oder Risiken, sonst zahlt ihr meist selbst.'],
    ask: [['Brauchen wir eine Feindiagnostik, oder reicht der normale Ultraschall?', 'Praxis'], ['Welche Geburtskliniken in der Nähe können Sie empfehlen?', 'Praxis']],
    myth: 'Heiß baden oder in den Whirlpool ist tabu.',
    src: ['gba', 'fp']
  },
  20: {
    can: 'Es schmeckt: Was ihr esst, verändert ein wenig den Geschmack des Fruchtwassers. So lernt es Aromen schon jetzt kennen.',
    care: ['Halbzeit. Falls das zweite Ultraschall-Screening noch aussteht: Es geht bis 21+6.'],
    ask: [['Dürfen wir noch fliegen, und was brauche ich dafür?', 'Praxis'], ['Wann sollen wir uns in der Klinik anmelden?', 'Klinik']],
    myth: 'Fliegen ist in der Schwangerschaft verboten.',
    src: ['gba', 'fp']
  },
  21: {
    can: 'Es tritt und boxt so, dass man es spürt. Beim ersten Baby meist jetzt oder in den nächsten Wochen.',
    care: ['Letzte Woche für das zweite Ultraschall-Screening, es läuft bis 21+6.'],
    ask: [['Wie oft sollte ich das Baby ab jetzt spüren?', 'Hebamme'], ['Welche Kurse empfehlen Sie, und wann sollten wir buchen?', 'Hebamme']],
    myth: 'Beine übereinanderschlagen schadet dem Baby.',
    src: ['gba', 'fp']
  },
  22: {
    can: 'Es tastet: Es greift nach der Nabelschnur, berührt sein Gesicht und die Wand der Gebärmutter.',
    care: ['Der Zuckertest steht bald an. Zwischen 24+0 und 27+6 wird auf Schwangerschaftsdiabetes getestet. Für den ersten Test müsst ihr nicht nüchtern sein.'],
    ask: [['Wie läuft der Zuckertest ab, und wie lange dauert er?', 'Praxis'], ['Was kann ich gegen Rückenschmerzen tun?', 'Hebamme']],
    myth: 'Arme über den Kopf heben wickelt die Nabelschnur um den Hals.',
    src: ['gba', 'gesund']
  },
  23: {
    can: 'Es hat eigene Gewohnheiten. Viele Babys werden abends besonders munter, wenn die Mutter zur Ruhe kommt.',
    care: ['Zweiter Antikörpersuchtest im Blut, etwa zwischen SSW 23 und 27. Er gehört für alle dazu, egal welche Blutgruppe.'],
    ask: [['Was mache ich bei Kopfschmerzen oder Fieber?', 'Praxis'], ['Woran erkenne ich vorzeitige Wehen?', 'Hebamme']],
    myth: 'Paracetamol in der Schwangerschaft verursacht Autismus.',
    src: ['gba', 'gesund']
  },
  24: {
    can: 'Es kennt langsam Stimmen. Die Stimme der Mutter hört es am besten, weil sie auch von innen kommt.',
    care: ['Zuckertest (24+0 bis 27+6): Erst trinkt ihr eine Lösung mit 50 g Zucker, nach einer Stunde wird Blut abgenommen. Ist der Wert erhöht, folgt ein zweiter Test nüchtern mit 75 g.'],
    ask: [['Was bedeutet es, wenn der Zuckertest auffällig ist?', 'Praxis'], ['Wie schnalle ich mich im Auto richtig an?', 'Hebamme']],
    myth: 'Der Gurt im Auto ist gefährlich für das Baby.',
    src: ['gba', 'gesund']
  },
  25: {
    can: 'Die Nasenlöcher öffnen sich, und es übt fleißig Atembewegungen mit Fruchtwasser statt Luft.',
    care: ['Bei negativem Rhesusfaktor steht bald die Anti-D-Spritze an. Ein Bluttest kann vorher klären, ob das Baby überhaupt Rhesus-positiv ist. Den Test zahlt die Kasse.'],
    ask: [['Brauche ich die Anti-D-Spritze, oder testen wir erst das Baby?', 'Praxis'], ['Was ist bei Ausflügen und Freizeitparks noch okay?', 'Praxis']],
    myth: 'Achterbahn und Autoscooter sind kein Problem.',
    src: ['gba', 'gesund']
  },
  26: {
    can: 'Es öffnet zum ersten Mal die Augen und blinzelt.',
    care: ['Keuchhusten-Impfung: Die STIKO empfiehlt sie in jeder Schwangerschaft zu Beginn des letzten Drittels. Am besten jetzt schon einen Termin dafür mitdenken.'],
    ask: [['Wann ist der beste Zeitpunkt für die Keuchhusten-Impfung?', 'Praxis'], ['Was hilft gegen Sodbrennen?', 'Hebamme']],
    myth: 'Viel Sodbrennen heißt, das Baby hat viele Haare.',
    src: ['stiko', 'gba']
  },
  27: {
    can: 'Es stößt sich mit Händen und Füßen an der Gebärmutterwand ab. Das spürt ihr als kräftige Tritte.',
    care: ['Anti-D-Prophylaxe bei Rhesus-negativ etwa zwischen SSW 27 und 30, außer der Bluttest zeigt, dass das Baby auch Rhesus-negativ ist.', 'Keuchhusten-Impfung jetzt, falls noch nicht gemacht. Auch Partner:in und Großeltern sollten geschützt sein.'],
    ask: [['In welcher Lage soll ich ab jetzt am besten schlafen?', 'Hebamme'], ['Sind meine Impfungen im Mutterpass vollständig?', 'Praxis']],
    myth: 'Auf dem Rücken schlafen ist gefährlich.',
    src: ['gba', 'stiko']
  },
  28: {
    can: 'Es führt die Hand gezielt zum Mund und saugt daran, wann immer es mag.',
    care: ['Drittes Ultraschall-Screening zwischen 28+0 und 31+6: Wachstum, Lage, Fruchtwassermenge und Plazenta.'],
    ask: [['Wie liegt das Baby gerade, und ist das jetzt schon wichtig?', 'Praxis'], ['Welche Übungen für Bauch und Becken sind jetzt gut?', 'Hebamme']],
    myth: 'Bauchmuskeltraining ist verboten.',
    src: ['gba', 'gesund']
  },
  29: {
    can: 'Über die Hormone der Mutter bekommt es mit, ob Tag oder Nacht ist. Ein erster Tagesrhythmus bahnt sich an.',
    care: ['Falls noch nicht geschehen: drittes Ultraschall-Screening bis 31+6.', 'Gute Gelegenheit, den Mutterpass gemeinsam durchzugehen: Sind Blutwerte und Impfungen eingetragen?'],
    ask: [['Können Sie uns die Einträge im Mutterpass kurz erklären?', 'Praxis'], ['Wie bereiten wir unseren Hund auf das Baby vor?', 'Hebamme']],
    myth: 'Der Hund muss weg, wenn ein Baby kommt.',
    src: ['gba', 'fp']
  },
  30: {
    can: 'Das Gehirn wächst jetzt besonders schnell, seine Oberfläche bekommt die typischen Furchen.',
    care: ['Regeltermin. Viele Kliniken möchten, dass ihr euch zwischen SSW 30 und 36 zur Geburt anmeldet. Fragt bei eurer Klinik nach.'],
    ask: [['Wie bereite ich mich aufs Stillen vor?', 'Hebamme'], ['Was brauchen Sie von uns für die Anmeldung zur Geburt?', 'Klinik']],
    myth: 'Mit kleinen Brüsten hat man wenig Milch.',
    src: ['gba', 'fp']
  },
  31: {
    can: 'Seine Pupillen reagieren auf Licht und werden enger und weiter.',
    care: ['Letzte Woche für das dritte Ultraschall-Screening (bis 31+6).', 'Ab der nächsten Woche gibt es alle zwei Wochen Vorsorge.'],
    ask: [['Wann ist ein Kaiserschnitt nötig, und wie läuft er ab?', 'Klinik'], ['Wie läuft eine normale Geburt bei Ihnen ab?', 'Klinik']],
    myth: 'Ein Kaiserschnitt ist der leichtere Weg.',
    src: ['gba', 'fp']
  },
  32: {
    can: 'Seine Fingernägel reichen schon bis an die Fingerspitzen. Kleine Kratzer im Gesicht nach der Geburt kommen daher.',
    care: ['Ab jetzt alle zwei Wochen Vorsorge. Ein CTG (Herzton-Wehen-Schreiber) ist nur bei Anlass vorgesehen, viele Praxen machen es trotzdem regelmäßig.'],
    ask: [['Welche Möglichkeiten gegen Schmerzen gibt es bei der Geburt?', 'Klinik'], ['Wann bekommt man eine PDA, und gibt es Nachteile?', 'Klinik']],
    myth: 'Eine PDA macht dauerhafte Rückenschmerzen.',
    src: ['gba', 'fp']
  },
  33: {
    can: 'Was es oft hört, kann es sich merken. Neugeborene reagieren auf Stimmen und Melodien, die sie aus dem Bauch kennen.',
    care: ['Die Bescheinigung über den errechneten Termin für das Mutterschaftsgeld stellen Praxis oder Hebamme frühestens 7 Wochen vor ET aus, also ungefähr jetzt.'],
    ask: [['Können Sie mir die Bescheinigung für das Mutterschaftsgeld ausstellen?', 'Praxis'], ['Ist bei uns eine natürliche Geburt möglich?', 'Klinik']],
    myth: 'Einmal Kaiserschnitt, immer Kaiserschnitt.',
    src: ['fp', 'gba']
  },
  34: {
    can: 'Sein Nervensystem reift so weit, dass es nach der Geburt Atmung und Körpertemperatur selbst steuern kann.',
    care: ['Der Mutterschutz beginnt 6 Wochen vor ET, also bei 34+0. Arbeiten ist ab jetzt nur noch auf eigenen Wunsch erlaubt.'],
    ask: [['Wie oft sollte sich das Baby jetzt bewegen?', 'Hebamme'], ['Wann sollen wir mit Wehen in die Klinik kommen?', 'Klinik']],
    myth: 'Kurz vor der Geburt bewegt sich das Baby weniger.',
    src: ['fp', 'gba']
  },
  35: {
    can: 'Es legt pro Woche rund 200 Gramm zu, vor allem Fett, das es nach der Geburt warm hält.',
    care: ['Ein Abstrich auf B-Streptokokken wird zwischen 35+0 und 37+0 empfohlen. Oft ist er eine Selbstzahlerleistung, fragt nach.'],
    ask: [['Machen wir den Abstrich auf B-Streptokokken?', 'Praxis'], ['Was hilft wirklich, damit die Geburt gut losgeht?', 'Hebamme']],
    myth: 'Fußmassage kann Wehen auslösen.',
    src: ['fp', 'gba']
  },
  36: {
    can: 'Es kann die Augen gezielt bewegen. Nach der Geburt sieht es am schärfsten auf 20 bis 30 Zentimeter, ziemlich genau der Abstand zu euren Gesichtern im Arm.',
    care: ['Bei jedem Termin wird jetzt die Lage geprüft. Liegt das Baby mit dem Po nach unten, wird über eine äußere Wendung gesprochen, meist um SSW 37.'],
    ask: [['Liegt das Baby mit dem Kopf nach unten?', 'Praxis'], ['Woran merke ich, dass es wirklich losgeht?', 'Hebamme']],
    myth: 'Hat sich der Bauch gesenkt, kommt das Baby in den nächsten Tagen.',
    src: ['gba', 'fp']
  },
  37: {
    can: 'Es kann schon riechen. Nach der Geburt erkennt es den Geruch der Mutter, weil Fruchtwasser und Muttermilch ähnlich riechen.',
    care: ['Vorsorge weiter alle zwei Wochen, gern auch im Wechsel zwischen Hebamme und Praxis.'],
    ask: [['Was sollen wir tun, wenn die Fruchtblase platzt?', 'Hebamme'], ['Darf ich noch scharf essen oder Treppen steigen, und bringt das was?', 'Hebamme']],
    myth: 'Scharfes Essen, Ananas oder Treppensteigen lösen Wehen aus.',
    src: ['gba', 'fp']
  },
  38: {
    can: 'Sein Greifreflex ist so stark, dass es nach der Geburt euren Finger fest umklammert.',
    care: ['Regeltermin, falls nötig mit CTG. Fragt bei eurer Klinik, ob sie vorab noch ein Gespräch oder Unterlagen braucht.'],
    ask: [['Was passiert bei Ihnen direkt nach der Geburt mit dem Baby?', 'Klinik'], ['Kann mein Partner oder meine Partnerin die ganze Zeit dabei sein?', 'Klinik']],
    myth: 'Bei Vollmond kommen mehr Babys.',
    src: ['gba', 'fp']
  },
  39: {
    can: 'Es hat einen Suchreflex: Streicht etwas über seine Wange, dreht es den Kopf dorthin und sucht mit dem Mund.',
    care: ['Regeltermin. Kurz vor dem ET besprechen viele Praxen schon, wie es nach dem ET weitergeht.'],
    ask: [['Wie geht es weiter, wenn der ET vorbei ist?', 'Praxis'], ['Ab wann reden wir über eine Einleitung?', 'Praxis']],
    myth: 'Das erste Kind kommt immer zu spät.',
    src: ['gba', 'fp']
  },
  40: {
    can: 'Es kann alles, was es für den Start braucht: atmen, saugen, schlucken, schreien und eure Stimmen wiedererkennen.',
    care: ['Nach dem ET sind die Kontrollen enger, meist alle 2 bis 3 Tage mit CTG und einem Blick auf die Fruchtwassermenge.'],
    ask: [['Wie oft soll ich jetzt zur Kontrolle kommen?', 'Praxis'], ['Wie verhüten wir nach der Geburt, auch beim Stillen?', 'Hebamme']],
    myth: 'Solange man stillt, wird man nicht schwanger.',
    src: ['gba', 'fp']
  },
  41: {
    can: 'Es wächst weiter und sammelt Reserven. Die Nägel wachsen weiter und die Haut wird trockener, deshalb sehen spätere Babys oft ein wenig schrumpelig aus.',
    care: ['Ab 41+0 wird euch eine Einleitung angeboten, um 42+0 wird sie dringend empfohlen. Die Kontrollen sind jetzt meist alle 1 bis 2 Tage.'],
    ask: [['Wie läuft eine Einleitung bei Ihnen ab, und wie lange dauert sie?', 'Klinik'], ['Welche Methoden der Einleitung gibt es?', 'Klinik']],
    myth: 'Das erste Kind kommt immer zu spät.',
    src: ['gba', 'fp']
  }
};
