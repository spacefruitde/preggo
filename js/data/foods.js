// Lebensmittel-Check. v: ja | wenn | nein. a: Antwort in einem Satz. x: Erreger/Thema für „Schon gegessen?“.
// Rangfolge der Quellen: Netzwerk Gesund ins Leben, BfR, dann familienplanung.de. Gegenlesen!
export const RULES = [
  ['Tierisches nur durchgegart', 'Fleisch, Fisch und Eier mindestens 2 Minuten über 70 °C im Kern. Also kein Mett, kein roher Fisch, kein Räucherlachs, nichts mit rohem Ei.'],
  ['Keine Rohmilch', 'Käse aus pasteurisierter Milch ist meist in Ordnung, Rinde abschneiden. Lang gereifter Hartkäse wie Parmesan geht ohne Rinde auch aus Rohmilch.'],
  ['Am Stück statt vorgeschnitten', 'Abgepackte Salate, geschnittene Melone, geriebenen Käse und Aufschnitt lieber frisch selbst schneiden oder erhitzen.'],
  ['Gründlich waschen', 'Obst, Gemüse, Salat und Kräuter, gegen Toxoplasmose. Reste schnell kühlen und gut durcherhitzen.'],
  ['Kein Alkohol, Koffein in Maßen', 'Bis etwa 200 mg Koffein am Tag (rund 2 Tassen Kaffee). Große Raubfische wie Thunfisch oder Schwertfisch nur selten.']
];

export const CATS = ['Käse & Milch', 'Fleisch & Wurst', 'Fisch', 'Eier', 'Obst & Gemüse', 'Getränke', 'Gerichte', 'Süßes & Sonstiges'];

const F = (id, n, c, v, a, x = [], alt = '') => ({ id, n, c, v, a, x: [].concat(x), alt });
export const FOODS = [
  // Käse & Milch
  F('mozzarella', 'Mozzarella', 0, 'ja', 'Ja, abgepackt aus pasteurisierter Milch (fast immer im Supermarkt) ist er unbedenklich. Nach dem Öffnen zügig essen.', [], 'burrata büffelmozzarella'),
  F('burrata', 'Burrata', 0, 'wenn', 'Ja, wenn aus pasteurisierter Milch und frisch geöffnet. Beim Italiener lieber nachfragen.', 'listerien'),
  F('feta', 'Feta / Schafskäse', 0, 'wenn', 'Ja, wenn aus pasteurisierter Milch, das steht auf der Packung. Offen von der Theke lieber erhitzt.', 'listerien', 'hirtenkäse'),
  F('parmesan', 'Parmesan / Grana Padano', 0, 'ja', 'Ja, lang gereifter Hartkäse ist auch aus Rohmilch in Ordnung, die Rinde abschneiden.', [], 'pecorino bergkäse'),
  F('gouda', 'Gouda, Emmentaler, Butterkäse', 0, 'ja', 'Ja, Schnittkäse aus pasteurisierter Milch ist unbedenklich, Rinde abschneiden. Rohmilch-Schnittkäse lieber erhitzen.', [], 'edamer tilsiter schnittkäse käse'),
  F('camembert', 'Camembert / Brie', 0, 'wenn', 'Überbacken oder durcherhitzt ja, roh lieber nicht, auch wegen der Rinde.', 'listerien', 'weichkäse'),
  F('blauschimmel', 'Gorgonzola / Blauschimmelkäse', 0, 'wenn', 'Nur durcherhitzt, zum Beispiel in einer heißen Soße. Roh lieber nicht.', 'listerien', 'roquefort'),
  F('harzer', 'Harzer / Sauermilchkäse', 0, 'nein', 'Lieber nicht, Sauermilch- und Rotschmierkäse können Listerien enthalten, auch aus pasteurisierter Milch.', 'listerien', 'limburger romadur mainzer handkäse'),
  F('frischkaese', 'Frischkäse', 0, 'ja', 'Ja, abgepackter Frischkäse ist aus pasteurisierter Milch und unbedenklich.', [], 'philadelphia'),
  F('mascarpone', 'Mascarpone / Ricotta', 0, 'ja', 'Ja, abgepackt aus pasteurisierter Milch unbedenklich. Achtung bei Tiramisu wegen des rohen Eis.', [], ''),
  F('hüttenkäse', 'Hüttenkäse / Quark', 0, 'ja', 'Ja, unbedenklich und eine gute Eiweißquelle.', [], 'cottage cheese skyr'),
  F('geriebener', 'Geriebener Käse aus der Tüte', 0, 'wenn', 'Ja, wenn er geschmolzen oder überbacken ist. Kalt drübergestreut lieber nicht.', 'listerien', 'reibekäse'),
  F('raclette', 'Raclette', 0, 'ja', 'Ja, der Käse wird ja geschmolzen. Die Rinde dabei mitzuessen ist durcherhitzt in Ordnung.', [], ''),
  F('fondue', 'Käsefondue', 0, 'ja', 'Ja, heiß geschmolzen ist es unbedenklich, solange kein Alkohol mehr drin ist. Viele Rezepte nutzen Weißwein, der nicht ganz verkocht.', 'alkohol', ''),
  F('halloumi', 'Halloumi', 0, 'ja', 'Ja, gegrillt oder gebraten unbedenklich.', [], ''),
  F('rohmilch', 'Rohmilch / Vorzugsmilch', 0, 'nein', 'Lieber nicht, Rohmilch kann Listerien und EHEC enthalten. Abgekocht ist sie in Ordnung.', ['listerien', 'ehec'], 'milch ab hof'),
  F('milch', 'Milch (H-Milch, Frischmilch)', 0, 'ja', 'Ja, pasteurisierte Milch aus dem Supermarkt ist unbedenklich.', [], 'hafermilch'),
  F('joghurt', 'Joghurt', 0, 'ja', 'Ja, unbedenklich, auch Naturjoghurt mit lebenden Kulturen.', [], 'kefir'),
  F('butter', 'Butter', 0, 'ja', 'Ja, unbedenklich.', [], ''),
  F('sahne', 'Sahne / Sprühsahne', 0, 'wenn', 'Ja, aus der Packung. Sprühsahne aus Automaten im Café lieber nicht, weil Leitungen Keime haben können.', 'listerien', ''),
  // Fleisch & Wurst
  F('steak', 'Steak rosa / medium', 1, 'nein', 'Lieber durchgebraten, rosa Fleisch kann Toxoplasmen enthalten.', 'toxo', 'rare roastbeef rinderfilet'),
  F('roastbeef', 'Roastbeef (Aufschnitt)', 1, 'nein', 'Lieber nicht, es ist innen meist rosa. Durchgegart als warmes Gericht ist es in Ordnung.', ['toxo', 'listerien'], ''),
  F('mett', 'Mett / Hackepeter / Tatar', 1, 'nein', 'Lieber nicht, rohes Hackfleisch kann Toxoplasmen, Salmonellen und Listerien enthalten.', ['toxo', 'salmonellen', 'listerien'], 'mettbrötchen'),
  F('carpaccio', 'Carpaccio', 1, 'nein', 'Lieber nicht, es ist rohes Fleisch.', 'toxo', ''),
  F('salami', 'Salami', 1, 'wenn', 'Auf der Pizza durchgebacken ja, kalt aufs Brot lieber nicht, weil Rohwurst nicht erhitzt wird.', ['toxo', 'listerien'], 'chorizo pepperoni rohwurst cervelatwurst'),
  F('rohschinken', 'Rohschinken (Parma, Serrano, Schwarzwälder)', 1, 'wenn', 'Mitgebacken oder gebraten ja, kalt lieber nicht, weil roher Schinken nie erhitzt wurde.', ['toxo', 'listerien'], 'prosciutto speck bacon'),
  F('kochschinken', 'Kochschinken', 1, 'wenn', 'Ja, frisch geöffnet aus der Packung und zügig gegessen. Nicht tagelang offen liegen lassen.', 'listerien', 'schinken putenbrust aufschnitt'),
  F('leber', 'Leber', 1, 'nein', 'Lieber nicht, vor allem im ersten Drittel, weil Leber sehr viel Vitamin A enthält.', 'vita', ''),
  F('leberwurst', 'Leberwurst', 1, 'wenn', 'Nur selten und in kleinen Mengen, wegen des Vitamin A aus der Leber.', 'vita', 'pastete'),
  F('wiener', 'Wiener / Bockwurst', 1, 'ja', 'Ja, heiß gemacht unbedenklich. Kalt aus der Packung lieber erhitzen.', [], 'würstchen frankfurter'),
  F('bratwurst', 'Bratwurst', 1, 'ja', 'Ja, durchgebraten unbedenklich.', [], 'currywurst'),
  F('fleischsalat', 'Fleischsalat / Feinkostsalate', 1, 'nein', 'Lieber nicht aus der Theke oder Packung, Listerien vermehren sich darin auch im Kühlschrank. Selbst gemacht und frisch ist es in Ordnung.', 'listerien', 'eiersalat geflügelsalat'),
  F('haehnchen', 'Hähnchen / Pute', 1, 'ja', 'Ja, durchgegart unbedenklich. Rohes Geflügel nicht neben Salat schneiden.', 'salmonellen', 'chicken'),
  F('burger', 'Burger', 1, 'wenn', 'Ja, wenn das Patty komplett durchgebraten ist. Im Restaurant „well done“ bestellen.', 'toxo', ''),
  F('doener', 'Döner', 1, 'wenn', 'Ja, wenn das Fleisch frisch und heiß vom Spieß kommt. Salat und Soße sind in der Regel in Ordnung.', ['toxo', 'listerien'], 'gyros kebab'),
  F('gans', 'Gans / Ente', 1, 'ja', 'Ja, durchgegart unbedenklich. Entenbrust nicht rosa bestellen.', 'toxo', 'weihnachtsgans'),
  // Fisch
  F('sushi_roh', 'Sushi mit rohem Fisch', 2, 'nein', 'Lieber nicht, roher Fisch kann Listerien und Parasiten enthalten. Sushi mit gegartem Fisch oder vegetarisch geht.', 'listerien', 'sashimi nigiri maki'),
  F('sushi_veg', 'Sushi vegetarisch oder mit gegartem Fisch', 2, 'ja', 'Ja, frisch zubereitet unbedenklich, zum Beispiel mit Avocado, Gurke, Tamago oder gegarter Garnele.', [], 'california roll'),
  F('poke', 'Poke Bowl mit rohem Fisch', 2, 'nein', 'Mit rohem Lachs oder Thunfisch lieber nicht, mit gegartem Fisch, Hähnchen oder Tofu ja.', 'listerien', 'bowl ceviche'),
  F('raeucherlachs', 'Räucherlachs (kalt geräuchert)', 2, 'nein', 'Kalt lieber nicht, er kann Listerien enthalten. In heißen Nudeln oder überbacken durcherhitzt ist er in Ordnung.', 'listerien', 'lachs räucherfisch'),
  F('graved', 'Graved Lachs', 2, 'nein', 'Lieber nicht, er ist nur gebeizt, nicht erhitzt.', 'listerien', ''),
  F('heissgeraeuchert', 'Heißgeräucherter Fisch (Makrele, Forelle)', 2, 'wenn', 'Lieber noch einmal durcherhitzen, auch heißgeräucherter Fisch kann nachträglich Listerien enthalten.', 'listerien', 'bückling stremel'),
  F('lachs_gebraten', 'Lachs gebraten oder gebacken', 2, 'ja', 'Ja, durchgegart sehr empfehlenswert, er liefert wertvolle Omega-3-Fette.', [], 'fisch gegart'),
  F('thunfisch_dose', 'Thunfisch aus der Dose', 2, 'wenn', 'Ja, in Maßen, wegen Quecksilber nicht mehrmals pro Woche.', 'quecksilber', ''),
  F('thunfisch_steak', 'Thunfisch-Steak', 2, 'wenn', 'Nur selten und durchgebraten, große Raubfische enthalten mehr Quecksilber.', ['quecksilber', 'listerien'], ''),
  F('schwertfisch', 'Schwertfisch / Hai / Hecht', 2, 'nein', 'Lieber nicht, diese großen Raubfische sind stärker mit Quecksilber belastet.', 'quecksilber', 'marlin buttermakrele'),
  F('matjes', 'Matjes / Bismarckhering', 2, 'nein', 'Lieber nicht, der Fisch ist nur gesalzen oder mariniert, nicht erhitzt.', 'listerien', 'rollmops hering'),
  F('garnelen', 'Garnelen / Shrimps', 2, 'ja', 'Ja, durchgegart unbedenklich. Kalte Krabben aus der Packung lieber erhitzen.', 'listerien', 'scampi krabben'),
  F('krabbensalat', 'Krabbensalat / Shrimpcocktail', 2, 'nein', 'Lieber nicht als Fertigprodukt, in Feinkostsalaten können sich Listerien vermehren.', 'listerien', ''),
  F('muscheln', 'Muscheln', 2, 'wenn', 'Ja, wenn sie vollständig gegart sind und sich geöffnet haben.', 'listerien', 'miesmuscheln'),
  F('austern', 'Austern', 2, 'nein', 'Lieber nicht, sie werden roh gegessen.', ['listerien', 'noro'], ''),
  F('fischstaebchen', 'Fischstäbchen', 2, 'ja', 'Ja, durchgebraten unbedenklich.', [], ''),
  F('fisch_konserve', 'Hering in Tomatensoße (Konserve)', 2, 'ja', 'Ja, Konserven sind erhitzt und unbedenklich.', [], 'sardinen dose'),
  // Eier
  F('ei_hart', 'Hartgekochtes Ei', 3, 'ja', 'Ja, wenn Eiweiß und Eigelb fest sind, etwa nach 10 Minuten Kochzeit.', [], 'ostern'),
  F('ei_weich', 'Weichgekochtes Ei', 3, 'nein', 'Lieber hart kochen, flüssiges Eigelb kann Salmonellen enthalten.', 'salmonellen', 'frühstücksei wachsweich'),
  F('spiegelei', 'Spiegelei', 3, 'wenn', 'Ja, wenn das Eigelb fest ist, zum Beispiel beidseitig gebraten.', 'salmonellen', ''),
  F('ruehrei', 'Rührei', 3, 'ja', 'Ja, wenn es durchgestockt und nicht mehr glasig ist.', 'salmonellen', 'omelett'),
  F('mayo', 'Mayonnaise', 3, 'wenn', 'Ja aus dem Glas, die ist pasteurisiert. Hausgemachte Mayo lieber nicht.', 'salmonellen', 'remoulade'),
  F('aioli', 'Aioli', 3, 'wenn', 'Ja, wenn industriell hergestellt. Hausgemacht im Restaurant meist mit rohem Ei, dann lieber nicht.', 'salmonellen', 'knoblauchsoße'),
  F('tiramisu', 'Tiramisu', 3, 'wenn', 'Gekauft meist ja, weil pasteurisiertes Ei verwendet wird. Hausgemacht mit rohem Ei lieber nicht.', ['salmonellen', 'alkohol'], ''),
  F('mousse', 'Mousse au Chocolat', 3, 'wenn', 'Gekauft ja, hausgemacht meist mit rohem Ei, dann lieber nicht.', 'salmonellen', ''),
  F('teig', 'Roher Kuchen- oder Keksteig', 3, 'nein', 'Lieber nicht naschen, wegen rohem Ei und rohem Mehl.', ['salmonellen', 'ehec'], 'cookie dough'),
  F('hollandaise', 'Sauce Hollandaise', 3, 'wenn', 'Aus der Packung ja. Frisch aufgeschlagen im Restaurant wird das Eigelb oft nicht heiß genug.', 'salmonellen', 'eggs benedict'),
  F('carbonara', 'Spaghetti Carbonara', 3, 'wenn', 'Ja, wenn die Ei-Soße richtig gestockt ist. Die klassische cremige Variante ist oft nicht durcherhitzt.', 'salmonellen', ''),
  F('caesar', 'Caesar Salad', 3, 'wenn', 'Ja, mit Dressing aus der Flasche. Hausgemachtes Dressing enthält oft rohes Eigelb.', 'salmonellen', ''),
  F('baiser', 'Baiser / Meringue', 3, 'ja', 'Ja, richtig durchgebacken unbedenklich.', [], 'pavlova'),
  // Obst & Gemüse
  F('ingwer', 'Ingwer', 4, 'ja', 'Ja, unbedenklich, waschen oder schälen wie jedes Gemüse. Ingwertee kann bei Übelkeit helfen. Hochdosierte Kapseln oder Shots vorher besprechen.', [], 'ingwershot'),
  F('ananas', 'Ananas', 4, 'ja', 'Ja, in normalen Mengen unbedenklich. Dass sie Wehen auslöst, ist ein Mythos.', [], ''),
  F('papaya', 'Papaya', 4, 'ja', 'Ja, reife Papaya ist unbedenklich.', [], ''),
  F('melone_geschnitten', 'Melone, vorgeschnitten', 4, 'wenn', 'Lieber eine ganze Melone kaufen und selbst schneiden, vorgeschnittene kann Listerien enthalten.', 'listerien', 'wassermelone honigmelone obstsalat'),
  F('beeren_tk', 'Tiefkühlbeeren', 4, 'wenn', 'Ja, wenn sie erhitzt sind, zum Beispiel kurz aufgekocht. Roh im Smoothie lieber nicht.', 'noro', 'himbeeren tiefkühl smoothie'),
  F('sprossen', 'Sprossen / Keimlinge', 4, 'wenn', 'Nur gut erhitzt, roh können sie Keime wie EHEC und Listerien enthalten.', ['ehec', 'listerien'], 'kresse alfalfa'),
  F('salat_tuete', 'Salat aus der Tüte', 4, 'wenn', 'Lieber Salat am Stück kaufen und selbst waschen, abgepackter Salat kann Listerien enthalten.', 'listerien', 'pflücksalat rucola'),
  F('salat', 'Blattsalat und Rohkost', 4, 'ja', 'Ja, gründlich gewaschen unbedenklich und sehr gut.', 'toxo', 'gurke tomate'),
  F('kraeuter', 'Frische Kräuter', 4, 'ja', 'Ja, gründlich gewaschen. Tiefkühlkräuter lieber mitkochen.', 'toxo', 'petersilie basilikum'),
  F('avocado', 'Avocado', 4, 'ja', 'Ja, unbedenklich und reich an guten Fetten.', [], 'guacamole'),
  F('pilze', 'Pilze', 4, 'ja', 'Ja, gegart unbedenklich. Wildpilze selten, wegen möglicher Schadstoffe.', [], 'champignons'),
  F('nuesse', 'Nüsse und Erdnüsse', 4, 'ja', 'Ja, unbedenklich. Wegen Allergien beim Baby muss man sie nicht meiden.', [], 'erdnussbutter mandeln'),
  F('grapefruit', 'Grapefruit', 4, 'ja', 'Ja, nur bei manchen Medikamenten nicht, das steht dann im Beipackzettel.', [], ''),
  F('tk_gemuese', 'Tiefkühlgemüse', 4, 'ja', 'Ja, gekocht unbedenklich. Nicht roh essen.', 'listerien', 'erbsen mais'),
  F('fruechte_getrocknet', 'Trockenobst', 4, 'ja', 'Ja, gut gegen Verstopfung, nur zuckerreich.', [], 'datteln feigen'),
  // Getränke
  F('kaffee', 'Kaffee', 5, 'wenn', 'Ja, bis etwa 200 mg Koffein am Tag, das sind rund 2 Tassen Filterkaffee.', 'koffein', 'cappuccino latte'),
  F('espresso', 'Espresso', 5, 'wenn', 'Ja, ein Espresso hat etwa 60 bis 80 mg Koffein, also gut 2 bis 3 am Tag.', 'koffein', ''),
  F('cola', 'Cola', 5, 'wenn', 'Ja, in Maßen. Ein großes Glas hat etwa 50 mg Koffein und viel Zucker.', 'koffein', ''),
  F('energy', 'Energy Drinks', 5, 'nein', 'Lieber nicht, viel Koffein und weitere Zusätze.', 'koffein', 'red bull'),
  F('tee_schwarz', 'Schwarzer und grüner Tee', 5, 'wenn', 'Ja, in Maßen, er zählt zum Koffein dazu (etwa 30 bis 50 mg pro Tasse).', 'koffein', 'matcha chai'),
  F('kraeutertee', 'Kräutertee', 5, 'wenn', 'Ja, die Sorten abwechseln. Große Mengen einer einzigen Sorte, etwa Fenchel oder Salbei, lieber nicht.', [], 'kamille fencheltee salbeitee'),
  F('pfefferminz', 'Pfefferminztee', 5, 'ja', 'Ja, im Wechsel mit anderen Sorten unbedenklich. Kann aber Sodbrennen verstärken.', [], ''),
  F('himbeerblatt', 'Himbeerblättertee', 5, 'wenn', 'Erst ab etwa SSW 36 und nach Rücksprache mit der Hebamme.', [], ''),
  F('alkohol', 'Alkohol (Wein, Bier, Sekt)', 5, 'nein', 'Lieber nicht, in der Schwangerschaft gibt es keine sichere Menge.', 'alkohol', 'wein bier sekt cocktail glühwein'),
  F('alkfrei', 'Alkoholfreies Bier / Sekt', 5, 'wenn', 'Ja mit „0,0 %“. „Alkoholfrei“ darf bis 0,5 % enthalten, dann lieber nicht.', 'alkohol', ''),
  F('kombucha', 'Kombucha', 5, 'nein', 'Lieber nicht, oft unpasteurisiert und mit etwas Alkohol.', 'alkohol', 'kefir wasser'),
  F('saft_frisch', 'Frisch gepresster Saft', 5, 'wenn', 'Ja, selbst gepresst aus gewaschenem Obst. Frisch gepresst aus dem Laden ist nicht pasteurisiert, lieber nicht.', 'listerien', 'orangensaft smoothie'),
  F('wasser', 'Leitungswasser', 5, 'ja', 'Ja, in Deutschland sehr gut kontrolliert. Nur bei alten Bleileitungen im Haus nachfragen.', [], 'mineralwasser'),
  F('kakao', 'Kakao / heiße Schokolade', 5, 'ja', 'Ja, enthält nur wenig Koffein.', [], ''),
  F('kinderpunsch', 'Kinderpunsch', 5, 'ja', 'Ja, alkoholfrei und heiß, perfekt für den Weihnachtsmarkt.', [], 'weihnachtsmarkt'),
  // Gerichte
  F('pizza', 'Pizza', 6, 'ja', 'Ja, durchgebacken ist fast alles darauf in Ordnung, auch Salami und Schinken.', [], 'flammkuchen'),
  F('lasagne', 'Lasagne / Aufläufe', 6, 'ja', 'Ja, heiß durchgebacken unbedenklich.', [], 'gratin'),
  F('pasta_pesto', 'Pasta mit Pesto', 6, 'ja', 'Ja, Parmesan und Pecorino im Pesto sind Hartkäse.', [], ''),
  F('hummus', 'Hummus', 6, 'ja', 'Ja, gekühlt und nach dem Öffnen zügig aufbrauchen.', [], 'falafel'),
  F('tzatziki', 'Tzatziki', 6, 'ja', 'Ja, mit Joghurt aus dem Supermarkt unbedenklich.', [], ''),
  F('ramen', 'Ramen', 6, 'wenn', 'Ja, nur das typische weiche Ei lieber weglassen oder hart bestellen.', 'salmonellen', 'pho'),
  F('pommes', 'Pommes', 6, 'ja', 'Ja, unbedenklich.', [], ''),
  F('kartoffelsalat', 'Kartoffelsalat', 6, 'wenn', 'Frisch selbst gemacht ja. Aus der Theke oder Packung lieber nicht.', 'listerien', 'nudelsalat'),
  F('eis', 'Eis aus der Eisdiele', 6, 'wenn', 'Ja aus einer gut geführten Eisdiele oder abgepackt. Softeis aus der Maschine lieber nicht.', ['listerien', 'salmonellen'], 'softeis gelato'),
  F('plaetzchen', 'Weihnachtsplätzchen', 7, 'ja', 'Ja, durchgebacken unbedenklich, nur nicht vom rohen Teig naschen.', [], 'kekse lebkuchen stollen'),
  F('rumkugeln', 'Rumkugeln / Pralinen mit Alkohol', 7, 'nein', 'Lieber nicht, da ist oft unverkochter Alkohol drin.', 'alkohol', 'schnapspralinen'),
  F('lakritz', 'Lakritz', 7, 'wenn', 'In kleinen Mengen ja. Große Mengen Lakritz lieber nicht, wegen des Süßholz-Inhaltsstoffs Glycyrrhizin.', [], 'salmiak'),
  F('schokolade', 'Schokolade', 7, 'ja', 'Ja, unbedenklich. Zartbitter enthält etwas Koffein.', [], ''),
  F('honig', 'Honig', 7, 'ja', 'Ja, für Erwachsene unbedenklich. Erst Babys unter einem Jahr dürfen keinen Honig.', [], ''),
  F('suessstoff', 'Süßstoff', 7, 'ja', 'Ja, in üblichen Mengen unbedenklich.', [], 'zero light'),
  F('chia', 'Chia- und Leinsamen', 7, 'ja', 'Ja, mit viel Flüssigkeit, gut gegen Verstopfung.', [], ''),
  F('vitamin_a', 'Vitamin-A-Präparate (Retinol)', 7, 'nein', 'Hochdosiert lieber nicht. Schwangerschaftspräparate sind entsprechend dosiert.', 'vita', 'nahrungsergänzung'),
  F('mohn', 'Mohn', 7, 'ja', 'Ja, in Gebäck in üblichen Mengen unbedenklich.', [], 'mohnkuchen')
];

// „Schon gegessen, was nun?“ Immer gleicher Aufbau: Einordnen, Was jetzt tun, Worauf achten, Wann anrufen, Beruhigung.
export const EATEN = {
  listerien: {
    t: 'Listerien',
    steps: [
      'Einordnen: Listerien sind in Lebensmitteln nicht selten, eine Erkrankung aber schon. In ganz Deutschland werden pro Jahr rund 700 bis 800 Fälle gemeldet, über alle Altersgruppen.',
      'Was jetzt tun: Nichts außer weiterleben. Ohne Beschwerden braucht es keinen Test.',
      'Worauf achten: Fieber oder grippeähnliche Beschwerden wie Muskelschmerzen und Erschöpfung, manchmal Durchfall. Das kann Tage bis einige Wochen nach dem Essen auftreten.',
      'Wann anrufen: Bei Fieber in den nächsten Wochen die Praxis anrufen und das Essen erwähnen. Listeriose lässt sich mit Antibiotika gut behandeln.',
      'Wenn es euch beruhigt: Beim nächsten Vorsorgetermin kurz ansprechen.'
    ],
    faq: [
      ['Ich hatte schon grippeähnliche Beschwerden, als ich es gegessen habe.', 'Beschwerden, die schon vorher da waren, können nicht von diesem Essen kommen, denn eine Infektion braucht Tage bis Wochen. Fieber in der Schwangerschaft ist aber immer einen kurzen Anruf wert.'],
      ['Soll ich mich vorsorglich testen lassen?', 'Nein. Ohne Beschwerden gibt es keinen sinnvollen Test. Bei Fieber kann die Praxis Blut abnehmen.'],
      ['Wie lange muss ich aufpassen?', 'Die meisten Erkrankungen zeigen sich innerhalb von einigen Wochen, selten auch später. Ihr müsst nicht wachsam leben: Wenn Fieber kommt, anrufen und das Essen erwähnen. Das reicht.']
    ]
  },
  toxo: {
    t: 'Toxoplasmose',
    steps: [
      'Einordnen: Ein Teil der Frauen hatte Toxoplasmose schon einmal unbemerkt und ist dann geschützt. Eine Ansteckung durch eine einzelne Mahlzeit ist möglich, aber nicht wahrscheinlich.',
      'Was jetzt tun: Nichts Besonderes. Ab jetzt einfach durchgegart essen und Gemüse gut waschen.',
      'Worauf achten: Eine Infektion verläuft meist ohne oder mit leichten grippeähnlichen Beschwerden, manchmal mit geschwollenen Lymphknoten.',
      'Wann anrufen: Bei Fieber oder geschwollenen Lymphknoten in den nächsten Wochen die Praxis anrufen.',
      'Wenn es euch beruhigt: Fragt bei der Vorsorge nach einem Toxoplasmose-Test. Bei Verdacht zahlt die Kasse, als reine Vorsorge ist er meist eine Selbstzahlerleistung.'
    ],
    faq: [
      ['Kann ich schon immun sein?', 'Ja, das ist gar nicht selten. Ein Bluttest zeigt, ob du die Infektion schon hattest. Dann musst du dir um rohes Fleisch keine Toxoplasmose-Sorgen mehr machen, um andere Keime schon.'],
      ['Und unsere Katze?', 'Katzen können Toxoplasmen über den Kot ausscheiden. Das Katzenklo am besten jemand anderes reinigen lassen, täglich. Streicheln ist kein Problem.'],
      ['Ich habe Gartenarbeit ohne Handschuhe gemacht.', 'Hände waschen, fertig. Beim nächsten Mal Handschuhe tragen. Einmal ist kein Grund zur Sorge.']
    ]
  },
  salmonellen: {
    t: 'Salmonellen',
    steps: [
      'Einordnen: Die meisten Eier sind salmonellenfrei, und die Legehennen werden in Deutschland geimpft. Ein einzelnes weiches Ei ist selten ein Problem.',
      'Was jetzt tun: Nichts.',
      'Worauf achten: Wenn überhaupt, kommen Durchfall, Bauchkrämpfe, Übelkeit und Fieber innerhalb von etwa 6 bis 72 Stunden.',
      'Wann anrufen: Bei hohem Fieber, Blut im Stuhl, wenn du nichts trinken kannst, wenn es länger als 2 Tage dauert oder wenn der Bauch regelmäßig hart wird.',
      'Wenn es dich erwischt: Viel trinken ist das Wichtigste. Das Baby ist durch Salmonellen meist nicht direkt betroffen.'
    ],
    faq: [
      ['Ich habe jetzt Durchfall, was soll ich tun?', 'Viel trinken, gern Tee, Brühe oder Elektrolytlösung aus der Apotheke. Wenn du nichts bei dir behältst, Fieber hast oder es nach 2 Tagen nicht besser wird, die Praxis anrufen.'],
      ['Darf ich etwas gegen Durchfall nehmen?', 'Nicht ohne Rücksprache. Frag in der Praxis oder Apotheke, was in der Schwangerschaft geht.']
    ]
  },
  alkohol: {
    t: 'Alkohol',
    steps: [
      'Einordnen: Ein Glas, bevor man von der Schwangerschaft wusste, passiert sehr vielen. Ein einmaliges, kleines Glas führt nach allem, was man weiß, sehr selten zu Schäden.',
      'Was jetzt tun: Ab jetzt verzichten. Mehr ist nicht nötig.',
      'Gut zu wissen: In den ersten zwei Wochen nach der Befruchtung gilt das Alles-oder-nichts-Prinzip. Entweder hat etwas gar keine Auswirkung, oder die Schwangerschaft hätte sich nicht fortgesetzt.',
      'Wann anrufen: Nicht nötig. Wenn es öfter oder mehr war, sprich es beim nächsten Termin offen an. Es gibt dafür keine Vorwürfe, nur Unterstützung.',
      'Wenn es euch beruhigt: Beim nächsten Vorsorgetermin kurz ansprechen.'
    ],
    faq: [
      ['Ich habe auf einer Feier mehr getrunken, bevor ich es wusste.', 'Auch das passiert vielen. Sprich es bei der Vorsorge offen an, die Praxis kann einordnen, ob etwas zu beachten ist. Meist ist die Antwort: weitermachen wie bisher, ab jetzt ohne Alkohol.'],
      ['Ist Alkohol in Soßen problematisch?', 'Wenn lange gekocht, verdampft viel, aber nicht alles. Kleine Mengen in einer lange geschmorten Soße sind kein Grund zur Sorge, lieber trotzdem ohne kochen.']
    ]
  },
  quecksilber: {
    t: 'Quecksilber',
    steps: [
      'Einordnen: Quecksilber ist nur bei regelmäßigem Verzehr über längere Zeit ein Thema. Eine einzelne Mahlzeit ist kein Problem.',
      'Was jetzt tun: Nichts. Ab jetzt große Raubfische nur selten.',
      'Gut zu wissen: Fisch bleibt gesund. Lachs, Hering, Forelle oder Seelachs durchgegart 1 bis 2 Mal pro Woche sind empfohlen.',
      'Wann anrufen: Nicht nötig.'
    ],
    faq: []
  },
  vita: {
    t: 'Vitamin A',
    steps: [
      'Einordnen: Ein Problem ist nur dauerhaft sehr hohe Zufuhr, vor allem im ersten Drittel. Eine einzelne Portion Leber ist kein Grund zur Sorge.',
      'Was jetzt tun: Nichts. Ab jetzt Leber meiden und keine hochdosierten Vitamin-A-Präparate nehmen.',
      'Gut zu wissen: Beta-Carotin aus Karotten und Gemüse ist unbedenklich, der Körper bildet daraus nur so viel Vitamin A, wie er braucht.',
      'Wann anrufen: Nicht nötig. Bei regelmäßigem Verzehr beim nächsten Termin ansprechen.'
    ],
    faq: []
  },
  koffein: {
    t: 'Koffein',
    steps: [
      'Einordnen: Ein Tag mit mehr Kaffee ist kein Problem. Die 200 mg sind eine Vorsorge-Grenze für jeden Tag.',
      'Was jetzt tun: Nichts. Morgen einfach wieder im Rahmen bleiben.',
      'Gut zu wissen: Koffein steckt auch in Tee, Cola, Mate und Zartbitterschokolade.',
      'Wann anrufen: Nicht nötig.'
    ],
    faq: []
  },
  noro: {
    t: 'Noroviren',
    steps: [
      'Einordnen: Tiefkühlbeeren sind meist einwandfrei, nur selten wurden Noroviren gefunden.',
      'Was jetzt tun: Nichts.',
      'Worauf achten: Wenn überhaupt, kommen Erbrechen und Durchfall innerhalb von 1 bis 2 Tagen.',
      'Wann anrufen: Wenn du nichts trinken kannst, Fieber hast oder es länger als 2 Tage dauert.',
      'Wenn es dich erwischt: Viel trinken. Das Baby ist durch Noroviren nicht direkt gefährdet.'
    ],
    faq: []
  },
  ehec: {
    t: 'EHEC',
    steps: [
      'Einordnen: EHEC-Infektionen sind selten. Eine einzelne Portion führt sehr wahrscheinlich zu nichts.',
      'Was jetzt tun: Nichts.',
      'Worauf achten: Durchfall, vor allem blutiger Durchfall, meist 2 bis 10 Tage nach dem Essen.',
      'Wann anrufen: Bei blutigem Durchfall sofort die Praxis anrufen, sonst wenn es länger als 2 Tage dauert.'
    ],
    faq: []
  }
};

export const FOOD_SOURCES = [
  ['Netzwerk Gesund ins Leben: Ernährung in der Schwangerschaft', 'https://www.gesund-ins-leben.de/fuer-familien/schwangerschaft/'],
  ['BfR: Sicher verpflegt, besonders empfindliche Personengruppen', 'https://www.bfr.bund.de/'],
  ['familienplanung.de: Ernährung', 'https://www.familienplanung.de/schwangerschaft/']
];
