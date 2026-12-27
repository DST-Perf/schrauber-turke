import type { ExplainerTopic } from './explainers';

export const EXPLAINERS_BATCH_100: ExplainerTopic[] = [
  // ========== FAHRWERK-TEILE (8) ==========
  {
    id: 'wishbone-control-arm',
    tabLabel: 'Querlenker einzeln',
    group: 'Fahrwerk-Teile',
    kind: 'cutaway',
    isNew: true,
    category: 'Fahrwerk · Radführung',
    engine: 'Alle Pkw (Vorder- & Hinterachse)',
    title: 'Querlenker einfach erklärt: Aufbau, Gummilager & Traggelenk',
    intro:
      'Der Querlenker verbindet dein Rad beweglich mit der Karosserie bzw. dem Achsträger. Er hält das Rad bei jedem Schlagloch, in jeder Kurve und beim starken Bremsen exakt in der Spur — schlagen seine Lager aus, merkst du das sofort beim Fahren.',
    image: '/src/assets/images/diag_wishbone_arm_1798341071903.jpg',
    imageAlt:
      '3D-Schnittdarstellung eines geschmiedeten Aluminium-Querlenkers mit aufgeschnittenen Gummilagern und rotem Innenkern sowie offenem Kugelgelenk-Traggelenk',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Querlenker-Körper (Alu / Stahl)',
        x: 50,
        y: 52,
        role: 'Überträgt Brems-, Seitenführungs- und Beschleunigungskräfte stabil zwischen Rad und Fahrzeugrahmen.',
        symptom: 'Nach Bordsteinkontakt oder tiefem Schlagloch kann der Arm minimal verbiegen — das Lenkrad steht danach schief.',
        checkTip: 'Nach jedem harten Rempler gegen einen Bordstein unbedingt Achsgeometrie & Querlenker prüfen lassen.',
      },
      {
        number: '2',
        label: 'Vorderes Gummilager (Hydro)',
        x: 18,
        y: 43,
        role: 'Dämpft feine Fahrbahnstöße und Vibrationen (bei vielen Mercedes-Achsen sogar flüssigkeitsgefülltes Hydrolager).',
        symptom: 'Rissiges Gummi oder ausgelaufenes Lageröl: dumpfes Poltern, Zittern im Lenkrad beim leichten Bremsen!',
        checkTip: 'Typisch bei Mercedes-Vorderachsen: Einzeln oder paarweise prüfen, da beide Seiten ähnlich belastet werden.',
      },
      {
        number: '3',
        label: 'Hinteres Lager (Querführung)',
        x: 53,
        y: 21,
        role: 'Sorgt dafür, dass das Rad unter Last nicht nach hinten oder zur Seite „auswandert“.',
        symptom: 'Schwammiges Fahrverhalten auf der Autobahn, stärkeres Nachlaufen in Spurrillen und ungleichmäßiger Reifenabrieb.',
        checkTip: 'Mit Montierhebel vorsichtig auf Spiel prüfen — immer in Normallage (nicht ausgefedert) festziehen!',
      },
      {
        number: '4',
        label: 'Traggelenk (Kugelgelenk)',
        x: 79,
        y: 68,
        role: 'Erlaubt dem Rad gleichzeitig das Lenken und das Ein- und Ausfedern — ein hochbelastetes Sicherheitsbauteil.',
        symptom: 'Helles Knacken oder Poltern bei Bodenwellen; bei starkem Spiel besteht akutes Abrissrisiko und sofortiges HU-Durchfallen!',
        checkTip: 'Staubmanschette auf Risse prüfen — eingedrungenes Wasser und Salz killen die Kugel im Zeitraffer.',
      },
    ],
    takeaway:
      'Poltern bei Bodenwellen + schwammiges Lenken = Querlenkerlager & Traggelenk prüfen lassen. Verschraubungen IMMER erst in Fahrhöhe (Normallage) anziehen!',
  },
  {
    id: 'sway-bar-links',
    tabLabel: 'Stabi & Koppelstange',
    group: 'Fahrwerk-Teile',
    kind: 'cutaway',
    isNew: true,
    category: 'Fahrwerk · Wankstabilität',
    engine: 'Alle Pkw (Vorder- & Hinterachse)',
    title: 'Stabilisator & Koppelstange: Warum es beim Einfedern „klockt“',
    intro:
      'Der Stabilisator (kurz „Stabi“) verbindet linkes und rechtes Rad wie eine starke Drehstabfeder. In der Kurve reduziert er die Seitenneigung — und eine ausgeschlagene Koppelstange ist eine der häufigsten Ursachen für nerviges Klappern!',
    image: '/src/assets/images/diag_sway_bar_link_1798341072270.jpg',
    imageAlt:
      '3D-Darstellung eines Querstabilisators mit rot markierten D-Gummilagern und senkrechter Koppelstange zum Federbein',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Stabilisatorstange (Torsion)',
        x: 42,
        y: 56,
        role: 'Verdreht sich in Kurven in sich selbst und stemmt sich gegen das starke Eintauchen der äußeren Fahrzeugseite.',
        symptom: 'Bei gleichem Einfedern beider Räder (Speed-Bump) arbeitet er kaum — bei einseitigen Schlaglöchern voll!',
        checkTip: 'Einseitiges Klappern auf Kopfsteinpflaster zeigt fast immer in Richtung Stabi/Koppelstange.',
      },
      {
        number: '2',
        label: 'Stabi-Gummilager (D-Buchse)',
        x: 24,
        y: 48,
        role: 'Lagert den Stabilisator drehbar am Fahrschemel/Rahmen und isoliert Geräusche von der Karosserie.',
        symptom: 'Ausgehärtetes oder trockenes Gummi erzeugt dumpfes Knarren/Poltern im Fußraum oder Quietschen bei Kälte.',
        checkTip: 'Manche Stabilisatoren haben einvulkanisierte Lager — dann wird nicht nur das Gummi einzeln getauscht.',
      },
      {
        number: '3',
        label: 'Koppelstange (Pendelstütze)',
        x: 76,
        y: 52,
        role: 'Verbindet den Stabilisator über zwei kleine Kugelgelenke beweglich mit dem Federbein oder Querlenker.',
        symptom: 'Helles, trockenes „Klock-Klock“ bei kleinen Bodenwellen, Querfugen oder beim langsamen Rollen über Bordsteine.',
        checkTip: 'Oft günstig und schnell gewechselt — zum Testen Fahrzeug abwechselnd links/rechts einfedern (zu zweit!).',
      },
      {
        number: '4',
        label: 'Federbein-Anbindung oben',
        x: 81,
        y: 32,
        role: 'Hier leitet die Koppelstange die Kraft direkt in die Radaufhängung ein — der Gegenhalter beim Lösen sitzt oft im Bolzen.',
        symptom: 'Festgerostetes Gewinde macht den Ausbau knifflig; lose Mutter führt sofort wieder zu Poltergeräuschen.',
        checkTip: 'Koppelstangen am besten immer paarweise (links + rechts) ersetzen, dann ist dauerhaft Ruhe.',
      },
    ],
    takeaway:
      'Klockt es vorne hell auf jeder Querfuge, besonders einseitig? Zu allererst Koppelstangen und Stabi-Lager prüfen — meist die günstigste Lösung.',
  },
  {
    id: 'tie-rod-alignment',
    tabLabel: 'Spurstange & Spur',
    group: 'Fahrwerk-Teile',
    kind: 'cutaway',
    isNew: true,
    category: 'Fahrwerk · Lenkung & Geometrie',
    engine: 'Alle Pkw (Lenkgetriebe bis Rad)',
    title: 'Spurstange, Axialgelenk & Achsvermessung einfach erklärt',
    intro:
      'Jeder Millimeter, den du am Lenkrad drehst, geht über das Lenkgetriebe und die Spurstangen direkt an die Vorderräder. Hat hier etwas Spiel oder stimmt die Spur nicht, radieren sich teure Reifen in wenigen tausend Kilometern schief ab.',
    image: '/src/assets/images/diag_tie_rod_alignment_1798341073603.jpg',
    imageAlt:
      '3D-Schnittgrafik einer Spurstange mit offenem Axialgelenk unter der Manschette, roter Kontermutter, äußerem Spurstangenkopf und Achsschenkel',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Axialgelenk unter Manschette',
        x: 27,
        y: 36,
        role: 'Das innere Kugelgelenk am Lenkgetriebe — erlaubt der Spurstange das Auf- und Abwandern beim Einfedern.',
        symptom: 'Leichtes Spiel am Rad beim Rütteln auf „9 und 3 Uhr“ oder dezentes Klackern bei schnellem Lenkwackeln.',
        checkTip: 'Lenkmanschette auf Risse oder Fettspuren prüfen — ist sie undicht, rostet die Zahnstange innen.',
      },
      {
        number: '2',
        label: 'Spurstange & Kontermutter',
        x: 45,
        y: 49,
        role: 'Über dieses Gewinde wird bei der Achsvermessung exakt die Vorspur/Nachspur beider Vorderräder eingestellt.',
        symptom: 'Festgegammelte Kontermutter verhindert eine saubere Spureinstellung nach Fahrwerksreparaturen.',
        checkTip: 'Vor dem Verstellen gut reinigen & mit Rostlöser arbeiten — niemals die Einstellung nach „Augenmaß“ belassen!',
      },
      {
        number: '3',
        label: 'Spurstangenkopf (außen)',
        x: 62,
        y: 66,
        role: 'Verbindet die Spurstange schwenkbar mit dem Achsschenkel und steht direkt im Spritzwasser-Bereich.',
        symptom: 'Indirektes, schwammiges Lenken, Lenkrad-Zittern oder schief ablaufende Reifen-Innen-/Außenkanten.',
        checkTip: 'Nach dem Wechsel von Spurstangenkopf, Axialgelenk oder Querlenker IMMER eine Achsvermessung machen lassen.',
      },
      {
        number: '4',
        label: 'Achsschenkel & Radnabe',
        x: 75,
        y: 46,
        role: 'Hier laufen Radlager, Bremse, Federbein und Spurstange zusammen — das stabile Herzstück deiner Radführung.',
        symptom: 'Verzieht das Auto nach einem Unfall/Bordstein zur Seite, auch wenn der Reifendruck stimmt.',
        checkTip: 'Vor jeder Achsvermessung zuerst Luftdruck, Profiltiefe und Spielfreiheit aller Gelenke sicherstellen.',
      },
    ],
    takeaway:
      'Merke: Jedes Spiel an Spurstange oder Axialgelenk sofort beheben — und nach jedem Eingriff immer sauber vermessen lassen!',
  },
  {
    id: 'brake-disc-pad',
    tabLabel: 'Bremsscheibe & Belag',
    group: 'Fahrwerk-Teile',
    kind: 'cutaway',
    isNew: true,
    category: 'Bremse · Verschleiß verstehen',
    engine: 'Alle Pkw (Scheibenbremse)',
    title: 'Bremsscheibe, Belag & Sattel: Wie du Verschleiß sicher erkennst',
    intro:
      'Deine Bremse wandelt in Sekunden hunderte PS Bewegungsenergie in pure Hitze um. Wer versteht, wie Scheibe, Belag, Kolben und Verschleißkontakt zusammenspielen, erkennt Probleme Monate vor dem ersten Metall-auf-Metall-Kratzen.',
    image: '/src/assets/images/diag_brake_assembly_1798341073599.jpg',
    imageAlt:
      '3D-Schnittdarstellung einer innenbelüfteten Bremsscheibe mit aufgeschnittenem Doppelkolben-Bremssattel, Bremsbelägen und rotem Verschleißkontakt-Kabel',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Bremsscheibe (innenbelüftet)',
        x: 41,
        y: 40,
        role: 'Die Luftkanäle im Inneren leiten extreme Bremshitze ab. Jede Scheibe hat ein exaktes Mindestmaß (steht oft auf dem Topf).',
        symptom: 'Tiefe Riefen, starker Rostrand, deutliche Kante außen oder Rubbeln/Flattern im Lenkrad beim Bremsen.',
        checkTip: 'Die innere Scheibenseite nicht vergessen! Dort gammeln Bremsscheiben oft deutlich schneller als außen.',
      },
      {
        number: '2',
        label: 'Bremssattel & Kolben',
        x: 65,
        y: 50,
        role: 'Hydraulischer Bremsdruck presst die Kolben nach außen und drückt die Beläge beidseitig fest an die Scheibe.',
        symptom: 'Klemmender Kolben oder feste Führungsbolzen = heißes Rad, Brandgeruch, hoher Verbrauch & einseitiger Verschleiß.',
        checkTip: 'Nach längerer Fahrt vorsichtig (nicht anfassen!) die Temperatur rund um alle 4 Felgen vergleichen.',
      },
      {
        number: '3',
        label: 'Bremsbelag (Reibschicht)',
        x: 55,
        y: 50,
        role: 'Das „weichere“ Verschleißteil: Bei unter ca. 2–3 mm Reststärke ist der Belag endgültig fällig.',
        symptom: 'Quietschen durch integrierte akustische Warnbleche oder deutlich nachlassende Bremswirkung.',
        checkTip: 'Bremsen IMMER achsweise (beide Räder links + rechts gemeinsam) erneuern — niemals nur eine Seite!',
      },
      {
        number: '4',
        label: 'Verschleißkontakt / Sensor',
        x: 52,
        y: 70,
        role: 'Ein kleiner Fühler im Belag wird ab einer bestimmten Restdicke angeschliffen und schaltet die Warnmeldung im Tacho ein.',
        symptom: 'Leuchtet die Bremsbelag-Warnlampe auf, bleiben meist noch einige hundert bis ca. 1.000 km zum zeitnahen Wechsel.',
        checkTip: 'Beim Belagwechsel immer einen neuen Sensor mit verbauen — der alte ist dann bereits angeschliffen.',
      },
    ],
    takeaway:
      'Immer auch die Innenseite der Scheibe kontrollieren, grundsätzlich achsweise wechseln und neue Beläge die ersten 200 km behutsam einbremsen.',
  },
  {
    id: 'wheel-bearing-check',
    tabLabel: 'Radlager erkennen',
    group: 'Fahrwerk-Teile',
    kind: 'chassis-overview',
    isNew: true,
    category: 'Fahrwerk · Geräuschdiagnose',
    engine: 'Alle Pkw (Vorder- & Hinterachse)',
    title: 'Defektes Radlager erkennen: Brummen, Kurventest & Risiken',
    intro:
      'Ein Radlager trägt das ganze Auto und dreht sich bei 100 km/h über 800-mal pro Minute. Wenn die Fettfüllung aufgibt oder Pitting auf den Kugeln entsteht, kündigt sich das fast immer lautstark an.',
    disclaimer:
      'Sicherheitshinweis: Bei Verdacht auf starkes Radlagerspiel nicht weiter Autobahn fahren — sofort prüfen lassen.',
    steps: [
      {
        code: '01',
        title: 'Typisches Geräusch: tiefes Brummen',
        shortNote: 'Steigt mit dem Tempo',
        detail:
          'Anders als ein Motorschaden hängt das Radlager-Geräusch nicht an der Motordrehzahl (Gang), sondern rein an der Fahrgeschwindigkeit — meist ab 50–70 km/h als dumpfes „Wumm-Wumm“ oder Hubschrauber-Surren hörbar.',
        symptom: 'Ausgekuppelt rollen lassen: Bleibt das Brummen exakt gleich? Sehr starker Hinweis auf Radlager oder Sägezahn-Reifen!',
        checkTip: 'Erst Reifen (Sägezahn auf der Lauffläche erfühlen!) ausschließen, bevor man ein Lager tauscht.',
      },
      {
        code: '02',
        title: 'Der Kurven-Test (rechts vs. links)',
        shortNote: 'Seite sicher finden',
        detail:
          'Auf freier, übersichtlicher Strecke sanft nach links und rechts lenken: In einer Rechtskurve wird das LINKE Rad stark belastet (Geräusch lauter = linkes Lager verdächtig) — in einer Linkskurve das rechte.',
        symptom: 'Verändert sich das Geräusch deutlich bei leichtem Lastwechsel in Kurven, ist das Radlager fast sicher gefunden.',
        checkTip: 'Achtung: Nicht nur auf die Hörposition verlassen — Körperschall täuscht im Innenraum extrem oft!',
        accent: true,
      },
      {
        code: '03',
        title: 'Aufbocken: Spiel & Feder-Test',
        shortNote: 'Mit der Hand spüren',
        detail:
          'Rad freiheben und oben/unten (12 und 6 Uhr) auf Spiel prüfen. Noch feiner: Rad kräftig drehen und dabei vorsichtig eine Hand an die Fahrwerksfeder halten — ein kaputtes Lager schickt feines „Kratzen“ in die Feder!',
        symptom: 'Deutliches Klackern oder leichtes Kippen der Felge zeigt fortgeschrittenen Verschleiß.',
        checkTip: 'Bei vielen modernen Pkw ist der ABS-Sensorring im Radlager integriert — Lager bloß nicht falsch herum einpressen!',
      },
      {
        code: '04',
        title: 'Warum nicht ewig weiterfahren?',
        shortNote: 'Hitze & ABS-Ausfall',
        detail:
          'Ein kaputtes Lager läuft extrem heiß, kann die Radnabe beschädigen, den ABS-Sensor stören und im absoluten Ernstfall festfressen oder das Rad lockern.',
        symptom: 'Spürbar wärmere Radnabe/Felge nach kurzer Fahrt oder plötzlich aufleuchtende ABS-/ESP-Lampe.',
        checkTip: 'Radlager rechtzeitig tauschen — das spart deutlich Geld, bevor auch die ganze Nabe hinüber ist.',
      },
    ],
    takeaway:
      'Brummt es geschwindigkeitsabhängig? 1. Sägezahn ausschließen → 2. Sanfter Kurventest → 3. Feder-Test beim Drehen. Nie auf die lange Bank schieben!',
  },
  {
    id: 'springs-shock-mounts',
    tabLabel: 'Federn & Domlager',
    group: 'Fahrwerk-Teile',
    kind: 'chassis-overview',
    isNew: true,
    category: 'Fahrwerk · Tragwerk & Komfort',
    engine: 'Alle Pkw (Schraubenfedern)',
    title: 'Fahrwerksfedern & Domlager: Gebrochene Feder & Knacken beim Lenken',
    intro:
      'Während Stoßdämpfer nur die Schwingung beruhigen, trägt die Feder das gesamte Gewicht des Autos. Das Domlager oben am Federbein sorgt dafür, dass sich das Ganze beim Lenken geschmeidig mitdrehen kann.',
    disclaimer:
      'Lebensgefahr beim Selbstschrauben! Gespannte Fahrwerksfedern dürfen nur mit geeignetem Profi-Federspanner bearbeitet werden.',
    steps: [
      {
        code: '01',
        title: 'Typischer Federbruch (letzte Windung)',
        shortNote: 'Rost + Steinschlag',
        detail:
          'Salz, Nässe und kleine Steine zerstören die Beschichtung unten im Federteller. Meist bricht genau die unterste halbe Windung sauber ab — oft merkt man es beim Fahren kaum!',
        symptom: 'Auto hängt leicht schief, metallisches „Klong“ im Stand oder scharfkantiges Federende direkt neben dem Reifen.',
        checkTip: 'Vorsicht: Eine gebrochene Feder kann bei Bodenwellen den Reifen aufschlitzen — sofort paarweise tauschen!',
        accent: true,
      },
      {
        code: '02',
        title: 'Defektes Domlager (oben)',
        shortNote: 'Knacken im Stand',
        detail:
          'Das obere Stützlager enthält Gummi (Vibration) und an der Vorderachse ein Kugellager (Drehung beim Lenken). Geht das Lager fest, verspannt sich die Feder und schnappt lautstark zurück.',
        symptom: 'Typisches „Bong / Klong“ beim Lenken im Stand beim Rangieren oder Poltern bei kurzen Querfugen.',
        checkTip: 'Helfer lenkt im Stand langsam hin und her, während du oben aufs Federbein schaust/hörst (nicht reingreifen!).',
      },
      {
        code: '03',
        title: 'Staubschutz & Anschlagpuffer',
        shortNote: 'Billiger Schutz',
        detail:
          'Faltenbalg und Zusatzdämpfer schützen die polierte Kolbenstange des Stoßdämpfers vor Sand, Salz und Durchschlagen.',
        symptom: 'Zerfetzte Staubmanschette führt in einem Winter zu undichtem Stoßdämpfer-Simmerring.',
        checkTip: 'Bei jedem Feder- oder Dämpfertausch Domlager, Manschetten und Puffer gleich neu mitmachen.',
      },
      {
        code: '04',
        title: 'Immer paarweise erneuern',
        shortNote: 'Symmetrie zählt',
        detail:
          'Federn ermüden über Jahre leicht. Wechselt man nur eine Seite, steht das Auto oft schief und reagiert beim Notbremsen oder Ausweichen unterschiedlich links/rechts.',
        symptom: 'Leicht unterschiedliches Einlenken oder schiefer Stand im Radkasten.',
        checkTip: 'Auch bei gleicher Farbe immer exakt nach Ausstattungscode/Achslast bestellen (besonders bei Mercedes!).',
      },
    ],
    takeaway:
      '„Bong“ beim Rangieren = Domlager/Feder prüfen! Gebrochene Federn immer paarweise samt Domlager wechseln — niemals ohne Profi-Federspanner anfassen.',
  },
  {
    id: 'driveshaft-cv-boot',
    tabLabel: 'Antriebswelle & Manschette',
    group: 'Fahrwerk-Teile',
    kind: 'chassis-overview',
    isNew: true,
    category: 'Antrieb · Kraftübertragung',
    engine: 'Front-, Heck- & Allradfahrzeuge',
    title: 'Antriebswelle & Achsmanschette: Fett retten, bevor es teuer knackt',
    intro:
      'Die Antriebswelle überträgt die gesamte Motorkraft vom Getriebe ans Rad — unter jedem Feder- und Lenkwinkel! Ein unscheinbares Gummiteil für unter 20 Euro entscheidet dabei, ob die Welle 250.000 km hält oder klackert.',
    disclaimer:
      'Bei gerissener Achsmanschette zügig handeln — jeder Kilometer im Regen kostet das Gelenk Fett und bringt Sand hinein.',
    steps: [
      {
        code: '01',
        title: 'Achsmanschette (Gummibalg)',
        shortNote: 'Hält das Fett drin',
        detail:
          'Dichtet das hochbelastete Gleichlaufgelenk luft- und wasserdicht ab. Poröses Gummi oder ein Riss schleudert das dunkle Graphitfett durch die Fliehkraft rundherum in die Felge!',
        symptom: 'Schwarze, schmierige Fettbatzen innen an der Felge oder auf dem Querlenker — ein absolut eindeutiges Zeichen.',
        checkTip: 'Bei jedem Räderwechsel (Sommer/Winter) genau 10 Sekunden alle Manschetten mit Taschenlampe ableuchten.',
        accent: true,
      },
      {
        code: '02',
        title: 'Äußeres Gelenk (klackert in Kurven)',
        shortNote: 'Rhythmisches Tack-Tack',
        detail:
          'Arbeitet bei vollem Lenkeinschlag am härtesten. Fehlt Fett oder dringt Schmutz ein, laufen die Laufbahnen ein.',
        symptom: 'Lautes, gleichmäßiges „Klack-Klack-Klack“ beim starken Einlenken und Gasgeben (z. B. Abbiegen oder Parkhaus).',
        checkTip: 'Früh nur Manschette tauschen rettet die Welle — sobald es laut klackert, ist das Gelenk selbst fällig.',
      },
      {
        code: '03',
        title: 'Inneres Gelenk & Vibrationen',
        shortNote: 'Nur unter Gas',
        detail:
          'Das getriebeseitige Gelenk gleicht Längenänderungen beim Einfedern aus. Verschleißt es, schüttelt sich der ganze Vorderwagen.',
        symptom: 'Spürbares Wackeln/Vibrieren im Auto NUR beim Beschleunigen — sobald du vom Gas gehst, ist es sofort weg!',
        checkTip: 'Bei Heckantrieb & Allrad zusätzlich die Hardyscheibe (Gelenkscheibe) und Mittellager der Kardanwelle prüfen.',
      },
      {
        code: '04',
        title: 'Schellen & Qualität beachten',
        shortNote: 'Dichtheit entscheidet',
        detail:
          'Original- bzw. hochwertige Thermoplast-Manschetten und richtig verpresste Edelstahlschellen halten deutlich länger als Billig-Sets.',
        symptom: 'Schwitzende Manschette trotz intaktem Gummi deutet auf eine lose oder falsch gequetschte Schelle hin.',
        checkTip: 'Gerissene Manschette vor dem TÜV erledigen — sie ist ein typischer erheblicher Mangel bei der HU.',
      },
    ],
    takeaway:
      'Schwarzes Fett in der Felge? Sofort Manschette neu machen! Klackern beim Abbiegen = äußeres Gelenk; Vibrieren nur unter Gas = inneres Gelenk.',
  },
  {
    id: 'exhaust-flex-cat',
    tabLabel: 'Kat, Flexrohr & Auspuff',
    group: 'Fahrwerk-Teile',
    kind: 'chassis-overview',
    isNew: true,
    category: 'Abgasanlage · Aufbau & Schäden',
    engine: 'Benzin & Diesel',
    title: 'Katalysator, Flexrohr & Auspuff: So erkennst du Undichtigkeiten & Defekte',
    intro:
      'Die Abgasanlage soll nicht nur leise machen: Sie entkoppelt Motorbewegungen, reinigt giftige Abgase und hält den richtigen Gegendruck für deine Sensoren.',
    disclaimer:
      'Achtung Abgas-Gefahr! Ein undichtes Flexrohr vorne kann giftige Abgase direkt über die Lüftung in den Innenraum ziehen.',
    steps: [
      {
        code: '01',
        title: 'Flexrohr (Drahtgeflecht)',
        shortNote: 'Entkoppelt den Motor',
        detail:
          'Nimmt das Kippen des Motors beim Anfahren und Lastwechsel auf, damit nicht die gesamte Auspuffanlage reißt. Durch Hitze und Salz franst das Geflecht außen aus und reißt innen.',
        symptom: 'Sportlich-röhriges Geräusch, Zischen unterm Motor und Abgasgeruch im Stand an der Ampel!',
        checkTip: 'Sofort beheben: Ein defektes Flexrohr verfälscht auch die Lambdasonden-Werte direkt daneben.',
        accent: true,
      },
      {
        code: '02',
        title: 'Katalysator (Benziner & Diesel)',
        shortNote: 'Keramik-Wabe innen',
        detail:
          'Wandelt schädliche Gase (CO, HC, NOx) chemisch um. Starke Zündaussetzer (unverbranntes Benzin!), Ölverbrauch oder ein harter Aufsetzer zerstören den empfindlichen Keramikkörper.',
        symptom: 'Metallisches Scheppern unterm Auto, Leistungsverlust (verstopft!) oder Motorkontrollleuchte (z. B. P0420).',
        checkTip: 'Ein undichter Auspuff VOR dem Kat / der Sonde löst oft fälschlich „Kat defekt“ aus — erst Dichtheit prüfen!',
      },
      {
        code: '03',
        title: 'Auspuff-Haltegummis & Schellen',
        shortNote: 'Kleine Ursache',
        detail:
          'Rostende Rohrverbinder und poröse Gummis lassen die Anlage absinken oder gegen das Hitzeschutzblech schlagen.',
        symptom: 'Lästiges Klappern/Vibrieren im Leerlauf oder ein schief hängender Endschalldämpfer.',
        checkTip: 'Lose Alubleche über dem Auspuff lassen sich oft günstig mit großen Reparatur-Unterlegscheiben wieder sichern.',
      },
      {
        code: '04',
        title: 'Kurzstrecke = Rost von innen',
        shortNote: 'Kondenswasser!',
        detail:
          'Bei jeder Verbrennung entsteht Wasserdampf. Auf kurzen Strecken wird der Endtopf nie heiß genug, das Wasser sammelt sich unten und frisst ihn von innen durch.',
        symptom: 'Kleines Rinnsal Wasser aus dem Endrohr ist morgens normal — braune Rostbrühe zeigt fortgeschrittenen Rost.',
        checkTip: 'Gelegentliche längere Fahrten trocknen die Abgasanlage von innen und verlängern ihr Leben spürbar.',
      },
    ],
    takeaway:
      'Röhrt es vorne und riecht nach Abgas = Flexrohr sofort prüfen. Und bevor du einen teuren Kat tauschst, immer erst auf Falschluft/Lecks vor der Sonde prüfen!',
  },

  // ========== FAHRSCHULE & ALLTAG (10) ==========
  {
    id: 'seat-ergonomics',
    tabLabel: 'Sitzeinstellung richtig',
    group: 'Fahrschule & Alltag',
    kind: 'cutaway',
    isNew: true,
    category: 'Fahrpraxis · Ergonomie & Sicherheit',
    engine: 'Gilt für jedes Auto',
    title: 'Richtige Sitzeinstellung: In 30 Sekunden sicherer & entspannter fahren',
    intro:
      'Die meisten sitzen im Auto entweder viel zu weit hinten („Liegesitz“) oder kleben am Lenkrad — beides kostet dich bei einer Vollbremsung oder beim Ausweichen entscheidende Kontrolle und erhöht sogar das Verletzungsrisiko durch den Airbag.',
    image: '/src/assets/images/diag_seat_ergonomics_1798341074149.jpg',
    imageAlt:
      'Seitliche 3D-Schnittgrafik eines ergonomischen Autositzes mit korrekter Fahrer-Silhouette in Rot, angewinkelten Beinen am Pedal, Armen am Lenkrad und richtig eingestellter Kopfstütze',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Sitzabstand (Beine & Pedale)',
        x: 34,
        y: 68,
        role: 'Tritt die Bremse (oder Kupplung) ganz durch: Dein Bein muss dann immer noch leicht angewinkelt bleiben — niemals durchgestreckt!',
        symptom: 'Durchgestrecktes Bein = du bekommst bei der Gefahrenbremsung nicht genug Kraft aufs Pedal und drohst dich beim Unfall zu verletzen.',
        checkTip: 'Das rechte Knie darf zudem nie gegen die Mittelkonsole oder Lenksäule stoßen.',
      },
      {
        number: '2',
        label: 'Lehne & Lenkrad-Abstand',
        x: 55,
        y: 36,
        role: 'Lehne relativ aufrecht einstellen (Schultern bleiben angelehnt). Handgelenk-Test: Bei ausgestrecktem Arm muss dein Handgelenk oben auf 12 Uhr aufliegen.',
        symptom: 'Zu weit hinten = du verlierst den Halt in schnellen Kurven und ziehst dich beim Bremsen reflexartig am Lenkrad fest.',
        checkTip: 'Faustregel für den Abstand zum Airbag: ca. 25–30 cm zwischen Brustbein und Lenkradmitte.',
      },
      {
        number: '3',
        label: 'Kopfstütze richtig einstellen',
        x: 80,
        y: 18,
        role: 'Die Oberkante der Kopfstütze gehört ungefähr auf Höhe deiner Scheitelkante / Ohr-Oberkante — so nah wie möglich am Hinterkopf.',
        symptom: 'Zu tief eingestellte Kopfstützen wirken bei einem Auffahrunfall wie eine Hebelkante und fördern schwere Schleudertraumata!',
        checkTip: 'Viele vergessen die Kopfstützen komplett nach dem Fahrerwechsel — dauert nur 2 Sekunden!',
      },
      {
        number: '4',
        label: 'Gurtverlauf & Sitzhöhe',
        x: 70,
        y: 38,
        role: 'Das Schulterband läuft mittig über das Schlüsselbein (nicht am Hals!), das Beckenband tief und stramm über die Hüftknochen — dicke Winterjacken aufmachen!',
        symptom: 'Dicke Jacke schafft gefährlichen Gurtlose-Spielraum; zu niedrige Sitzhöhe raubt Überblick über die Motorhaube.',
        checkTip: 'Sitzhöhe so wählen, dass zwischen Kopf und Dachhimmel noch etwa eine flache Handbreit Platz bleibt.',
      },
    ],
    takeaway:
      'Handgelenk auf 12 Uhr + leicht gebeugtes Bein bei Vollbremsung + Kopfstütze auf Scheitelhöhe + Jacke unterm Gurt auf = perfekt eingestellt!',
  },
  {
    id: 'mirror-blind-spot',
    tabLabel: 'Spiegel richtig einstellen',
    group: 'Fahrschule & Alltag',
    kind: 'mirror-cones',
    isNew: true,
    category: 'Fahrpraxis · Toter Winkel',
    engine: 'Gilt für jedes Auto',
    title: 'Spiegel richtig einstellen: So machst du den toten Winkel winzig klein',
    intro:
      'Ein typischer Fehler: Fast alle stellen ihre Außenspiegel so ein, dass sie ein Drittel ihres eigenen Autos sehen. Das verdoppelt unnötig die Sicht vom Innenspiegel — und lässt genau daneben ein komplettes Auto im toten Winkel verschwinden!',
    disclaimer:
      'Wichtig: Auch perfekt eingestellte Spiegel ersetzen NIEMALS den kurzen Schulterblick beim Spurwechsel oder Abbiegen!',
    steps: [
      {
        code: '01',
        title: 'Innenspiegel: mittig volle Heckscheibe',
        shortNote: 'Grundlage zuerst',
        detail:
          'Zuerst immer die Sitzposition einstellen, dann den Innenspiegel so richten, dass du die gesamte Heckscheibe zentriert ohne Kopfdrehen siehst.',
        symptom: 'Rechts- oder linkslastiger Innenspiegel zeigt zu wenig vom nachfolgenden Verkehr hinter dir.',
        checkTip: 'Nach jedem Verstellen des Sitzes kurz den Innenspiegel nachkorrigieren.',
      },
      {
        code: '02',
        title: 'Außenspiegel klassisch (Fahrschule)',
        shortNote: 'Nur ein Hauch Heck',
        detail:
          'Vom eigenen Fahrzeug darfst du höchstens einen ganz schmalen Streifen (ca. 10–15 %, etwa den hinteren Türgriff) am inneren Rand sehen — der Rest zeigt die Nachbarspur und den Horizont auf Spiegelmitte.',
        symptom: 'Siehst du dein halbes Heck im Außenspiegel, verschenkst du wertvolle Meter Sicht nach außen!',
        checkTip: 'Der Horizont sollte vertikal etwa in der Mitte (50/50 Himmel und Straße) liegen.',
      },
      {
        code: '03',
        title: 'Der Anti-Toter-Winkel-Trick (profi)',
        shortNote: 'Weiter nach außen!',
        detail:
          'Lehne deinen Kopf leicht nach links Richtung Seitenscheibe und stelle den linken Spiegel so ein, dass du gerade noch das eigene Heck erahnst. Rechts genauso leicht nach innen lehnen. Ergebnis: Fahrzeuge gleiten nahtlos vom Innenspiegel in den Außenspiegel!',
        symptom: 'Reduziert den seitlichen toten Winkel drastisch — gewöhnungsbedürftig für 2 Tage, danach nie wieder anders!',
        checkTip: 'Beim engen Rückwärtseinparken kannst du dich zum Bordstein-Check kurz etwas rüberlehnen (oder Bordsteinabsenkung nutzen).',
        accent: true,
      },
      {
        code: '04',
        title: 'Trotzdem: immer Schulterblick!',
        shortNote: 'Lebensretter',
        detail:
          'Gerade schmale Motorräder, Radfahrer oder Kleinwagen genau neben deiner B-/C-Säule verschwinden selbst bei guten Spiegeln kurzzeitig.',
        symptom: 'Spurwechsel auf der Autobahn oder Rechtsabbiegen in der Stadt ohne Schulterblick = Unfallklassiker Nr. 1.',
        checkTip: 'Feste Reihenfolge: Innenspiegel → Außenspiegel → Schulterblick → Blinken & wechseln.',
      },
    ],
    takeaway:
      'Weniger eigenes Auto im Außenspiegel = viel mehr Nachbarspur sichtbar! Und trotzdem gilt bei jedem Spurwechsel: immer kurzer Schulterblick.',
  },
  {
    id: 'reverse-parking',
    tabLabel: 'Rückwärts einparken',
    group: 'Fahrschule & Alltag',
    kind: 'driving-school',
    isNew: true,
    category: 'Fahrpraxis · Parken leicht gemacht',
    engine: 'Gilt für jedes Auto',
    title: 'Rückwärts einparken: Worauf du wirklich achten musst (ohne Stress)',
    intro:
      'Rückwärts einparken wirkt erst knifflig, ist in Wahrheit aber deutlich einfacher und wendiger als vorwärts! Denn die lenkenden Vorderräder schwingen hinten herum sauber in die Lücke — und beim Rausfahren hast du sofort freie Sicht.',
    disclaimer:
      'Praxis-Tipps für ruhiges Rangieren — Kamera und Piepser sind super Hilfen, ersetzen aber niemals den direkten Blick nach hinten und vorne!',
    steps: [
      {
        code: '01',
        title: 'Langsam & mit Blick auf alle Ecken',
        shortNote: 'Schritttempo!',
        detail:
          'Je langsamer du rollst, desto mehr Zeit hast du zum Korrigieren. Der häufigste Parkrempler passiert nicht hinten — sondern an der vorderen äußeren Stoßstange, die beim Lenken weit ausschwenkt!',
        symptom: 'Starrer Blick nur auf die Rückfahrkamera lässt dich seitliche Pfeiler oder Nachbarautos vorne vergessen.',
        checkTip: 'Regel beim Einschlagen: immer wieder kurz die vordere gegenüberliegende Ecke prüfen!',
        accent: true,
      },
      {
        code: '02',
        title: 'Die 45-Grad-Methode (quer)',
        shortNote: 'Ganz einfach',
        detail:
          'Knapp eine halbe Wagenlänge an der Lücke vorbeifahren, dann im ca. 45°-Winkel von ihr wegziehen (für Platz zum Eindrehen) oder klassisch mit Spiegel/C-Säule als Orientierung eng neben dem Hindernis einschlagen.',
        symptom: 'Zu wenig Abstand beim Vorbeifahren zwingt zu unnötigen Korrekturzügen.',
        checkTip: 'Blinken, bevor du vorbeiziehst — so weiß der Hintermann sofort, dass du einparken willst.',
      },
      {
        code: '03',
        title: 'Bordstein & Räder früh geradeziehen',
        shortNote: 'Felgen schützen',
        detail:
          'Nutze die Spiegel-Absenkung (rechts) oder drehe den rechten Spiegel kurz runter, um Linie und Bordstein genau zu treffen. Sobald das Auto gerade steht, Räder mittig ausrichten!',
        symptom: 'Wer erst aufsetzt und dann nachlenkt, beschädigt Felge und Reifenflanke.',
        checkTip: 'Keine Angst vor einem sauberen Korrekturzug — lieber 1x kurz vorziehen als krumm oder zu eng stehen.',
      },
      {
        code: '04',
        title: 'Sicherer Ausstieg danach',
        shortNote: 'Vorteil beim Abfahren',
        detail:
          'Rückwärts eingeparkt stehst du morgens sofort in Fahrtrichtung: kein blindes Zurücksetzen in den Querverkehr, besonders bei Kindern, Radfahrern oder viel Betrieb auf Supermarktparkplätzen.',
        symptom: 'Mit kalter Scheibe/Motor direkt rückwärts aus der Lücke rollen erhöht das Unfallrisiko deutlich.',
        checkTip: 'Achtung in manchen Parkhäusern/Garagen: Schilder beachten (Auspuffabgase an Wand -> teils vorwärts vorgeschrieben!).',
      },
    ],
    takeaway:
      'Schritttempo, vordere ausschwenkende Ecke nicht vergessen, sauber korrigieren dürfen — und beim Ausparken sofort volle Sicht genießen!',
  },
  {
    id: 'parallel-parking-tips',
    tabLabel: 'Seitlich einparken',
    group: 'Fahrschule & Alltag',
    kind: 'driving-school',
    isNew: true,
    category: 'Fahrpraxis · Längsparken',
    engine: 'Gilt für jedes Auto',
    title: 'Seitlich einparken in 4 einfachen Schritten (für jede Lücke)',
    intro:
      'Hintereinander am Straßenrand einparken löst bei vielen Herzklopfen aus — dabei funktioniert jedes Auto exakt nach derselben simplen Geometrie. Mit diesen 4 Fixpunkten klappts ohne zehnmal Nachsetzen.',
    disclaimer:
      'Orientierungspunkte variieren leicht je nach Fahrzeuglänge — nach 3–4 ruhigen Übungen sitzt das Gefühl sicher.',
    steps: [
      {
        code: '01',
        title: 'Passende Lücke & Position parallel',
        shortNote: 'ca. 50–80 cm Abstand',
        detail:
          'Faustregel für entspanntes Längsparken: Dein Auto + ca. 1,5 bis 2 Meter extra. Stelle dich genau parallel (mit ca. einer halben Meter Abstand) neben das vordere parkende Auto — Spiegel etwa auf Spiegelhöhe.',
        symptom: 'Zu großer seitlicher Abstand lässt dich mitten auf der Straße landen; zu eng riskiert Spiegelkontakt.',
        checkTip: 'Vorher blinken und beim Rückwärtsgang kurz alle Seiten + Radfahrer prüfen.',
      },
      {
        code: '02',
        title: 'Voll einschlagen (ab Hinterachse)',
        shortNote: 'Richtung Bordstein',
        detail:
          'Langsam gerade zurückrollen, bis deine Hinterachse (etwa hintere Tür / Rücksitzlehne) ungefähr auf Höhe des Hecks des vorderen Autos liegt. Jetzt voll Richtung Bordstein einschlagen!',
        symptom: 'Zu früh eingeschlagen = du fährst ans vordere Auto. Zu spät = du stehst zu weit weg vom Bordstein.',
        checkTip: 'Beim Eindrehen gleichzeitig auf deine vordere linke Ecke achten, die in die Fahrbahn schwenkt.',
      },
      {
        code: '03',
        title: 'Ca. 45° → gerade ziehen',
        shortNote: 'Schlüsselpunkt!',
        detail:
          'Zurückrollen, bis dein Auto etwa im 45°-Winkel zur Straße steht (im linken Außenspiegel taucht das Kennzeichen/Ecklicht des hinteren Autos ganz auf). Jetzt Lenkrad komplett gerade stellen und ein Stück schräg weiter zurück.',
        symptom: 'Diesen kurzen geraden Zwischenschritt vergessen die meisten — genau er entscheidet, wie nah du am Bordstein stehst!',
        checkTip: 'Kurz gerade Rollen bringt dein Hinterrad perfekt vor den Bordstein.',
        accent: true,
      },
      {
        code: '04',
        title: 'Gegenlenken & mittig ausrichten',
        shortNote: 'Platz zum Ausparken',
        detail:
          'Sobald deine vordere Stoßstange sicher am Heck des vorderen Autos vorbeikommt, voll gegenlenken (weg vom Bordstein) und sanft parallel in die Lücke gleiten. Zum Schluss etwas mittig stellen.',
        symptom: 'Zugeparkt nach vorne oder hinten: Immer so viel Luft lassen, dass alle drei Autos rauskommen.',
        checkTip: 'Erlaubt sind max. ~30 cm zum Bordstein — sonst droht Behinderung oder Verwarnungsgeld.',
      },
    ],
    takeaway:
      'Parallel stellen → ab Hinterachse voll rein → bei 45° kurz gerade → dann sauber gegenlenken. Funktioniert mit Kleinwagen genauso wie mit Kombi oder SUV!',
  },
  {
    id: 'steering-hand-position',
    tabLabel: 'Lenkrad & Blickführung',
    group: 'Fahrschule & Alltag',
    kind: 'driving-school',
    isNew: true,
    category: 'Fahrpraxis · Fahrzeugkontrolle',
    engine: 'Gilt für jedes Auto',
    title: 'Lenkradhaltung & Blickführung: Warum dein Auto dorthin fährt, wo du hinschaust',
    intro:
      'Wer locker mit einer Hand oben auf „12 Uhr“ fährt, hat im Notfall genau die schlechteste Hebelwirkung — und schlägt sich beim Airbag-Auslösen den eigenen Arm ins Gesicht. Die richtige Haltung macht dich sofort sicherer und präziser.',
    disclaimer:
      'Fahrsicherheits-Grundlagen für entspannteres Fahren und schnellere Reaktion bei Ausweichmanövern.',
    steps: [
      {
        code: '01',
        title: '9 Uhr und 3 Uhr (statt 10 und 2)',
        shortNote: 'Airbag-sicher!',
        detail:
          'Beide Hände gehören locker auf die seitlichen Griffmulden (9 und 3 Uhr), Daumen außen aufgelegt statt verkrampft eingehakt. Von dort schaffst du ohne Umgreifen große Lenkwinkel in beide Richtungen.',
        symptom: 'Hände oben auf 12 Uhr oder im Lenkradbereich blockieren die Airbag-Entfaltung im Ernstfall.',
        checkTip: 'Auf langen Autobahnfahrten bleiben die Schultern entspannt und die Ellenbogen leicht gebeugt.',
        accent: true,
      },
      {
        code: '02',
        title: 'Ziel-Fixierung vermeiden!',
        shortNote: 'Wohin du schaust…',
        detail:
          'Der Mensch lenkt unterbewusst genau dorthin, wo er hinstarrt! Wenn du panisch auf ein Hindernis (oder den Randstein) schaust, fährst du fast garantiert hinein.',
        symptom: 'Typischer Fehler in engen Kurven oder beim Ausweichen vor einem Tier/Gegenstand.',
        checkTip: 'Den Blick immer gezielt dorthin richten, wo du HINWILLST — in die freie Lücke, nicht auf die Gefahr!',
      },
      {
        code: '03',
        title: 'Weit vorausschauen (Kurvenausgang)',
        shortNote: 'Ruhigerer Fahrstil',
        detail:
          'Nicht 5 Meter vor die Motorhaube starren, sondern 100–200 Meter voraus bzw. auf der Autobahn mehrere Fahrzeuge weit nach vorne. Du erkennst Bremslichter früher und fährst automatisch flüssiger.',
        symptom: 'Kurzer Blick erzeugt hektisches Abbremsen und ruckeliges Nachlenken in jeder Kurve.',
        checkTip: 'Weniger hektisches Bremsen schont zusätzlich Beläge, Sprit und Nerven deiner Mitfahrer.',
      },
      {
        code: '04',
        title: 'Nicht hektisch überkreuzen im Notfall',
        shortNote: 'Kontrolle halten',
        detail:
          'Bei einem plötzlichen Ausweichmanöver reicht meist ein kurzer, sauberer Dreh aus 9/3 Uhr — danach sofort ruhig stabilisieren statt wild hin und her zu reißen.',
        symptom: 'Übersteuern entsteht fast immer durch zu spätes, ruckartiges Gegenlenken.',
        checkTip: 'Wer das einmal sicher testen will: Ein ADAC-/Fahrsicherheitstraining lohnt sich für jeden Fahrer!',
      },
    ],
    takeaway:
      'Hände auf 9 und 3 Uhr (Airbag-sicher!), weit nach vorne blicken und im Ernstfall immer auf die freie Lücke schauen — niemals aufs Hindernis.',
  },
  {
    id: 'emergency-braking',
    tabLabel: 'Gefahrenbremsung',
    group: 'Fahrschule & Alltag',
    kind: 'driving-school',
    isNew: true,
    category: 'Fahrpraxis · Notfallreaktion',
    engine: 'Alle Pkw mit ABS',
    title: 'Gefahrenbremsung richtig machen: Warum die meisten Meter verschenken',
    intro:
      'Studien zeigen erschreckend oft: Im Schreck treten viele Fahrer die Bremse anfangs viel zu zaghaft — genau das kostet bei 100 km/h schnell eine halbe Autolänge oder mehr! Mit ABS ist die Regel glasklar.',
    disclaimer:
      'Notbremsungen nur im Ernstfall oder bei einem abgesperrten Fahrsicherheitstraining üben — niemals im fließenden Verkehr.',
    steps: [
      {
        code: '01',
        title: 'Sofort & mit voller Wucht treten!',
        shortNote: 'Nicht „antippen“',
        detail:
          'Schlagartig so hart auf die Bremse steigen, wie es geht — beim Schalter gleichzeitig die Kupplung durchtreten (sonst würgt der Motor ab). Der Bremsassistent erkennt den schnellen Tritt und hilft zusätzlich.',
        symptom: 'Zu vorsichtiges „Draufrollen“ verschenkt genau am Anfang (bei höchster Geschwindigkeit!) die meisten Meter.',
        checkTip: 'Der erste halbe Sekundenbruchteil entscheidet mehr als das letzte Stück vorm Stehenbleiben.',
        accent: true,
      },
      {
        code: '02',
        title: 'ABS-Rattern NICHT erschrecken!',
        shortNote: 'Draufbleiben!',
        detail:
          'Wenn das Bremspedal laut pulsiert, rattert und knurrt, ist nichts kaputt: Das ABS regelt genau am Grenzbereich. Auf keinen Fall erschrecken und den Fuß zurückziehen!',
        symptom: 'Viele lösen beim ersten ABS-Rattern reflexartig kurz die Bremse und verlängern den Bremsweg massiv.',
        checkTip: 'Stur voll durchgetreten halten, bis das Auto sicher steht oder die Gefahr vorbei ist.',
      },
      {
        code: '03',
        title: 'Lenken bleibt mit ABS möglich!',
        shortNote: 'Bremse + Ausweichen',
        detail:
          'Weil ABS verhindert, dass die Vorderräder blockieren, kannst du während einer Vollbremsung weiter gezielt lenken und in die freie Lücke ausweichen.',
        symptom: 'Denk daran: Gleichzeitig in die Lücke schauen — nicht aufs Hindernis starren!',
        checkTip: 'Auf trockener Straße bremsen und erst gezielt ausweichen, wenn das Tempo schon stark gefallen ist.',
      },
      {
        code: '04',
        title: 'Danach: Warnblinker & Rückspiegel',
        shortNote: 'Auffahrunfall verhindern',
        detail:
          'Moderne Autos aktivieren bei einer Gefahrenbremsung automatisch das Bremslicht-Blinken oder den Warnblinker. Schau sofort kurz in den Rückspiegel, ob hinter dir jemand zu knapp dran ist!',
        symptom: 'Nach einem plötzlichen Stopp auf der Autobahn entsteht die größte Folgegefahr durch den nachfolgenden Verkehr.',
        checkTip: 'Bei stillstehendem Stauende immer Warnblinker einschalten und möglichst etwas Platz zum Vordermann halten.',
      },
    ],
    takeaway:
      'Voll rein, Kupplung (beim Schalter) mit, beim ABS-Rattern bloß draufbleiben und bei Bedarf ruhig in die freie Lücke lenken!',
  },
  {
    id: 'aquaplaning-reaction',
    tabLabel: 'Aquaplaning',
    group: 'Fahrschule & Alltag',
    kind: 'driving-school',
    isNew: true,
    category: 'Fahrpraxis · Nässe & Kontrolle',
    engine: 'Alle Pkw',
    title: 'Aquaplaning: Was unter dem Reifen passiert — und was du SOFORT tun musst',
    intro:
      'Steht auf der Straße zu viel Wasser in Spurrillen, können selbst gute Reifen nicht mehr alles verdrängen. Das Auto schwimmt plötzlich auf einem Wasserkeil auf — Lenkung und Bremse reagieren auf einmal nicht mehr!',
    disclaimer:
      'Beste Vorbeugung: bei Starkregen Tempo deutlich runternehmen und mindestens 3–4 mm Profiltiefe fahren.',
    steps: [
      {
        code: '01',
        title: 'Woran du Aquaplaning erkennst',
        shortNote: '3 klare Warnzeichen',
        detail:
          '1. Die Lenkung wird schlagartig extrem leicht und „tot“. 2. Die Motordrehzahl springt kurz hoch (Räder drehen durch). 3. Du hörst lautes Rauschen in den Radkästen.',
        symptom: 'Auf einmal fühlt sich das Auto an, als würde es ohne Bodenhaftung über die Straße schlittern.',
        checkTip: 'Spurrillen mit stehendem Wasser schon von Weitem erkennen und leicht versetzt fahren.',
      },
      {
        code: '02',
        title: 'Sofort vom Gas & NICHT hektisch lenken!',
        shortNote: 'Räder gerade lassen',
        detail:
          'Gas komplett wegnehmen, beim Schalter auskuppeln und das Lenkrad fest und ruhig geradeaus halten. Sobald das Auto langsamer wird, greifen die Reifen wieder.',
        symptom: 'Stehen die Räder beim Wiederaufsetzen schräg, reißt es das Auto blitzschnell zur Seite oder in die Leitplanke!',
        checkTip: 'Auch den Tempomat bei starkem Regen immer sofort ausschalten!',
        accent: true,
      },
      {
        code: '03',
        title: 'Nicht ruckartig voll bremsen',
        shortNote: 'Stabilität wahren',
        detail:
          'Wenn nur eine Seite aufschwimmt, zieht starkes Bremsen das Fahrzeug schlagartig zur trockeneren Seite herum. Ruhig ausrollen lassen — erst bei eindeutiger Gefahr stark bremsen.',
        symptom: 'Plötzliches Schlingern bei unterschiedlichem Grip links und rechts.',
        checkTip: 'Bei starkem Regen vergrößert sich der nötige Sicherheitsabstand sofort deutlich (3+ Sekunden).',
      },
      {
        code: '04',
        title: 'Profiltiefe & Reifenbreite zählen',
        shortNote: 'Physik!',
        detail:
          'Je abgefahrener und breiter der Reifen, desto früher schwimmt er auf. Gesetzlich reichen 1,6 mm — gegen Aquaplaning empfiehlt die Praxis bei Sommerreifen mind. 3 mm.',
        symptom: 'Breite Reifen mit wenig Restprofil können schon bei 70–80 km/h in tieferen Spurrillen aufschwimmen.',
        checkTip: 'Die besseren Reifen (mehr Profil) für Fahrstabilität bei Nässe auf die Hinterachse montieren!',
      },
    ],
    takeaway:
      'Aquaplaning = Tempomat aus, Gas weg, auskuppeln, Lenkrad ruhig gerade halten — warten bis die Reifen wieder greifen!',
  },
  {
    id: 'hill-start-parking-brake',
    tabLabel: 'Anfahren & Parkbremse',
    group: 'Fahrschule & Alltag',
    kind: 'driving-school',
    isNew: true,
    category: 'Fahrpraxis · Technik schonen',
    engine: 'Schalter & Automatik',
    title: 'Anfahren am Berg & Parkbremse richtig nutzen (auch bei Automatik!)',
    intro:
      'Viele Automatik-Fahrer legen am Hang nur „P“ ein — und wundern sich über ein lautes Krachen beim nächsten Lösen. Und beim Schalter raucht die Kupplung, wenn man am Berg mit dem Gaspedal „wartet“.',
    disclaimer:
      'Einfache Alltagsgewohnheiten, die sowohl Getriebe-Sperrklinke als auch Kupplung langfristig schützen.',
    steps: [
      {
        code: '01',
        title: 'Automatik am Hang: erst Parkbremse, dann P!',
        shortNote: 'Getriebe schonen',
        detail:
          'Richtige Reihenfolge beim Abstellen: Fuß auf der Bremse lassen → auf „N“ (oder direkt) → Parkbremse/Handbremse anziehen → Fuß kurz von der Bremse (Auto hängt in der Bremse!) → erst jetzt „P“ einlegen.',
        symptom: 'Ohne Parkbremse stemmt sich das ganze Autogewicht allein auf einen kleinen Metallstift im Getriebe („Knall“ beim Rausnehmen!).',
        checkTip: 'Auf ebener Strecke und besonders an jedem Gefälle dieselbe Routine nutzen.',
        accent: true,
      },
      {
        code: '02',
        title: 'Schalter am Berg: Handbremse statt Schleifen',
        shortNote: 'Schont Kupplung',
        detail:
          'Niemals das Auto an einer roten Ampel bergauf mit halb getretener Kupplung „halten“ — das überhitzt Belag und Zweimassenschwungrad. Immer Fuß- oder Handbremse nutzen!',
        symptom: 'Süßlich-verbrannter Kupplungsgeruch nach langem Stop-and-Go am steilen Berg.',
        checkTip: 'Wenn vorhanden: Berganfahrhilfe / Mercedes HOLD-Funktion nutzen (kurzer tiefer Tritt auf die Bremse im Stand!).',
      },
      {
        code: '03',
        title: 'Handbremse regelmäßig bewegen',
        shortNote: 'Rost vermeiden',
        detail:
          'Auch bei Automatik sollte die mechanische oder elektrische Parkbremse regelmäßig genutzt werden — sonst gammeln Züge, Backen oder Stellmotoren über Monate fest.',
        symptom: 'Festgegammelte Feststellbremse fällt spätestens bei der nächsten HU sofort durch.',
        checkTip: 'Ausnahme: Nach tiefer Nässe und bei strengem Frost (selten) prüfen, ob Trommeln/Beläge festfrieren könnten.',
      },
      {
        code: '04',
        title: 'Räder einschlagen an steilem Berg',
        shortNote: 'Alte Sicherungsregel',
        detail:
          'Parkst du wirklich steil: Vorderräder leicht so zum Bordstein einschlagen, dass das Auto im äußersten Notfall vom Bordstein gestoppt würde — nicht in den Verkehr rollt.',
        symptom: 'Doppelte mechanische Sicherheit an extremen Steigungen im Urlaub oder Mittelgebirge.',
        checkTip: 'Beim Wegfahren einfach erst wieder gerade stellen.',
      },
    ],
    takeaway:
      'Automatik-Goldregel am Hang: Das Auto muss immer in der Parkbremse hängen — nicht in der kleinen „P“-Sperrklinke im Getriebe!',
  },
  {
    id: 'night-fog-lights',
    tabLabel: 'Licht & Nebelschluss',
    group: 'Fahrschule & Alltag',
    kind: 'driving-school',
    isNew: true,
    category: 'Fahrpraxis · Lichtregeln',
    engine: 'Gilt für jedes Auto',
    title: 'Licht richtig nutzen: Tagfahrlicht, Nebelschlussleuchte & Fernlicht',
    intro:
      'Auf deutschen Autobahnen sieht man zwei Klassiker jeden Herbst: Autofahrer mit „Auto-Licht“ ohne Rücklicht im Nebel — und Fahrer, die bei leichtem Nieselregen die grelle Nebelschlussleuchte anlassen und alle hinter sich blenden.',
    disclaimer:
      'Kurz-Überblick nach deutscher StVO (§ 17 Beleuchtung) — Bußgelder bei falscher Nebelschlussleuchte sind vermeidbar!',
    steps: [
      {
        code: '01',
        title: 'Tagfahrlicht ≠ Abblendlicht!',
        shortNote: 'Hinten oft dunkel',
        detail:
          'Bei Regen, Dämmerung, Tunnel und Nebel reicht die Automatik nicht immer: Das helle Tagfahrlicht leuchtet vorne, während die Rücklichter hinten oft komplett aus bleiben!',
        symptom: 'Du siehst selbst ein bisschen was — aber von hinten bist du bei Gischt fast unsichtbar!',
        checkTip: 'Bei Regen oder Nebel kurz bewusst das Abblendlicht auf „Ein“ drehen, nicht blind auf „Auto“ verlassen.',
      },
      {
        code: '02',
        title: 'Nebelschlussleuchte: die 50-Meter-Regel',
        shortNote: 'NUR bei Nebel <50 m!',
        detail:
          'Die grellrote Nebelschlussleuchte darf NUR bei Nebel und Sichtweite unter 50 Metern eingeschaltet werden — und dann gilt gleichzeitig max. 50 km/h! Nicht bei Regen, nicht bei Schnee allein!',
        symptom: 'Blendet den Hintermann extrem und lenkt sogar von deinen eigenen Bremslichtern ab.',
        checkTip: 'Leitpfosten stehen 50 m auseinander: Siehst du den nächsten Pfosten noch? Nebelschlussleuchte AUS!',
        accent: true,
      },
      {
        code: '03',
        title: 'Nebelscheinwerfer vorne',
        shortNote: 'Erlaubt bei schlechter Sicht',
        detail:
          'Vordere Nebelscheinwerfer sind schon bei erheblicher Sichtbehinderung durch Nebel, Schneefall oder starken Regen erlaubt — sie leuchten flach unter der Nebelwand hindurch.',
        symptom: 'Bei klarer Nacht dauerhaft angeschaltet = blendet unnötig und kann verwarnt werden.',
        checkTip: 'Nach dem Nebel sofort prüfen, ob beide Nebelleuchten wieder ausgeschaltet sind (grüne/gelbe Kontrolllampe!).',
      },
      {
        code: '04',
        title: 'Fernlicht rechtzeitig abblenden',
        shortNote: 'Nicht nur bei Autos',
        detail:
          'Auch bei Radfahrern, Fußgängern oder auf beleuchteten Straßen abblenden. Wenn du selbst geblendet wirst: Niemals in den Scheinwerfer starren, sondern kurz auf den rechten Fahrbahnrand blicken!',
        symptom: 'Die Fernlicht-Automatik reagiert manchmal zu spät auf Lkw hinter Mittelleitplanken.',
        checkTip: 'Auf der Autobahn rechtzeitig manuell abblenden, wenn Lkw-Lichter entgegenkommen.',
      },
    ],
    takeaway:
      'Regen/Gischt = Abblendlicht bewusst AN. Nebelschlussleuchte = NUR bei Nebel unter 50 m Sicht (und max. 50 km/h)!',
  },
  {
    id: 'winter-driving-basics',
    tabLabel: 'Eis, Schnee & Abtauen',
    group: 'Fahrschule & Alltag',
    kind: 'driving-school',
    isNew: true,
    category: 'Fahrpraxis · Wintertipps',
    engine: 'Alle Pkw',
    title: 'Winter am Auto: Richtig abtauen, „Guckloch“-Verbot & sicher anfahren',
    intro:
      'Schnell mit dem Ärmel ein kleines Loch freiwischen und den Motor im Stand warmlaufen lassen? Beides kostet dich in Deutschland Bußgeld — und gefährdet dich und den Motor gleichzeitig.',
    disclaimer:
      'Alltagstipps nach deutscher StVO & Technik-Praxis — niemals kochendes Wasser auf eine gefrorene Scheibe gießen!',
    steps: [
      {
        code: '01',
        title: 'Alle Scheiben + Dach frei machen!',
        shortNote: 'Kein „Guckloch“',
        detail:
          'Windschutz-, Seiten- und Heckscheibe, Außenspiegel, Scheinwerfer sowie größere Schneepakete auf Motorhaube und Dach müssen frei sein — sonst rutscht dir die Eisplatte beim Bremsen vor die Scheibe oder dem Hintermann drauf!',
        symptom: 'Verwarnungsgeld fürs „Guckloch“ — und ein viel höheres Unfallrisiko auf den ersten 500 Metern.',
        checkTip: 'Halbdecke / Scheibenfolie über Nacht spart morgens 5 Minuten Kratzen.',
        accent: true,
      },
      {
        code: '02',
        title: 'Motor NICHT im Stand warmlaufen lassen',
        shortNote: 'Verboten & schädlich',
        detail:
          'Im Leerlauf wird ein Motor ewig nicht warm — Ölverdünnung, Kondenswasser und Verschleiß steigen, plus es ist in Deutschland eine Ordnungswidrigkeit (unnötige Lärm-/Abgasbelästigung).',
        symptom: 'Direkt nach dem Freikratzen sanft losfahren und unter mittlerer Drehzahl warmfahren!',
        checkTip: 'Erst Scheiben komplett frei, dann einsteigen, starten, anschnallen und ruhig losrollen.',
      },
      {
        code: '03',
        title: 'Kein heißes Wasser & Wischer schonen',
        shortNote: 'Rissgefahr!',
        detail:
          'Heißes Wasser sprengt durch den Temperaturschock sofort die Windschutzscheibe! Und festgefrorene Wischerblätter vor dem Starten sanft lösen, sonst reißt das Gummi oder der Wischermotor leidet.',
        symptom: 'Scheibenwischer immer AUS stellen, bevor du das Auto abends im Frost abstellst.',
        checkTip: 'Besser: Enteisungsspray, vernünftiger Kunststoff-Eiskratzer und Frostschutz bis −20 °C im Wischwasser.',
      },
      {
        code: '04',
        title: 'Auf Glätte: sanft & größer Abstand',
        shortNote: 'Physik akzeptieren',
        detail:
          'Auf Schnee und Eis kann sich dein Bremsweg leicht verdreifachen bis vervierfachen! Sanft anfahren (beim Schalter teils im 2. Gang), früh ausrollen und keine ruckartigen Lenkbewegungen.',
        symptom: 'Vorsicht vor „schwarzem Eis“ auf Brücken, Waldstücken und nahe Gewässern!',
        checkTip: 'Kurze sichere Bremsprobe bei langsamer Fahrt (ohne Hintermann!) verrät sofort, wie glatt es wirklich ist.',
      },
    ],
    takeaway:
      'Alles freimachen (auch Dach & Licht!), Motor nicht im Stand warmlaufen lassen, kein heißes Wasser — und auf Glätte vierfachen Abstand halten.',
  },

  // ========== AUTOBAHN, RECHT & POLIZEI (13) ==========
  {
    id: 'highway-distance',
    tabLabel: 'Abstand Autobahn',
    group: 'Autobahn, Recht & Polizei',
    kind: 'traffic-rules',
    isNew: true,
    category: 'StVO · Sicherheit auf der Autobahn',
    engine: 'Deutschland (StVO § 4)',
    title: 'Abstand auf der Autobahn: Halber Tacho, Leitpfosten & 2-Sekunden-Regel',
    intro:
      'Zu dichtes Auffahren ist eine der häufigsten Unfallursachen auf Autobahnen — und wird extrem streng geblitzt. Dabei brauchst du kein Maßband: Zwei geniale Alltagsregeln verraten dir deinen echten Abstand sofort.',
    disclaimer:
      'Orientierung nach deutscher StVO (§ 4 Abstand) — bei Regen, Nebel oder Glätte gilt immer deutlich mehr Abstand!',
    steps: [
      {
        code: '50 m',
        title: 'Faustregel: „Halber Tacho“ in Metern',
        shortNote: 'Schnell im Kopf',
        detail:
          'Einfach deine Geschwindigkeit durch 2 teilen: Bei 100 km/h mind. 50 m Abstand, bei 120 km/h mind. 60 m, bei 130 km/h mind. 65 m, bei 160 km/h mind. 80 m!',
        symptom: 'Drängeln unterhalb von 3/10 des halben Tachos führt über 80–100 km/h schnell zu hohem Bußgeld, Punkten und Fahrverbot!',
        checkTip: 'Ein Pkw ist ca. 4,5 m lang — 50 m sind also rund 11 Autolängen.',
        accent: true,
      },
      {
        code: '1→2',
        title: 'Leitpfosten-Trick (genau 50 m!)',
        shortNote: 'Gratis-Messband',
        detail:
          'Auf deutschen Autobahnen und Landstraßen stehen die weißen Leitpfosten am Rand in der Regel im Abstand von genau 50 Metern (auf kurvigen Abschnitten enger).',
        symptom: 'Bei 100 km/h sollte also mindestens ein voller Pfosten-Abstand zwischen dir und dem Vordermann liegen!',
        checkTip: 'Bei 130 km/h etwa 1,3 Abstände, bei 160 km/h gut 1,5+ Abstände halten.',
      },
      {
        code: '2 s',
        title: 'Die 2-Sekunden-Regel (klappt immer)',
        shortNote: 'Bei jedem Tempo',
        detail:
          'Such dir einen festen Punkt (Brücke, Schild, Pfosten). Passiert der Vordermann ihn, zählst du ruhig „21… 22…“. Erreichst du den Punkt erst danach, passt dein Abstand!',
        symptom: 'Bei Nässe oder Dunkelheit auf mind. 3 Sekunden erhöhen; bei Glätte deutlich mehr.',
        checkTip: 'Klappt bei jedem Tempo und sogar ohne Schätzen von Metern — perfekt für jeden Beifahrer als Spiel.',
      },
      {
        code: 'LKW',
        title: 'Sonderregel für Lkw & Busse',
        shortNote: 'Über 3,5 t / >50 km/h',
        detail:
          'Für Lkw über 3,5 t und Kraftomnibusse gilt auf Autobahnen ab 50 km/h generell mindestens 50 m Abstand zum Vorausfahrenden — egal wie langsam der Verkehr rollt.',
        symptom: 'Achtung: Niemals knapp vor einem voll beladenen Lkw in seinen Sicherheitsabstand einscheren!',
        checkTip: 'Erst wieder nach rechts wechseln, wenn du den überholten Lkw komplett im Innenspiegel siehst.',
      },
    ],
    takeaway:
      'Merke: „Halber Tacho“ in Metern, ein Leitpfosten = 50 m oder einfach „21 – 22“ zählen. Stressfreier, sicherer und punktelos!',
  },
  {
    id: 'highway-lane-zipper',
    tabLabel: 'Rechtsfahrgebot & Reißv.',
    group: 'Autobahn, Recht & Polizei',
    kind: 'traffic-rules',
    isNew: true,
    category: 'StVO · Flüssiger Verkehr',
    engine: 'Deutschland (StVO § 2 & § 7)',
    title: 'Rechtsfahrgebot & Reißverschluss: 2 Regeln, die fast alle falsch machen',
    intro:
      'Mittelspurschleicher sorgen für Staus und aggressives Überholen — und beim Spurabbau blockieren manche gut gemeint 500 Meter vorher die linke Spur. Dabei sind beide Regeln in Deutschland glasklar und super fair.',
    disclaimer:
      'Vereinfachte Darstellung der deutschen StVO (§ 2, § 7 Abs. 3c & Abs. 4) für flüssiges und sicheres Fahren.',
    steps: [
      {
        code: '01',
        title: 'Rechtsfahrgebot (Grundregel)',
        shortNote: 'Mittelspur-Falle!',
        detail:
          'Grundsätzlich musst du so weit rechts fahren wie möglich! Dauerhaftes Fahren in der Mitte trotz komplett freier rechter Spur ist verboten und kann ein Bußgeld kosten.',
        symptom: 'Löst unnötiges Überholen über mehrere Spuren aus und blockiert den gesamten Fluss.',
        checkTip: 'Die „20-Sekunden-Regel“ (Richtwert): Kannst du mind. 20 Sekunden rechts fahren, ohne wieder auszuscheren? Geh rüber!',
      },
      {
        code: '02',
        title: 'Reißverschluss: erst VORNE wechseln!',
        shortNote: 'Bis zum Hindernis fahren',
        detail:
          'Endet eine Spur, fahren BEIDE Spuren flüssig bis unmittelbar vor die Engstelle vor — und erst ganz vorne fädelt man abwechselnd wie ein Reißverschluss ein (1 links, 1 rechts).',
        symptom: 'Zu frühes Einscheren 300 m vorher verschenkt eine ganze Spur Asphalt und macht den Stau doppelt so lang!',
        checkTip: 'Wer auf der durchgehenden Spur ist, MUSS einfädeln lassen — blockieren oder „Zumachen“ ist verboten!',
        accent: true,
      },
      {
        code: '03',
        title: 'Rechts überholen: wann verboten / erlaubt?',
        shortNote: 'Wichtige Ausnahme',
        detail:
          'Außerorts ist Rechtsüberholen streng verboten (Bußgeld + Punkt!). Ausnahme: Bei Stau/stockendem Verkehr auf beiden Spuren darfst du rechts max. 20 km/h schneller vorbeifahren (wenn links steht, max. 20 km/h; rollt links bis 60 km/h, max. +20 km/h).',
        symptom: 'Auf Autobahnen rechts mit Vollgas am Mittelspurschleicher vorbeiziehen wird härter bestraft als das Schleichen selbst!',
        checkTip: 'Ruhig bleiben, Abstand halten und sauber links überholen.',
      },
      {
        code: '04',
        title: 'Auffahren auf die Autobahn',
        shortNote: 'Beschleunigen!',
        detail:
          'Der Beschleunigungsstreifen heißt so, weil du dort mutig Tempo aufnehmen sollst! Nicht mit 60 km/h direkt rüberziehen — erst Tempo angleichen, dann flüssig einordnen.',
        symptom: 'Sollte der Verkehr zu dicht sein, auf keinen Fall einfach blind rüberdrücken; im Zweifel am Ende sicher abbremsen.',
        checkTip: 'Wer bereits auf der Autobahn rechts fährt, hat Vorfahrt — darf aber bei Möglichkeit rücksichtsvoll Platz machen.',
      },
    ],
    takeaway:
      'Freie rechte Spur = rüber! Engstelle = beide Spuren bis ganz vorne nutzen & abwechselnd einordnen. Das macht jede Fahrt entspannter.',
  },
  {
    id: 'rescue-lane',
    tabLabel: 'Rettungsgasse',
    group: 'Autobahn, Recht & Polizei',
    kind: 'traffic-rules',
    isNew: true,
    category: 'StVO · Rettet Leben',
    engine: 'Deutschland (StVO § 11 Abs. 2)',
    title: 'Rettungsgasse richtig bilden: Rechte-Hand-Regel & Strafen',
    intro:
      'Bei einem schweren Unfall zählt jede einzelne Minute. Sobald der Verkehr stockt oder nur noch Schrittgeschwindigkeit fährt, muss die Rettungsgasse SOFORT stehen — nicht erst, wenn man schon das Blaulicht hört!',
    disclaimer:
      'Eine fehlende oder unberechtigt befahrene Rettungsgasse zieht in Deutschland sofort hohes Bußgeld, 2 Punkte und 1 Monat Fahrverbot nach sich.',
    steps: [
      {
        code: '←',
        title: 'Ganz linke Spur: immer nach LINKS',
        shortNote: 'Egal wie viele Spuren!',
        detail:
          'Ob 2-, 3- oder 4-spurig: Die Fahrzeuge auf der äußersten LINKEN Fahrspur fahren komplett an den linken Rand.',
        symptom: 'Viele warten erst ab, bis es ganz steht — dann ist es für große Feuerwehr-Lkw oft schon viel zu eng!',
        checkTip: 'Leicht schräg nach links lenken, aber niemals über die durchgezogene Linie ins Ungewisse brettern.',
      },
      {
        code: '→',
        title: 'ALLE anderen Spuren: nach RECHTS',
        shortNote: 'Die Rechte-Hand-Regel',
        detail:
          'Rechte Hand vors Gesicht halten: Der Daumen ist die linke Spur (links!), alle anderen Finger sind die übrigen Spuren (rechts!). Die Gasse entsteht also immer zwischen der linken Spur und dem Rest.',
        symptom: 'Falsches Ausweichen nach links auf der Mittelspur versperrt sofort alles komplett.',
        checkTip: 'Diese Hand-Regel vergisst du nie wieder — klappt auf jeder Straße ab 2 Spuren je Richtung.',
        accent: true,
      },
      {
        code: 'Stand',
        title: 'Standstreifen frei? Im Notfall nutzen!',
        shortNote: 'Nur zum Bilden',
        detail:
          'Der Standstreifen bleibt grundsätzlich frei für Pannenfahrzeuge. Nur wenn die Spur wirklich zu eng ist, darf er leicht mitbenutzt werden, um die Rettungsgasse breit genug zu machen.',
        symptom: 'Hinter dem Rettungswagen „hinterherfahren“ = streng verboten und kostet genauso hart wie Blockieren!',
        checkTip: 'Vor dem Vordermann immer eine knappe Wagenlänge Platz lassen, damit du jederzeit noch leicht rangieren kannst.',
      },
      {
        code: 'Ende',
        title: 'Wann wieder auflösen?',
        shortNote: 'Nicht zu früh!',
        detail:
          'Nach dem ersten Rettungswagen kommen oft noch Notarzt, Feuerwehr und Polizei! Die Rettungsgasse bleibt so lange offen, bis der Verkehr wieder normal weiterfließt.',
        symptom: 'Viele schließen sie sofort hinter dem ersten Blaulicht und blockieren den zweiten Einsatzwagen.',
        checkTip: 'Warnblinker beim Erreichen des Stauendes früh einschalten, um den Hintermann zu warnen.',
      },
    ],
    takeaway:
      'Schon bei Schrittgeschwindigkeit bilden: Links nach LINKS, alle anderen nach RECHTS — und nach dem ersten Blaulicht auf keinen Fall sofort wieder zumachen!',
  },
  {
    id: 'police-stop-behavior',
    tabLabel: 'Polizeikontrolle: Verhalten',
    group: 'Autobahn, Recht & Polizei',
    kind: 'traffic-rules',
    isNew: true,
    category: 'Recht & Praxis · Richtig verhalten',
    engine: 'Allgemeine Verkehrskontrolle (DE)',
    title: 'Polizeikontrolle: So verhältst du dich ruhig, sicher & souverän',
    intro:
      'Die Kelle geht raus oder „Bitte folgen“ leuchtet auf — für viele ein kurzer Schreckmoment. Mit ein paar einfachen Verhaltensregeln läuft die Kontrolle schnell, entspannt und auf Augenhöhe ab.',
    disclaimer:
      'Allgemeine Praxishinweise ohne Rechtsberatung. Im Zweifelsfall ruhig bleiben und im Nachhinein anwaltlich beraten lassen.',
    steps: [
      {
        code: '01',
        title: 'Sicher anhalten & Motor aus',
        shortNote: 'Keine Hektik!',
        detail:
          'Rechts blinken, langsam und eindeutig an einer sicheren Stelle (bzw. dort, wo dich die Beamten hinwinken) anhalten. Warnblinker an, Motor abstellen, Gang/P einlegen — nachts innen kurz das Licht einschalten!',
        symptom: 'Ruckartiges Abbremsen oder zu schnelles Aussteigen verunsichert die Beamten unnötig.',
        checkTip: 'Im Dunkeln hilft eine ruhige Innenbeleuchtung sofort für eine entspannte Atmosphäre.',
      },
      {
        code: '02',
        title: 'Sitzen bleiben & Hände sichtbar',
        shortNote: 'Erst abwarten',
        detail:
          'Angeschnallt sitzen bleiben, Fenster herunterlassen und die Hände entspannt aufs Lenkrad legen. Nicht sofort nervös im Handschuhfach oder unterm Sitz wühlen, bevor der Beamte am Fenster steht!',
        symptom: 'Hektisches Greifen in dunkle Taschen wirkt aus Sicht eines Beamten im Einsatz sofort kritisch.',
        checkTip: 'Papiere immer erst dann holen, wenn du darum gebeten wirst — und ruhig sagen, wo sie liegen.',
        accent: true,
      },
      {
        code: '03',
        title: 'Freundlich, sachlich & kurz antworten',
        shortNote: 'Kein Streit am Straßenrand',
        detail:
          'Ein ruhiges „Guten Abend“ wirkt Wunder. Zeige Führerschein, Fahrzeugschein (Zulassungsbescheinigung Teil I) sowie ggf. ABEs/Eintragungen ordentlich vor. Keine Diskussionen oder Provokationen vor Ort!',
        symptom: 'Wer sofort laut wird oder „Steuergelder!“ ruft, zieht eine 3-Minuten-Kontrolle garantiert unnötig in die Länge.',
        checkTip: 'Bei Tuning/Felgen immer ein sauber sortiertes Heft mit allen ABEs/Gutachten im Handschuhfach haben.',
      },
      {
        code: '04',
        title: 'Nichts überstürzt unterschreiben',
        shortNote: 'Ruhig bleiben',
        detail:
          'Bei einem Vorwurf gilt: Du musst dich nicht selbst belasten oder spontan rechtfertigen („Weiß nicht genau, wie schnell ich war“). Bei Verwarnungen/Anzeigen kannst du in Ruhe prüfen lassen.',
        symptom: 'Spontane Rechtfertigungen („Hab nur kurz aufs Handy geschaut“) werden oft genau so als Geständnis protokolliert!',
        checkTip: 'Höflich bleiben: „Dazu möchte ich mich im Moment nicht äußern“ — sachlich, respektvoll und völlig legitim.',
      },
    ],
    takeaway:
      'Sicher halten, Motor aus, Hände sichtbar, freundlich bleiben und nichts spontan gestehen — so läuft jede Kontrolle ruhig und korrekt ab.',
  },
  {
    id: 'police-rights-limits',
    tabLabel: 'Polizei: Darf / Darf nicht',
    group: 'Autobahn, Recht & Polizei',
    kind: 'traffic-rules',
    isNew: true,
    category: 'Recht & Praxis · Deutschland',
    engine: 'Allgemeine Verkehrskontrolle (DE)',
    title: 'Was darf die Polizei bei der Verkehrskontrolle — und was nicht?',
    intro:
      'Zwischen „alles gefallen lassen“ und gefährlichem Halbwissen aus dem Internet liegt viel Verwirrung. Hier sind die klaren, sachlichen Grundlagen für eine allgemeine Verkehrskontrolle in Deutschland — ohne Konfrontation!',
    disclaimer:
      'Allgemeine Information, keine Rechtsberatung! Bei konkretem Anfangsverdacht oder Gefahr im Verzug gelten erweiterte gesetzliche Befugnisse.',
    steps: [
      {
        code: 'DARF',
        title: 'Papiere, Pflichtausrüstung & Zustand',
        shortNote: '§ 36 Abs. 5 StVO',
        detail:
          'Die Polizei darf dich jederzeit anlasslos anhalten und prüfen: Führerschein, Fahrzeugschein (Teil I), Verbandskasten, Warndreieck, Warnweste, Licht, Reifenprofil, offensichtliche Umbauten/ABEs und die Verkehrstüchtigkeit.',
        symptom: 'Diese Grundkontrolle gehört zu den normalen Aufgaben — kooperativ vorzeigen spart allen Zeit.',
        checkTip: 'Ein fehlendes Pflichtdokument oder abgelaufener Verbandskasten ist nur eine kleine Verwarnung, kein Weltuntergang.',
      },
      {
        code: 'TEST',
        title: 'Atemalkohol- & Drogentest',
        shortNote: 'Vor Ort freiwillig!',
        detail:
          'Pusten (Atemalkoholtest), Wischtest oder „auf einer Linie gehen“ sind vor Ort grundsätzlich freiwillig. Besteht aber ein konkreter Verdacht (z. B. Alkoholfahne, Ausfallerscheinungen), darf eine Blutprobe (i. d. R. richterlich bzw. bei Gefahr im Verzug) angeordnet werden!',
        symptom: 'Vorsicht: Ablehnen verhindert keinen Test, wenn ein klarer Verdacht vorliegt — dann geht es ggf. mit zur Wache.',
        checkTip: 'Wer nüchtern ist, entscheidet selbst ruhig; wer Alkohol/Drogen konsumiert hat, gehört grundsätzlich nicht ans Steuer.',
      },
      {
        code: 'NEIN',
        title: 'Kofferraum / Handy durchsuchen?',
        shortNote: 'Nicht ohne Grund!',
        detail:
          'Ohne konkreten Verdacht, richterlichen Beschluss oder Gefahr im Verzug darf die Polizei dein Auto NICHT einfach auf Links drehen — und erst recht nicht dein Handy entsperren/lesen! Ausnahme: Zeigen von Warndreieck/Verbandskasten im Kofferraum.',
        symptom: 'Mit deiner freiwilligen Zustimmung („Schauen Sie ruhig rein“) erlaubst du es natürlich selbst.',
        checkTip: 'Sachlich formulieren: „Einer Durchsuchung stimme ich nicht zu“ — niemals körperlich wehren oder streiten!',
        accent: true,
      },
      {
        code: 'RECHT',
        title: 'Nur Personalien sind Pflicht!',
        shortNote: 'Aussageverweigerung',
        detail:
          'Du musst deine Personalien (Name, Anschrift, Geburtsdatum) angeben. Fragen wie „Wissen Sie, warum wir Sie anhalten?“, „Woher kommen Sie?“ oder zur Tat musst du nicht beantworten.',
        symptom: 'Höflich schweigen ist dein gutes Recht — es darf dir vor Gericht nicht negativ ausgelegt werden.',
        checkTip: 'Wenn es rechtlich heikel wird: Notiere dir ruhig Ort/Uhrzeit/Dienststelle und kläre es später mit einem Fachanwalt.',
      },
    ],
    takeaway:
      'Papiere & Pflichtausrüstung zeigen = Pflicht. Zur Sache aussagen, freiwillige Tests oder anlasslose Durchsuchung = grundsätzlich nicht. Immer sachlich bleiben!',
  },
  {
    id: 'mandatory-car-kit',
    tabLabel: 'Pflicht im Auto',
    group: 'Autobahn, Recht & Polizei',
    kind: 'traffic-rules',
    isNew: true,
    category: 'StVO · Mitführpflichten (DE)',
    engine: 'Deutschland (StVO & StVZO)',
    title: 'Was muss ich im Auto mitführen? Verbandskasten, Weste, Papiere & Co.',
    intro:
      'Abgelaufener Verbandskasten, nur eine alte Weste oder nur eine Kopie vom Fahrzeugschein? Viele wissen gar nicht genau, was in Deutschland Pflicht ist — und was zusätzlich im Ausland verlangt wird.',
    disclaimer:
      'Stand für Deutschland (Pkw). Für Urlaubsfahrten ins Ausland unbedingt die jeweiligen Ländervorschriften vorab prüfen!',
    steps: [
      {
        code: 'DIN',
        title: 'Verbandskasten (DIN 13164)',
        shortNote: 'Ablaufdatum + Masken!',
        detail:
          'Pflicht nach § 35h StVZO: voll funktionsfähig, nicht abgelaufen und nach der aktuellen Norm DIN 13164 (inkl. 2 medizinischer Gesichtsmasken!). Bei Kontrollen & bei der HU wird das Datum geprüft.',
        symptom: 'Abgelaufene Pflaster kleben nicht mehr und sterile Kompressen gelten nicht mehr als sicher.',
        checkTip: 'Tipp: Datum 1x jährlich beim Reifenwechsel prüfen — kostet unter 10 €, im Notfall unbezahlbar.',
        accent: true,
      },
      {
        code: '▲',
        title: 'Warndreieck (§ 53a StVZO)',
        shortNote: 'Griffbereit verstauen!',
        detail:
          'Jeder Pkw muss ein geprüftes Warndreieck mitführen. Aufstellabstand bei Panne: innerorts ca. 50 m, außerorts ca. 100 m, Autobahn 150–400 m (je nach Sicht/Kurve).',
        symptom: 'Erst Warnweste anziehen, dann Warndreieck vor dir hertragend gegen die Fahrtrichtung aufstellen!',
        checkTip: 'Nicht unterm Urlaubsgepäck begraben — es muss sofort erreichbar sein.',
      },
      {
        code: '1×+',
        title: 'Warnweste(n) (EN ISO 20471)',
        shortNote: 'DE: 1 Pflicht / Tipp: alle!',
        detail:
          'In Deutschland muss mindestens EINE Warnweste (gelb, orange oder rot) im Auto liegen — im Handschuhfach oder der Türtasche! Für jede mitfahrende Person eine Weste mitzunehmen ist im Ausland oft Pflicht.',
        symptom: 'Die Weste im Kofferraum unterm Boden bringt nichts, wenn du im Dunkeln auf der Autobahn aussteigen musst.',
        checkTip: 'Mindestens die Fahrer-Weste immer griffbereit vorne im Innenraum aufbewahren.',
      },
      {
        code: 'ID',
        title: 'Führerschein & Fahrzeugschein',
        shortNote: 'Immer im ORIGINAL!',
        detail:
          'Beide Dokumente müssen im Original mitgeführt werden (Smartphone-Foto oder Kopie reicht in Deutschland offiziell nicht aus!). Bei Umbauten zusätzlich alle ABEs/Genehmigungen. Teil II (Brief) bleibt sicher zu Hause!',
        symptom: 'Wer nur eine Kopie vorlegt, riskiert ein kleines Verwarnungsgeld.',
        checkTip: 'Tipp für Leasing/Ehepartner: Den Fahrzeugschein im Auto sicher verstauen, den Fahrzeugbrief (Teil II) NIEMALS ins Auto legen!',
      },
    ],
    takeaway:
      '4 Pflicht-Basics in DE: Verbandskasten (DIN 13164, nicht abgelaufen) + Warndreieck + min. 1 Warnweste vorne + Führerschein & Fahrzeugschein im Original.',
  },
  {
    id: 'breakdown-steps',
    tabLabel: 'Panne auf der Autobahn',
    group: 'Autobahn, Recht & Polizei',
    kind: 'traffic-rules',
    isNew: true,
    category: 'StVO · Lebensrettende Reihenfolge',
    engine: 'Deutschland (Autobahn & Schnellstraße)',
    title: 'Panne auf der Autobahn: Diese 4 Schritte können dein Leben retten',
    intro:
      'Die durchschnittliche Überlebenszeit eines Fußgängers auf dem Standstreifen ist erschreckend kurz. Bei einer Panne gilt deshalb eine glasklare, eiserne Reihenfolge ohne Ausnahme!',
    disclaimer:
      'Eiserne Regel: Erst Menschen schützen, dann absichern, dann Hilfe holen — das Auto ist ersetzbar!',
    steps: [
      {
        code: '01',
        title: 'Warnblinker an & ganz rechts raus',
        shortNote: 'Standstreifen / Bucht',
        detail:
          'Sofort Warnblinkanlage einschalten und so weit rechts wie möglich auf dem Standstreifen (besser noch: nächste Nothaltebucht/Parkplatz) ausrollen. Vorderräder leicht nach rechts einschlagen!',
        symptom: 'Eingeschlagene Räder verhindern, dass ein auffahrendes Fahrzeug dein Auto zurück in die Fahrspur schleudert.',
        checkTip: 'Nachts zusätzlich das Standlicht bzw. Parklicht anlassen.',
      },
      {
        code: '02',
        title: 'Warnweste an & rechts aussteigen!',
        shortNote: 'Hinter Leitplanke!',
        detail:
          'Alle Insassen ziehen NOCH IM AUTO Warnwesten an und steigen möglichst über die BEIFAHRERSEITE (rechts, weg vom Verkehr!) aus. Dann sofort hinter die Leitplanke gehen!',
        symptom: 'Niemals im Auto sitzen bleiben und niemals zu zweit auf der Motorhaube fachsimpeln!',
        checkTip: 'Kinder und Hunde besonders sichern — hinter die Leitplanke, weg von der Fahrbahn.',
        accent: true,
      },
      {
        code: '03',
        title: 'Warndreieck (150–400 m) absichern',
        shortNote: 'Hinter der Planke gehen',
        detail:
          'Aufgeklapptes Warndreieck sichtbar vor dir halten und möglichst HINTER der Leitplanke entgegen dem Verkehr zurückgehen, um es am rechten Fahrbahnrand (ca. 150–400 m vor der Panne) aufzustellen.',
        symptom: 'Ohne aufgeklapptes Dreieck vor dir fehlt dir im Dunkeln jede Sichtbarkeit.',
        checkTip: 'An unübersichtlichen Kurven oder Kuppen immer VOR der Kurve bzw. Kuppe absichern.',
      },
      {
        code: '04',
        title: 'Notruf / Pannendienst holen',
        shortNote: '112 oder Notrufsäule',
        detail:
          'Bei Gefahr, Unfall oder schlechter Sicht immer 112 wählen! Die orange Notrufsäule am Rand zeigt den Einsatzkräften automatisch deinen exakten Autobahn-Kilometer (die kleinen Pfeile auf den Leitpfosten zeigen zur nächsten Säule!).',
        symptom: 'Auf der Autobahn NIEMALS selbst einen linken Reifen wechseln oder unter das Auto kriechen!',
        checkTip: 'Nach dem Anruf immer hinter der Leitplanke stehen bleiben, bis der Abschlepper die Absicherung übernimmt.',
      },
    ],
    takeaway:
      'Warnblinker + weit rechts + Räder nach rechts → Weste an → rechts raus HINTER die Leitplanke → Dreieck sichern → Hilfe rufen!',
  },
  {
    id: 'dashcam-privacy-law',
    tabLabel: 'Dashcam erlaubt?',
    group: 'Autobahn, Recht & Polizei',
    kind: 'traffic-rules',
    isNew: true,
    category: 'Recht & Praxis · Datenschutz (DE)',
    engine: 'Deutschland (BGH / DSGVO)',
    title: 'Dashcam in Deutschland: Erlaubt oder verboten? So nutzt du sie legal',
    intro:
      '„Darf ich eine Dashcam überhaupt laufen lassen — und zählt sie vor Gericht?“ Viele sind unsicher. In Deutschland gilt eine klare Unterscheidung zwischen dauerhaftem Filmen und anlassbezogenem Speichern!',
    disclaimer:
      'Allgemeine Übersicht nach BGH-Rechtsprechung & Datenschutz — keine individuelle Rechtsberatung.',
    steps: [
      {
        code: 'OK',
        title: 'Loop-Aufnahme (überschreiben) = meist ok',
        shortNote: 'Nur kurz puffern',
        detail:
          'Dauerhafte, permanente Langzeit-Aufzeichnung ohne Anlass ist datenschutzrechtlich unzulässig. Erlaubt ist im Alltag typischerweise ein kurzer Ringspeicher („Loop“), der alles fortlaufend sofort wieder überschreibt.',
        symptom: 'Alte Kameras ohne Loop-Funktion, die stundenlang alles auf SD-Karte archivieren, sind problematisch.',
        checkTip: 'Beim Kauf unbedingt auf Loop-Recording + G-Sensor (automatischer Unfall-Speicher) achten.',
        accent: true,
      },
      {
        code: 'STOP',
        title: 'Speichern nur bei Unfall / Vorfall',
        shortNote: 'Anlassbezogen!',
        detail:
          'Erst bei einer starken Bremsung, einem Aufprall (G-Sensor) oder per kurzem Tastendruck im konkreten Gefahrenmoment darf ein kurzer Clip dauerhaft gesichert werden.',
        symptom: 'Einfach jeden „Drängler“ oder Parknachbarn sammeln und speichern verstößt gegen den Datenschutz.',
        checkTip: 'Clips nur für Versicherung, Polizei oder Anwalt nutzen — nie ungefragt weiterschicken.',
      },
      {
        code: 'NO',
        title: 'Niemals ins Internet hochladen!',
        shortNote: 'Kennzeichen & Gesichter',
        detail:
          'Videos mit erkennbaren Kennzeichen oder Gesichtern fremder Personen auf YouTube, TikTok oder Instagram zu posten kann empfindliche DSGVO-Bußgelder und Abmahnungen kosten!',
        symptom: 'Auch ein „lustiger Fail“ mit fremdem Kennzeichen kann richtig teuer werden.',
        checkTip: 'Wenn überhaupt etwas geteilt wird: immer lückenlos verpixeln oder nur mit ausdrücklicher Einwilligung.',
      },
      {
        code: 'WIN',
        title: 'Zählt als Beweismittel vor Gericht',
        shortNote: 'BGH-Urteil 2018',
        detail:
          'Der Bundesgerichtshof hat entschieden: Dashcam-Aufnahmen dürfen in Zivilprozessen nach Unfällen als Beweismittel verwertet werden — die Schuldfrage lässt sich oft eindeutig klären!',
        symptom: 'Tipp für den Urlaub: In manchen Ländern (z. B. Österreich) gelten sehr strenge Sonderregeln — vorher informieren!',
        checkTip: 'Kamera so montieren, dass sie dein Sichtfeld in der Windschutzscheibe nicht verdeckt (z. B. hinterm Innenspiegel).',
      },
    ],
    takeaway:
      'Kurz-Loop + Speichern nur bei Unfall/Gefahr = praxisüblich & vor Gericht nutzbar. Aber fremde Kennzeichen & Gesichter niemals unverpixelt posten!',
  },
  {
    id: 'phone-at-wheel-law',
    tabLabel: 'Handy & Start-Stopp',
    group: 'Autobahn, Recht & Polizei',
    kind: 'traffic-rules',
    isNew: true,
    category: 'StVO · Handyverbot (§ 23)',
    engine: 'Deutschland (StVO § 23 Abs. 1a)',
    title: 'Handy am Steuer: Auch im Stau verboten — und die Start-Stopp-Falle!',
    intro:
      '„Ich habs doch nur an der roten Ampel kurz in der Hand gehabt!“ — genau diese Ausrede kostet in Deutschland sofort 100 Euro und 1 Punkt in Flensburg. Viele kennen auch die Start-Stopp-Regel nicht.',
    disclaimer:
      'Aktuelle Rechtslage nach § 23 Abs. 1a StVO — gilt genauso für Tablets, E-Book-Reader und sogar Smartwatches bei langer Ablenkung!',
    steps: [
      {
        code: '01',
        title: 'Halten in der Hand = verboten!',
        shortNote: 'Egal wofür',
        detail:
          'Sobald das Gerät aufgenommen oder gehalten wird (auch nur zum Uhrzeit-Check, Musik-Weiterschalten oder Navi-Tippen!), gilt das Handyverbot — selbst im Schrittverkehr oder an der roten Ampel.',
        symptom: 'Regelbußgeld ab 100 € + 1 Punkt; mit Gefährdung 150 € + 2 Punkte + 1 Monat Fahrverbot!',
        checkTip: 'Eine feste Halterung + Freisprechanlage / Apple CarPlay / Android Auto mit kurzem Blick ist legal.',
        accent: true,
      },
      {
        code: '02',
        title: 'Die Start-Stopp-Falle an der Ampel',
        shortNote: 'Motor wirklich AUS?',
        detail:
          'Geht der Motor nur über die Start-Stopp-Automatik von selbst aus, gilt das Auto NICHT als abgeschaltet! Du musst sicher stehen UND den Motor manuell per Schlüssel/Knopf komplett ausgeschaltet haben.',
        symptom: 'Viele verlassen sich auf das leise Auto an der Ampel — und werden genau dort kassiert.',
        checkTip: 'Für eine wichtige Nachricht: kurz sicher rechts ranfahren, parken und Motor aus.',
      },
      {
        code: '03',
        title: '2 Sekunden blind = 55 Meter bei 100 km/h',
        shortNote: 'Reine Physik',
        detail:
          'Nur zwei Sekunden nach unten auf den Bildschirm bedeuten bei 100 km/h einen komplett blinden Flug über mehr als ein halbes Fußballfeld! Ein plötzlicher Stau ist dann kaum noch zu bremsen.',
        symptom: 'Abgelenkte Fahrer reagieren oft noch später als leicht übermüdete Fahrer.',
        checkTip: 'Naviziel immer VOR dem Losfahren eingeben — oder sprachsteuern.',
      },
      {
        code: '04',
        title: 'Gilt übrigens auch fürs Fahrrad!',
        shortNote: 'Und E-Scooter',
        detail:
          'Wer auf dem Fahrrad oder E-Scooter das Handy in der Hand bedient, zahlt ebenfalls empfindlich Bußgeld. Auch im Pkw dürfen elektronische Bildschirme nur mit „kurzer Blickzuwendung“ bedient werden.',
        symptom: 'Selbst das große eingebaute Auto-Display darf dich nicht dauerhaft ablenken.',
        checkTip: '„Nicht stören beim Fahren“-Modus im Smartphone einschalten — nimmt sofort jeden Reflex weg.',
      },
    ],
    takeaway:
      'Handy im Auto nur in der Halterung & per Sprache. An der Ampel schützt dich Start-Stopp NICHT — erst stehen + Motor manuell aus = erlaubt!',
  },
  {
    id: 'hu-au-tuev-basics',
    tabLabel: 'HU / AU einfach erklärt',
    group: 'Autobahn, Recht & Polizei',
    kind: 'traffic-rules',
    isNew: true,
    category: 'StVZO · Hauptuntersuchung',
    engine: 'Deutschland (TÜV / DEKRA / GTÜ / KÜS)',
    title: 'HU & AU einfach erklärt: Was geprüft wird — und was Überziehen kostet',
    intro:
      'Ob TÜV, DEKRA, GTÜ oder KÜS — alle prüfen nach derselben gesetzlichen Vorschrift die Verkehrssicherheit und Abgase deines Autos. Wer vorher 5 einfache Checks selbst macht, spart sich fast jede Nachprüfung!',
    disclaimer:
      'Fristen und Folgen gelten für privat genutzte Pkw in Deutschland — Angaben ohne Gewähr bei Gesetzesänderungen.',
    steps: [
      {
        code: '24 M',
        title: 'Fristen & Ablesen an der Plakette',
        shortNote: 'Oberste Zahl = 12 Uhr!',
        detail:
          'Neuwagen müssen nach 36 Monaten erstmals zur HU, danach alle 24 Monate. Auf der runden Plakette hinten steht in der Mitte das Jahr — und die Zahl ganz OBEN (12 Uhr) ist der Fälligkeitsmonat!',
        symptom: 'Tipp: Die AU (Abgasuntersuchung) ist heute fester Teil der HU — ohne bestandene AU keine Plakette.',
        checkTip: 'Bei Überziehen wird der neue Termin NICHT mehr zurückdatiert — aber ab über 2 Monaten gibt es Verwarnungsgeld!',
      },
      {
        code: 'TOP',
        title: 'Was beim Prüfen zuerst auffällt',
        shortNote: '5-Minuten-Vorabcheck',
        detail:
          '1. Alle Lampen (auch Kennzeichenlicht & Nebelschluss!), 2. Reifenprofil (min. 1,6 mm) & Risse, 3. Wischer & Waschanlage, 4. Verbandskasten-Datum, 5. Bremsscheiben/Rost & Öl-/Wasserverlust unterm Motor.',
        symptom: 'Erstaunlich viele Nachprüfungen passieren wegen banaler 2-Euro-Birnen oder abgelaufener Verbandskästen!',
        checkTip: 'Auch eine brennende Motorkontrollleuchte oder Airbag-Lampe = sofort erheblicher Mangel!',
      },
      {
        code: '8 M',
        title: 'Was Überziehen wirklich kostet',
        shortNote: 'Bußgeld & Punkt',
        detail:
          'Bis 2 Monate überzogen: in der Regel noch kein Bußgeld (aber Mangel-Risiko!). 2–4 Monate: Verwarnungsgeld (~15 €). 4–8 Monate: ~25 €. Über 8 Monate: 60 € + 1 Punkt in Flensburg + erweiterte Untersuchung (20 % teurer)!',
        symptom: 'Bei einem Unfall mit abgelaufener HU kann die Versicherung genau prüfen, ob ein Mangel mitverantwortlich war.',
        checkTip: 'Im Fälligkeitsmonat rechtzeitig Termin machen — du darfst sogar früher hin.',
        accent: true,
      },
      {
        code: '4 W',
        title: 'Durchgefallen? 1 Monat Frist!',
        shortNote: 'Nachprüfung günstig',
        detail:
          'Bei einem „erheblichen Mangel“ bekommst du den Prüfbericht und hast genau 1 Monat Zeit, die Mängel zu beheben und günstig nachprüfen zu lassen (meist ca. 15–30 €). Bei „verkehrsunsicher“ darfst du nicht weiterfahren!',
        symptom: 'Achtung: Ein abgelaufener Monat heißt komplette, teure Vollprüfung von vorn.',
        checkTip: 'Die Nachprüfung muss nicht einmal zwingend an exakt derselben Prüfstelle stattfinden — Bericht aber mitnehmen!',
      },
    ],
    takeaway:
      'Licht, Reifen, Wischer, Verbandskasten & Warnlampen vorher checken — dann klappt die HU stressfrei. Ab über 8 Monaten drohen Bußgeld & Punkt!',
  },
  {
    id: 'roundabout-rules',
    tabLabel: 'Kreisverkehr-Regeln',
    group: 'Autobahn, Recht & Polizei',
    kind: 'traffic-rules',
    isNew: true,
    category: 'StVO · Vorfahrt & Blinken',
    engine: 'Deutschland (StVO § 8 & § 9a)',
    title: 'Kreisverkehr einfach erklärt: Wann blinken — und wer hat Vorfahrt?',
    intro:
      'Beim Einfahren schon blinken? Nein! Fußgänger übersehen beim Ausfahren? Gefährlicher Klassiker! So erkennst du sofort, ob es ein „echter“ Kreisverkehr ist — und was dort gilt.',
    disclaimer:
      'Kurz-Erklärung nach deutscher StVO — immer zusätzlich auf das blaue Kreisverkehr-Schild achten!',
    steps: [
      {
        code: '01',
        title: 'Echter Kreisverkehr = Schild-Kombi!',
        shortNote: 'Vorfahrt achten + blaues Schild',
        detail:
          'Nur wenn vor der Einfahrt das runde blaue Kreisverkehr-Schild UND „Vorfahrt gewähren“ stehen, hat der Verkehr IM Kreis Vorfahrt! Fehlt das blaue Schild, kann tatsächlich Rechts vor Links gelten!',
        symptom: 'Gerade in Wohngebieten verwechseln Fahrer manchmal kreisförmige Plätze mit echten Kreisverkehren.',
        checkTip: 'Immer kurz beim Anrollen nach oben auf die Schilderkombination schauen.',
      },
      {
        code: '02',
        title: 'Blinken: NIE rein — IMMER raus!',
        shortNote: '§ 9a StVO',
        detail:
          'Beim Einfahren in den echten Kreisverkehr darfst du NICHT blinken! Erst beim Verlassen setzt du rechtzeitig deinen rechten Blinker, damit Wartende flüssig einfahren können.',
        symptom: 'Viele blinken schon vor der Einfahrt links — das ist falsch und verwirrt andere Fahrer.',
        checkTip: 'Direkt die erste Ausfahrt raus? Trotzdem erst ab dem Einfahren in den Kreis rechts blinken!',
        accent: true,
      },
      {
        code: '03',
        title: 'Fußgänger & Radfahrer beim Rausfahren!',
        shortNote: 'Unfall-Klassiker',
        detail:
          'Wer den Kreisverkehr verlässt, biegt ab — und muss deshalb Fußgänger (und begleitende Radfahrer!) auf dem Zebrastreifen oder der Furt unbedingt durchlassen!',
        symptom: 'Rechts-Schulterblick vorm Ausfahren wird im Kreisverkehr leider extrem oft vergessen.',
        checkTip: 'Ausfahrt = kurzer Blick in den rechten Spiegel + Schulterblick!',
      },
      {
        code: '04',
        title: 'Innen nicht parken / Mittelinsel tabu',
        shortNote: 'Flüssig bleiben',
        detail:
          'Halten und Parken im Kreisverkehr ist verboten, genauso wie das Überfahren der Mittelinsel (Ausnahme: große Lkw/Gespanne, wenn es baulich nicht anders geht).',
        symptom: 'Zweispurige Kreisverkehre verlangen beim Spurwechsel nach außen besondere Vorsicht und Rücksicht.',
        checkTip: 'Im zweispurigen Kreisel rechtzeitig vor deiner Ausfahrt auf die äußere Spur einordnen.',
      },
    ],
    takeaway:
      'Echter Kreisverkehr = nicht blinken beim Reinfahren, IMMER rechts blinken beim Rausfahren — und Fußgänger/Radfahrer beim Verlassen nie übersehen!',
  },
  {
    id: 'priority-right-left',
    tabLabel: 'Rechts vor Links',
    group: 'Autobahn, Recht & Polizei',
    kind: 'traffic-rules',
    isNew: true,
    category: 'StVO · Vorfahrt im Alltag',
    engine: 'Deutschland (StVO § 8 & § 10)',
    title: 'Rechts vor Links & Ausnahmen: Bordstein, Parkplatz & Spielstraße',
    intro:
      'Wo gilt wirklich Rechts vor Links — und wo täuscht es? Gerade an abgesenkten Bordsteinen, Supermarktparkplätzen und verkehrsberuhigten Bereichen kracht es im Alltag ständig wegen Missverständnissen.',
    disclaimer:
      'Vereinfachter StVO-Überblick (§ 8, § 10) — im Zweifelsfall immer lieber Blickkontakt suchen und kurz nachgeben!',
    steps: [
      {
        code: '01',
        title: 'Standard: gleiche Straßen = RvL',
        shortNote: 'Tempo-30-Zonen!',
        detail:
          'An gleichrangigen Kreuzungen und Einmündungen ohne Vorfahrtsschilder hat immer derjenige Vorfahrt, der von RECHTS kommt — klassisch in fast allen Tempo-30-Zonen und Wohngebieten.',
        symptom: 'Wer von rechts kommt, darf übrigens nicht mit Vollgas blind drüberbrettern — immer bremsbereit bleiben!',
        checkTip: 'Im Zweifel kurz Geschwindigkeit rausnehmen und per Blickkontakt verständigen.',
      },
      {
        code: '02',
        title: 'Abgesenkter Bordstein = KEIN RvL!',
        shortNote: 'Häufigste Falle!',
        detail:
          'Wer über einen abgesenkten Bordstein auf die Straße fährt (auch aus einer Seitenstraße oder Einfahrt!), hat IMMER Wartepflicht — selbst dann, wenn er von rechts kommt!',
        symptom: 'Genau hier passieren innerorts unzählige vermeidbare Vorfahrtsunfälle.',
        checkTip: 'Vor jeder unklaren Kreuzung kurz auf die Bordsteinkante achten: läuft sie durch = Wartepflicht!',
        accent: true,
      },
      {
        code: '03',
        title: 'Spielstraße (verkehrsberuhigter Bereich)',
        shortNote: 'Schrittgeschwindigkeit',
        detail:
          'Wer aus einem verkehrsberuhigten Bereich (blaues Schild mit spielendem Kind) hinausfährt, muss ALLEN auf der anderen Straße Vorfahrt gewähren. Und innen gilt Schrittgeschwindigkeit (~4–7 km/h) für alle!',
        symptom: 'Auch Parken ist dort nur in ausdrücklich gekennzeichneten Flächen erlaubt.',
        checkTip: 'Fußgänger dürfen die ganze Straßenbreite nutzen — hier gilt maximale Rücksicht.',
      },
      {
        code: '04',
        title: 'Parkplatz = gegenseitige Rücksicht!',
        shortNote: 'Kein pures RvL',
        detail:
          'Auf Supermarktparkplätzen ohne eindeutigen Straßencharakter gilt grundsätzlich kein automatisches Rechts vor Links, sondern gegenseitige Rücksichtnahme (§ 1 StVO) und Schritttempo!',
        symptom: 'Im Unfallfall kommt es auf Parkplätzen sehr häufig zur Schadensteilung (Quote).',
        checkTip: 'Auf Parkplätzen lieber einmal zu viel bremsen — erspart viel Ärger und Hochstufung in der Versicherung.',
      },
    ],
    takeaway:
      'Aufpassen bei abgesenktem Bordstein, Spielstraßen-Ausfahrt und Ausfahrten: Dort gilt KEIN Rechts vor Links. Auf Parkplätzen zählt Rücksicht!',
  },
  {
    id: 'accident-report-steps',
    tabLabel: 'Unfall: Was tun?',
    group: 'Autobahn, Recht & Polizei',
    kind: 'traffic-rules',
    isNew: true,
    category: 'StVO · Richtig handeln',
    engine: 'Deutschland (Unfallaufnahme)',
    title: 'Unfall passiert? Diese 4 Schritte schützen dich & sparen Ärger',
    intro:
      'Blechschaden auf dem Parkplatz oder Auffahrunfall in der Stadt — der Schreck ist groß und man vergisst schnell das Wichtigste. Mit dieser klaren Reihenfolge bist du rechtlich und menschlich auf der sicheren Seite.',
    disclaimer:
      'Bei Personenschäden, Fahrerflucht, Alkohol-/Drogenverdacht oder hohem Sachschaden immer sofort 110 / 112 wählen!',
    steps: [
      {
        code: '01',
        title: 'Absichern & Erste Hilfe prüfen',
        shortNote: 'Menschen zuerst!',
        detail:
          'Warnblinker an, Warnweste überziehen, Warndreieck aufstellen — und sofort nachsehen, ob jemand verletzt ist. Bei Verletzten ohne Zögern die 112 wählen!',
        symptom: 'Unterlassene Hilfeleistung ist strafbar — schon trösten, absichern und Notruf absetzen zählt als Hilfe!',
        checkTip: 'Bei kleinen Bagatellschäden ohne Verletzte darf/sollte die Unfallstelle nach Fotos zügig geräumt werden.',
      },
      {
        code: '02',
        title: 'Fotos aus mehreren Blickwinkeln!',
        shortNote: 'Vor dem Umsetzen',
        detail:
          'Bevor ein Auto bewegt wird: Übersichtsfotos der ganzen Szene, Position der Autos zueinander, beide Kennzeichen, Bremsspuren/Scherben und Nahaufnahmen aller Schäden machen.',
        symptom: 'Fehlende Übersichtsfotos machen die spätere Klärung mit der Versicherung oft unnötig schwer.',
        checkTip: 'Ein kurzer Video-Schwenk rund um die Unfallstelle ergänzt die Fotos perfekt.',
      },
      {
        code: '03',
        title: 'Daten tauschen — KEIN Schuldeingeständnis!',
        shortNote: 'Sachlich bleiben',
        detail:
          'Name, Anschrift, Telefonnummer, Kennzeichen, Versicherungsname/Nummer austauschen (Europäischer Unfallbericht hilft!). Aber niemals unter Druck ein Schuldeingeständnis unterschreiben — das übernimmt die Versicherung!',
        symptom: 'Ein spontanes „Ich bin schuld, tut mir leid“ kann den eigenen Versicherungsschutz verkomplizieren.',
        checkTip: 'Ein kleines Papier-Formular „Europäischer Unfallbericht“ gehört am besten fest ins Handschuhfach.',
        accent: true,
      },
      {
        code: '04',
        title: 'Niemals einfach wegfahren!',
        shortNote: 'Parkrempler-Falle',
        detail:
          'Ein Zettel an der Windschutzscheibe reicht NICHT aus! Bei einem Parkrempler musst du eine angemessene Zeit warten (meist ca. 20–30 Min.) — und wenn niemand kommt, direkt die Polizei informieren!',
        symptom: 'Einfach wegfahren mit Zettel zählt in Deutschland als unerlaubtes Entfernen vom Unfallort (Straftat!).',
        checkTip: 'Nach jedem Unfall den Schaden auch der eigenen Haftpflichtversicherung zeitnah (oft binnen 1 Woche) melden.',
      },
    ],
    takeaway:
      'Absichern → Verletzte prüfen → Fotos machen → Daten tauschen ohne Schuldeingeständnis. Und nach einem Parkrempler: Zettel allein ist Fahrerflucht!',
  },
];
