// Inhalte: Entwürfe, vor Nutzung mit Hebamme/Quellen gegenprüfen.
const BABY = { // SSW (vollendete Wochen): [Vergleich, Emoji, ca. Größe]
  4:['Mohnsamen','⚫','0,1 cm'],5:['Sesamkorn','🌰','0,2 cm'],6:['Linse','🟢','0,4 cm'],7:['Heidelbeere','🫐','1 cm'],
  8:['Himbeere','🍇','1,6 cm'],9:['Kirsche','🍒','2,3 cm'],10:['Erdbeere','🍓','3 cm'],11:['Feige','🟣','4 cm'],
  12:['Limette','🍋','5,4 cm'],13:['Pflaume','🟣','7,4 cm'],14:['Zitrone','🍋','8,7 cm'],15:['Apfel','🍎','10 cm'],
  16:['Avocado','🥑','11,6 cm'],17:['Birne','🍐','13 cm'],18:['Paprika','🫑','14 cm'],19:['Mango','🥭','15 cm'],
  20:['Banane','🍌','25 cm'],21:['Karotte','🥕','27 cm'],22:['Papaya','🥭','28 cm'],23:['Grapefruit','🍊','29 cm'],
  24:['Maiskolben','🌽','30 cm'],25:['Blumenkohl','🥦','35 cm'],26:['Salatkopf','🥬','36 cm'],27:['Brokkoli','🥦','37 cm'],
  28:['Aubergine','🍆','38 cm'],29:['Butternut-Kürbis','🎃','39 cm'],30:['Kokosnuss','🥥','40 cm'],31:['Ananas','🍍','41 cm'],
  32:['Chinakohl','🥬','42 cm'],33:['Sellerieknolle','🥔','44 cm'],34:['Honigmelone','🍈','45 cm'],35:['Weißkohl','🥬','46 cm'],
  36:['Römersalat','🥬','47 cm'],37:['Mangold-Bund','🥬','49 cm'],38:['Lauchstange','🥬','50 cm'],39:['kleine Wassermelone','🍉','51 cm'],
  40:['Kürbis','🎃','51 cm']
};

// from/until = SSW. who: partner | sie | beide
const TODOS = [
  {id:'hebamme',t:'Hebamme suchen',from:6,until:12,who:'sie',note:'Früh anfragen, in vielen Städten sind Hebammen schnell ausgebucht.'},
  {id:'ag',t:'Arbeitgeber über Schwangerschaft informieren',from:12,until:20,who:'sie',note:'Ab dann gilt der Mutterschutz-Kündigungsschutz praktisch. Keine feste Frist.'},
  {id:'kurs',t:'Geburtsvorbereitungskurs buchen',from:12,until:24,who:'beide',note:'Kurse beginnen meist um SSW 28 bis 30, sind aber früh voll.'},
  {id:'namen',t:'Namen überlegen (ohne Druck)',from:16,until:40,who:'beide',note:'Reicht notfalls auch bis zum Standesamt nach der Geburt.'},
  {id:'vater',t:'Vaterschaft und Sorgerecht beim Jugendamt erklären',from:12,until:36,who:'beide',note:'Nur nötig, wenn ihr nicht verheiratet seid. Geht kostenlos vor der Geburt.'},
  {id:'elternzeit',t:'Elternzeit beim Arbeitgeber anmelden (Partner:in)',from:20,until:33,who:'partner',note:'Spätestens 7 Wochen vor Beginn schriftlich. Bei Start zur Geburt also bis ca. SSW 33.'},
  {id:'ausstattung',t:'Erstausstattung: Schlafplatz, Babyschale fürs Auto',from:24,until:34,who:'beide',note:'Die Babyschale braucht ihr schon für die Heimfahrt aus der Klinik.'},
  {id:'klinik',t:'Geburtsklinik ansehen und anmelden',from:20,until:34,who:'beide',note:'Infoabende nutzen. Anmeldung meist zwischen SSW 30 und 36.'},
  {id:'mutterschaftsgeld',t:'Mutterschaftsgeld bei der Krankenkasse beantragen',from:33,until:35,who:'sie',note:'Mit der Bescheinigung über den ET, die es frühestens 7 Wochen vor ET gibt.'},
  {id:'kinderarzt',t:'Kinderarztpraxis suchen',from:28,until:36,who:'partner',note:'Die U2 macht meist noch die Klinik, ab U3 braucht ihr eine Praxis.'},
  {id:'tasche',t:'Kliniktasche packen',from:34,until:36,who:'beide',note:'Mutterpass, Versichertenkarte, bequeme Kleidung, Snacks, Ladekabel.'},
  {id:'elterngeld',t:'Unterlagen für Elterngeld vorbereiten',from:30,until:38,who:'partner',note:'Der Antrag geht erst nach der Geburt, aber Gehaltsnachweise jetzt schon sammeln.'},
  {id:'kita',t:'Kita-Platz vormerken',from:30,until:42,who:'partner',note:'Online-Portale der Stadt, geht teils schon vor der Geburt.'}
];

const RULES = [
  'Tierisches gut durcherhitzen: Fleisch, Fisch und Eier nur durchgegart.',
  'Keine Rohmilch und keinen Rohmilchkäse, Rinde von Käse abschneiden.',
  'Lieber frisch zubereitet als lange abgepackt (Räucherlachs, Salat aus der Tüte, Feinkostsalate).',
  'Kein Alkohol, keine Leber, Koffein maßvoll (bis etwa 200 mg am Tag, also rund 2 Tassen Kaffee).',
  'Hygiene: Obst, Gemüse und Kräuter gut waschen, Reste schnell kühlen und gut wieder erhitzen.'
];

// s: ok | vorsicht | meiden
const FOODS = [
  {n:'Sushi mit rohem Fisch',s:'meiden',a:'Roher Fisch kann Listerien und Parasiten enthalten, lieber vegetarisch oder mit gegartem Fisch.',w:'Eine einzelne Portion ist meist kein Grund zur Sorge. Bei Fieber oder grippeähnlichen Beschwerden in den nächsten Wochen bei Ärztin oder Hebamme melden.'},
  {n:'Sushi vegetarisch / mit gegartem Fisch',s:'ok',a:'Frisch zubereitet unbedenklich.'},
  {n:'Mozzarella',s:'ok',a:'Aus pasteurisierter Milch (fast immer im Supermarkt) ist er in Ordnung, frisch geöffnet essen.'},
  {n:'Parmesan',s:'ok',a:'Harter, lange gereifter Käse ist ok, auch aus Rohmilch, ohne Rinde.'},
  {n:'Camembert / Brie',s:'vorsicht',a:'Weichkäse nur durcherhitzt (überbacken), roh lieber nicht.',w:'Meist passiert nichts. Achte in den nächsten Wochen auf Fieber oder grippeähnliche Beschwerden und sprich das dann an.'},
  {n:'Feta',s:'vorsicht',a:'Aus pasteurisierter Milch ok, Etikett prüfen, sonst erhitzen.'},
  {n:'Räucherlachs',s:'meiden',a:'Kalt geräucherter Fisch kann Listerien enthalten, erhitzt (z. B. in Nudeln) ist er ok.',w:'Kein Grund zur Panik. Bei Fieber in den nächsten Wochen ärztlich abklären.'},
  {n:'Salami / Rohschinken',s:'meiden',a:'Rohwurst und roher Schinken können Toxoplasmen und Listerien enthalten, auf Pizza durchgebacken ist es ok.',w:'Meist harmlos. Wenn Toxoplasmose-Status unklar ist, bei der nächsten Vorsorge erwähnen.'},
  {n:'Gekochter Schinken',s:'vorsicht',a:'Frisch von der Theke oder frisch geöffnet ok, nicht tagelang offen liegen lassen.'},
  {n:'Spiegelei mit flüssigem Eigelb',s:'meiden',a:'Eier sollten durchgegart sein, Eigelb fest.',w:'Ein einzelnes weiches Ei ist selten ein Problem. Bei Durchfall oder Fieber melden.'},
  {n:'Tiramisu / Mousse mit rohem Ei',s:'meiden',a:'Rohe Eier können Salmonellen enthalten, gekaufte Varianten sind meist pasteurisiert.'},
  {n:'Pizza',s:'ok',a:'Durchgebacken ist fast alles darauf ok, auch Salami.'},
  {n:'Thunfisch aus der Dose',s:'vorsicht',a:'Ok in Maßen, wegen Quecksilber nicht täglich, kleinere Fischarten sind besser.'},
  {n:'Lachs gebraten',s:'ok',a:'Gut durchgegart sehr empfehlenswert, liefert Omega-3.'},
  {n:'Kaffee',s:'vorsicht',a:'Bis etwa 2 Tassen am Tag gelten als unbedenklich.'},
  {n:'Kräutertee',s:'vorsicht',a:'Abwechseln ist gut, große Mengen einer Sorte (z. B. Pfefferminz, Salbei) vermeiden.'},
  {n:'Alkohol',s:'meiden',a:'In der Schwangerschaft gibt es keine sichere Menge.',w:'Ein Glas, bevor man von der Schwangerschaft wusste, ist sehr häufig und meist kein Grund zur Sorge. Bei der Vorsorge offen ansprechen.'},
  {n:'Leber',s:'meiden',a:'Sehr viel Vitamin A, das in hohen Mengen schaden kann.'},
  {n:'Salat aus der Tüte',s:'vorsicht',a:'Lieber Salat selbst waschen und frisch schneiden.'},
  {n:'Softeis aus der Maschine',s:'vorsicht',a:'Maschinen sind eine Listerien-Quelle, abgepacktes Eis ist ok.'},
  {n:'Hummus',s:'ok',a:'Ok, gekühlt und nach dem Öffnen zügig aufbrauchen.'}
];
const SOURCES = [
  ['Netzwerk Gesund ins Leben (Empfehlungen Schwangerschaft)','https://www.gesund-ins-leben.de'],
  ['Bundesinstitut für Risikobewertung (Listerien, Toxoplasmen)','https://www.bfr.bund.de'],
  ['familienplanung.de (BIÖG)','https://www.familienplanung.de']
];
