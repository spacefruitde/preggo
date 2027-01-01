// Lebensmittel-Check. v: ja | wenn | nein. a: Antwort in einem Satz. x: Erreger/Thema für „Schon gegessen?“.
// Rangfolge der Quellen: Netzwerk Gesund ins Leben, BfR, dann familienplanung.de. Gegenlesen!
export const RULES = [
  ['Tierisches nur durchgegart', 'Fleisch, Fisch und Eier mindestens 2 Minuten über 70 °C im Kern. Also kein Mett, kein roher Fisch, kein Räucherlachs, nichts mit rohem Ei.'],
  ['Keine Rohmilch', 'Käse aus pasteurisierter Milch ist meist in Ordnung, Rinde abschneiden. Hartkäse, der mindestens 6 Monate gereift ist, wie Parmesan, geht ohne Rinde auch aus Rohmilch.'],
  ['Am Stück statt vorgeschnitten', 'Abgepackte Salate, geschnittene Melone, geriebenen Käse und Aufschnitt lieber frisch selbst schneiden oder erhitzen.'],
  ['Gründlich waschen', 'Obst, Gemüse, Salat und Kräuter, gegen Toxoplasmose. Reste schnell kühlen und gut durcherhitzen.'],
  ['Kein Alkohol, Koffein in Maßen', 'Bis etwa 200 mg Koffein am Tag (rund 2 Tassen Kaffee). Große Raubfische wie Thunfisch oder Schwertfisch nur selten.']
];

export { CATS, FOODS } from './foods-db.js';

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
  chinin: {
    t: 'Chinin',
    steps: [
      'Einordnen: Ein Glas Tonic Water oder Bitter Lemon ist kein Grund zur Sorge. Die Empfehlung, darauf zu verzichten, ist eine Vorsichtsmaßnahme.',
      'Was jetzt tun: Nichts. Ab jetzt einfach auf andere Getränke ausweichen.',
      'Wann anrufen: Nicht nötig.'
    ],
    faq: []
  },
  pflanze: {
    t: 'Pflanzliche Wirkstoffe',
    steps: [
      'Einordnen: Bei Kräutern und Gewürzen geht es um größere Mengen über längere Zeit, zum Beispiel täglich mehrere Tassen oder Kapseln. Eine Tasse oder eine kräftig gewürzte Mahlzeit ist kein Problem.',
      'Was jetzt tun: Nichts. Ab jetzt die Sorten abwechseln oder auf Unbedenkliches ausweichen.',
      'Worauf achten: Nur wenn du es regelmäßig und in großen Mengen genommen hast: beim nächsten Termin erwähnen.',
      'Wann anrufen: Bei Blutungen oder regelmäßigem Ziehen im Unterleib, wie immer.'
    ],
    faq: [['Ich habe wochenlang täglich diesen Tee getrunken.', 'Sprich es beim nächsten Termin an und wechsle ab jetzt die Sorte. Meist ist auch das unproblematisch, die Praxis kann es aber besser einordnen.']]
  },
  jod: {
    t: 'Jod aus Algen',
    steps: [
      'Einordnen: Getrocknete Algen können extrem viel Jod enthalten. Eine einzelne Portion Algensalat ist aber kein Grund zur Sorge.',
      'Was jetzt tun: Nichts. Algen nur selten essen, Nori im Sushi ist in Ordnung.',
      'Wann anrufen: Nicht nötig. Bei bekannter Schilddrüsenerkrankung beim nächsten Termin erwähnen.'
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
  ['Netzwerk Gesund ins Leben: Ernährung in der Schwangerschaft', 'https://www.gesund-ins-leben.de/fuer-familien/fit-durch-die-schwangerschaft/'],
  ['BfR: Sicher verpflegt, besonders empfindliche Personengruppen (2024)', 'https://www.bfr.bund.de/cm/350/sicher-verpflegt-besonders-empfindliche-personengruppen-in-gemeinschaftseinrichtungen.pdf'],
  ['BfR: Schutz vor Listerien, Verbrauchertipps', 'https://www.bfr.bund.de/cm/350/verbrauchertipps-schutz-vor-lebensmittelinfektionen-mit-listerien.pdf'],
  ['familienplanung.de: Ernährung', 'https://www.familienplanung.de/schwangerschaft/']
];
