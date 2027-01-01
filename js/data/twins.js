// Zwillings-Modus: alles, was sich ändert, wenn zwei Babys erwartet werden. Stand: Dezember 2026.
// In beiden Apps identisch halten (Web: js/data/twins.js, nativ: src/content/twins.js).
// Die Funktionen unten legen die Zwillings-Fassung über die normalen Inhalte. IDs bleiben gleich, damit Häkchen beim Umschalten erhalten bleiben.
export const TWIN_SOURCES = {
  zwawmf: ['AWMF-Leitlinie Zwillingsschwangerschaften (2020, Gültigkeit abgelaufen)', 'https://register.awmf.org/de/leitlinien/detail/015-087'],
  zwisuog: ['ISUOG-Leitlinie Ultraschall bei Zwillingen (2025, englisch)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11788470/'],
  zwnice: ['NICE-Leitlinie Zwillinge und Drillinge (2024, englisch)', 'https://www.nice.org.uk/guidance/ng137'],
  zwgba: ['G-BA: Mutterschafts-Richtlinien (in Kraft seit 25.08.2026)', 'https://www.g-ba.de/richtlinien/19/'],
  zwnhs: ['NHS: Vorsorge bei Zwillingen (englisch)', 'https://www.nhs.uk/pregnancy/your-pregnancy-care/antenatal-care-with-twins/'],
  zwfp: ['familienplanung.de: Schwanger mit Zwillingen', 'https://www.familienplanung.de/schwangerschaft/schwangerschaftsvorsorge-und-begleitung/schwanger-mit-zwillingen/'],
  zwnhsg: ['NHS: Zwillinge zur Welt bringen (englisch)', 'https://www.nhs.uk/pregnancy/labour-and-birth/giving-birth-to-twins-or-more/'],
  zwnhsn: ['NHS: Neugeborene Zwillinge (englisch)', 'https://www.nhs.uk/baby/newborn-twins-and-multiples/your-newborn-twins/'],
  zwaok: ['AOK: Vorbereitung auf eine Mehrlingsgeburt', 'https://www.aok.de/pk/magazin/familie/geburt/vorbereitung-auf-eine-mehrlingsgeburt/'],
  zwdak: ['DAK: Zwillingsschwangerschaft', 'https://www.dak.de/dak/gesundheit/familie-leben/schwangerschaft/risiken-bei-geburt/zwillingsschwangerschaft-anzeichen-risken-und-tipps_19798'],
  zwgv: ['gesundheit.gv.at: Zwillinge und Mehrlinge', 'https://www.gesundheit.gv.at/leben/eltern/geburt/zwillinge-mehrlinge.html'],
  zwuke: ['UKE Hamburg: Feto-fetales Transfusionssyndrom', 'https://www.uke.de/dateien/zentren/universitaeres-perinatalzentrum-hamburg/flyer-2021/202108_flyer_feto-fetales-transfusions-syndrom.pdf'],
  zwwt: ['Grantz u. a. 2016: Wachstum von Zwillingen (englisch)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4967402'],
  zwschlaf: ['AWMF-Leitlinie Prävention des Plötzlichen Säuglingstods (2022)', 'https://register.awmf.org/de/leitlinien/detail/063-002'],
  zwtk: ['TK: Schwanger fliegen', 'https://www.tk.de/techniker/gesundheit-foerdern/reisen/reisen-ohne-risiko/schwanger-fliegen-2007310'],
  zwverbot: ['§ 16 Mutterschutzgesetz: Ärztliches Beschäftigungsverbot', 'https://www.gesetze-im-internet.de/muschg_2018/__16.html'],
  zwfam: ['familienportal.de: Zwillinge und Mehrlinge', 'https://familienportal.de/familienportal/lebenslagen/schwangerschaft-geburt/zwillinge-mehrlinge'],
  zwbeeg: ['§ 4 BEEG: Bezugsdauer und gleichzeitiger Bezug', 'https://www.gesetze-im-internet.de/beeg/__4.html'],
  zwbeeg15: ['§ 15 BEEG: Elternzeit', 'https://www.gesetze-im-internet.de/beeg/__15.html'],
  zwmsd: ['MSD Manual: Mehrlingsschwangerschaft', 'https://www.msdmanuals.com/de/profi/gyn%C3%A4kologie-und-geburtshilfe/die-schwangere-frau-und-schwangerenvorsorge/mehrlingsschwangerschaft'],
  zwmuschg: ['§ 3 Mutterschutzgesetz: Schutzfristen', 'https://www.gesetze-im-internet.de/muschg_2018/__3.html']
};

// Mittleres Schätzgewicht je Zwilling in Gramm (Grantz 2016, Zwillinge mit je eigener Plazenta), gerundet.
export const TWIN_WT = { 15: 110, 16: 140, 17: 180, 18: 220, 19: 270, 20: 330, 21: 390, 22: 470, 23: 560, 24: 650, 25: 760, 26: 880, 27: 1010, 28: 1150, 29: 1300, 30: 1460, 31: 1630, 32: 1810, 33: 1990, 34: 2180, 35: 2380, 36: 2570, 37: 2770, 38: 2960 };

const CALL_LATE = 'Blasensprung, Blutung, regelmäßige Wehen oder weniger Bewegungen, auch wenn sich nur eins der Babys weniger bewegt: sofort im Kreißsaal anrufen, auch nachts.';
const CALL_MOVE = 'Bewegt sich eins der Babys oder bewegen sich beide weniger als sonst: nicht abwarten, sofort im Kreißsaal anrufen, auch nachts.';
const CALL_BELLY = 'Wächst der Bauch plötzlich sehr schnell, spannt er stark oder kommt Atemnot dazu: gleich die Praxis anrufen. Bei Zwillingen mit gemeinsamer Plazenta kann das auf zu viel Fruchtwasser hinweisen.';
const LATE_CARE = 'Seid ihr noch schwanger, gehört das jetzt engmaschig kontrolliert. Ist noch kein Termin für die Geburt vereinbart, ruft heute in eurer Klinik an.';

// note = Karte „Bei Zwillingen“. Alle anderen Felder ersetzen das gleichnamige Feld der normalen Wochenseite.
// ask ersetzt die beiden Fragen. src kommt zu den Quellen der Seite dazu. myth: '' blendet „Stimmt das?“ aus.
export const TWIN_WEEKS = {
  4: { baby: 'Eure Babys haben sich in der Gebärmutterschleimhaut eingenistet und sind kaum größer als Mohnsamen. Gleichzeitig entstehen Plazenta und Fruchtblase, bei Zwillingen einmal oder zweimal.', can: 'Die Herzen sind noch kleine Röhrchen, aber sie fangen schon an zu schlagen.',
    note: 'Zwillinge entstehen aus zwei Eizellen oder aus einer, die sich teilt. Sehen kann man das jetzt noch nicht.', src: ['zwfp'] },
  5: { can: 'Bei beiden entsteht das Neuralrohr. Daraus werden später Gehirn und Rückenmark.',
    note: 'Zweieiige Zwillinge haben immer jeder eine eigene Plazenta. Eineiige teilen sich meistens eine.', src: ['zwfp'] },
  6: { baby: 'Die Herzen schlagen. In diesen Wochen bilden sich ihre Kammern, und Arme und Beine werden angelegt.',
    note: 'Meist sieht man zwischen der 6. und 8. Woche im Ultraschall, ob zwei Herzen schlagen. Übelkeit kann bei Zwillingen stärker sein.', src: ['zwdak', 'zwgv'] },
  7: { note: 'Eine Zwillingsschwangerschaft gilt immer als Risikoschwangerschaft. Das klingt größer, als es ist: Es heißt vor allem, dass öfter und genauer hingeschaut wird.', src: ['zwdak', 'zwgba'] },
  8: { can: 'Sie können Arme und Beine bewegen, auch wenn ihr davon noch lange nichts spürt.',
    care: ['Das erste Ultraschall-Screening liegt zwischen 8+0 und 11+6. Geschaut wird, ob die Schwangerschaft in der Gebärmutter sitzt, ob beide Herzen schlagen und wie groß die Babys sind.', 'Wichtig bei Zwillingen: Teilen sie sich eine Plazenta oder hat jedes eine eigene? Das lässt sich bis 13+6 am besten erkennen und steht danach im Mutterpass.'],
    note: 'Ob es eine Plazenta ist oder zwei, bestimmt den ganzen weiteren Plan: wie oft geschallt wird und wann die Geburt ansteht.',
    ask: [['Teilen sich unsere Babys eine Plazenta, oder hat jedes eine eigene?', 'Praxis'], ['Passt die Größe beider Babys zum errechneten Termin?', 'Praxis']], src: ['zwgba', 'zwawmf', 'zwisuog'] },
  9: { note: 'Fragt nach, ob eure Praxis Erfahrung mit Zwillingen hat und mit welchem Zentrum für Pränatalmedizin sie zusammenarbeitet.',
    ask: [['Betreuen Sie regelmäßig Zwillingsschwangerschaften, und mit welchem Zentrum arbeiten Sie zusammen?', 'Praxis'], ['Welche Tests auf Trisomien gibt es für Zwillinge, und was sagen sie aus?', 'Praxis']], src: ['zwnice'] },
  10: { baby: 'Die Gesichter bekommen ihre Züge, und die Geschlechtsorgane entwickeln sich.',
    care: ['Der Bluttest auf Trisomie 13, 18 und 21 (NIPT) ist auch bei Zwillingen möglich. Vorher muss per Ultraschall feststehen, wie viele Babys es sind. Die Kasse zahlt ihn im Einzelfall, wenn ihr ihn nach ärztlicher Beratung gemeinsam für sinnvoll haltet.'],
    note: 'Hat jedes Baby eine eigene Plazenta, ist bei einem auffälligen Ergebnis meist nur eins von beiden betroffen. Lasst euch vorher erklären, wie es dann weitergeht.', src: ['zwgba', 'zwisuog'] },
  11: { baby: 'Sie bewegen schon Hände und Mund.', can: 'Ihre Nieren arbeiten schon und scheiden Urin ins Fruchtwasser aus.',
    care: ['Zwischen 11+0 und 13+6 ist der beste Zeitpunkt, um im Ultraschall zu sehen, ob sich die Babys eine Plazenta teilen.', 'Das Ersttrimester-Screening ist bis etwa 13+6 möglich, auch bei Zwillingen. Es ist eine Selbstzahlerleistung.'],
    note: 'Lässt sich die Zahl der Plazenten nicht sicher erkennen, empfiehlt die Leitlinie eine zweite Meinung in einem Perinatalzentrum.',
    ask: [['Was steht im Mutterpass zur Plazenta unserer Zwillinge?', 'Praxis'], ['Wie oft sehen wir uns ab jetzt?', 'Praxis']], src: ['zwawmf', 'zwisuog'] },
  12: { can: 'Sie drehen und wenden sich und sind fast rund um die Uhr aktiv, nur unterbrochen von kurzen Schlafphasen.',
    care: ['Ihr habt mehr Termine als andere. Hat jedes Baby eine eigene Plazenta, wird nach dem Organ-Ultraschall etwa alle vier Wochen geschallt. Teilen sie sich eine, ab SSW 16 alle zwei Wochen.'],
    note: 'Der Bauch wird bei Zwillingen größer als bei einem Kind. Manche sehen das schon jetzt.', src: ['zwawmf', 'zwisuog', 'zwgv'] },
  13: { baby: 'Sie bewegen sich schon, nur spürt ihr das noch nicht. Die meisten spüren erste Bewegungen zwischen SSW 16 und 20, wer schon Kinder hat oft etwas früher.', can: 'Ihre Nervensysteme legen jetzt die Grundlage für Reflexe, koordinierte Bewegungen und den Gleichgewichtssinn.',
    know: 'Sucht euch jetzt einen Geburtsvorbereitungskurs aus, der bis etwa SSW 32 fertig ist. Zwillinge kommen oft früher, und es gibt auch eigene Kurse für Zwillingseltern.',
    note: 'Bis 13+6 sollte klar sein, ob sich eure Babys eine Plazenta teilen. Steht es noch nicht im Mutterpass, fragt jetzt nach.',
    ask: [['Steht fest, ob sich unsere Babys eine Plazenta teilen?', 'Praxis'], ['Gibt es hier einen Geburtsvorbereitungskurs für Zwillingseltern?', 'Hebamme']], src: ['zwawmf', 'zwdak', 'zwnice'] },
  14: { can: 'Die Fingernägel werden sichtbar, und aus weichem Knorpel bildet sich erstes Knochengewebe.',
    note: 'Hebammen begleiten auch Zwillingseltern. Sagt bei der Anfrage gleich dazu, dass es zwei werden, damit genug Zeit eingeplant ist.' },
  15: { baby: 'Ihre Bewegungen werden kräftiger.', can: 'Einen Tag-Nacht-Rhythmus haben sie noch nicht. Längere Schlafphasen kommen erst in einigen Monaten.',
    note: 'Eisenmangel kommt bei Zwillingen häufiger vor. Der Hb-Wert im Mutterpass zeigt, ob alles im grünen Bereich ist.',
    ask: [['Sollten wir meinen Eisenwert öfter kontrollieren?', 'Praxis'], ['Wie sieht unser Terminplan für die nächsten Monate aus?', 'Praxis']], src: ['zwgv'] },
  16: { baby: 'Ihre Augen können sich schon bewegen, die Lider bleiben aber noch geschlossen.', can: 'Sie können schon am Daumen lutschen. Manche spüren in diesen Wochen die ersten leichten Bewegungen.', partner: 'Redet ruhig mit dem Bauch. In diesen Wochen beginnen eure Babys zu hören.',
    care: ['Teilen sich eure Babys eine Plazenta: ab jetzt alle zwei Wochen Ultraschall, bis zur Geburt.', 'Hat jedes eine eigene Plazenta, ist der nächste große Ultraschall zwischen 18+0 und 21+6.'],
    note: 'Bei 10 bis 15 von 100 Zwillingspaaren mit gemeinsamer Plazenta fließt das Blut ungleich zwischen den Babys (feto-fetales Transfusionssyndrom). Genau danach schauen die Kontrollen alle zwei Wochen. Früh erkannt lässt es sich oft behandeln.', call: CALL_BELLY,
    ask: [['Ab wann spüre ich die Babys, und wie fühlt sich das an?', 'Hebamme'], ['Schallen wir ab jetzt alle zwei oder alle vier Wochen?', 'Praxis']], src: ['zwawmf', 'zwuke', 'zwgv', 'zwisuog', 'zwnhs'] },
  17: { baby: 'Sie beginnen jetzt, Geräusche zu hören.', can: 'Ihr Geschmackssinn entwickelt sich. Ende des fünften Monats haben sie sogar zehnmal mehr Geschmacksknospen als nach der Geburt.',
    note: 'Blutdruck und Urin sind bei jedem Termin wichtig: Eine Präeklampsie kommt bei Zwillingen häufiger vor und wird so früh entdeckt.', src: ['zwdak', 'zwgv'] },
  18: { baby: 'Eine schützende Käseschmiere, die Vernix, legt sich über ihre Haut.', can: 'Sie schlafen und wachen im Wechsel, allerdings in viel kürzeren Abschnitten als ihr, und nicht unbedingt gleichzeitig.',
    know: 'Viele Airlines verlangen ab SSW 28 ein ärztliches Attest. Bei Zwillingen können strengere Regeln gelten, fragt also vor dem Buchen bei der Airline und in der Praxis nach.',
    care: ['Zweites Ultraschall-Screening (18+0 bis 21+6): Bei Zwillingen lohnt der ausführliche Blick auf die Organe beider Babys, bei besonders qualifizierten Ärzt:innen.', 'Manche Praxen messen dabei auch die Länge des Gebärmutterhalses. Sie gibt einen Hinweis auf das Risiko einer Frühgeburt.'],
    note: 'Ab jetzt wird bei jedem Ultraschall verglichen, ob beide ähnlich gut wachsen. Kleine Unterschiede sind normal.',
    ask: [['Wachsen beide Babys ähnlich gut?', 'Praxis'], ['Messen wir die Länge des Gebärmutterhalses?', 'Praxis']], src: ['zwawmf', 'zwisuog', 'zwgba', 'zwtk'] },
  19: { baby: 'Sie können jetzt am Daumen saugen und Fruchtwasser schlucken.', can: 'Ohren, Nase, Mund und Augen sitzen an ihrem Platz. Im Ultraschall wirken beide Gesichter schon deutlich kindlich.',
    note: 'Sucht eine Klinik mit Neugeborenen-Intensivstation aus, am besten ein Perinatalzentrum. Geburtshaus und Hausgeburt werden bei Zwillingen nicht empfohlen.',
    ask: [['Welche Klinik mit Kinder-Intensivstation empfehlen Sie für Zwillinge?', 'Praxis'], ['Ist eine Feindiagnostik für beide geplant?', 'Praxis']], src: ['zwaok', 'zwfp'] },
  20: { baby: 'Von Kopf bis Fuß sind eure Babys jetzt je etwa 25 Zentimeter lang. Weil Zwillinge meist früher kommen, habt ihr die Hälfte schon hinter euch.', can: 'Sie können die Fäuste ballen und mit der Nabelschnur spielen. Das ist gutes Training fürs Gehirn.', body: 'Der Bauch ist bei Zwillingen jetzt meist schon deutlich größer als bei einem Kind. Das zieht im Rücken und in den Leisten.', partner: 'Legt die Hand auf den Bauch, wenn es drinnen rumort. Bald spürt ihr die Tritte auch von außen, manchmal an zwei Stellen gleichzeitig.',
    note: 'Meldet euch früh in der Klinik an und sagt gleich, dass es Zwillinge werden.',
    ask: [['Wann sollen wir uns mit Zwillingen bei Ihnen anmelden?', 'Klinik'], ['Bis wann darf ich mit Zwillingen noch fliegen?', 'Praxis']], src: ['zwgv', 'zwaok', 'zwdak'] },
  21: { baby: 'Ihre Augenbrauen und Wimpern wachsen.', can: 'Sie fangen an, ihre Umgebung zu erspüren und zu begreifen, ganz wörtlich mit den Händen. Dazu gehört auch das Geschwister nebenan.',
    note: 'Die Bewegungen von zweien auseinanderzuhalten ist schwer. Achtet auf das, was für euch normal ist, nicht auf Zahlen.', call: CALL_BELLY,
    ask: [['Wie erkenne ich, ob sich beide Babys genug bewegen?', 'Hebamme'], ['Welche Kurse empfehlen Sie Zwillingseltern?', 'Hebamme']], src: ['zwdak', 'zwuke'] },
  22: { baby: 'Im Knochenmark beginnen sie, eigene Blutzellen zu bilden.', can: 'Sie turnen herum, noch ist Platz genug. Sitzt die Mutter sehr zusammengekrümmt, treten sie oft. Streicheln über den Bauch kann sie beruhigen.', partner: 'Wenn ihr noch verreisen wollt, dann jetzt und nicht zu weit weg. Fragt vorher in der Praxis, ob etwas dagegen spricht.', know: 'Für die Heimfahrt braucht ihr zwei Babyschalen. Messt nach, ob beide ins Auto passen. Vieles andere gibt es gut gebraucht.',
    note: 'Doppelt kaufen müsst ihr nur, was beide gleichzeitig brauchen: Babyschalen, Schlafplätze, Kleidung. Wickelplatz, Wanne und Spielzeug reichen einmal.',
    ask: [['Wie läuft der Zuckertest ab, und wie lange dauert er?', 'Praxis'], ['Was hilft gegen Rückenschmerzen bei so viel Bauch?', 'Hebamme']] },
  23: { baby: 'In ihrem Darm sammelt sich das erste Kindspech, das Mekonium.', can: 'Tagsüber wiegen sie eure Bewegungen, und sie schlafen oft. Nachts, wenn die Mutter ruhig liegt, spürt man sie dafür häufiger.',
    note: 'Mehr als die Hälfte aller Zwillinge kommt vor SSW 37. Deshalb lohnt es sich, die Zeichen für vorzeitige Wehen jetzt schon zu kennen.', call: 'Regelmäßige Wehen, Blutung, ein Blasensprung oder Krämpfe wie bei der Periode: sofort in der Klinik anrufen, egal in welcher Woche.',
    ask: [['Woran erkenne ich vorzeitige Wehen, und wen rufe ich dann an?', 'Hebamme'], ['Was mache ich bei Kopfschmerzen oder Fieber?', 'Praxis']], src: ['zwawmf', 'zwnice'] },
  24: { baby: 'In ihren Lungen beginnen sich die Lungenbläschen zu bilden.', can: 'Ihr Gehör nimmt jetzt Geräusche wahr. Zuerst vor allem Magen und Darm der Mutter, später auch Laute von draußen.',
    note: 'Alle Fristen und To-dos hat die App für euch vorgezogen. Was sonst bis SSW 35 Zeit hat, ist bei euch bis etwa SSW 31 dran.', ask: [['Was bedeutet es, wenn der Zuckertest auffällig ist?', 'Praxis'], ['Können wir uns die Kinderstation der Klinik vorher ansehen?', 'Klinik']], src: ['zwnhsn'] },
  25: { baby: 'Sie beginnen, Fettpolster anzulegen.', can: 'Sie strampeln so, dass man manchmal einen kleinen Fuß oder Arm durch die Bauchdecke spürt. Von wem, bleibt oft ein Rätsel.',
    care: ['Bei negativem Rhesusfaktor steht bald die Anti-D-Spritze an. Den Bluttest, der den Rhesusfaktor vorher klärt, empfiehlt die Richtlinie bei Zwillingen nicht, weil er noch nicht zuverlässig genug ist.'],
    note: 'Der Mutterschutz beginnt auch bei Zwillingen 6 Wochen vor dem ET. Wird die Arbeit vorher zu viel, sprecht mit der Praxis. Sie kann ein Beschäftigungsverbot aussprechen.',
    ask: [['Brauche ich die Anti-D-Spritze?', 'Praxis'], ['Kann ich so weiterarbeiten, oder ist es zu viel?', 'Praxis']], src: ['zwgba', 'zwmuschg', 'zwverbot'] },
  26: { baby: 'Ihre Gehirne bilden während der ganzen Schwangerschaft neue Nervenzellen, und das geht im ersten Lebensjahr weiter.', can: 'Die Augenlider öffnen sich, und sie können schon blinzeln.',
    care: ['Keuchhusten-Impfung: Bei erhöhtem Frühgeburtsrisiko empfiehlt die STIKO sie schon im zweiten Drittel statt erst im letzten. Fragt jetzt danach, denn Zwillinge kommen oft früher.'],
    note: 'Fragt in der Praxis, wer euch nach der Geburt im Haushalt helfen kann. Ist es nötig, zahlt die Krankenkasse auf Antrag eine Haushaltshilfe.', src: ['zwfam'],
    ask: [['Sollen wir die Keuchhusten-Impfung vorziehen, weil es Zwillinge sind?', 'Praxis'], ['Was hilft gegen Sodbrennen?', 'Hebamme']] },
  27: { baby: 'Ihre Lungen wären jetzt so weit, Luft zu atmen. Fertig gereift sind sie aber erst kurz vor der Geburt.', can: 'Ihre Gesichter sind jetzt vollständig ausgebildet.', partner: 'Übernehmt schwere Einkäufe und Wege. Fragt nicht, macht einfach. Spätestens jetzt ist auch die Elternzeit beim Arbeitgeber dran.',
    care: ['Anti-D-Spritze bei Rhesus-negativ zwischen 27+0 und 29+6.', 'Wer mit den Babys zusammenlebt oder sie betreut und seit über 10 Jahren keine Keuchhusten-Impfung hatte, lässt sich am besten jetzt impfen.'],
    note: 'Mehr Pausen sind bei Zwillingen kein Luxus. Viele sind ab SSW 30 nicht mehr sehr mobil. Plant die nächsten Wochen lieber leer als voll.', src: ['zwdak', 'zwgba'] },
  28: { baby: 'Sie können blinzeln.', can: 'Sie reagieren auf Licht, das durch die Bauchdecke dringt.', know: 'Habt ihr schon eine Kinderarztpraxis? Fragt gleich, ob sie zwei Neugeborene auf einmal aufnimmt.', call: CALL_MOVE,
    care: ['Drittes Ultraschall-Screening zwischen 28+0 und 31+6: Größe, Entwicklung und Lage beider Babys. Dazu kommen eure zusätzlichen Zwillings-Kontrollen.'],
    note: 'Packt die Kliniktasche schon jetzt und nicht erst mit SSW 34. Dann ist das erledigt, egal wann es losgeht.',
    ask: [['Wie liegen die beiden gerade, und ist das jetzt schon wichtig?', 'Praxis'], ['Wann und wie planen wir die Geburt?', 'Klinik']], src: ['zwgba', 'zwawmf'] },
  29: { baby: 'Ihre Gehirne und Nervensysteme reifen jetzt weiter aus.', can: 'Sie üben Atmen, indem sie Fruchtwasser ein- und ausatmen. Davon bekommen sie manchmal Schluckauf.', body: 'Kurzatmigkeit ist bei Zwillingen besonders häufig, weil zwei Babys nach oben drücken. Mehrere kleine Mahlzeiten passen jetzt besser als große.',
    care: ['Falls noch nicht geschehen: drittes Ultraschall-Screening bis 31+6.', 'Ab jetzt sind öfter Termine sinnvoll als alle vier Wochen. Wie oft, legt ihr mit der Praxis fest.'],
    note: 'Holt euch Hilfe für die ersten Wochen, und zwar mit Namen und Tagen: Wer kocht, wer kauft ein, wer hält mal ein Baby?', call: CALL_MOVE, src: ['zwgba'],
    ask: [['Können Sie uns die Einträge im Mutterpass kurz erklären?', 'Praxis'], ['Wie können uns Familie und Freunde am besten entlasten?', 'Hebamme']] },
  30: { baby: 'Ab jetzt nehmen sie schneller zu.', can: 'Streicht ihr langsam mit warmen Händen über den Bauch, folgen sie euch vielleicht.', partner: 'Seid ihr in der Klinik angemeldet? Wenn nicht, ist das jetzt eure Aufgabe. Und baut schon mal beide Babyschalen ein.',
    note: 'Elterngeld gibt es für Zwillinge einmal, dazu 300 € Zuschlag im Monat. Und ihr dürft länger als einen Monat gleichzeitig Basiselterngeld nehmen.',
    ask: [['Wie bereite ich mich darauf vor, zwei Babys zu stillen?', 'Hebamme'], ['Wer ist bei einer Zwillingsgeburt alles im Raum?', 'Klinik']], src: ['zwfam', 'zwbeeg'] },
  31: { baby: 'In den nächsten Wochen drehen sich viele mit dem Kopf nach unten. Bei Zwillingen klappt das nicht immer bei beiden, dafür ist weniger Platz.', can: 'Auf Druck von außen, etwa bei einer Untersuchung, reagieren sie manchmal mit abwehrenden Bewegungen.', partner: 'Ist eure Elternzeit angemeldet? Sie muss spätestens 7 Wochen vor Beginn beim Arbeitgeber sein, und Zwillinge kommen oft vor dem ET.',
    care: ['Letzte Woche für das dritte Ultraschall-Screening (bis 31+6).', 'Üblich sind ab jetzt zwei Termine im Monat, bei Zwillingen oft mehr.'],
    note: 'Für die Geburt zählt vor allem, wie das vordere Baby liegt. Liegt es mit dem Kopf nach unten, ist eine vaginale Geburt oft möglich.',
    ask: [['Kommt für uns eine vaginale Geburt infrage, oder raten Sie zum Kaiserschnitt?', 'Klinik'], ['Was passiert, wenn das zweite Baby anders liegt?', 'Klinik']], src: ['zwaok', 'zwfp', 'zwgba'] },
  32: { baby: 'Bis etwa hierhin sind Zwillinge so schnell gewachsen wie Einlinge. Ab jetzt nehmen sie etwas langsamer zu. Das ist normal.', can: 'Ihre Fettpolster wachsen weiter. Sie helfen ihnen nach der Geburt, Temperaturschwankungen auszugleichen.', partner: 'Fahrt den Weg zur Klinik einmal ab und klärt, wo ihr nachts parkt. Bei Zwillingen lieber jetzt als in vier Wochen.',
    care: ['Vorsorge jetzt mindestens alle zwei Wochen.', 'Ein CTG (Herzton-Wehen-Schreiber) wird bei Zwillingen öfter gemacht. Die Richtlinie nennt Mehrlinge ausdrücklich als Grund, es zu wiederholen.'],
    note: 'Haben eure Babys je eine eigene Plazenta, wird die Geburt meist um SSW 37 geplant. Teilen sie sich eine, um SSW 36.', call: CALL_MOVE,
    ask: [['Für welche Woche planen wir die Geburt?', 'Klinik'], ['Empfehlen Sie bei Zwillingen eine PDA?', 'Klinik']], src: ['zwwt', 'zwgba', 'zwnice', 'zwisuog'] },
  33: { baby: 'Beide wiegen jetzt um die 2 Kilo, zusammen also etwa 4.', can: 'Ihre Lungen bilden jetzt einen Stoff, der dafür sorgt, dass sich die Lungenbläschen nach der Geburt entfalten.', partner: 'Kliniktasche gepackt, Babyschalen im Auto, Handy geladen? Dann seid ihr startklar.',
    note: 'Bei einer Zwillingsgeburt sind mehr Menschen im Raum: oft zwei Hebammen und für jedes Baby jemand aus der Kinderklinik. Das ist Vorsicht, kein Alarm.', call: CALL_MOVE,
    ask: [['Können Sie mir die Bescheinigung für das Mutterschaftsgeld ausstellen?', 'Praxis'], ['Wie läuft die Geburt des zweiten Babys ab?', 'Klinik']], src: ['zwnhsg', 'zwwt'] },
  34: { baby: 'Ihre Lungen reifen weiter. Fertig sind sie erst kurz vor der Geburt.', can: 'Sie schlucken Fruchtwasser und trainieren damit Magen, Nieren und Blase.',
    care: ['Der Mutterschutz beginnt 6 Wochen vor ET, also bei 34+0. Nach der Geburt dauert er bei Zwillingen 12 Wochen statt 8. Kommen sie früher, werden die fehlenden Tage hinten angehängt.'],
    know: 'Die Kliniktasche sollte jetzt griffbereit stehen. Eine Kopie des Mutterpasses im Handy schadet auch nicht.',
    note: 'Ist das erste Baby da, prüft das Team, wie das zweite liegt. Meist kommt es bald hinterher, weil der Muttermund schon offen ist.', call: CALL_LATE,
    ask: [['Wie oft sollten sich die beiden jetzt bewegen?', 'Hebamme'], ['Wann sollen wir mit Wehen in die Klinik kommen?', 'Klinik']], src: ['zwmuschg', 'zwaok', 'zwnhsg'] },
  35: { baby: 'Beide wiegen jetzt um die 2,4 Kilo, im Schnitt knapp 200 Gramm weniger als ein einzelnes Baby in dieser Woche.', can: 'Sie liegen jetzt eng beieinander. Aus großen Turnübungen wird eher Schieben und Drücken.', body: 'Es ist eng geworden, auch für Magen und Lunge. Langsam machen ist jetzt genau richtig.',
    note: 'Zwillinge kommen im Schnitt etwa in dieser Zeit. Manche brauchen danach noch ein paar Tage auf der Kinderstation. Ihr dürft dort dabei sein, sie berühren und bei der Pflege helfen.', call: CALL_LATE, myth: '',
    ask: [['Können wir bei den Babys bleiben, wenn sie auf die Kinderstation müssen?', 'Klinik'], ['Machen wir den Abstrich auf B-Streptokokken?', 'Praxis']], src: ['zwwt', 'zwnhsn', 'zwmsd'] },
  36: { baby: 'Beide sind jetzt fast bereit. Teilen sie sich eine Plazenta, wird die Geburt meist für diese Woche geplant.', can: 'Sie nuckeln an den Fingern und schlucken Fruchtwasser. So trainieren sie den Saugreflex fürs Trinken.', body: 'Der Druck auf Becken und Blase nimmt noch einmal zu. Jede bequeme Position ist erlaubt.', partner: 'Haltet euch die nächsten Tage frei und das Handy laut.',
    care: ['Bei jedem Termin wird die Lage beider Babys geprüft. Steht der Plan für die Geburt noch nicht, macht ihn jetzt mit der Klinik fest.'],
    note: 'Zum Schlafen: Am sichersten schläft jedes Baby in seinem eigenen Bett, auf dem Rücken und in eurem Zimmer.', call: CALL_LATE,
    ask: [['Wie liegen die beiden, und was heißt das für die Geburt?', 'Praxis'], ['Woran merke ich, dass es wirklich losgeht?', 'Hebamme']], myth: '', src: ['zwnice', 'zwisuog', 'zwschlaf'] },
  37: { baby: 'Ab 37+0 gelten eure Babys als reif geboren. Hat jedes eine eigene Plazenta, wird die Geburt meist für diese Woche geplant.', can: 'Sie sind so weit. Alles, was sie für die Welt draußen brauchen, ist angelegt.', partner: 'Handy geladen, Tank voll, zwei Babyschalen im Auto. Ab jetzt seid ihr startklar.',
    care: ['Länger als bis 37+6 zu warten wird bei Zwillingen nicht empfohlen, weil die Risiken für die Babys dann steigen. Besprecht mit der Klinik, ob eingeleitet wird oder ein Kaiserschnitt geplant ist.'],
    note: 'Könnt oder wollt ihr nur eins direkt anlegen, regt das trotzdem die Milch für beide an. Stillen, Fläschchen oder beides: Alles ist in Ordnung.', call: CALL_LATE,
    ask: [['Wie läuft eine Einleitung bei Zwillingen ab?', 'Klinik'], ['Wer hilft uns nach der Geburt beim Anlegen von zweien?', 'Hebamme']], myth: '', src: ['zwaok', 'zwfp', 'zwnice', 'zwisuog', 'zwnhsn'] },
  38: { baby: 'Die allermeisten Zwillinge sind jetzt schon da. Falls eure auch: herzlichen Glückwunsch!', can: 'Sie bekommen von der Mutter Abwehrstoffe gegen Krankheiten mit, gegen die sie selbst immun ist. Dieser Nestschutz lässt im Lauf des ersten Lebensjahres nach.', partner: 'Sind die beiden schon da, übernehmt Papierkram, Essen und jede zweite Runde Wickeln.',
    care: [LATE_CARE], note: 'Nach 37+6 steigt bei Zwillingen das Risiko für die Babys. Deshalb wird die Geburt nicht bis zum ET abgewartet.', call: CALL_LATE, myth: '',
    ask: [['Für wann ist die Geburt geplant, und warum nicht früher?', 'Klinik'], ['Kann mein Partner oder meine Partnerin die ganze Zeit dabei sein?', 'Klinik']], src: ['zwnice', 'zwisuog'] },
  39: { baby: 'Fast alle Zwillinge sind in dieser Woche schon auf der Welt.', can: 'Sind sie schon da, brauchen sie vor allem eure Nähe, Wärme und Milch.', body: 'Der ET ist bei Zwillingen kein Ziel, sondern nur der Punkt, ab dem alle Fristen gerechnet werden.', partner: 'Führt eine kleine Liste: wer wann getrunken hat und wer eine frische Windel bekam. Nachts um vier weiß das sonst niemand mehr.', know: 'In der Regel meldet die Klinik beide Geburten beim Standesamt. Fragt vorher, welche Unterlagen ihr mitbringen sollt.',
    care: [LATE_CARE], note: 'Für die Ämter braucht ihr alles doppelt: zwei Geburtsurkunden, zweimal Kindergeld. Elterngeld beantragt ihr nur einmal.', call: CALL_LATE, myth: '',
    ask: [['Warum warten wir noch, und wie wird kontrolliert?', 'Klinik'], ['Wie oft kommen Sie bei Zwillingen im Wochenbett?', 'Hebamme']], src: ['zwnice', 'zwfam'] },
  40: { baby: 'Heute rechnet die App nur noch weiter. Eure beiden sind mit großer Wahrscheinlichkeit längst da.', can: 'Kamen sie früh, dürfen sie sich mit allem mehr Zeit lassen. Fragt in der Kinderarztpraxis, was ihr wann erwarten könnt.', body: 'Der ET war immer nur ein Rechenwert.', partner: 'Nehmt jede Hilfe an. „Können wir was tun?“ darf ab jetzt „Ja, bitte einkaufen“ heißen.', know: 'Sind die beiden schon da, findet ihr unter Planen alles, was nach der Geburt ansteht.',
    care: [LATE_CARE], note: 'Jedes Kind hat seinen eigenen Rhythmus, auch bei Zwillingen. Sie müssen nichts gleichzeitig können.', call: CALL_LATE, myth: '',
    ask: [['Welche U-Untersuchungen stehen für die beiden als Nächstes an?', 'Kinderarzt'], ['Wie verhüten wir nach der Geburt, auch beim Stillen?', 'Hebamme']], src: ['zwnice'] },
  41: { baby: 'Diese Seite ist für Zwillinge eigentlich nicht vorgesehen: So lange wird bei zweien nicht gewartet.', can: 'Eure beiden lernen gerade, wie die Welt riecht, klingt und sich anfühlt. Am liebsten auf eurem Arm.', body: 'Das Wochenbett dauert etwa 8 Wochen. Der Körper hat zwei Kinder getragen und darf sich Zeit nehmen.', partner: 'Achtet auch auf euch. Schlaft abwechselnd, wenn es gleichzeitig nicht geht.', know: 'Der Mutterschutz dauert nach einer Zwillingsgeburt 12 Wochen.',
    care: [LATE_CARE], note: 'Zwei auf einmal sind viel. Wird es zu viel, sagt es eurer Hebamme oder der Praxis, möglichst früh.', call: CALL_LATE, myth: '',
    ask: [['Wo bekommen wir Unterstützung, wenn uns alles zu viel wird?', 'Hebamme'], ['Wann beginnt der Rückbildungskurs nach einer Zwillingsgeburt?', 'Hebamme']], src: ['zwnice', 'zwmuschg'] }
};


// Aufgaben: überschreibt nur, was bei Zwillingen anders ist. Aufgaben nach der Geburt rücken pauschal um EARLY Wochen vor.
const EARLY = 3;
const TWIN_TASKS = {
  hebamme: { why: 'Am besten sofort, und sagt gleich dazu, dass es Zwillinge werden. In vielen Städten sind Hebammen fürs Wochenbett Monate im Voraus ausgebucht, mehrere anzufragen ist üblich. Die Kasse zahlt Vorsorge, Wochenbett und Stillberatung.' },
  kurs: { until: 12, why: 'Sucht einen Kurs, der bis etwa SSW 32 fertig ist, denn Zwillinge kommen oft früher. Es gibt auch Kurse nur für Zwillingseltern. Für die Schwangere zahlt die Kasse, für Partner:innen manche Kassen auch.' },
  zusatz_vorher: { t: 'Zusatzversicherung prüfen, die die Babys ohne Gesundheitsprüfung aufnimmt', until: 22, why: 'Läuft euer Vertrag bei der Geburt schon 3 Monate, muss der Versicherer beide Babys ohne Gesundheitsprüfung aufnehmen. Weil Zwillinge oft früher kommen, sollte er bis etwa SSW 22 stehen.' },
  mobilitaet: { why: 'Passen zwei Babyschalen und ein Zwillingswagen ins Auto? Messt den Kofferraum aus und prüft, ob es zwei Plätze mit Isofix gibt. Mit Carsharing zahlt ihr nur, wenn ihr fahrt, braucht dann aber jedes Mal beide Schalen.' },
  babyparty: { until: 28, why: 'Bei Zwillingen lieber schon im zweiten Drittel feiern, bevor es zu anstrengend wird. Oft planen Freund:innen. Dann reicht es, ihnen Termin, Gästeliste und Wunschliste zu geben.' },
  kliniken: { from: 14, until: 22, t: 'Kliniken mit Kinder-Intensivstation anschauen', why: 'Für Zwillinge wird eine Klinik mit Neugeborenen-Intensivstation empfohlen, am besten ein Perinatalzentrum. Geburtshaus und Hausgeburt kommen in der Regel nicht infrage. Fragt, wie oft dort Zwillinge zur Welt kommen und ob eine vaginale Geburt möglich ist.' },
  klinik: { from: 18, until: 26, why: 'Meldet euch früher an als andere und sagt gleich, dass es Zwillinge werden. Dann ist auch Platz auf der Kinderstation eingeplant.' },
  kinderwagen: { from: 18, until: 26, t: 'Zwillingswagen oder Tragehilfen aussuchen', why: 'Nebeneinander oder hintereinander? Messt Haustür, Aufzug und Kofferraum. Manche Modelle haben 8 bis 12 Wochen Lieferzeit, gebraucht gibt es viele gut erhaltene.' },
  ausstattung: { from: 20, until: 28, t: 'Erstausstattung: Schlafplätze und zwei Babyschalen', why: 'Beide Babyschalen braucht ihr schon für die Fahrt nach Hause. Am sichersten schläft jedes Baby in einem eigenen Bett in eurem Zimmer. Doppelt nötig ist nur, was beide gleichzeitig brauchen.' },
  kinderarzt: { from: 22, until: 28, why: 'Ab der U3 braucht ihr eine Praxis. Viele nehmen niemanden mehr auf, fragt also früh und sagt dazu, dass es zwei Kinder sind.' },
  kita: { from: 22, until: 34, why: 'Zwei Plätze in derselben Kita zu bekommen dauert oft länger. Findet heraus, wie es in eurer Stadt läuft, und meldet beide an, sobald es geht.' },
  elternzeit_partner: { from: 22, until: 27, why: 'Spätestens 7 Wochen vor Beginn, in Textform: Ein Brief ohne Unterschrift oder eine E-Mail reicht. Weil Zwillinge oft vor SSW 37 kommen, am besten bis SSW 27. Formulierung: „ab dem Tag der Geburt“. Der Anspruch gilt für jedes Kind.' },
  impfung_pertussis: { from: 22, until: 29, why: 'Die STIKO empfiehlt sie sonst zu Beginn des letzten Drittels, bei erhöhtem Frühgeburtsrisiko schon im zweiten. Fragt deshalb früh danach. Die Antikörper schützen beide Babys in den ersten Monaten.' },
  elternzeit_sie: { from: 26, until: 33, why: 'Nach Zwillingen dauert der Mutterschutz 12 Wochen. Elternzeit direkt danach muss 7 Wochen vorher angemeldet sein, also etwa 5 Wochen nach der Geburt. Einfacher ist es vorher, in Textform, mit „im Anschluss an den Mutterschutz“.' },
  rueckbildung: { from: 26, until: 33 },
  urlaub: { from: 26, until: 31 },
  sparen: { from: 24, until: 34 },
  elterngeld_vorbereiten: { from: 26, until: 33, why: 'Gehaltsnachweise der letzten 12 Monate, Steuer-IDs und Bankverbindung zusammensuchen. Für Zwillinge gibt es einen Antrag, das Elterngeld einmal und dazu 300 € Zuschlag im Monat. Ihr dürft auch länger als einen Monat gleichzeitig Basiselterngeld nehmen.', go: ['geld', 'Was bei Zwillingen anders ist', 'zwillinge'] },
  tasche: { from: 28, until: 31, why: 'Früher als sonst, dann ist es erledigt. Mutterpass, Versichertenkarte und Ausweise nicht vergessen.' },
  babyschale_auto: { from: 29, until: 32, t: 'Beide Babyschalen im Auto einbauen und üben', why: 'Einmal in Ruhe einbauen und die Gurte verstehen, bevor es ernst wird. Am besten passen beide auf die Rückbank. Auf dem Beifahrersitz ist eine Babyschale nur erlaubt, wenn der Airbag dort abgeschaltet ist.' },
  weg_klinik: { from: 29, until: 32 },
  vorkochen: { from: 30, until: 34, why: 'Mit zwei Babys kommt man in den ersten Wochen kaum zum Kochen.' },
  standesamt: { t: 'Beide Geburten beim Standesamt anmelden', why: 'Innerhalb einer Woche. Oft übernimmt das die Klinik, fragt dort nach. Nehmt für jedes Kind gleich mehrere Geburtsurkunden mit (Elterngeld, Kindergeld, Kasse).' },
  kasse_baby: { t: 'Beide Babys krankenversichern (Familienversicherung)', why: 'Sind beide Eltern gesetzlich versichert, sind die Babys kostenlos in der Familienversicherung. Dafür jedes Kind bei der Kasse eines Elternteils anmelden. Bei privater Versicherung muss das innerhalb von 2 Monaten nach der Geburt passieren, damit es ohne Gesundheitsprüfung geht.' },
  baby_nachversichern: { t: 'Beide Babys in eurer Zusatzversicherung anmelden' },
  u3: { t: 'U3 für beide beim Kinderarzt vereinbaren', why: 'Die U3 ist in der 4. bis 5. Lebenswoche. Fragt nach einem Doppeltermin.' },
  elterngeld_antrag: { why: 'Ein Antrag für beide, mit dem Zuschlag für Zwillinge. Rückwirkend gibt es nur 3 Monate, also am besten in den ersten Wochen abschicken.', go: ['geld', 'Was bei Zwillingen anders ist', 'zwillinge'] },
  kindergeld: { t: 'Kindergeld für beide beantragen', why: 'Sobald die Steuer-IDs der Babys per Post da sind. Kindergeld gibt es für jedes Kind, rückwirkend bis zu 6 Monate.' }
};
const TWIN_EXTRA_TASKS = [
  { id: 'zw_plazenta', cat: 'Gesundheit', t: 'Klären lassen, ob sich die Babys eine Plazenta teilen', from: 8, until: 13, who: 'sie', early: true, why: 'Davon hängt ab, wie oft geschallt wird und wann die Geburt geplant wird. Im Ultraschall sieht man es am besten bis 13+6. Danach sollte es im Mutterpass stehen.', link: 'https://www.nhs.uk/pregnancy/your-pregnancy-care/antenatal-care-with-twins/' },
  { id: 'zw_hilfe', cat: 'Zuhause', t: 'Hilfe für die ersten Wochen organisieren', from: 22, until: 31, who: 'partner', why: 'Fragt Familie und Freund:innen nach festen Tagen. Schafft ihr den Haushalt nach der Geburt nicht allein, kann die Krankenkasse auf Antrag eine Haushaltshilfe zahlen. Auch Frühe Hilfen in eurer Stadt unterstützen kostenlos.', link: 'https://familienportal.de/familienportal/lebenslagen/schwangerschaft-geburt/zwillinge-mehrlinge' },
  { id: 'zw_geburt', cat: 'Geburt', t: 'Geburt mit der Klinik planen', from: 28, until: 33, who: 'beide', why: 'Bei Zwillingen wird die Geburt meist geplant: um SSW 37, wenn jedes Baby eine eigene Plazenta hat, um SSW 36, wenn sie sich eine teilen. Besprecht, ob eine vaginale Geburt möglich ist und was passiert, wenn es früher losgeht.', link: 'https://www.aok.de/pk/magazin/familie/geburt/vorbereitung-auf-eine-mehrlingsgeburt/' }
];

const TWIN_MS = {
  ms_reif: { t: 'Ab heute gelten beide als reif geboren (37+0), die Geburt wird meist um diese Zeit geplant' },
  ms_et: { t: 'Errechneter Termin (Zwillinge kommen fast immer früher)' }
};

const TWIN_BAG = {
  'Babyschale fürs Auto (eingebaut!)': 'Zwei Babyschalen fürs Auto (eingebaut!)',
  'Body und Strampler (Größe 50/56)': 'Bodys und Strampler für zwei (Größe 44 bis 50)',
  'Mütze und Söckchen': 'Zwei Mützen und Söckchen',
  'Jäckchen': 'Zwei Jäckchen',
  'Decke oder Fußsack': 'Zwei Decken oder Fußsäcke',
  'Spucktücher': 'Spucktücher, doppelt so viele'
};
const TWIN_BAG_EXTRA = { 'Fürs Baby': [{ id: 'zw:farbe', t: 'Etwas zum Unterscheiden, zum Beispiel zwei Farben' }], 'Für danach': [{ id: 'zw:kissen', t: 'Großes Stillkissen für zwei' }] };

export const TWIN_GUIDE = { id: 'zwillinge', t: 'Zwillinge: was bei euch anders ist', calm: 'Das meiste bekommt ihr automatisch. Nur bei der Elternzeit lohnt es sich, früher dran zu sein.',
  body: '<ul><li><b>Mutterschutz:</b> nach der Geburt 12 Wochen statt 8. Kommen die beiden früher, werden die fehlenden Tage vom Schutz vor der Geburt angehängt.</li><li><b>Elterngeld:</b> einmal für beide, dazu 300 € Zuschlag im Monat (150 € bei ElterngeldPlus).</li><li><b>Gleichzeitig zu Hause:</b> Die Grenze von einem gemeinsamen Monat Basiselterngeld gilt bei Zwillingen nicht. Die Monate insgesamt werden dadurch aber nicht mehr.</li><li><b>Sehr früh geboren:</b> Kommen die Babys mindestens 6 Wochen vor dem ET, gibt es zusätzliche Monate Basiselterngeld.</li><li><b>Elternzeit:</b> Der Anspruch gilt für jedes Kind. Meldet sie bis etwa SSW 27 an.</li><li><b>Kindergeld:</b> für jedes Kind, also doppelt.</li><li><b>Haushaltshilfe:</b> Die Krankenkasse kann sie nach der Geburt bewilligen, wenn ihr den Haushalt nicht schafft. Fragt vorher nach dem Antrag.</li></ul>' };
export const TWIN_GUIDE_SOURCES = ['zwfam', 'zwbeeg', 'zwbeeg15', 'zwmuschg'].map(k => TWIN_SOURCES[k]);

/* ---------- Zwillings-Fassung der normalen Inhalte ---------- */
// born: Ist die Geburt eingetragen, zählen die Fristen ab dem echten Datum und werden nicht mehr vorgezogen
export function twinTasks(tasks, born = false) {
  return tasks.map(t => ({ ...t, ...(t.after && !born ? { from: t.from - EARLY, until: t.until - EARLY, birth: 40 - EARLY } : {}), ...TWIN_TASKS[t.id] })).concat(TWIN_EXTRA_TASKS);
}
export const twinMilestones = ms => ms.map(m => ({ ...m, ...TWIN_MS[m.id] }));
// Gibt die Woche als [W, M] zurück, Felder aus TWIN_WEEKS ersetzen die normalen
export function twinWeek(n, W, M) {
  const z = TWIN_WEEKS[n] || {}, w = { ...W }, m = { ...M };
  if (TWIN_WT[n]) w.wt = TWIN_WT[n].toLocaleString('de-DE') + ' g';
  for (const k of ['baby', 'body', 'partner', 'know', 'call']) if (z[k] != null) w[k] = z[k];
  for (const k of ['can', 'care', 'ask', 'myth']) if (z[k] != null) m[k] = z[k];
  m.note = z.note;
  m.src = [...M.src, ...new Set([...(z.src || []), ...(TWIN_WT[n] ? ['zwwt'] : [])])];
  return [w, m];
}
// Packliste als [{ g, title, items: [{ id, t }] }], die IDs sind dieselben wie ohne Zwillinge
export function bagGroups(bag, twins) {
  return bag.map(g => ({ g: g.g, title: twins && g.g === 'Fürs Baby' ? 'Für die Babys' : g.g,
    items: g.items.map((t, i) => ({ id: `${g.g}:${i}`, t: twins && TWIN_BAG[t] || t })).concat(twins && TWIN_BAG_EXTRA[g.g] || []) }));
}
// Namenspaar mit fester ID, damit dasselbe Paar auf zwei Handys nur einmal entsteht
export function namePair(a, b) { const [x, y] = [a, b].sort((p, q) => p.localeCompare(q, 'de')); return { id: `${x}|${y}`, a: x, b: y }; }
