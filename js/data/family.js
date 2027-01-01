// Versicherungen, Sparen, Gratis-Angebote und Babyparty. Stand: Dezember 2026.
// In beiden Apps identisch halten (Web: js/data/family.js, nativ: src/content/family.js).
// Alle Links ohne Provision.

// Zusätzliche Themen im Geld-Leitfaden, gleiche Form wie GUIDE in extras.js. id = Sprungziel aus Aufgaben.
export const GUIDE_FAMILY = [
  { id: 'versicherung', t: 'Versicherungen: was ihr wirklich braucht', calm: 'Drei Dinge zählen, und die sichern euch Eltern ab. Der Rest ist Kür.',
    body: '<p><b>Wichtig, am besten vor der Geburt prüfen:</b></p><ul><li><b>Privathaftpflicht:</b> für alle unverzichtbar. Wechselt in einen Familientarif. Kinder unter 7 haften nicht selbst, deshalb sollten Schäden durch „deliktunfähige Kinder“ mitversichert sein.</li><li><b>Risikolebensversicherung:</b> wenn das Kind oder der Kredit am Einkommen von einem von euch hängt.</li><li><b>Berufsunfähigkeit:</b> sichert euer Einkommen, wenn ihr dauerhaft nicht mehr arbeiten könnt.</li></ul><p><b>Fürs Kind überlegen:</b></p><ul><li><b>Kinderinvaliditätsversicherung:</b> zahlt meist eine Rente, wenn das Kind dauerhaft schwer beeinträchtigt ist, auch durch Krankheit. Die Verbraucherzentrale hält sie für wichtiger als eine reine Unfallversicherung. Meist ab dem 1. Geburtstag, teils schon ab 6 Wochen.</li><li><b>Zahnzusatz:</b> siehe nächstes Thema.</li></ul><p><b>Könnt ihr euch sparen:</b> Ausbildungsversicherung (teuer und unflexibel) und Extra-Schutz fürs Elternbett in der Klinik. Bei Kindern bis zum 9. Geburtstag zahlt die Kasse die Begleitperson.</p><p><b>Wo vergleichen?</b> Portale wie <a href="https://www.check24.de/versicherungen/familien/">CHECK24</a> sind gut für den ersten Preisüberblick, verdienen aber an Abschlüssen und zeigen nicht jeden Anbieter. Unabhängig sind die <a href="https://www.verbraucherzentrale.de/wissen/geld-versicherungen/weitere-versicherungen/welche-versicherung-brauche-ich-12605">Verbraucherzentrale</a> und Stiftung Warentest.</p>' },
  { id: 'zahn', t: 'Zahnzusatz fürs Kind: wann abschließen?', calm: 'Ihr verpasst nichts. Wichtig ist nur, dass der Vertrag steht, bevor jemand eine Zahnspange empfiehlt.',
    body: '<p><b>Was die Kasse zahlt:</b> Zahnspangen bei deutlichen Fehlstellungen (Stufe KIG 3 bis 5). Ihr streckt 20 % vor und bekommt sie nach Abschluss der Behandlung zurück. Leichte Fehlstellungen (KIG 1 und 2) und Extras wie unauffällige Brackets zahlt ihr selbst. Genau dafür ist die Zusatzversicherung da.</p><p><b>Geht das schon vor der Geburt?</b> Ein ungeborenes Kind könnt ihr nicht versichern. Es gibt aber einen Weg über euch:</p><ul><li>Hat ein Elternteil am Tag der Geburt eine private Zusatzversicherung, muss der Versicherer das Baby ohne Gesundheitsprüfung und ohne Wartezeit aufnehmen.</li><li>Er darf verlangen, dass euer Vertrag dann schon 3 Monate läuft. Also <b>spätestens etwa SSW 26</b> abschließen.</li><li>Das Baby müsst ihr <b>innerhalb von 2 Monaten nach der Geburt</b> anmelden. Sein Schutz darf nicht größer sein als eurer, achtet also darauf, dass euer Tarif Kieferorthopädie für Kinder enthält.</li><li>Am meisten bringt das, wenn ein Baby krank zur Welt kommt. Es gilt auch für andere private Zusatzversicherungen, zum Beispiel fürs Krankenhaus.</li></ul><p><b>Der einfache Weg:</b> In den ersten Lebensjahren einen eigenen Kindertarif abschließen. CHECK24 empfiehlt etwa ab 3 Jahren, solange nichts festgestellt ist. Was schon angeraten wurde, ist in der Regel nicht mehr versichert.</p><p><b>Was kostet es?</b> Kleinkinder sind oft sehr günstig, das bleibt aber nicht so. Beispiel Münchener Verein, ZahnGesund 100: 1,50 € im Monat bis 5 Jahre, ab 6 Jahren 17,90 €. Vergleicht deshalb den Beitrag im Zahnspangen-Alter, nicht den fürs Baby.</p><p><b>Darauf achten:</b> Leistung auch bei KIG 1 und 2, Höchstbeträge und Begrenzungen in den ersten Jahren.</p><p>Vergleichen: <a href="https://www.check24.de/zahnzusatzversicherung/kinder/">CHECK24, Zahnzusatz für Kinder</a></p>' },
  { id: 'sparen', t: 'Sparen fürs Kind: Konto, Depot, ETF', calm: 'Das hat Zeit bis nach der Geburt. Ein kleiner Betrag jeden Monat reicht zum Anfangen.',
    body: '<p>Erst ein eigenes Polster für die Elternzeit, dann fürs Kind sparen.</p><ul><li><b>Tagesgeld oder Sparkonto:</b> sicher und jederzeit verfügbar, gut für Geldgeschenke und Pläne in den nächsten Jahren.</li><li><b>ETF-Sparplan:</b> für lange Zeiträume bis 18 laut Verbraucherzentrale die erste Wahl, zum Beispiel auf einen weltweiten Index. Die Kurse schwanken stark, Raten könnt ihr jederzeit ändern oder pausieren.</li><li><b>Lieber nicht:</b> Ausbildungsversicherung und neue Bausparverträge.</li></ul><p><b>Auf wessen Namen?</b></p><ul><li><b>Depot des Kindes:</b> Es hat einen eigenen Sparerpauschbetrag von 1.000 € im Jahr. Mit einer Nichtveranlagungsbescheinigung vom Finanzamt bleiben noch höhere Erträge ohne Steuerabzug. Dafür gehört das Geld dem Kind: Ihr dürft es nicht für euch nutzen, und mit 18 entscheidet es selbst.</li><li><b>Euer eigenes Depot:</b> Ihr behaltet die Kontrolle und zahlt die Steuern selbst.</li><li><b>Bei größeren Summen:</b> Beim BAföG zählt Vermögen des Kindes über 15.000 €. Hohe Kapitalerträge können die kostenlose Familienversicherung kosten.</li></ul><p><b>Was ihr braucht:</b> Geburtsurkunde und Steuer-ID des Babys, bei unverheirateten Eltern meist auch die Sorgeerklärung.</p><p><b>Frühstartrente vom Staat:</b> Seit November 2026 beschlossen. Kinder ab Jahrgang 2020 bekommen vom 6. bis zum 18. Lebensjahr 10 € im Monat fürs Alter. Für euer Baby ist das erst in rund 6 Jahren Thema.</p><p>Vergleichen: <a href="https://www.test.de/Kinderdepot-Vergleich-4824915-0/">Stiftung Warentest, Kinderdepots</a></p>' }
];
export const GUIDE_FAMILY_SOURCES = [
  ['Verbraucherzentrale: Welche Versicherung brauche ich?', 'https://www.verbraucherzentrale.de/wissen/geld-versicherungen/weitere-versicherungen/welche-versicherung-brauche-ich-12605'],
  ['Verbraucherzentrale: Kinderinvalidität', 'https://www.verbraucherzentrale.de/wissen/geld-versicherungen/weitere-versicherungen/versicherung-gegen-kinderinvaliditaet-darum-ist-sie-wichtig-10619'],
  ['§ 828 BGB', 'https://www.gesetze-im-internet.de/bgb/__828.html'],
  ['gesund.bund.de: Begleitperson', 'https://gesund.bund.de/begleitperson-im-krankenhaus'],
  ['§ 198 VVG: Kindernachversicherung', 'https://www.gesetze-im-internet.de/vvg_2008/__198.html'],
  ['Verbraucherzentrale: Kieferorthopädie', 'https://www.verbraucherzentrale.de/wissen/gesundheit-pflege/aerztinnen-und-kliniken/kieferorthopaedie-bei-kindern-ist-kassenleistung-13434'],
  ['§ 29 SGB V', 'https://www.gesetze-im-internet.de/sgb_5/__29.html'],
  ['Verbraucherzentrale: Sparen für Kinder', 'https://www.verbraucherzentrale.de/wissen/geld-versicherungen/sparen-und-anlegen/sinnvoll-fuer-kinder-und-enkelkinder-sparen-so-gehts-52686'],
  ['§ 20 EStG', 'https://www.gesetze-im-internet.de/estg/__20.html'],
  ['§ 29 BAföG', 'https://www.gesetze-im-internet.de/baf_g/__29.html'],
  ['ZDF: Frühstartrente', 'https://www.zdfheute.de/politik/deutschland/fruehstart-rente-erklaerung-vorteile-eltern-kind-100.html']
];

// Gratis-Angebote. w = kurz, wann. how = so geht es. tip = Haken oder Bedingung.
export const FREEBIES = [
  { g: 'Schon in der Schwangerschaft', hint: 'Hier lohnt sich die Anmeldung vor der Geburt, sonst entgeht euch ein Geschenk.', items: [
    { id: 'dm', n: 'dm glückskind', what: 'Geschenk in der Schwangerschaft (zuletzt eine Wickeltasche), zur Geburt ein Köfferchen und eine Packung Windeln, dazu Coupons.', w: 'jetzt anmelden, nach der Geburt Geburtsdatum eintragen', how: 'Mit dm-Konto anmelden, Coupon in der dm-App an der Kasse zeigen.', tip: 'Kein Einkauf nötig. Wird nicht verschickt, nur Abholung in der Filiale.', url: 'https://www.dm.de/glueckskind/' },
    { id: 'rossmann', n: 'Rossmann babywelt', what: 'Vorfreude-Tasche in der Schwangerschaft, Kleine Wunder-Box nach der Geburt, Geschenke zum 1. und 2. Geburtstag.', w: 'jetzt anmelden, nach der Geburt Daten in der App ergänzen', how: 'In der Rossmann-App unter „Mehr“ bei babywelt anmelden, Coupon in der Filiale einlösen.', tip: 'Der Begrüßungs-Coupon gilt nur 3 Monate. Kein Versand.', url: 'https://www.rossmann.de/de/baby-kind/babywelt/faq' },
    { id: 'babyone', n: 'BabyOne Welcome Box', what: 'Box mit Produkten und Proben verschiedener Marken.', w: 'nur in der Schwangerschaft', how: 'Zum ersten Mal für die BabyOne-Card registrieren, dann mit dem Mutterpass im Markt abholen.', tip: 'Innerhalb von 3 Monaten nach der Registrierung abholen, solange der Vorrat reicht.', url: 'https://www.babyone.de/welcome-box' },
    { id: 'hipp', n: 'HiPP Mein BabyClub', what: 'Paket mit Magazin, Proben und Coupons in der Schwangerschaft, später ein Baby-Paket mit zwei kleinen Geschenken.', w: 'jetzt anmelden', how: 'Auf der Website mit dem Geburtstermin registrieren.', tip: 'Ihr bekommt danach regelmäßig Post und E-Mails.', url: 'https://www.hipp.de/babyclub' },
    { id: 'amazon', n: 'Amazon Baby-Wunschliste', what: 'Ein kleines Geschenk zur Auswahl und 15 % Rabatt auf ausgewählte Babyprodukte. Praktisch auch als Wunschliste für Familie und Freunde.', w: 'Liste früh anlegen, Rabatt ab etwa SSW 15', how: 'Liste mit Geburtstermin anlegen und ein paar Tage stehen lassen.', tip: 'Fürs Geschenk müsst ihr für mindestens 10 € teilnehmende Babyartikel kaufen, die Amazon selbst verkauft. Die Liste muss 5 Tage alt sein, für den Rabatt 14 Tage.', url: 'https://www.amazon.de/baby-reg' }
  ] },
  { g: 'Rund um die Geburt', hint: 'Anmelden geht vorher. Das Geschenk kommt, wenn das Baby da ist.', items: [
    { id: 'lidl', n: 'Lidl Babybox', what: 'Willkommensgeschenk zur Geburt, danach Coupons und Geschenke zu den Geburtstagen.', w: 'ab der Schwangerschaft', how: 'In der Lidl-Plus-App unter „Profil“ bei „Babyboxen“ anmelden.', tip: 'Die Geburt müsst ihr innerhalb von 3 Monaten bestätigen, sonst verfällt das Geschenk. Statt der Box kann es auch ein Gutschein sein.', url: 'https://www.lidl.de/c/lidl-junge-familie/s10011221' },
    { id: 'kaufland', n: 'Kaufland FamilienMomente', what: 'Babybox mit besticktem Kapuzenhandtuch und Pflegeprodukten, dazu Coupons.', w: 'zur Geburt', how: 'In der FamilienMomente-App mit Kaufland-Konto anmelden.', tip: 'Zum Einlösen von Coupons braucht ihr die Kaufland Card.', url: 'https://filiale.kaufland.de/familienmomente.html' },
    { id: 'mueller', n: 'Müller meinBaby', what: 'Windeletui mit Produkten, Proben und Couponheft, später eine Geburtstagsüberraschung.', w: 'zur Geburt', how: 'Auf der Website oder in der App anmelden.', tip: 'Lohnt sich vor allem mit einer Filiale in der Nähe.', url: 'https://www.mueller.de/meinbaby/' },
    { id: 'budni', n: 'Budni Mein Baby', what: 'Willkommensüberraschung, 5.000 Bonuspunkte und Post zu den ersten drei Geburtstagen.', w: 'ab der Schwangerschaft bis zum 18. Lebensmonat', how: 'In der Budni-App anmelden, Tasche in der Filiale abholen.', tip: 'Nur im Raum Hamburg und Berlin.', url: 'https://www.budni.de/services/mein-baby-club' }
  ] },
  { g: 'Windeln', hint: 'Kauft vor der Geburt keinen großen Vorrat. Welche Marke und Größe passt, seht ihr erst am Baby.', items: [
    { id: 'pampers', n: 'Pampers Club', what: 'Punkte sammeln und gegen Rabatte oder eine volle Packung Windeln tauschen.', w: 'ab der ersten Packung', how: 'App laden und den Code innen in jeder Packung scannen.', tip: 'Kein Willkommenspaket, lohnt sich nur, wenn ihr die Marke sowieso kauft. Punkte verfallen nach 12 Monaten ohne Aktivität.', url: 'https://www.pampers.de/pampers-club' },
    { id: 'lillydoo', n: 'Lillydoo Testpaket', what: '10 Windeln und Feuchttücher zum Testen.', w: 'kurz vor oder nach der Geburt', how: 'Größe aussuchen und online bestellen.', tip: 'Nicht ganz umsonst: Der Versand kostet rund 4 €. Achtung, laut Testberichten wird daraus ein Windel-Abo, wenn ihr nicht nach wenigen Tagen kündigt. Lest vor dem Bestellen die Bedingungen und tragt euch die Frist ein.', url: 'https://www.lillydoo.com/' }
  ] },
  { g: 'Von Kasse, Stadt und Staat', hint: 'Oft mehr wert als jede Probebox.', items: [
    { id: 'kasse', n: 'Eure Krankenkasse', what: 'Viele Kassen zahlen Extras wie den Kurs für Partner:innen oder Hebammen-Rufbereitschaft, manche auch einen Bonus.', w: 'jetzt', how: 'Auf der Website der Kasse nach „Schwangerschaft“ suchen oder kurz anrufen.', tip: 'Vor dem Buchen fragen und Rechnungen aufheben.' },
    { id: 'stadt', n: 'Eure Stadt oder Gemeinde', what: 'Manche begrüßen Neugeborene mit einem kleinen Paket, Gutscheinen oder einem Besuch mit Tipps vor Ort.', w: 'nach der Geburt', how: 'Auf der Website eurer Stadt nach „Neugeborene“ oder „Frühe Hilfen“ suchen.', tip: 'Ist überall anders, manchmal gibt es auch nichts.' },
    { id: 'stiftung', n: 'Bundesstiftung Mutter und Kind', what: 'Geld für Erstausstattung, Umstandskleidung oder Einrichtung, wenn es finanziell eng ist. Wird nicht auf Sozialleistungen angerechnet.', w: 'unbedingt vor der Geburt', how: 'Antrag bei einer Schwangerschaftsberatungsstelle vor Ort.', tip: 'Nur in einer Notlage, einen Rechtsanspruch gibt es nicht.', url: 'https://www.bmbfsfj.bund.de/bmbfsfj/themen/familie/schwangerschaft-und-kinderwunsch/bundesstiftung-mutter-und-kind-73522' }
  ] }
];

// Babyparty: Schritte mit Abstand zur Party in Tagen (d), Ideen zum Antippen, Essen
export const PARTY_STEPS = [
  { id: 'wer', t: 'Klären, wer plant: ihr selbst oder Freund:innen', d: 42 },
  { id: 'art', t: 'Rahmen festlegen: Kaffee und Kuchen, Brunch oder Grillen, mit oder ohne Spiele', d: 42 },
  { id: 'ort', t: 'Ort und Uhrzeit festlegen, mit bequemem Sitzplatz und Toilette in der Nähe', d: 35 },
  { id: 'gaeste', t: 'Gästeliste schreiben', d: 35 },
  { id: 'einladen', t: 'Einladungen verschicken', d: 28 },
  { id: 'wuensche', t: 'Wunschliste teilen, damit nichts doppelt kommt', d: 28 },
  { id: 'essen', t: 'Essen und Getränke aufteilen, wer bringt was mit', d: 10 },
  { id: 'deko', t: 'Deko und Material für Spiele besorgen', d: 7 },
  { id: 'fotos', t: 'Jemanden bitten, Fotos zu machen', d: 3 },
  { id: 'danke', t: 'Aufschreiben, was von wem kam, und Danke sagen', d: -7 }
];
export const PARTY_IDEAS = [
  ['Tipprunde', 'Alle schätzen Datum, Uhrzeit, Gewicht und Größe. Wer nach der Geburt am nächsten dran ist, gewinnt.'],
  ['Wünsche ans Baby', 'Jede:r schreibt eine Karte, die das Kind zum 18. Geburtstag öffnet.'],
  ['Babyfotos raten', 'Alle schicken vorher ein Foto von sich als Baby. Wer ist wer?'],
  ['Bodys bemalen', 'Weiße Bodys in verschiedenen Größen und Stoffstifte hinlegen.'],
  ['Bullshit-Bingo', 'Wer hört den ersten Spruch von der Karte?'],
  ['Gutscheine statt Geschenke', 'Einmal kochen, Wäsche machen oder eine Stunde Kinderwagen schieben. Hilft im Wochenbett am meisten.']
];
export const PARTY_FOOD = 'Für die Schwangere gilt auch auf der Party: kein Alkohol, nichts mit rohem Ei wie Tiramisu, kein Rohmilchkäse, kein roher Fisch und keine Salami. Kalte Platten und Salate frisch machen und nicht lange stehen lassen.';
