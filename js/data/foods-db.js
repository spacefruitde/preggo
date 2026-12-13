// Lebensmittel-Datenbank. Eine Zeile pro Eintrag:
// Kategorie | Urteil (ja/wenn/nein) | Name | Suchbegriffe | Antwort in einem Satz | Themen für „Schon gegessen?“
// Quellen-Rangfolge: Netzwerk Gesund ins Leben, BfR, familienplanung.de. Entwürfe, bitte gegenlesen.
export const CATS = [
  ['K', 'Käse & Milch'], ['F', 'Fleisch & Wurst'], ['S', 'Fisch & Meeresfrüchte'], ['E', 'Eier'], ['O', 'Obst'], ['G', 'Gemüse & Pilze'],
  ['N', 'Nüsse, Samen, Hülsenfrüchte'], ['B', 'Brot, Getreide, Backwaren'], ['W', 'Gewürze & Kräuter'], ['T', 'Tee'], ['D', 'Getränke'],
  ['Z', 'Süßes & Snacks'], ['R', 'Gerichte & Restaurant'], ['U', 'Soßen, Öle, Aufstriche'], ['P', 'Nahrungsergänzung']
];

const DB = `
K|ja|Mozzarella|büffelmozzarella|Ja, abgepackt aus pasteurisierter Milch (fast immer im Supermarkt) ist er unbedenklich. Nach dem Öffnen zügig essen.|
K|wenn|Burrata|stracciatella|Ja, wenn aus pasteurisierter Milch und frisch geöffnet. Beim Italiener lieber nachfragen.|listerien
K|wenn|Feta / Schafskäse|hirtenkäse salzlakenkäse|Ja, wenn aus pasteurisierter Milch, das steht auf der Packung. Offen von der Theke lieber erhitzt.|listerien
K|ja|Parmesan / Grana Padano|parmigiano|Ja, Parmesan und Grana Padano reifen mindestens 9 bis 12 Monate und sind auch aus Rohmilch in Ordnung. Rinde abschneiden.|
K|wenn|Pecorino|schafskäse hart|Ja, wenn er mindestens 6 Monate gereift ist (z. B. Pecorino Romano) oder aus pasteurisierter Milch. Junger Rohmilch-Pecorino lieber erhitzt. Rinde ab.|listerien
K|wenn|Bergkäse / Gruyère / Comté|hartkäse rohmilch emmentaler|Ja, aus pasteurisierter Milch oder wenn mindestens 6 Monate gereift, das steht oft auf der Packung. Jüngere Rohmilch-Sorten lieber überbacken. Rinde ab.|listerien
K|ja|Gouda / Edamer / Butterkäse|schnittkäse käse tilsiter maasdamer|Ja, Schnittkäse aus pasteurisierter Milch ist unbedenklich, Rinde abschneiden.|
K|wenn|Rohmilch-Schnittkäse (z. B. Appenzeller)|raclettekäse rohmilch|Lieber erhitzt, zum Beispiel überbacken. Halbfester Rohmilchkäse kann Listerien enthalten.|listerien
K|ja|Cheddar|cheese|Ja, gereifter Cheddar aus pasteurisierter Milch ist unbedenklich.|
K|wenn|Manchego|spanischer käse|Ja, aus pasteurisierter Milch oder als „Viejo“ (über 6 Monate gereift), ohne Rinde. Junger Rohmilch-Manchego lieber erhitzt.|listerien
K|wenn|Camembert / Brie|weichkäse weißschimmel|Überbacken oder durcherhitzt ja, roh lieber nicht, auch wegen der Rinde.|listerien
K|wenn|Gorgonzola / Roquefort|blauschimmelkäse blue cheese|Nur durcherhitzt, zum Beispiel in einer heißen Soße. Roh lieber nicht.|listerien
K|nein|Harzer / Sauermilchkäse|handkäse mainzer quargel|Lieber nicht, Sauermilchkäse kann Listerien enthalten, auch aus pasteurisierter Milch.|listerien
K|nein|Rotschmierkäse (Limburger, Romadur, Münster)|stinkekäse|Lieber nicht, die Schmiere auf der Rinde ist eine typische Listerien-Quelle.|listerien
K|ja|Frischkäse|philadelphia doppelrahm|Ja, abgepackter Frischkäse ist aus pasteurisierter Milch und unbedenklich.|
K|ja|Ziegenfrischkäse|ziegenkäse frisch chèvre|Ja, abgepackt aus pasteurisierter Milch unbedenklich.|
K|wenn|Ziegenkäse-Rolle mit Rinde|ziegenweichkäse|Gratiniert oder gebacken ja, kalt lieber nicht, weil es ein Weichkäse mit Rinde ist.|listerien
K|ja|Mascarpone|mascarpone|Ja, abgepackt aus pasteurisierter Milch unbedenklich. Achtung bei Tiramisu wegen des rohen Eis.|
K|ja|Ricotta|ricotta|Ja, abgepackt aus pasteurisierter Milch unbedenklich.|
K|ja|Hüttenkäse|cottage cheese körniger frischkäse|Ja, unbedenklich und eine gute Eiweißquelle.|
K|ja|Quark / Skyr|magerquark speisequark|Ja, unbedenklich.|
K|ja|Halloumi|grillkäse|Ja, gegrillt oder gebraten unbedenklich.|
K|ja|Paneer|indischer käse|Ja, gebraten oder im Curry unbedenklich.|
K|wenn|Geriebener Käse aus der Tüte|reibekäse streukäse|Ja, wenn er geschmolzen oder überbacken ist. Kalt drübergestreut lieber nicht.|listerien
K|ja|Schmelzkäse / Scheibletten|käsescheiben toast|Ja, Schmelzkäse ist erhitzt und unbedenklich.|
K|ja|Raclette|raclettekäse|Ja, der Käse wird ja geschmolzen.|
K|wenn|Käsefondue|fondue|Heiß geschmolzen ja, aber der Weißwein verkocht nicht vollständig. Lieber ohne Wein machen.|alkohol
K|nein|Rohmilch / Vorzugsmilch|milch ab hof milchtankstelle|Lieber nicht, Rohmilch kann Listerien und EHEC enthalten. Abgekocht ist sie in Ordnung.|listerien,ehec
K|ja|Milch (H-Milch, Frischmilch)|kuhmilch vollmilch|Ja, pasteurisierte Milch ist unbedenklich.|
K|ja|Ziegen- und Schafsmilch|ziegenmilch|Ja, wenn pasteurisiert. Roh lieber nicht.|
K|ja|Joghurt|naturjoghurt griechischer joghurt|Ja, unbedenklich, auch mit lebenden Kulturen.|
K|ja|Kefir / Buttermilch|dickmilch ayran lassi|Ja, aus pasteurisierter Milch unbedenklich.|
K|ja|Butter|süßrahmbutter|Ja, unbedenklich.|
K|ja|Sahne / Schmand / Crème fraîche|saure sahne schlagsahne|Ja, aus der Packung unbedenklich.|
K|wenn|Sprühsahne aus der Maschine|café sahne|Aus der Dose ja. Aus Sahne-Automaten im Café lieber nicht, deren Leitungen können Keime haben.|listerien
K|ja|Kondensmilch|kaffeesahne|Ja, unbedenklich.|
K|ja|Pudding / Milchreis|grießbrei|Ja, gekocht unbedenklich.|
K|ja|Pflanzendrinks|hafermilch sojamilch mandelmilch|Ja, möglichst mit Calcium angereichert. Reisdrink nur selten wegen Arsen.|
K|nein|Obatzda|obazda biergarten camembertcreme|Lieber nicht, er wird aus rohem Weichkäse wie Camembert angerührt und nicht erhitzt.|listerien
K|wenn|Gebackener Camembert|ofencamembert ofenkäse backcamembert|Ja, wenn er innen durchgehend heiß und flüssig ist. Lauwarm in der Mitte lieber nicht.|listerien
K|wenn|Käse von der Theke|käsetheke aufgeschnitten offener käse|Hart- und Schnittkäse aus pasteurisierter Milch ja, Rinde ab. Frisch aufgeschnittenen Weichkäse und Rohmilchkäse lieber nicht.|listerien
K|ja|Mini-Käse (Babybel und Co.)|minikäse snackkäse käsesticks|Ja, aus pasteurisierter Milch und einzeln verpackt.|
K|ja|Kräuterquark / Kräuterbutter abgepackt|kräuterbutter knoblauchbutter|Ja, abgepackt aus dem Kühlregal unbedenklich. Selbst gemacht die Kräuter gut waschen.|
K|ja|Sprühsahne aus der Dose|sahne dose schlagsahne spray|Ja, die Dosensahne ist ultrahocherhitzt. Nur Sahne aus der Maschine im Café ist ein Thema.|
K|ja|Protein-Pudding / High-Protein-Quark|proteinquark protein joghurt|Ja, abgepackt unbedenklich.|
K|ja|Laktosefreie Milchprodukte|laktosefrei|Ja, genauso unbedenklich wie die normalen Produkte.|
K|ja|Ghee / Butterschmalz|geklärte butter|Ja, unbedenklich.|
F|nein|Steak rosa / medium|rare roastbeef filet englisch|Lieber durchgebraten, rosa Fleisch kann Toxoplasmen enthalten.|toxo
F|ja|Steak durchgebraten|well done rind|Ja, durchgebraten unbedenklich.|
F|nein|Roastbeef (Aufschnitt)|kalter braten rosa|Lieber nicht, es ist innen meist rosa.|toxo,listerien
F|nein|Mett / Hackepeter / Tatar|mettbrötchen rohes hack|Lieber nicht, rohes Hackfleisch kann Toxoplasmen, Salmonellen und Listerien enthalten.|toxo,salmonellen,listerien
F|ja|Hackfleisch durchgebraten|frikadelle bolognese buletten|Ja, wenn es innen nicht mehr rosa ist.|
F|nein|Carpaccio|rindercarpaccio|Lieber nicht, es ist rohes Fleisch.|toxo
F|wenn|Salami|chorizo pepperoni|Auf der Pizza durchgebacken ja, kalt aufs Brot lieber nicht, weil Rohwurst nicht erhitzt wird.|toxo,listerien
F|nein|Teewurst / Mettwurst|streichwurst zwiebelmettwurst|Lieber nicht, das ist rohe Streichwurst.|toxo,listerien
F|nein|Landjäger / Cabanossi / Rohwurst|kabanos snackwurst|Lieber nicht, das ist Rohwurst und wird nicht erhitzt.|toxo,listerien
F|wenn|Rohschinken (Parma, Serrano, Schwarzwälder)|prosciutto jamón|Mitgebacken oder gebraten ja, kalt lieber nicht.|toxo,listerien
F|nein|Lachsschinken / Bresaola|rohschinken mager|Lieber nicht, beides ist roh.|toxo,listerien
F|ja|Speck / Bacon knusprig|frühstücksspeck|Ja, kross gebraten unbedenklich.|
F|wenn|Kochschinken|schinken aufschnitt|Ja, frisch geöffnet und innerhalb von 2 bis 3 Tagen gegessen. Offene Packungen nicht lange liegen lassen.|listerien
F|wenn|Putenbrust / Hähnchenbrust (Aufschnitt)|geflügelaufschnitt|Ja, frisch geöffnet und innerhalb von 2 bis 3 Tagen gegessen.|listerien
F|ja|Kassler|kasseler|Ja, gegart unbedenklich.|
F|nein|Leber|kalbsleber geflügelleber|Lieber nicht, vor allem im ersten Drittel, weil Leber sehr viel Vitamin A enthält.|vita
F|wenn|Leberwurst / Pastete|leberpastete pâté terrine foie gras gänseleber|Nur selten und in kleinen Mengen wegen Vitamin A. Frische Pastete aus der Theke lieber gar nicht.|vita,listerien
F|ja|Leberkäse warm|fleischkäse|Ja, warm aus dem Ofen unbedenklich.|
F|ja|Wiener / Bockwurst|würstchen frankfurter hot dog|Ja, heiß gemacht unbedenklich.|
F|ja|Weißwurst|münchner weißwurst|Ja, heiß gebrüht unbedenklich.|
F|ja|Bratwurst / Currywurst|thüringer rostbratwurst|Ja, durchgebraten unbedenklich.|
F|ja|Blutwurst warm|flönz blutwurst gebraten|Ja, gebraten unbedenklich. Kalt lieber nicht.|
F|nein|Sülze / Aspik|presskopf|Lieber nicht, Sülze kann Listerien enthalten.|listerien
F|nein|Fleischsalat / Geflügelsalat|feinkostsalat|Lieber nicht aus Theke oder Packung. Selbst gemacht und frisch ist es in Ordnung.|listerien
F|ja|Hähnchen / Pute|chicken geflügel|Ja, durchgegart unbedenklich. Rohes Geflügel nicht neben Salat schneiden.|salmonellen
F|ja|Schweinebraten / Schnitzel|kotelett schweinefleisch|Ja, durchgegart unbedenklich.|
F|ja|Gulasch / Schmorgerichte|rouladen sauerbraten|Ja, lange geschmort unbedenklich.|
F|wenn|Lamm|lammkeule lammkotelett|Ja, wenn durchgegart, nicht rosa.|toxo
F|wenn|Wild (Reh, Hirsch, Wildschwein)|wildfleisch|Ja, wenn gut durchgegart.|toxo
F|wenn|Ente / Gans|weihnachtsgans entenbrust|Ja, wenn durchgegart. Entenbrust nicht rosa bestellen.|toxo
F|ja|Kaninchen|hase|Ja, durchgegart unbedenklich.|
F|wenn|Burger|hamburger cheeseburger|Ja, wenn das Patty komplett durchgebraten ist. Im Restaurant „durch“ bestellen.|toxo
F|wenn|Döner / Gyros|kebab dürüm|Ja, wenn das Fleisch frisch und heiß vom Spieß kommt.|toxo,listerien
F|ja|Pulled Pork / Spareribs|bbq rippchen|Ja, lange gegart unbedenklich.|
F|ja|Chicken Nuggets|hähnchennuggets|Ja, durchgebraten unbedenklich.|
F|wenn|Würstchen kalt aus dem Glas|wiener kalt|Lieber kurz erhitzen, dann auf der sicheren Seite.|listerien
F|wenn|Fleischwurst / Lyoner / Mortadella|bierschinken jagdwurst gelbwurst aufschnitt brühwurst|Am Stück frisch angeschnitten oder warm ja. Aufgeschnitten von der Theke lieber nicht lange liegen lassen, offene Packungen schnell aufbrauchen.|listerien
F|nein|Roher Speck / Pancetta / Lardo|tiroler speck schinkenspeck guanciale ungebraten|Roh lieber nicht, das ist Rohpökelware. Knusprig gebraten oder mitgekocht ja.|toxo,listerien
F|nein|Biltong / Bündnerfleisch|luftgetrocknetes fleisch trockenfleisch|Lieber nicht, luftgetrocknetes Fleisch wird nicht erhitzt.|toxo,listerien
F|wenn|Beef Jerky|jerky trockenfleisch|Industriell hergestelltes Jerky wird beim Herstellen erhitzt und gilt als unbedenklich. Selbst gemachtes oder luftgetrocknetes lieber nicht.|toxo
F|wenn|Sous-vide gegartes Fleisch|sous vide niedrigtemperatur|Nur wenn es im Kern über 70 °C hatte. Rosa sous-vide gegart lieber nicht.|toxo
F|ja|Grillhähnchen / Brathähnchen|hendl gockel broiler|Ja, frisch und durchgegart. Kalt vom Vortag nur gut gekühlt.|
F|ja|Corned Beef aus der Dose|corned beef|Ja, Dosenfleisch ist durcherhitzt.|
F|wenn|Wildschweinleber / Schafsleber|innereien wild|Lieber nicht, sie können stark mit Schadstoffen belastet sein, und Leber enthält sehr viel Vitamin A.|vita
F|ja|Vegane Wurst / Fleischersatz|veggie burger vegetarisch plant based soja schnitzel|Ja, abgepackt unbedenklich. Veganen Aufschnitt nach dem Öffnen zügig essen.|
F|ja|Hühnersuppe / Fleischbrühe|knochenbrühe bone broth|Ja, gekocht unbedenklich.|
S|nein|Sushi mit rohem Fisch|sashimi nigiri maki lachs thunfisch|Lieber nicht, roher Fisch kann Listerien und Parasiten enthalten. Mit gegartem Fisch oder vegetarisch geht.|listerien
S|ja|Sushi vegetarisch oder mit gegartem Fisch|california roll avocado maki tamago|Ja, frisch zubereitet unbedenklich.|
S|nein|Poke Bowl mit rohem Fisch|bowl roher lachs|Mit rohem Fisch lieber nicht, mit gegartem Fisch, Hähnchen oder Tofu ja.|listerien
S|nein|Ceviche|marinierter fisch lachstatar thunfischtatar fischtatar|Lieber nicht, der Fisch ist nur in Zitrussaft mariniert, nicht erhitzt.|listerien
S|nein|Räucherlachs (kalt geräuchert)|lachs räucherfisch|Kalt lieber nicht, er kann Listerien enthalten. In heißen Nudeln oder überbacken ist er in Ordnung.|listerien
S|nein|Graved Lachs|gebeizter lachs|Lieber nicht, er ist nur gebeizt, nicht erhitzt.|listerien
S|wenn|Heißgeräucherter Fisch (Makrele, Forelle, Bückling)|stremel sprotten kieler sprotten|Lieber noch einmal durcherhitzen, auch heißgeräucherter Fisch kann nachträglich Listerien enthalten.|listerien
S|ja|Lachs gebraten oder gebacken|fisch gegart|Ja, durchgegart sehr empfehlenswert, er liefert Omega-3-Fette.|
S|ja|Seelachs / Kabeljau / Alaska-Seelachs|dorsch weißfisch|Ja, gegart sehr gut, mager und jodreich.|
S|ja|Forelle / Saibling gebraten|forelle müllerin|Ja, durchgegart unbedenklich.|
S|ja|Hering / Makrele gebraten|brathering|Ja, gegart sehr gut, viel Omega-3.|
S|ja|Dorade / Wolfsbarsch / Zander|branzino loup de mer|Ja, durchgegart unbedenklich.|
S|ja|Scholle / Pangasius / Tilapia|plattfisch seezunge|Ja, durchgegart unbedenklich.|
S|wenn|Rotbarsch|goldbarsch|Nur selten. Rotbarsch gehört zu den Fischen, die das Bundesumweltministerium Schwangeren wegen Quecksilber zu meiden rät. Eine Portion ab und zu ist kein Problem.|quecksilber
S|wenn|Thunfisch aus der Dose|thunfischsalat|Ja, in Maßen, wegen Quecksilber nicht mehrmals pro Woche.|quecksilber
S|wenn|Thunfisch-Steak|thunfisch frisch|Nur selten und durchgebraten.|quecksilber,listerien
S|nein|Schwertfisch / Hai / Hecht / Marlin|buttermakrele steinbeißer schillerlocken dornhai seeaal ölfisch schlangenmakrele|Lieber nicht, diese großen Raubfische sind stärker mit Quecksilber belastet.|quecksilber
S|wenn|Matjes / Bismarckhering / Rollmops|hering eingelegt fischbrötchen|Matjes lieber nicht, er ist nur gesalzen. Bismarckhering und Rollmops aus dem original verschlossenen Glas, ganz mit Essigaufguss bedeckt, gelten als unbedenklich. Von der Theke lieber nicht.|listerien
S|ja|Backfisch|fish and chips fischbrötchen backfisch|Ja, frisch frittiert unbedenklich.|
S|ja|Garnelen / Shrimps gegart|scampi gambas|Ja, durchgegart unbedenklich.|
S|wenn|Nordseekrabben|krabbenbrötchen|Lieber nur erhitzt, gepulte Krabben aus der Packung können Listerien enthalten.|listerien
S|nein|Krabbensalat / Shrimpcocktail|meeresfrüchtesalat|Lieber nicht als Fertigprodukt.|listerien
S|wenn|Muscheln|miesmuscheln venusmuscheln|Ja, wenn vollständig gegart und geöffnet.|listerien
S|nein|Austern|austern roh|Lieber nicht, sie werden roh gegessen.|listerien,noro
S|ja|Tintenfisch / Calamari|pulpo oktopus|Ja, gegart unbedenklich.|
S|ja|Hummer / Krebse|languste flusskrebs|Ja, gegart unbedenklich.|
S|ja|Surimi|krebsfleischimitat|Ja, es ist gegart. Nach dem Öffnen zügig essen.|
S|ja|Fischstäbchen|fischstäbchen|Ja, durchgebraten unbedenklich.|
S|ja|Fischkonserven (Sardinen, Hering in Soße)|ölsardinen dose|Ja, Dosen aus dem Regal sind durcherhitzt und unbedenklich. Kühlpflichtige Fisch-Halbkonserven lieber nicht kalt.|
S|wenn|Sardellen aus dem Glas|anchovis|Mitgekocht ja, zum Beispiel in Soße oder auf der Pizza. Kalt lieber nicht, Sardellenfilets sind nur gesalzen, nicht erhitzt.|listerien
S|nein|Boquerones (Sardellen in Essig)|eingelegte sardellen tapas|Lieber nicht, sie sind roh in Essig eingelegt.|listerien
S|wenn|Kaviar / Fischrogen|lachskaviar forellenkaviar tobiko masago|Nur pasteurisiert aus dem Glas, das steht auf dem Etikett.|listerien
S|wenn|Seeteufel / Heilbutt|lotte schwarzer heilbutt weißer heilbutt|Nur selten. Beide stehen auf der Liste der Fische, die Schwangere wegen Quecksilber meiden sollen.|quecksilber
S|wenn|Aal|räucheraal aal grün|Nur selten. Aal ist eher stärker mit Quecksilber und anderen Schadstoffen belastet, geräuchert zusätzlich lieber erhitzen.|quecksilber,listerien
S|wenn|Räucherlachs mitgegart (Quiche, Pasta, Pizza)|lachs sahnesoße flammkuchen lachs|Ja, wenn er mit erhitzt wurde, bis alles dampfend heiß ist. Nachträglich kalt obendrauf lieber nicht.|listerien
S|wenn|Jakobsmuscheln|scallops|Ja, wenn sie komplett durchgegart sind. Im Restaurant werden sie oft glasig serviert, dann lieber nicht.|listerien,noro
S|wenn|Dorschleber|lebertran fischleber|Höchstens selten, sie ist fett- und schadstoffreich. Eine kleine Dose alle zwei Monate ist der Richtwert für Erwachsene.|vita
S|ja|Lachs aus der Dose|dosenlachs|Ja, Dosenfisch ist durcherhitzt.|
S|ja|Fischsuppe / Bouillabaisse|fischeintopf|Ja, wenn alles darin gut durchgekocht ist.|
E|ja|Hartgekochtes Ei|ostereier gekochtes ei|Ja, wenn Eiweiß und Eigelb fest sind, etwa nach 10 Minuten Kochzeit.|
E|nein|Weichgekochtes Ei|frühstücksei wachsweich ramen-ei ajitama onsen-ei wachtelei|Lieber hart kochen, flüssiges Eigelb kann Salmonellen enthalten.|salmonellen
E|wenn|Spiegelei|sunny side up|Ja, wenn das Eigelb fest ist, zum Beispiel beidseitig gebraten.|salmonellen
E|ja|Rührei / Omelett|scrambled eggs|Ja, wenn es durchgestockt und nicht mehr glasig ist.|salmonellen
E|nein|Pochiertes Ei|eggs benedict verlorenes ei|Lieber nicht, das Eigelb bleibt flüssig.|salmonellen
E|wenn|Eiersalat|eiersalat|Selbst gemacht mit hart gekochten Eiern und Glas-Mayo ja, aus der Theke lieber nicht.|listerien
E|wenn|Mayonnaise|mayo|Ja aus dem Glas, die ist pasteurisiert. Hausgemachte Mayo lieber nicht.|salmonellen
E|wenn|Aioli|knoblauchsoße|Industriell ja, hausgemacht im Restaurant meist mit rohem Ei, dann lieber nicht.|salmonellen
E|wenn|Sauce Hollandaise / Béarnaise|hollandaise|Aus der Packung ja. Frisch aufgeschlagen wird das Eigelb oft nicht heiß genug.|salmonellen
E|wenn|Tiramisu|tiramisu|Aus dem Kühlregal meist ja, dort wird pasteurisiertes Ei verwendet. Auf Alkohol im Etikett achten. Hausgemacht oder im Restaurant oft mit rohem Ei, dann lieber nicht.|salmonellen,alkohol
E|wenn|Mousse au Chocolat|schokomousse|Gekauft ja, hausgemacht meist mit rohem Ei, dann lieber nicht.|salmonellen
E|nein|Zabaione|weinschaumcreme|Lieber nicht, das Ei wird nur leicht erwärmt und es ist Wein drin.|salmonellen,alkohol
E|nein|Roher Kuchen- oder Keksteig|cookie dough teig naschen|Lieber nicht naschen, wegen rohem Ei und rohem Mehl.|salmonellen,ehec
E|ja|Baiser / Meringue|pavlova|Ja, richtig durchgebacken unbedenklich.|
E|wenn|Carbonara|spaghetti carbonara|Ja, wenn die Ei-Soße richtig gestockt ist. Die klassische cremige Variante ist oft nicht durcherhitzt.|salmonellen
E|wenn|Caesar Salad|caesar dressing|Ja, mit Dressing aus der Flasche. Hausgemacht oft mit rohem Eigelb.|salmonellen
E|nein|Eierlikör|eggnog|Lieber nicht, wegen Alkohol.|alkohol
E|wenn|Cocktail mit Eiweiß (Sour)|whiskey sour pisco sour|Alkoholfrei und ohne rohes Eiweiß ja, sonst lieber nicht.|salmonellen,alkohol
E|ja|Pasteurisiertes Flüssigei|flüssigei eiklar flasche|Ja, damit gehen sogar Mayo oder Tiramisu selbst gemacht.|
E|wenn|Shakshuka|shakshouka eier in tomatensoße|Ja, wenn die Eier fest gestockt sind. Mit flüssigem Eigelb lieber nicht.|salmonellen
E|wenn|Zuckerguss mit Eiweiß (Royal Icing)|eiweißglasur spritzglasur|Nur mit pasteurisiertem Eiweiß oder Eiweißpulver. Mit rohem Eiweiß lieber nicht.|salmonellen
E|ja|Arme Ritter / French Toast|armer ritter|Ja, wenn sie richtig durchgebraten sind.|
O|ja|Apfel|äpfel apfelmus|Ja, gewaschen unbedenklich.|
O|ja|Birne|birnen|Ja, gewaschen unbedenklich.|
O|ja|Banane|bananen|Ja, unbedenklich und gut bei Übelkeit.|
O|ja|Orange / Mandarine / Clementine|zitrusfrüchte|Ja, unbedenklich, viel Vitamin C.|
O|ja|Zitrone / Limette|zitronensaft|Ja, unbedenklich. Bei Sodbrennen sparsam.|
O|ja|Grapefruit / Pomelo|grapefruitsaft|Ja, nur bei manchen Medikamenten nicht, das steht dann im Beipackzettel.|
O|ja|Ananas|ananassaft|Ja, in normalen Mengen unbedenklich. Dass sie Wehen auslöst, ist ein Mythos.|
O|ja|Papaya (reif)|papaya|Ja, reife Papaya ist unbedenklich.|
O|ja|Mango|mangos|Ja, unbedenklich.|
O|ja|Kiwi|kiwis|Ja, unbedenklich.|
O|ja|Weintrauben / Rosinen|trauben sultaninen|Ja, gewaschen unbedenklich.|
O|ja|Erdbeeren|erdbeere|Ja, frisch und gründlich gewaschen.|toxo
O|ja|Himbeeren / Brombeeren frisch|beeren|Ja, gründlich gewaschen.|toxo
O|ja|Heidelbeeren frisch|blaubeeren|Ja, gewaschen. Wild gesammelte lieber erhitzen.|
O|wenn|Tiefkühlbeeren|tk beeren himbeeren tiefkühl smoothie|Ja, wenn sie erhitzt sind, zum Beispiel kurz aufgekocht. Roh im Smoothie lieber nicht.|noro
O|wenn|Wild gesammelte Beeren|waldbeeren walderdbeeren|Lieber erhitzen, zum Beispiel als Kompott.|
O|ja|Johannisbeeren / Stachelbeeren|ribisel|Ja, gewaschen unbedenklich.|
O|ja|Kirschen|kirsche|Ja, gewaschen unbedenklich.|
O|ja|Pflaumen / Zwetschgen|pflaume|Ja, gut bei Verstopfung.|
O|ja|Pfirsich / Nektarine / Aprikose|marille|Ja, gewaschen unbedenklich.|
O|ja|Melone am Stück|wassermelone honigmelone cantaloupe|Ja, ganze Melone kaufen, Schale waschen, frisch schneiden.|
O|wenn|Melone vorgeschnitten|melone geschnitten obstsalat|Lieber selbst schneiden, vorgeschnittene kann Listerien enthalten.|listerien
O|wenn|Obstsalat aus der Packung|obstbecher|Lieber frisch selbst schneiden.|listerien
O|ja|Feigen / Datteln|getrocknete feigen|Ja, gut gegen Verstopfung, nur zuckerreich.|
O|ja|Trockenobst|aprikosen getrocknet studentenfutter|Ja, in Maßen.|
O|ja|Granatapfel|granatapfelkerne|Ja, unbedenklich.|
O|ja|Kokosnuss / Kokosflocken|kokos|Ja, unbedenklich.|
O|ja|Avocado|guacamole|Ja, unbedenklich und reich an guten Fetten.|
O|ja|Litschi / Physalis / Maracuja|passionsfrucht exotisch|Ja, unbedenklich.|
O|ja|Sternfrucht|karambole|Ja, in normalen Mengen unbedenklich.|
O|ja|Rhabarber gekocht|rhabarberkompott|Ja, gekocht in normalen Mengen unbedenklich.|
O|wenn|Holunderbeeren|holunder|Nur gekocht, zum Beispiel als Saft oder Gelee. Roh sind sie für alle unbekömmlich.|
O|ja|Quitte|quittengelee|Ja, gekocht unbedenklich.|
O|ja|Oliven|olive|Ja, aus dem Glas unbedenklich, aber salzig.|
O|ja|Kaki / Drachenfrucht / Guave|sharon pitahaya exotische früchte|Ja, gut gewaschen unbedenklich.|
O|ja|Jackfruit|jackfrucht|Ja, frisch oder als Fleischersatz aus der Dose.|
O|ja|Mirabellen / Reineclauden|renekloden|Ja, gut gewaschen unbedenklich.|
O|ja|Cranberrys / Goji-Beeren getrocknet|cranberries trockenbeeren|Ja, in üblichen Mengen.|
O|ja|Sanddorn / Hagebutte|sanddornsaft hagebuttenmus|Ja, unbedenklich.|
O|ja|Tamarinde|tamarindenpaste|Ja, in üblichen Mengen.|
O|nein|Grüne Papaya (Som Tam)|papayasalat unreife papaya|Lieber nicht, unreife Papaya enthält Milchsaft, der Wehen fördern könnte. Reife Papaya ist kein Problem.|pflanze
O|nein|Bittere Aprikosenkerne|aprikosenkerne bittermandeln blausäure|Lieber nicht, sie setzen Blausäure frei. Das gilt für alle, nicht nur in der Schwangerschaft.|
G|ja|Blattsalat|kopfsalat eisberg feldsalat|Ja, gründlich gewaschen unbedenklich.|toxo
G|wenn|Salat aus der Tüte|pflücksalat rucola tüte|Lieber Salat am Stück kaufen und selbst waschen, abgepackter kann Listerien enthalten.|listerien
G|wenn|Krautsalat / Coleslaw|krautsalat coleslaw kohlsalat|Selbst gemacht und frisch ja. Fertig abgepackt oder von der Theke lieber nicht, darin können sich Listerien vermehren.|listerien
G|ja|Rucola|rauke|Ja, gründlich gewaschen.|toxo
G|ja|Tomaten|tomate cherrytomaten|Ja, gewaschen unbedenklich.|
G|ja|Gurke|salatgurke|Ja, gewaschen unbedenklich.|
G|ja|Paprika|paprikaschote|Ja, unbedenklich.|
G|ja|Karotten|möhren|Ja, unbedenklich.|
G|ja|Brokkoli / Blumenkohl|romanesco|Ja, unbedenklich.|
G|ja|Kohl (Weißkohl, Rotkohl, Wirsing, Grünkohl)|kraut rotkraut|Ja, gegart unbedenklich, kann aber blähen.|
G|ja|Rosenkohl / Kohlrabi|kohlrabi|Ja, unbedenklich.|
G|ja|Spinat|blattspinat|Ja. Aufwärmen ist in Ordnung, wenn er nach dem Kochen schnell gekühlt wurde.|
G|ja|Mangold / Grünkohl|mangold|Ja, gegart unbedenklich.|
G|ja|Zucchini|zucchino|Ja. Schmeckt eine bitter, nicht essen, das gilt für alle.|
G|ja|Aubergine|melanzani|Ja, gegart unbedenklich.|
G|ja|Kartoffeln|pellkartoffeln bratkartoffeln|Ja, grüne Stellen und Keime großzügig wegschneiden.|
G|ja|Süßkartoffel|batate|Ja, unbedenklich.|
G|ja|Kürbis|hokkaido butternut|Ja, unbedenklich.|
G|ja|Zwiebeln / Lauch / Frühlingszwiebeln|porree schalotten|Ja, unbedenklich.|
G|ja|Knoblauch|knoblauch|Ja, in Speisen unbedenklich.|
G|ja|Spargel|spargel weiß grün|Ja, unbedenklich.|
G|ja|Rote Bete|rote rübe|Ja, unbedenklich. Roter Urin danach ist harmlos.|
G|ja|Sellerie / Fenchel|staudensellerie knollensellerie|Ja, unbedenklich.|
G|ja|Radieschen / Rettich|radi|Ja, gewaschen unbedenklich.|
G|ja|Pastinake / Petersilienwurzel / Schwarzwurzel|wurzelgemüse|Ja, unbedenklich.|
G|ja|Artischocke|artischockenherzen|Ja, unbedenklich.|
G|ja|Mais|maiskolben dosenmais|Ja, unbedenklich.|
G|ja|Erbsen / Zuckerschoten|erbsen|Ja, unbedenklich.|
G|wenn|Grüne Bohnen|brechbohnen buschbohnen|Nur gekocht. Roh sind Bohnen für alle unverträglich.|
G|ja|Okra / Pak Choi|asiagemüse|Ja, unbedenklich.|
G|ja|Champignons / Pilze gegart|pilze steinpilze pfifferlinge austernpilze|Ja, gegart unbedenklich. Wildpilze nur selten.|
G|wenn|Rohe Champignons|pilze roh salat|Frisch und gut gesäubert in Maßen in Ordnung, gegart ist sicherer.|
G|wenn|Sprossen / Keimlinge|kresse alfalfa mungbohnensprossen|Nur gut erhitzt. Roh können sie Keime wie EHEC und Listerien enthalten, das gilt auch für selbst gezogene Sprossen und Kresse.|ehec,listerien
G|wenn|Tiefkühlgemüse|tk gemüse erbsen tiefkühl|Ja, durchgegart. Nicht roh oder nur angetaut essen, das gilt auch für TK-Kräuter.|listerien
G|wenn|Sauerkraut|sauerkraut roh|Aus Dose oder Glas ja (erhitzt). Frisch vom Fass lieber erhitzen.|listerien
G|wenn|Kimchi|fermentiertes gemüse|In Maßen ja, frisch vom Markt lieber erhitzt.|listerien
G|ja|Eingelegtes Gemüse (Gurken, Antipasti im Glas)|gewürzgurken essiggurken|Ja, aus dem Glas unbedenklich.|
G|wenn|Antipasti von der Theke|antipasti theke|Lieber aus dem Glas, offene Ware steht oft lange.|listerien
G|wenn|Algen (Nori, Wakame, Kombu)|seetang|Nori im Sushi ja. Getrocknete Algen und Algensalat lieber nur selten, wegen sehr viel Jod.|jod
G|ja|Gemüsesaft|tomatensaft karottensaft|Ja, pasteurisiert unbedenklich.|
G|ja|Chicorée / Radicchio / Endivie|chicoree frisée|Ja, gut gewaschen unbedenklich.|toxo
G|ja|Getrocknete Tomaten|tomaten in öl|Ja, unbedenklich.|
G|ja|Shiitake gegart|shiitake|Gegart ja. Roh oder kaum erhitzt kann Shiitake bei manchen Menschen einen juckenden Ausschlag auslösen.|
G|wenn|Wildpilze selbst gesammelt|maronen pilze sammeln steinpilze selbst gesammelt|Ja, gut gegart und in Maßen, regelmäßig höchstens 200 bis 250 g pro Woche, wegen Schwermetallen und Cäsium. Nur sicher bestimmte Pilze.|
G|wenn|Maniok / Yuca|cassava tapioka|Nur geschält und gut gekocht, roh ist er für alle giftig. Tapioka-Perlen sind unbedenklich.|
G|ja|Topinambur / Taro / Yams gekocht|taro yamswurzel|Gekocht ja. Taro roh ist für alle unbekömmlich.|
G|ja|Bambussprossen|bambus|Aus der Dose ja. Frische nur gut gekocht.|
G|ja|Gurkensalat / Tomatensalat selbst gemacht|salat selbst gemacht|Ja, frisch zubereitet aus gewaschenem Gemüse.|
N|ja|Linsen / Kichererbsen / Bohnen gekocht|hülsenfrüchte dal kidneybohnen|Ja, gekocht sehr gut, viel Eiweiß und Eisen.|
N|ja|Tofu|räuchertofu seidentofu|Ja, unbedenklich.|
N|ja|Tempeh|tempeh|Ja, gegart unbedenklich.|
N|ja|Edamame|sojabohnen|Ja, gekocht unbedenklich.|
N|ja|Erdnüsse / Erdnussbutter|peanut butter|Ja. Wegen Allergien beim Baby muss man sie nicht meiden.|
N|ja|Mandeln|mandelmus|Ja, süße Mandeln sind unbedenklich. Bittermandeln nur in Backmengen.|
N|ja|Walnüsse / Haselnüsse / Cashews / Pistazien|nüsse studentenfutter macadamia pekan|Ja, unbedenklich und gesund.|
N|wenn|Paranüsse|paranuss|Ja, aber höchstens 1 bis 2 am Tag, wegen Selen.|
N|ja|Sonnenblumen- / Kürbiskerne|kerne|Ja, unbedenklich.|
N|ja|Sesam / Tahin|tahini sesampaste|Ja, unbedenklich.|
N|ja|Chia- und Leinsamen|leinsamen geschrotet|Ja, mit viel Flüssigkeit, gut gegen Verstopfung.|
N|ja|Hanfsamen|hanf|Ja, geschälte Hanfsamen sind unbedenklich.|
N|ja|Mohn|mohnkuchen mohnbrötchen|Ja, in Gebäck in üblichen Mengen unbedenklich.|
N|nein|Rohe Hülsenfrüchte|kidneybohnen roh kichererbsen roh|Lieber nicht, roh enthalten sie Stoffe, die für alle unverträglich sind. Gekocht kein Problem.|
N|ja|Pinienkerne|pinienkern|Ja, unbedenklich.|
N|ja|Lupine / Seitan|lupinen weizeneiweiß|Ja, unbedenklich.|
N|ja|Nussmus|haselnussmus cashewmus erdnussmus|Ja, unbedenklich.|
N|ja|Flohsamenschalen|flohsamen|Ja, mit viel Flüssigkeit, das hilft auch bei Verstopfung.|
N|ja|Kakaonibs|kakaobohnen|Ja, in üblichen Mengen. Sie enthalten etwas Koffein.|
B|ja|Brot / Brötchen|vollkornbrot toast baguette semmel|Ja, unbedenklich. Vollkorn ist besonders gut.|
B|ja|Haferflocken / Müsli|porridge overnight oats granola|Ja, auch roh unbedenklich.|
B|ja|Nudeln / Reis / Couscous / Bulgur|pasta spaghetti|Ja, unbedenklich. Gekochten Reis schnell kühlen und gut aufwärmen.|
B|ja|Quinoa / Hirse / Buchweizen / Polenta|getreide|Ja, unbedenklich.|
B|nein|Rohes Mehl / roher Teig|mehl roh pizzateig|Lieber nicht, rohes Mehl kann EHEC enthalten. Gebacken ist alles in Ordnung.|ehec
B|ja|Croissant / Brezel / Gebäck|laugenbrezel plunder|Ja, unbedenklich.|
B|ja|Kuchen gebacken|rührkuchen apfelkuchen käsekuchen|Ja, durchgebacken unbedenklich.|
B|wenn|Torten mit Creme|sahnetorte buttercreme cremetorte windbeutel eclair cremeschnitte|Ja aus der Konditorei, gut gekühlt. Hausgemachte Creme mit rohem Ei lieber nicht.|salmonellen
B|ja|Pfannkuchen / Waffeln / Crêpes|eierkuchen|Ja, durchgebacken unbedenklich.|
B|ja|Cornflakes / Cerealien|frühstücksflocken|Ja, unbedenklich.|
B|ja|Reiswaffeln|reiscracker|Ja, in Maßen, wegen Arsen nicht täglich große Mengen.|
B|ja|Knäckebrot / Zwieback / Cracker|knäcke crispbread|Ja, unbedenklich. Zwieback hilft vielen bei Übelkeit.|
B|ja|Wraps / Fladenbrot / Naan|tortilla pita|Ja, unbedenklich.|
B|ja|Frische Pasta / Tortellini aus dem Kühlregal|ravioli gnocchi maultaschen|Ja, gekocht unbedenklich.|
B|ja|Berliner / Krapfen / Donuts|kreppel pfannkuchen gefüllt|Ja, unbedenklich.|
B|ja|Hefezopf / Zimtschnecke|zimtschnecken|Ja, unbedenklich.|
B|ja|Dinkel / Grünkern / Amaranth|dinkelmehl|Ja, unbedenklich.|
W|ja|Salz (jodiert)|jodsalz meersalz|Ja, am besten Jodsalz mit Fluorid, in Maßen.|
W|ja|Pfeffer|schwarzer pfeffer rosa beeren szechuanpfeffer|Ja, unbedenklich.|
W|ja|Paprikapulver / Chili / Cayenne|scharf chilli|Ja, so viel wie es bekommt. Kann Sodbrennen verstärken.|
W|ja|Curry / Garam Masala|currypulver|Ja, unbedenklich.|
W|ja|Kurkuma (Gewürz)|kurkuma|Als Gewürz ja. Hochdosierte Kurkuma-Kapseln lieber nicht.|pflanze
W|ja|Ingwer|ingwerpulver|Ja, unbedenklich und gut bei Übelkeit. Hochdosierte Kapseln oder Shots vorher besprechen.|
W|ja|Zimt|ceylon cassia|Ja, in üblichen Mengen. Ceylon-Zimt enthält weniger Cumarin als Cassia.|
W|ja|Muskatnuss|muskat|Als Prise im Essen ja. Große Mengen lieber nicht.|pflanze
W|ja|Safran|safran|In Kochmengen ja, hohe Dosen lieber nicht.|pflanze
W|ja|Vanille|vanillezucker vanilleschote|Ja, unbedenklich.|
W|ja|Kardamom / Nelken / Sternanis / Anis|lebkuchengewürz|Ja, in üblichen Mengen unbedenklich.|
W|ja|Kreuzkümmel / Kümmel / Koriander|cumin|Ja, unbedenklich, Kümmel hilft sogar gegen Blähungen.|
W|ja|Lorbeer / Wacholder / Piment|gewürz|Ja, unbedenklich.|
W|ja|Senfsaat / Bockshornklee (Gewürz)|bockshornklee|Als Gewürz ja. Tee oder Kapseln aus Bockshornklee erst nach Rücksprache.|pflanze
W|ja|Meerrettich / Wasabi|kren|Ja, unbedenklich.|
W|ja|Basilikum|basilikum|Ja, frisch gewaschen. Als Gewürz unbedenklich.|toxo
W|ja|Petersilie|petersilie|Ja, als Küchenkraut unbedenklich. Große Mengen als Saft oder Tee lieber nicht.|pflanze
W|ja|Schnittlauch / Dill / Koriandergrün|frische kräuter|Ja, gründlich gewaschen. Tiefkühlkräuter lieber mitkochen.|toxo
W|ja|Rosmarin / Thymian / Oregano / Majoran|mediterrane kräuter|Ja, als Gewürz unbedenklich.|
W|ja|Salbei (Gewürz)|salbei|Als Gewürz ja. Salbeitee nicht in großen Mengen.|pflanze
W|ja|Minze / Melisse|pfefferminze zitronenmelisse|Ja, unbedenklich.|
W|ja|Estragon / Liebstöckel / Kerbel|maggikraut|Als Gewürz in Kochmengen unbedenklich.|
W|ja|Zitronengras / Kaffirlimette|thai|Ja, unbedenklich.|
W|ja|Bärlauch|bärlauch|Ja, gründlich gewaschen oder gegart.|toxo
W|ja|Hefeflocken|edelhefe|Ja, unbedenklich.|
W|ja|Brühe / Brühwürfel|gemüsebrühe bouillon|Ja, in Maßen wegen Salz.|
W|ja|Glutamat|mononatriumglutamat|Ja, in üblichen Mengen unbedenklich.|
W|ja|Knoblauch- / Zwiebelpulver|granulat|Ja, unbedenklich.|
W|ja|Za'atar / Sumach / Ras el Hanout / Harissa|orientalische gewürze|Ja, in üblichen Mengen.|
W|ja|Fenchelsamen (Gewürz)|fenchelsaat|Als Gewürz ja. Fencheltee nicht literweise.|
W|wenn|Tonkabohne|tonka|Sparsam, sie enthält viel Cumarin.|pflanze
W|ja|Backpulver / Natron / Hefe|trockenhefe|Ja, unbedenklich.|
W|ja|Gelatine / Agar-Agar|gelierzucker|Ja, unbedenklich.|
W|ja|Himalaya- / Steinsalz / Fleur de Sel|meersalz rosa salz|Ja, aber ohne Jod. Im Alltag lieber jodiertes Salz nehmen.|
W|ja|Rosenwasser / Orangenblütenwasser|rosenwasser|Ja, in Backmengen unbedenklich.|
T|wenn|Schwarzer Tee|earl grey assam|Ja, in Maßen, er zählt zum Koffein (etwa 30 bis 50 mg pro Tasse).|koffein
T|wenn|Grüner Tee / Matcha|sencha matcha latte|Ja, in Maßen, wegen Koffein. Matcha hat mehr Koffein als normaler Grüntee.|koffein
T|wenn|Weißer Tee / Oolong|tee|Ja, in Maßen, wegen Koffein.|koffein
T|wenn|Chai / Chai Latte|chai|Ja, in Maßen, meist mit Schwarztee und viel Zucker.|koffein
T|wenn|Mate|matetee club mate|Ja, in Maßen, enthält ähnlich viel Koffein wie Kaffee.|koffein
T|ja|Rooibos / Honeybush|rotbusch|Ja, koffeinfrei und unbedenklich.|
T|ja|Früchtetee / Hagebutte / Hibiskus|malve|Ja, in üblichen Mengen unbedenklich. Am besten mit anderen Sorten abwechseln.|
T|ja|Kamillentee|kamille|Ja, im Wechsel mit anderen Sorten unbedenklich.|
T|wenn|Fencheltee / Anistee / Kümmeltee|fenchel anis kümmel|Ja, aber die Sorten abwechseln, nicht dauerhaft literweise.|pflanze
T|ja|Pfefferminztee|pfefferminz|Ja, im Wechsel unbedenklich. Kann Sodbrennen verstärken.|
T|ja|Melissentee / Lindenblütentee|zitronenmelisse|Ja, unbedenklich.|
T|ja|Ingwertee|ingwer tee|Ja, gut bei Übelkeit.|
T|ja|Zitronenverbene / Holunderblüte|verveine|Ja, unbedenklich.|
T|wenn|Brennnesseltee / Löwenzahntee|entwässerungstee|In Maßen ja, nicht als Kur zum Entwässern.|pflanze
T|wenn|Thymiantee / Lavendeltee|thymian lavendel|Gelegentlich eine Tasse ja, nicht dauerhaft.|pflanze
T|nein|Salbeitee|salbei tee|Lieber nicht in größeren Mengen, Salbei enthält Thujon.|pflanze
T|nein|Süßholztee / Lakritztee|süßholz|Lieber nicht regelmäßig, wegen Glycyrrhizin.|pflanze
T|nein|Johanniskrauttee|johanniskraut|Lieber nicht ohne Rücksprache, er hat arzneiliche Wirkung.|pflanze
T|nein|Frauenmanteltee|frauenmantel|Erst kurz vor dem ET und nach Rücksprache mit der Hebamme.|pflanze
T|wenn|Himbeerblättertee|himbeerblätter|Erst ab etwa SSW 36 und nach Rücksprache mit der Hebamme.|pflanze
T|nein|Eisenkraut / Beifuß / Mönchspfeffer|verbena officinalis|Lieber nicht, diese Kräuter haben eine Wirkung auf die Gebärmutter.|pflanze
T|nein|Ginseng|ginsengtee|Lieber nicht, zu wenig untersucht.|pflanze
T|wenn|Eistee|ice tea|Ja, in Maßen, enthält Koffein und viel Zucker.|koffein
T|wenn|Bubble Tea|boba|Gelegentlich ja, er enthält Koffein (Schwarz- oder Grüntee) und sehr viel Zucker.|koffein
T|wenn|Yogi Tee / Ayurveda-Gewürztee|gewürztee ayurveda|Gelegentlich ja. Viele Mischungen enthalten Süßholz, darum nicht täglich mehrere Tassen.|pflanze
T|nein|Schafgarbentee|schafgarbe|Lieber nicht, Schafgarbe kann die Gebärmutter anregen.|pflanze
T|ja|Gerstentee|mugicha bori-cha|Ja, koffeinfrei und unbedenklich.|
D|ja|Leitungswasser|wasser trinkwasser|Ja, in Deutschland sehr gut kontrolliert. Nur bei alten Bleileitungen nachfragen.|
D|ja|Mineralwasser / Sprudel|sprudelwasser|Ja, unbedenklich.|
D|wenn|Kaffee / Filterkaffee|kaffee|Ja, bis etwa 200 mg Koffein am Tag, das sind rund 2 Tassen.|koffein
D|wenn|Espresso|espresso|Ja, etwa 60 bis 80 mg Koffein pro Tasse, also gut 2 bis 3 am Tag.|koffein
D|wenn|Cappuccino / Latte Macchiato / Flat White|milchkaffee|Ja, zählt je nach Shots als 1 bis 2 Espresso.|koffein
D|wenn|Cold Brew|cold brew|Ja, aber oft deutlich mehr Koffein als normaler Kaffee.|koffein
D|ja|Entkoffeinierter Kaffee|decaf koffeinfrei|Ja, unbedenklich.|
D|ja|Getreidekaffee|malzkaffee caro|Ja, koffeinfrei und unbedenklich.|
D|wenn|Cola|cola zero|Ja, in Maßen, ein großes Glas hat etwa 50 mg Koffein.|koffein
D|nein|Energy Drinks|red bull monster|Lieber nicht, viel Koffein und weitere Zusätze.|koffein
D|ja|Limonade / Schorle|apfelschorle fanta sprite|Ja, unbedenklich, nur zuckerreich.|
D|ja|Fruchtsaft (pasteurisiert)|orangensaft apfelsaft saft|Ja, aus dem Supermarkt unbedenklich.|
D|wenn|Frisch gepresster Saft|frisch gepresst saftbar süßmost hofsaft|Selbst gepresst aus gewaschenem Obst ja. Aus der Saftbar ist er nicht pasteurisiert, lieber nicht.|listerien
D|ja|Smoothie (Flasche)|smoothie|Ja, gekühlte Smoothies aus dem Supermarkt sind pasteurisiert oder hochdruckbehandelt. Nach dem Öffnen zügig trinken.|
D|wenn|Smoothie frisch|smoothie bar|Selbst gemacht mit gewaschenem Obst ja, mit TK-Beeren lieber nicht roh.|noro
D|ja|Kokoswasser|coconut water|Ja, unbedenklich.|
D|ja|Kakao / heiße Schokolade|trinkschokolade|Ja, enthält nur wenig Koffein.|
D|wenn|Milchshake|shake|Ja aus pasteurisierter Milch, aus der Softeis-Maschine lieber nicht.|listerien
D|ja|Malzbier|malztrunk|Ja, alkoholfrei, nur zuckerreich.|
D|ja|Alkoholfreies Bier 0,0 %|bier 0,0|Ja, mit 0,0 % unbedenklich.|
D|wenn|Alkoholfreies Bier (bis 0,5 %)|alkoholfrei radler alkoholfrei|„Alkoholfrei“ darf bis 0,5 % enthalten, dann lieber die 0,0-Variante.|alkohol
D|nein|Bier / Wein / Sekt|alkohol prosecco rotwein weißwein|Lieber nicht, in der Schwangerschaft gibt es keine sichere Menge.|alkohol
D|nein|Cocktails / Spirituosen|schnaps likör gin|Lieber nicht.|alkohol
D|ja|Mocktails (alkoholfreie Cocktails)|virgin|Ja, wenn wirklich ohne Alkohol und ohne rohes Eiweiß.|
D|nein|Glühwein|weihnachtsmarkt|Lieber nicht, auch heiß ist der Alkohol noch drin. Kinderpunsch ist die Alternative.|alkohol
D|ja|Kinderpunsch|punsch alkoholfrei|Ja, alkoholfrei und heiß, perfekt für den Weihnachtsmarkt.|
D|nein|Tonic Water / Bitter Lemon|chinin|Lieber nicht, das BfR rät Schwangeren von chininhaltigen Getränken ab.|chinin
D|nein|Kombucha|kombucha|Lieber nicht, oft unpasteurisiert und mit etwas Alkohol.|alkohol
D|wenn|Wasserkefir|tibicos|Lieber nicht selbst angesetzt, er kann etwas Alkohol enthalten.|alkohol
D|ja|Sportgetränke / Elektrolyte|iso isotonisch|Ja, unbedenklich, gut bei Erbrechen oder Durchfall.|
D|wenn|Ingwer-Shot|shots|Gelegentlich ja, hochkonzentrierte Kuren lieber nicht.|
D|wenn|Aloe-vera-Getränk|aloe|In Maßen ja, Aloe-Saft als Abführmittel lieber nicht.|pflanze
D|wenn|Eiskaffee / Frappuccino|frappé iced latte|Ja, zählt aber zum Koffein. Eis aus der Eisdiele darin ist auch ein Thema.|koffein
D|nein|Federweißer|neuer wein|Lieber nicht, er gärt weiter und enthält Alkohol.|alkohol
D|nein|Apfelwein / Cidre|ebbelwoi äppler cider|Lieber nicht, er enthält Alkohol.|alkohol
D|wenn|Alkoholfreier Wein / Sekt|entalkoholisiert alkoholfreier sekt|Bis 0,5 % Restalkohol. Viele Fachleute raten wegen „kein Alkohol“ zu Sorten mit 0,0 %.|alkohol
D|ja|Fassbrause / Bio-Limonade|bionade|Ja, alkoholfrei. Bei Kola-Sorten auf Koffein achten.|
D|wenn|Guarana-Getränke|guarana|Lieber meiden, Guarana ist Koffein, und die Menge steht oft nicht klar drauf.|koffein
D|wenn|Brunnenwasser aus eigenem Brunnen|hausbrunnen|Nur wenn es untersucht ist, wegen Nitrat und Keimen. Sonst Leitungswasser.|
D|ja|Holunderblütensirup|sirup|Ja, unbedenklich.|
D|wenn|Proteinshake|proteinpulver whey|Gelegentlich ja. Auf Koffein, Kräuterzusätze und hohe Vitamindosen achten.|
Z|ja|Schokolade|zartbitter vollmilch|Ja, unbedenklich. Zartbitter enthält etwas Koffein.|
Z|ja|Gummibärchen / Fruchtgummi|haribo weingummi|Ja, unbedenklich.|
Z|wenn|Lakritz|salmiak|In kleinen Mengen ja. Große Mengen lieber nicht, wegen Glycyrrhizin.|pflanze
Z|ja|Marzipan|marzipan|Ja, unbedenklich.|
Z|ja|Nuss-Nougat-Creme|nutella|Ja, unbedenklich.|
Z|ja|Marmelade / Honig|konfitüre gelee|Ja, für Erwachsene unbedenklich. Honig erst für Babys unter 1 Jahr tabu.|
Z|ja|Ahornsirup / Agavendicksaft|sirup|Ja, unbedenklich.|
Z|ja|Kekse|plätzchen butterkekse|Ja, unbedenklich.|
Z|ja|Weihnachtsplätzchen / Lebkuchen / Stollen|stollen spekulatius|Ja, durchgebacken unbedenklich, nur nicht vom rohen Teig naschen.|
Z|nein|Rumkugeln / Pralinen mit Alkohol|schnapspralinen weinbrandbohnen|Lieber nicht, da ist unverkochter Alkohol drin.|alkohol
Z|nein|Rumtopf|früchte in rum|Lieber nicht, wegen Alkohol.|alkohol
Z|ja|Eis abgepackt|eis am stiel speiseeis|Ja, industriell hergestelltes Eis ist unbedenklich.|
Z|wenn|Eis aus der Eisdiele|gelato|Ja aus einer gut geführten Eisdiele. Sorten mit rohem Ei oder Alkohol meiden.|salmonellen
Z|nein|Softeis / Frozen Yogurt aus der Maschine|softeis frozen joghurt|Lieber nicht, die Maschinen sind eine bekannte Listerien-Quelle. Abgepacktes Eis ist die Alternative.|listerien
Z|ja|Panna Cotta / Crème brûlée|dessert|Ja, gekocht oder gestockt unbedenklich.|
Z|ja|Rote Grütze|grütze|Ja, gekocht unbedenklich.|
Z|ja|Marshmallows / Zuckerwatte|schaumzucker|Ja, unbedenklich.|
Z|ja|Gebrannte Mandeln|jahrmarkt|Ja, unbedenklich.|
Z|ja|Chips / Salzstangen / Popcorn|knabberzeug flips|Ja, in Maßen.|
Z|wenn|Proteinriegel / Energy-Bällchen|riegel|Ja, aber auf zugesetztes Koffein oder Kräuterextrakte achten.|
Z|ja|Kaugummi / Bonbons|zuckerfrei xylit|Ja, Zuckeraustauschstoffe in großen Mengen wirken abführend.|
Z|ja|Süßstoff|zero light stevia|Ja, in üblichen Mengen unbedenklich.|
Z|ja|Kakaopulver / Backkakao|kakao|Ja, in üblichen Mengen.|
Z|ja|Zucker / Rohrzucker / Kokosblütenzucker|puderzucker brauner zucker|Ja, in Maßen.|
Z|wenn|Kühlschranktorte / No-Bake-Cheesecake|ungebackener käsekuchen kalte torte|Ja, wenn ohne rohe Eier und mit Zutaten aus dem Kühlregal. Mit rohem Ei lieber nicht.|salmonellen
Z|ja|Sorbet / Mochi-Eis abgepackt|sorbet mochi|Ja, abgepackt unbedenklich.|
Z|ja|Churros / Crêpes vom Stand|kirmes jahrmarkt|Ja, frisch gemacht unbedenklich.|
R|ja|Pizza|flammkuchen|Ja, durchgebacken ist fast alles darauf in Ordnung, auch Salami und Schinken.|
R|wenn|Pizza mit Rucola und Rohschinken obendrauf|pizza parma|Den Belag, der erst nach dem Backen draufkommt, lieber weglassen.|toxo,listerien
R|ja|Lasagne / Aufläufe|gratin auflauf|Ja, heiß durchgebacken unbedenklich.|
R|ja|Pasta mit Pesto|pesto genovese|Ja, Parmesan und Pecorino im Pesto sind Hartkäse.|
R|ja|Pasta Bolognese / Arrabbiata|spaghetti|Ja, unbedenklich.|
R|ja|Risotto|risotto|Ja. Der Wein darin verkocht größtenteils, lieber trotzdem ohne kochen.|
R|ja|Hummus / Falafel|kichererbsen|Ja, unbedenklich.|
R|ja|Tzatziki|joghurtsoße|Ja, mit Joghurt aus dem Supermarkt unbedenklich.|
R|wenn|Ramen / Pho|nudelsuppe|Ja, nur das typische weiche Ei lieber weglassen oder hart bestellen.|salmonellen
R|ja|Curry (indisch, thailändisch)|dal tikka masala|Ja, unbedenklich.|
R|wenn|Pad Thai / gebratene Nudeln|wok|Ja, wenn das Ei gut durchgebraten ist.|salmonellen
R|ja|Dim Sum / Dumplings / Gyoza|teigtaschen|Ja, gedämpft oder gebraten unbedenklich.|
R|ja|Frühlingsrollen|spring roll|Ja, frittiert unbedenklich.|
R|wenn|Sommerrollen|reispapierrollen|Ja, mit gegarten Garnelen oder Tofu, frisch zubereitet.|
R|ja|Tacos / Burritos / Bowls|mexikanisch|Ja, mit durchgegartem Fleisch unbedenklich.|
R|ja|Pommes / Currywurst|imbiss|Ja, unbedenklich.|
R|ja|Schnitzel / Bratkartoffeln|gasthaus|Ja, unbedenklich.|
R|ja|Käsespätzle|spätzle|Ja, heiß unbedenklich.|
R|ja|Quiche|tarte|Ja, durchgebacken unbedenklich.|
R|ja|Paella|paella|Ja, gut durchgegart unbedenklich.|
R|ja|Gazpacho|kalte suppe|Ja, aus gewaschenem Gemüse frisch zubereitet.|
R|wenn|Tapas-Platte|tapas|Gegarte Tapas ja. Jamón, Chorizo und Boquerones lieber weglassen.|toxo,listerien
R|wenn|Bruschetta / Caprese|tomate mozzarella|Bruschetta ja. Caprese selbst gemacht mit abgepacktem Mozzarella ja, im Restaurant liegt der Mozzarella oft offen, dann lieber nachfragen.|listerien
R|nein|Vitello tonnato|kalbfleisch thunfischsoße|Lieber nicht, das Kalbfleisch ist oft rosa und die Soße wird mit Mayonnaise gemacht.|toxo,salmonellen
R|ja|Gans / Braten mit Rotkohl|festessen|Ja, durchgegart unbedenklich.|
R|wenn|Coq au Vin / Schmorgerichte mit Wein|boeuf bourguignon rotweinsoße|Lange geschmort ist der Alkohol größtenteils weg, ein kleiner Rest bleibt. Gelegentlich in Ordnung.|alkohol
R|ja|Kartoffelsalat selbst gemacht|kartoffelsalat|Ja, frisch und gekühlt, innerhalb von 1 bis 2 Tagen essen.|
R|nein|Kartoffelsalat / Nudelsalat aus der Theke|feinkost|Lieber nicht, in Feinkostsalaten können sich Listerien vermehren.|listerien
R|wenn|Salatbar / Buffet|büffet|Warme Speisen heiß ja. Lange stehende kalte Speisen lieber meiden.|listerien
R|wenn|Belegte Brötchen / Sandwiches fertig|tankstelle bäckerei|Frisch belegt ja, lange gekühlte Sandwiches mit Aufschnitt lieber nicht.|listerien
R|ja|Tiefkühlpizza / Fertiggerichte|mikrowelle|Ja, wenn durch und durch heiß erhitzt.|
R|ja|Reste vom Vortag|aufwärmen|Ja, schnell gekühlt und gut durcherhitzt innerhalb von 1 bis 2 Tagen.|
R|ja|Grillen|bbq barbecue|Ja, wenn Fleisch und Würstchen durchgegart sind. Nicht zu schwarz grillen.|
R|ja|Suppen und Eintöpfe|linsensuppe|Ja, heiß unbedenklich.|
R|ja|Labskaus / Frikadellen|norddeutsch|Ja, durchgegart unbedenklich.|
R|ja|Pizza Salami / Schinken|salamipizza schinkenpizza|Ja, mitgebacken ist das in Ordnung.|
R|wenn|Hot Pot / Fondue chinoise / Shabu-Shabu|feuertopf fondue fleisch|Ja, wenn jedes Stück richtig durchgegart ist. Rohes Fleisch nicht mit dem Essbesteck berühren.|toxo,salmonellen
R|wenn|Korean BBQ|koreanisch grillen|Ja, durchgegrillt. Beilagen mit rohem Ei oder rohem Fleisch lieber nicht.|toxo
R|wenn|Bibimbap|koreanisch reis|Ja, wenn das Ei durchgegart ist und kein rohes Rindfleisch dabei ist.|salmonellen,toxo
R|ja|Chili con Carne|chili sin carne|Ja, unbedenklich.|
R|ja|Kaiserschmarrn|schmarrn|Ja, gut durchgebraten.|
R|ja|Germknödel / Dampfnudeln|vanillesoße|Ja, unbedenklich.|
R|ja|Kartoffelpuffer / Reibekuchen|rösti latkes|Ja, unbedenklich.|
R|wenn|Wurstsalat|straßburger wurstsalat|Selbst gemacht aus frisch geöffneter Wurst ja. Fertig von der Theke lieber nicht.|listerien
U|ja|Ketchup / Senf|mostrich|Ja, unbedenklich.|
U|ja|Remoulade / Sauce Tartare (Glas)|remoulade|Ja, industriell hergestellt unbedenklich.|
U|ja|Pesto aus dem Glas|pesto rosso|Ja, unbedenklich.|
U|ja|Sojasauce / Fischsauce / Worcestershire|sojasoße|Ja, in Maßen, sehr salzig.|
U|ja|Sriracha / Tabasco / Sambal|scharfe soße|Ja, unbedenklich.|
U|ja|Essig / Balsamico|essig weißweinessig rotweinessig reisessig himbeeressig|Ja, unbedenklich.|
U|ja|Olivenöl / Rapsöl / Leinöl|öl|Ja, Raps- und Leinöl liefern wertvolle Omega-3-Fette.|
U|ja|Kokosöl / Sesamöl|öl|Ja, unbedenklich.|
U|ja|Margarine|pflanzenfett|Ja, unbedenklich.|
U|ja|Salatdressing (Flasche)|dressing|Ja, unbedenklich.|
U|ja|Béchamel / Käsesoße|mehlschwitze|Ja, gekocht unbedenklich.|
U|ja|Miso|misopaste misosuppe|Ja, unbedenklich, aber salzig.|
U|ja|Apfelessig|apple cider vinegar naturtrüb essigmutter|Ja, in Salat und Soßen unbedenklich, auch naturtrüb. Als „Kur“ pur oder in großen Mengen lieber nicht, die Säure belastet Zähne und Magen und kann Sodbrennen verstärken.|
U|wenn|Mirin / Kochwein / Sake zum Kochen|reiswein kochen|Mitgekocht in kleinen Mengen ja. Viel Alkohol verkocht nicht vollständig.|alkohol
U|ja|Kapern|kapernäpfel|Ja, unbedenklich.|
U|ja|Chutney / Relish|mango chutney|Ja, unbedenklich.|
U|ja|Teriyaki / Hoisin / Austernsoße|asiasoße|Ja, unbedenklich.|
U|ja|Erdnusssoße / Satay|satay|Ja, unbedenklich.|
U|ja|Kokosmilch|coconut milk|Ja, unbedenklich.|
U|ja|Bratensoße / Fond|soße fond|Ja, unbedenklich.|
U|ja|Walnussöl / Kürbiskernöl / Avocadoöl|öl|Ja, unbedenklich.|
U|ja|Hefeextrakt / Vegemite|marmite|Ja, unbedenklich.|
U|wenn|Knoblauch- oder Kräuteröl selbst gemacht|knoblauchöl chiliöl|Nur im Kühlschrank und innerhalb weniger Tage. Bei Zimmertemperatur kann sich der Erreger für Botulismus vermehren.|
P|ja|Folsäure|folat|Ja, 400 µg täglich, am besten schon vor und bis Ende des ersten Drittels.|
P|ja|Jod|jodid|Ja, 100 bis 150 µg täglich werden empfohlen. Bei Schilddrüsenerkrankung vorher fragen.|
P|wenn|Eisen|eisentabletten|Nur wenn ein Mangel festgestellt wurde, nach ärztlicher Empfehlung.|
P|ja|Vitamin D|vitamin d3|Ja, 800 IE (20 µg) täglich werden empfohlen, wenn man selten in der Sonne ist. Höhere Dosen nur nach Rücksprache.|
P|ja|Omega-3 / DHA|fischöl algenöl|Ja, mindestens 200 mg DHA täglich werden empfohlen, besonders wenn ihr nicht regelmäßig fetten Meeresfisch esst.|
P|ja|Magnesium|magnesium|Ja, gegen Wadenkrämpfe nach Rücksprache.|
P|ja|Schwangerschafts-Multivitamin|präparat femibion elevit|Ja, die sind passend dosiert. Nicht mehrere Präparate kombinieren.|
P|nein|Vitamin-A-Präparate (Retinol)|nahrungsergänzung vitamin a|Hochdosiert lieber nicht. Schwangerschaftspräparate sind entsprechend dosiert.|vita
P|wenn|Probiotika|probiotikum|In üblichen Mengen unbedenklich.|
P|nein|Pflanzliche Kapseln (Kurkuma, Ginseng, Johanniskraut)|nahrungsergänzungsmittel kräuter|Lieber nicht ohne Rücksprache, viele Pflanzenextrakte sind kaum untersucht.|pflanze
P|ja|Vitamin B12|b12 vegan|Ja, bei veganer Ernährung sogar wichtig. Mit der Praxis absprechen.|
P|wenn|Calcium|kalzium|Wenn über die Ernährung zu wenig kommt. Mit der Praxis absprechen.|
P|nein|Spirulina / Chlorella / AFA-Algen|algentabletten blaualgen|Lieber nicht, Algenpräparate können Giftstoffe, Schwermetalle oder sehr viel Jod enthalten.|jod
P|nein|CBD-Öl / Hanftee|cbd hanfextrakt|Lieber nicht, die Sicherheit in der Schwangerschaft ist nicht belegt.|pflanze
`;

const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
export const FOODS = DB.trim().split('\n').map(line => {
  const [c, v, n, alt, a, x] = line.split('|');
  return { id: slug(n), c, v, n, alt: alt || '', a, x: x ? x.split(',') : [] };
});
