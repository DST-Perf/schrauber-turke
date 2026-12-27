import type { ExplainerTopic } from './explainers';

export const EXPLAINERS_USED_OEM: ExplainerTopic[] = [
  // ========== GEBRAUCHTWAGEN (TEIL 1–6) ==========
  {
    id: 'used-part1-coldstart',
    tabLabel: 'Gebraucht 1/6: Kaltstart',
    group: 'Gebrauchtwagen (1–6)',
    kind: 'used-car',
    isNew: true,
    category: 'Gebrauchtwagen-Serie · Teil 1 von 6',
    engine: 'Motor & Flüssigkeiten prüfen',
    title: 'Gebrauchtwagen Teil 1/6: Warum der Motor beim Besichtigen KALT sein muss!',
    intro:
      'Kommst du an und der Motor schnurrt schon warm oder die Haube strahlt Hitze ab? Sofort skeptisch werden! Fast alle teuren Motorschäden (Steuerkette, Glühkerzen, Kaltstart-Rauch, Öldruck) zeigen sich am ehrlichsten in den ersten 30 Sekunden kalt.',
    disclaimer:
      'Verknüpfte Serie (Teil 1/6) · Vor der Fahrt immer kurz mit der Handfläche über die Haube/Motorabdeckung fühlen (Vorsicht: nicht verbrennen!).',
    steps: [
      {
        code: '01',
        title: 'Kalt-Test: Motorhaube & Krümmer',
        shortNote: 'Warmer Motor = Warnzeichen',
        detail:
          'Bitte den Verkäufer ausdrücklich vorher, das Auto NICHT warmzufahren. Ist der Motor dennoch warm, können Kaltstart-Rasseln, schlechtes Anspringen oder weißer Rauch bewusst versteckt worden sein.',
        symptom: 'Ausreden wie „Hab ihn kurz umgeparkt“ oder „Batterie geladen“ mit Vorsicht genießen.',
        checkTip: 'Immer auch unterm Auto auf frische Tropfen (Öl, Kühlwasser, Getriebeöl) auf dem Boden achten!',
        accent: true,
      },
      {
        code: '02',
        title: 'Öldeckel, Peilstab & Kühlwasser',
        shortNote: 'Vor dem Starten!',
        detail:
          'Ölstand prüfen (zu wenig = schlechte Pflege, zu viel = oft Ölverdünnung durch DPF/Kurzstrecke!), Deckel abnehmen (viel weißer Schlamm?!) und in den Kühlwasserbehälter schauen (Ölfilm, Rostbrühe oder fehlendes Wasser?).',
        symptom: 'Extrem sauber gewaschener Motorraum macht Öllecks unsichtbar — lieber leicht staubig und ehrlich trocken!',
        checkTip: 'Kühlmittel-Ausgleichsbehälter NIEMALS bei heißem Motor öffnen (Verbrennungsgefahr).',
      },
      {
        code: '03',
        title: 'Die ersten 10 Sekunden beim Anlassen',
        shortNote: 'Ohren auf & Auspuff ansehen',
        detail:
          'Einer startet, der andere hört bei offener Haube hin: 1–3 Sek. metallisches Rasseln = Steuerkette/Spanner! Helles Nageln = Injektor/Hydrostößel. Hinten: Blau (Öl), Weiß süßlich (Wasser), Schwarz (Luft/Einspritzung).',
        symptom: 'Rasseln oder schweres Orgeln bei kaltem Motor kostet später schnell tausende Euro.',
        checkTip: 'Geräusch sofort mit dem Handy kurz aufnehmen — zu Hause hört man Feinheiten oft viel klarer.',
      },
      {
        code: '04',
        title: 'Weiter in Teil 2/6: Lack & Unfall',
        shortNote: 'Was versteckt sich drunter?',
        detail:
          'Läuft der Motor kalt sauber, folgt sofort die Karosserie: Spaltmaße, Lackdichte in Mikrometern (µm), versteckte Spachtelstellen und die Baujahrescodes in den Scheiben.',
        symptom: '„Unfallfrei“ im Inserat stimmt leider nicht immer.',
        checkTip: 'Weiter in Teil 2/6: Karosserie, Lackdichte (µm) & Unfallspuren entlarven!',
      },
    ],
    takeaway:
      'Goldene Kaufregel: Motor muss kalt sein! Erst Flüssigkeiten & Boden checken, dann Kaltstart genau hören und Auspuff beobachten. Weiter: Teil 2/6!',
  },
  {
    id: 'used-part2-body-paint',
    tabLabel: 'Gebraucht 2/6: Lack & Unfall',
    group: 'Gebrauchtwagen (1–6)',
    kind: 'cutaway',
    isNew: true,
    category: 'Gebrauchtwagen-Serie · Teil 2 von 6',
    engine: 'Lackdichte µm & Karosserie',
    title: 'Gebrauchtwagen Teil 2/6: Lackdichte (µm), Spachtel & Unfallspuren erkennen',
    intro:
      'Ein kleiner digitaler Lackschichtdickenmesser kostet oft unter 40 € — und entlarvt in zwei Minuten nachlackierte Türen, gespachtelte Seitenteile oder schlecht reparierte Unfallschäden. Das bedeuten die Zahlen wirklich!',
    image: '/src/assets/images/diag_paint_thickness_1798342259634.jpg',
    imageAlt:
      '3D-Querschnitt einer Autokarosserie: links dünner gleichmäßiger Werkslack auf Stahl, rechts dicke gelbe Spachtelmasse unter nachlackierter Schicht mit roter Dicken-Markierung und Messsonde',
    disclaimer:
      'Schematische Funktionsdarstellung · Richtwerte variieren je nach Hersteller (manche Alu-/Japaner-Lacke sind dünner als dicke Klarlacke).',
    hotspots: [
      {
        number: '1',
        label: 'Werkslack (ca. 90–150 µm)',
        x: 25,
        y: 52,
        role: 'Auf Stahlblech liegt die originale Werkslackierung (Grundierung, Basislack, Klarlack) rundherum meist sehr gleichmäßig bei ca. 90–150 µm (Innenfalze oft dünner: 50–90 µm).',
        symptom: 'Vergleiche immer linke und rechte Seite direkt miteinander — Gleichmäßigkeit ist wichtiger als die exakte Zahl!',
        checkTip: 'Einzelne Steinschläge oder dünne Kunststoff-Stoßfänger lassen sich mit einfachen Stahl-Geräten nicht messen (Alu-fähiges Gerät wählen!).',
      },
      {
        number: '2',
        label: 'Nachlackierung (ca. 180–300 µm)',
        x: 44,
        y: 51,
        role: 'Doppelter Wert deutet auf eine reine Überlackierung hin (z. B. Parkkratzer, Neidlack oder Delle sauber rausgedrückt) — kein Weltuntergang, sollte aber ehrlich erwähnt sein.',
        symptom: 'Achte bei Tageslicht (niemals im Regen oder nachts in der Tiefgarage!) auf leichte Farbunterschiede oder „Orangenhaut“.',
        checkTip: 'Schau auch auf abgedrehte Lackkanten an Türdichtungen und Gummis.',
      },
      {
        number: '3',
        label: 'Spachtelmasse (ab ~400–1.000+ µm!)',
        x: 62,
        y: 54,
        role: 'Extrem hohe Werte (oft über 500–1.500 µm!) beweisen dicke Spachtelschichten über eingedrücktem oder gerichtetem Blech — typisch für größere Unfallschäden.',
        symptom: 'Prüfe sofort die Schrauben an Kotflügel, Haube und Türen (abgeschabter Lack an den Köpfen = Teil war ab!).',
        checkTip: 'Schau auf die eingravierten Jahreszahlen in allen Seitenscheiben — weicht eine stark ab, wurde sie getauscht.',
      },
      {
        number: '4',
        label: 'Messgerät & Spaltmaße / Rost',
        x: 76,
        y: 20,
        role: 'Spaltmaße zwischen Haube, Kotflügel und Türen müssen links und rechts gleich breit verlaufen. Unten sofort auf Schweller, Wagenheberaufnahmen & Achsaufnahmen leuchten!',
        symptom: 'Ungleichmäßige Spaltmaße oder frischer dicker schwarzer Unterbodenschutz direkt vor dem Verkauf = Warnlampe!',
        checkTip: 'Weiter in Teil 3/6: So entlarvst du Getriebe-, Kupplungs- & Fahrwerksschäden auf der Probefahrt!',
      },
    ],
    takeaway:
      '90–150 µm = meist Werk · 180–300 µm = nachlackiert · 400–1.500+ µm = Spachtel/Unfall! Immer bei Tageslicht prüfen. Weiter: Teil 3/6!',
  },
  {
    id: 'used-part3-testdrive',
    tabLabel: 'Gebraucht 3/6: Probefahrt',
    group: 'Gebrauchtwagen (1–6)',
    kind: 'used-car',
    isNew: true,
    category: 'Gebrauchtwagen-Serie · Teil 3 von 6',
    engine: 'Getriebe, Kupplung & Fahrwerk',
    title: 'Gebrauchtwagen Teil 3/6: Probefahrt-Technik — Radio AUS & genau testen!',
    intro:
      'Bei der Probefahrt wollen Verkäufer oft plaudern und das Radio läuft — genau dann überhörst du die teuren Probleme! Radio sofort aus, einmal langsam, einmal Landstraße, einmal kurz Autobahn.',
    disclaimer:
      'Verknüpfte Serie (Teil 3/6) · Zurück: Teil 2/6 · Probefahrten immer verkehrssicher und ohne gefährliche Manöver durchführen.',
    steps: [
      {
        code: '01',
        title: 'Automatik / DSG: kalt & warm testen',
        shortNote: 'R → D → Rückwärts',
        detail:
          'Alle Fahrstufen (R, N, D) mehrfach im Stand schalten: kein harter Schlag, keine lange Gedenksekunde! Sanftes Beschleunigen durch alle Gänge und leichtes Rollen bergab beobachten.',
        symptom: 'Drehzahlspringen beim Hochschalten, Ruckeln bei 1–2 oder hartes Runterschalten in den Stillstand = Getriebespülung/Mechatronik prüfen!',
        checkTip: 'Bei Wandlerautomatik (z. B. 7G-Tronic 722.9) gezielt fragen: Wann war der letzte Getriebeölwechsel?',
        accent: true,
      },
      {
        code: '02',
        title: 'Schalter: Kupplung & ZMS prüfen',
        shortNote: 'Kurz antesten',
        detail:
          'Im 3. Gang bei ca. 50 km/h kräftig Gas geben: Schnellt die Drehzahl hoch, ohne dass das Tempo steigt? Kupplung rutscht! Beim Ausmachen auf metallisches Nachklackern achten (Zweimassenschwungrad).',
        symptom: 'Kupplung greift erst ganz oben auf dem letzten Zentimeter oder Pedal pulsiert stark.',
        checkTip: 'Keinen extremen „Handbremse-Abwürge-Test“ erzwingen — der kurze Lasttest im 3. Gang ist schonender und ehrlich.',
      },
      {
        code: '03',
        title: 'Geradeauslauf, Bremse & Poltern',
        shortNote: 'Hände leicht locker',
        detail:
          'Auf gerader ebener Straße kurz testen, ob das Lenkrad mittig steht und das Auto geradeaus läuft. Bei mittlerem Tempo sanft bremsen (Lenkrad zittert? Scheiben/Querlenker!). Auf Kopfsteinpflaster auf „Klock-Klock“ hören.',
        symptom: 'Dumpfes Wummern ab 60 km/h = Radlager/Sägezahn; Klackern bei vollem Lenkeinschlag = Antriebswelle.',
        checkTip: 'Nach der Fahrt vorsichtig neben allen 4 Felgen fühlen, ob eine deutlich wärmer/heißer ist (hängender Sattel!).',
      },
      {
        code: '04',
        title: 'Klima, Heizung & alle Schalter',
        shortNote: 'Nichts vergessen',
        detail:
          'Klimaanlage auf ganz kalt (kommt wirklich eiskalte Luft?), Heizung auf warm, Sitzheizung, Fensterheber, Spiegel, Schiebedach (Wasserflecken am Himmel!), Rückfahrkamera & alle Assistenzsysteme testen.',
        symptom: '„Klima muss nur neu befüllt werden“ heißt in der Praxis extrem oft: Kondensator oder Kompressor undicht (500–1.200 €!).',
        checkTip: 'Weiter in Teil 4/6: Wie du manipulierte Tachos & frisch gelöschte Fehler entlarvst!',
      },
    ],
    takeaway:
      'Radio aus, Getriebe kalt & warm durchschalten, Geradeauslauf/Bremsen/Poltern testen — und Klima nie einfach glauben („muss nur befüllt werden“)! Weiter: Teil 4/6!',
  },
  {
    id: 'used-part4-obd-fraud',
    tabLabel: 'Gebraucht 4/6: Tacho & OBD',
    group: 'Gebrauchtwagen (1–6)',
    kind: 'used-car',
    isNew: true,
    category: 'Gebrauchtwagen-Serie · Teil 4 von 6',
    engine: 'Fehlerspeicher & Manipulation',
    title: 'Gebrauchtwagen Teil 4/6: Frisch gelöschte Fehler & Tacho-Tricks entlarven!',
    intro:
      'Ein kurzer OBD-Stecker für die Hosentasche schützt dich vor den teuersten Blender-Autos. Denn selbst wenn keine einzige Warnlampe brennt, hinterlässt ein kurz vor der Besichtigung gelöschter Fehlerspeicher eine eindeutige Spur!',
    disclaimer:
      'Verknüpfte Serie (Teil 4/6) · Zurück: Teil 3/6 · Fehlerspeicher nur mit Zustimmung des Verkäufers auslesen (niemals ungefragt löschen!).',
    steps: [
      {
        code: '01',
        title: 'Zündung AN: Leuchten ALLE Lampen kurz?',
        shortNote: '5-Sekunden-Trick',
        detail:
          'Beim Drehen auf Zündung-AN müssen Airbag, ABS, ESP, Motorkontrollleuchte und Öldruck kurz gemeinsam aufleuchten und nach dem Start wieder ausgehen. Fehlt eine komplett, wurde sie eventuell manipuliert!',
        symptom: 'Sofortiges Alarmzeichen, wenn z. B. das Airbag- oder MKL-Symbol beim Starten gar nicht erst erscheint.',
        checkTip: 'Klappt komplett ohne Tester — immer sofort bei der ersten Sitzprobe prüfen.',
      },
      {
        code: '02',
        title: 'Readiness-Codes & „km seit Löschung“!',
        shortNote: 'Geheimtipp!',
        detail:
          'Viele günstige OBD-Apps zeigen „Distance since codes cleared“ (km seit Fehlerlöschung) und „I/M Readiness“ (Abgas-Selbsttests). Steht dort „12 km“ und mehrere Tests auf „Nicht bereit“? Dann hat jemand genau vor deinem Termin den Speicher geleert!',
        symptom: 'Kein Beweis für Betrug (kann auch Batterietausch sein), aber ein riesiger Grund, sofort doppelt genau nachzufragen!',
        checkTip: 'Auch andere Steuergeräte (Getriebe, ABS, DPF-Aschemasse) zeigen bei Profis oft Hinweise auf höhere Laufleistung.',
        accent: true,
      },
      {
        code: '03',
        title: 'Verschleißbild vs. Tachostand',
        shortNote: 'Passt die Story?',
        detail:
          'Angeblich 75.000 km — aber blankpoliertes Lenkrad, durchgescheuerte Sitzwange, stark abgelaufene Pedalgummis und dritte Bremsscheibe? Alles zusammen muss eine logische Geschichte ergeben!',
        symptom: 'Extrem abgegriffene Schalter, aber gleichzeitig verdächtig neue billige Gummimatten/Lenkradbezug.',
        checkTip: 'Umgekehrt: 220.000 km Autobahn mit ehrlicher Wartungshistorie ist oft das bessere Auto als ein unklarer 90.000-km-Blender.',
      },
      {
        code: '04',
        title: 'DPF-Asche & Betriebsstunden (Diesel)',
        shortNote: 'Ehrlicher Indikator',
        detail:
          'Bei modernen Dieseln verraten DPF-Aschebeladung und Betriebsstunden des Steuergeräts oft sehr gut, ob das Auto Kurzstrecke gequält wurde oder echte Langstrecke lief.',
        symptom: 'Weiter in Teil 5/6: Papiere, FIN/VIN-Abgleich & die „Bastlerfahrzeug“-Falle!',
        checkTip: 'Weiter in Teil 5/6: Kaufvertrag, Papiere & typische Maschen durchschauen!',
      },
    ],
    takeaway:
      'Alle Warnlampen bei Zündung-AN prüfen + „km seit letzter Fehlerlöschung“ & Readiness-Codes checken — so fallen frisch gelöschte Blender sofort auf! Weiter: Teil 5/6!',
  },
  {
    id: 'used-part5-papers-law',
    tabLabel: 'Gebraucht 5/6: Papiere & Recht',
    group: 'Gebrauchtwagen (1–6)',
    kind: 'used-car',
    isNew: true,
    category: 'Gebrauchtwagen-Serie · Teil 5 von 6',
    engine: 'VIN, Verträge & Gewährleistung',
    title: 'Gebrauchtwagen Teil 5/6: Papiere, FIN-Check & die „Im Kundenauftrag“-Falle',
    intro:
      'Auch technisch perfekte Autos können ein finanzielles Desaster sein, wenn die Papiere nicht stimmen, die VIN nicht übereinstimmt oder ein Händler dir die gesetzliche Gewährleistung mit einem kleinen Trick entzieht.',
    disclaimer:
      'Verknüpfte Serie (Teil 5/6) · Zurück: Teil 4/6 · Allgemeine Praxishinweise ohne Rechtsberatung — bei Streitigkeiten anwaltlichen Rat nutzen.',
    steps: [
      {
        code: 'VIN',
        title: 'Fahrgestellnummer (FIN) an 3 Stellen!',
        shortNote: '17 Zeichen exakt gleich',
        detail:
          'Vergleiche die 17-stellige FIN im Fahrzeugschein (Teil I), Fahrzeugbrief (Teil II) und physisch eingeschlagen am Auto (z. B. Frontscheibe, Dom, B-Säule). Auch den Namen im Brief mit dem Ausweis des Verkäufers abgleichen!',
        symptom: 'Verkäufer hat angeblich „keinen Brief dabei“ oder verkauft für „einen Cousin“ ohne Vollmacht? Sofort stoppen!',
        checkTip: 'Geld niemals ohne echten Brief (Teil II), beide Schlüssel und sauber unterschriebenen Kaufvertrag übergeben.',
      },
      {
        code: 'HU',
        title: 'Alte HU-Berichte & Rechnungen!',
        shortNote: 'Beste Historie',
        detail:
          'Ein lückenloser Stapel alter TÜV-/DEKRA-Berichte und echter Werkstattrechnungen (mit Datum + km-Stand!) ist zehnmal glaubwürdiger als ein gestempeltes blankes Scheckheft aus dem Netz.',
        symptom: 'Achte bei „frisch gewechseltem Zahnriemen“ immer auf die echte Rechnung (inkl. Wasserpumpe & Datum) — nicht nur auf einen Sticker!',
        checkTip: 'Zweitschlüssel prüfen! Ein fehlender Funkschlüssel kostet bei Mercedes/modernen Pkw schnell 300–600 €.',
      },
      {
        code: 'AGB',
        title: '„Im Kundenauftrag“ & „Bastlerfahrzeug“',
        shortNote: 'Händler-Trick!',
        detail:
          'Gewerbliche Händler müssen dir grundsätzlich Sachmängelhaftung (Gewährleistung, min. 1 Jahr bei Gebrauchten) geben. Steht plötzlich „Verkauf im Kundenauftrag“ oder „Bastlerfahrzeug“, soll genau das umgangen werden!',
        symptom: 'Beim echten Privatkauf ist ein Gewährleistungsausschluss erlaubt — bei Arglist (verschwiegenem Unfall!) greift er aber trotzdem nicht.',
        checkTip: 'Alles, was der Verkäufer verspricht („unfallfrei“, „Scheckheft“, „Zahnriemen neu“), IMMER schriftlich in den Kaufvertrag schreiben!',
        accent: true,
      },
      {
        code: 'STOP',
        title: 'Druck-Verkauf & Vorauszahlungen',
        shortNote: 'Niemals hetzen lassen',
        detail:
          '„Heute kommen noch drei andere Käufer“, „Überweis schon mal 500 € Reservierung“ oder Treffen nachts auf einem dunklen Parkplatz: klassische Alarmsignale!',
        symptom: 'Weiter in Teil 6/6: Die finale Kauf-Entscheidung & dein Pflicht-Budgetpuffer!',
        checkTip: 'Weiter in Teil 6/6: Budget-Puffer & wann du sofort umdrehen solltest!',
      },
    ],
    takeaway:
      'FIN + Brief + Ausweis + 2 Schlüssel + echte HU-Berichte prüfen — alles Wichtige schriftlich festhalten und niemals unter Zeitdruck kaufen! Weiter: Teil 6/6!',
  },
  {
    id: 'used-part6-budget-checklist',
    tabLabel: 'Gebraucht 6/6: Fazit & Puffer',
    group: 'Gebrauchtwagen (1–6)',
    kind: 'used-car',
    isNew: true,
    category: 'Gebrauchtwagen-Serie · Teil 6 von 6 (Finale)',
    engine: 'Ehrliche Kalkulation',
    title: 'Gebrauchtwagen Teil 6/6: Der Pflicht-Puffer & wann du sofort gehst!',
    intro:
      'Der größte Fehler beim Gebrauchtwagenkauf: Das allerletzte verfügbare Geld exakt für den Kaufpreis auszugeben! Ein ehrlicher Rücklage-Puffer entscheidet, ob dein Auto Spaß macht oder dich nach 3 Monaten ruiniert.',
    disclaimer:
      'Abschluss der 6-teiligen Gebrauchtwagen-Serie · Nächste Frage direkt darunter: „Warum quietscht, riecht oder zittert eigentlich mein Auto?“',
    steps: [
      {
        code: '15%',
        title: 'Sofort-Puffer einplanen (10–20 %)',
        shortNote: 'Nie auf 0 € kaufen!',
        detail:
          'Rechne nach dem Kauf fest mit dem ersten „Ankommens-Paket“: Motoröl + alle Filter, evtl. Bremsflüssigkeit, ein Satz Reifen oder unerwartete Querlenker/Batterie. Bei älteren Premium-Modellen (z. B. Mercedes V6/Airmatic) lieber 2.000–3.000 € Puffer halten!',
        symptom: 'Ein billiger Luxuswagen hat immer noch die Wartungspreise eines ehemaligen 70.000-€-Neuwagens!',
        checkTip: 'Kaufpreis ist leicht — der laufende Unterhalt ist die echte Rechnung.',
        accent: true,
      },
      {
        code: 'RED',
        title: 'Sofort umdrehen, wenn…',
        shortNote: 'Keine Ausnahmen!',
        detail:
          '…der Motor ungefragt heiß war, frische Warnlampen weggedrückt wurden, die FIN/Papiere nicht stimmen, der Verkäufer eine Probefahrt oder Hebebühne verweigert oder du ein schlechtes Bauchgefühl hast.',
        symptom: 'Der nächste gute Gebrauchtwagen kommt garantiert — es gibt nie „das eine letzte Auto“.',
        checkTip: 'Nimm am besten immer einen ruhigen zweiten Blick (Freund/Mechaniker) mit — Liebe macht blind!',
      },
      {
        code: 'OK',
        title: 'Gebrauchtwagen-Check vor Kauf',
        shortNote: 'Gut investiertes Geld',
        detail:
          'Bei teureren Fahrzeugen lohnt sich ein unabhängiger Gebrauchtwagen-Check bei TÜV, DEKRA, GTÜ oder einer freien Werkstatt (ca. 80–150 €). Auf der Hebebühne sieht man Rost, Öl und Achsspiel sofort ehrlich.',
        symptom: 'Hat der Verkäufer nichts zu verbergen, stimmt er dem sofort zu.',
        checkTip: 'Echte gefundene Mängel sind zugleich dein fairstes Verhandlungsargument.',
      },
      {
        code: 'BUY',
        title: 'Nach dem Kauf: Tag-1-Reset',
        shortNote: 'Ruhiges Gewissen',
        detail:
          'Ohne eindeutige Rechnung direkt alle wichtigen Flüssigkeiten/Filter wechseln (Motoröl, Luft-, Innenraum-, Kraftstofffilter, Bremsflüssigkeit) — ab dann weißt du genau, auf welchem Stand dein Auto startet!',
        symptom: 'Und im Zweifelsfall den Service-Zähler ab jetzt auf 10–15 tkm stellen.',
        checkTip: 'Teile diese 6-teilige Serie vor dem nächsten Autokauf mit jemandem, der gerade sucht!',
      },
    ],
    takeaway:
      'Immer 10–20 % Puffer halten, zu zweit hinfahren, bei Red Flags sofort umdrehen — und ein billiger Oberklassewagen bleibt im Unterhalt Oberklasse!',
  },

  // ========== WARUM PASSIERT DAS? (6 ECHTE „DANKE DAFÜR!“-SHORTS) ==========
  {
    id: 'why-brakes-squeal',
    tabLabel: 'Warum quietschen Bremsen?',
    group: 'Warum passiert das?',
    kind: 'cutaway',
    isNew: true,
    category: 'Alltags-Aha · Bremse erklärt',
    engine: 'Physik hinter dem Quietschen',
    title: 'Warum quietschen Bremsen eigentlich? (Harmlos vs. sofort prüfen!)',
    intro:
      'Das laute Quietschen beim leichten Bremsen ist fast nie ein „Schleifen von Metall auf Metall“ — sondern reine hochfrequente Vibration zwischen Belag, Kolben und Scheibe, genau wie ein nasser Finger am Weinglas!',
    image: '/src/assets/images/diag_brake_squeal_1798342258434.jpg',
    imageAlt:
      '3D-Makro-Schnittdarstellung eines Bremsbelags an einer Bremsscheibe mit Kolben, Anti-Quietsch-Blech, leicht verglaster Reibfläche und roten akustischen Schwingungswellen',
    disclaimer:
      'Schematische Funktionsdarstellung · Bei tiefem metallischem Kratzen oder schlechter Bremswirkung sofort in die Werkstatt!',
    hotspots: [
      {
        number: '1',
        label: 'Anti-Quietsch-Blech (Shim)',
        x: 50,
        y: 26,
        role: 'Das dünne Blech/Gummi zwischen Bremskolben und Belag schluckt genau die winzigen Schwingungen, bevor sie hörbar werden.',
        symptom: 'Fehlt das Blech oder ist es beschädigt, quietscht selbst eine nagelneue Marken-Bremse beim sanften Abbremsen!',
        checkTip: 'Immer hochwertige Beläge mit vormontierten Shims kaufen — und niemals die Haltefedern weglassen.',
      },
      {
        number: '2',
        label: 'Führungen & Keramikpaste',
        x: 34,
        y: 41,
        role: 'Die kleinen Metallnasen des Belags müssen leicht im Sattelträger gleiten. Ein Hauch hochtemperaturfester Keramikpaste (NICHT auf die Reibfläche!) dämpft das Schwingen.',
        symptom: 'Trockene, verrostete Führungen klemmen den Belag fest — er vibriert hörbar oder verschleißt schief.',
        checkTip: 'Beim Belagwechsel immer alle Gleitflächen metallisch sauber bürsten und sparsam Keramikpaste nutzen (keine Kupferpaste bei Alu/ABS-Sensoren!).',
      },
      {
        number: '3',
        label: 'Verglaste Beläge & Flugrost',
        x: 50,
        y: 48,
        role: 'Wer immer nur super zaghaft bremst (oder nach starker Überhitzung), poliert die Belag-Oberfläche spiegelglatt („verglast“) — genauso quietscht harmloser Flugrost morgens nach Regen.',
        symptom: 'Morgendliches Quietschen auf den ersten 2–3 Bremsungen nach Nässe ist völlig normal und sofort wieder weg!',
        checkTip: 'Gegen leicht verglaste Beläge hilft auf freier Strecke gelegentlich 2–3 mal kräftig (aber sicher) bremsen — NICHT bei verschlissenen Belägen.',
      },
      {
        number: '4',
        label: 'Resonanz (wann es gefährlich ist)',
        x: 58,
        y: 56,
        role: 'Helles Quietschen = meist Schwingung/Schmutz/Belagmischung (oft bei harten Sportbelägen völlig typisch!). Tiefes, raues Metall-Kratzen = Belag bis auf die Trägerplatte runter!',
        symptom: 'Hörst du dunkles Schleifen/Kratzen oder rubbelt das Pedal? SOFORT stehen bleiben und Belagstärke prüfen!',
        checkTip: 'Viele Beläge haben extra ein kleines akustisches Warnblech, das kurz vor Ende laut piept — genau als Frühwarnsystem.',
      },
    ],
    takeaway:
      'Morgens nach Regen = Flugrost (harmlos). Dauerndes helles Quietschen = Vibration/Paste/Shim/Belagmischung. Tiefes Metall-Kratzen = sofort wechseln!',
  },
  {
    id: 'why-oil-mayo-cap',
    tabLabel: 'Schleim am Öldeckel?',
    group: 'Warum passiert das?',
    kind: 'cutaway',
    isNew: true,
    category: 'Alltags-Aha · Panik-Irrtum #1',
    engine: 'Kondenswasser vs. Kopfdichtung',
    title: 'Gelber Schleim am Öldeckel — sofort Kopfdichtung kaputt? (Entwarnung!)',
    intro:
      'Du schraubst den Öldeckel ab und siehst beige-gelben „Cappuccino-Schleim“ — der Schock sitzt tief! Doch gerade im Winter bei Kurzstrecke ist das in den meisten Fällen völlig harmloses Kondenswasser und KEIN Motorschaden.',
    image: '/src/assets/images/diag_oil_mayo_cap_1798342260227.jpg',
    imageAlt:
      'Zwei geöffnete Öleinfülldeckel nebeneinander: links sauberes goldbraunes Motoröl, rechts beige-gelbe cremige Kondenswasser-Emulsion mit Wassertropfen am Deckelrand',
    disclaimer:
      'Schematische Funktionsdarstellung · Im Zweifel immer Kühlmittelstand & CO₂-Test gegenprüfen — niemals raten!',
    hotspots: [
      {
        number: '1',
        label: 'Gesundes Motoröl (goldbraun / dunkel)',
        x: 26,
        y: 48,
        role: 'Am Ölmessstab tief unten aus der Ölwanne muss das Öl klar braun/schwarz und ölig wirken — frei von cremigem Schaum.',
        symptom: 'Zieh sofort den Ölmessstab: Ist dort ALLES normal und nur oben im kühlen Einfülldeckel etwas Belag? Sehr gute Nachrichten!',
        checkTip: 'Ein hoher Kunststoff-Einfüllstutzen kühlt schneller ab — genau dort sammelt sich Wasserdampf zuerst.',
      },
      {
        number: '2',
        label: 'Gelbe Emulsion (Kurzstrecken-Klassiker)',
        x: 70,
        y: 56,
        role: 'Auf kurzen Fahrten unter 10 km erreicht das Motoröl nie 90–100 °C — das bei jeder Verbrennung entstehende Wasser verdampft nicht und schlägt sich als heller Schaum im Deckel nieder.',
        symptom: 'Besonders typisch zwischen Oktober und April bei Stadt- und Pendelautos.',
        checkTip: 'Harmlos? Fahr das Auto einmal 30–60 Min. zügig warm (Landstraße/Autobahn) — der Schaum verdampft dann sichtbar!',
      },
      {
        number: '3',
        label: 'Wassertropfen & Verstopfungsgefahr',
        x: 78,
        y: 43,
        role: 'Bleibt die feuchte Pampe den ganzen Winter über stehen, kann sie im Extremfall bei Frost die Kurbelgehäuseentlüftung einfrieren lassen!',
        symptom: 'Zudem verdünnt Kurzstrecke das Öl mit Kraftstoff und lässt Säuren entstehen.',
        checkTip: 'Kurzstrecken-Autos deshalb lieber 1x jährlich / alle 10 tkm frisches Öl gönnen.',
      },
      {
        number: '4',
        label: 'Wann es WIRKLICH die Kopfdichtung ist',
        x: 50,
        y: 76,
        role: 'Warnsignale: 1. Kühlwasser verschwindet regelmäßig, 2. Schlamm auch tief am Ölmessstab, 3. Ölfilm im Ausgleichsbehälter, 4. dauerhafter süßlicher weißer Rauch.',
        symptom: 'Erst wenn DIESE Zeichen dazukommen, ist der CO₂-Test bzw. Wärmetauscher-Check angesagt!',
        checkTip: 'Lass dir in keiner Werkstatt sofort eine teure Kopfdichtung einreden, nur weil der kalte Winterdeckel leicht weiß war!',
      },
    ],
    takeaway:
      'Nur im Deckel + Wasser voll + Peilstab sauber = meist harmlose Kurzstrecke! Erst bei Wasserverlust, Schlamm am Peilstab & Druck im Behälter wird’s ernst.',
  },
  {
    id: 'why-ac-smells-moldy',
    tabLabel: 'Klima riecht muffig?',
    group: 'Warum passiert das?',
    kind: 'everyday-why',
    isNew: true,
    category: 'Alltags-Aha · Klima & Luft',
    engine: 'Alle Pkw mit Klimaanlage',
    title: 'Warum riecht die Klimaanlage muffig — und der 5-Minuten-Trick dagegen!',
    intro:
      'Du startest das Auto, die Lüftung geht an und es riecht nach nassem Keller oder Essig? Die Ursache sind fast immer feuchte Bakterien und Pilze tief drin am Verdampfer — und du kannst es für 0 Euro verhindern!',
    disclaimer:
      'Einfacher Alltagstipp: Schon ein frischer Aktivkohle-Innenraumfilter wirkt zusätzlich sofort spürbar gegen Gerüche & Pollen.',
    steps: [
      {
        code: '01',
        title: 'Was da wirklich stinkt: der Verdampfer',
        shortNote: 'Kalt + dunkel + feucht',
        detail:
          'Die Klimaanlage entzieht der Luft Feuchtigkeit — am eiskalten Wärmetauscher (Verdampfer) hinterm Armaturenbrett sammelt sich ständig Kondenswasser. Schaltest du den Motor sofort ab, bleibt es dort warm-feucht stehen.',
        symptom: 'Perfekter Nährboden für Bakterien und Schimmelpilze — genau das riecht nach „nassem Lappen“.',
        checkTip: 'Die kleine Wasserpfütze unterm Auto nach einer Sommerfahrt ist übrigens völlig normal (genau dieses Kondenswasser!).',
      },
      {
        code: '02',
        title: 'Der 0-Euro-Trick: 5 Min. vorher A/C AUS!',
        shortNote: 'Lüftung weiterlaufen',
        detail:
          'Drücke einfach 3–5 Minuten vor dem Ziel nur den A/C-Knopf aus — das Gebläse läuft ganz normal weiter! Der Fahrtwind trocknet den Verdampfer komplett trocken, bevor du parkst.',
        symptom: 'Kein Wasser = keine Bakterien = kein muffiger Geruch mehr.',
        checkTip: 'Macht man das regelmäßig, hält eine Desinfektion Jahre lang.',
        accent: true,
      },
      {
        code: '03',
        title: 'Innenraumfilter (Aktivkohle) wechseln',
        shortNote: '1× im Jahr!',
        detail:
          'Ein klitschnasser, zugesetzter Pollenfilter sammelt Laub, Abgase und Schimmelsporen — und kostet im Zubehör oft nur 15–25 €. Mit Aktivkohle filtert er zusätzlich Dieselgerüche und Feinstaub heraus.',
        symptom: 'Dauernd beschlagene Scheiben im Herbst sind oft ein völlig verstopfter Innenraumfilter!',
        checkTip: 'Auch den Laubfang-Wasserablauf unter der Windschutzscheibe sauber halten — sonst schwappt Regenwasser in die Lüftung.',
      },
      {
        code: '04',
        title: 'Klima auch im Winter regelmäßig an!',
        shortNote: 'Dichtungen schmieren',
        detail:
          'Schalte die Klimaanlage auch im Winter 1–2 mal im Monat für 10 Minuten ein: Das entfeuchtet blitzschnell beschlagene Scheiben UND schmiert die Dichtringe im Kompressor mit Kältemittelöl.',
        symptom: 'Monatelang komplett ausgeschaltet = Dichtungen trocknen aus, Kältemittel entweicht schleichend.',
        checkTip: 'Bei dauerhaftem Muffelgeruch hilft eine echte Verdampfer-Reinigung (besser als reine Duft-Sprühbomben).',
      },
    ],
    takeaway:
      '3–5 Min. vor Ankunft A/C aus (Lüftung an!), 1× jährlich Aktivkohlefilter wechseln und die Klima auch im Winter ab und zu laufen lassen!',
  },
  {
    id: 'why-steering-vibrates',
    tabLabel: 'Warum zittert Lenkrad?',
    group: 'Warum passiert das?',
    kind: 'everyday-why',
    isNew: true,
    category: 'Alltags-Aha · Schnell-Diagnose',
    engine: 'Tempo vs. Bremse vs. Gas',
    title: 'Lenkrad zittert? An Tempo, Bremse oder Gas erkennst du sofort die Ursache!',
    intro:
      'Zitterndes Lenkrad heißt nicht automatisch „Reifen auswuchten“! Der genaue Moment, WANN es wackelt, verrät dir mit erstaunlicher Treffsicherheit das schuldige Bauteil.',
    disclaimer:
      'Starkes Schlagen im Lenkrad sofort prüfen lassen — lose Radschrauben zuerst ausschließen!',
    steps: [
      {
        code: '100',
        title: 'Nur bei 80–120 km/h (ohne Bremsen)',
        shortNote: 'Meist Unwucht / Rad',
        detail:
          'Zittert es in einem festen Tempobereich (klassisch 90–110 km/h) und wird drüber teils wieder ruhiger? Fast immer eine fehlende Auswuchtmasse, Matsch/Eis in der Felge, ein Höhenschlag oder lose Radschrauben!',
        symptom: 'Typisch direkt nach dem Räderwechsel oder einem Schlagloch.',
        checkTip: 'Erster Check (gratis): Radschrauben mit Drehmoment prüfen + Innenseite der Felge auf Dreck/Eisklumpen absuchen!',
        accent: true,
      },
      {
        code: 'BRA',
        title: 'NUR beim Bremsen',
        shortNote: 'Scheiben / Querlenker',
        detail:
          'Schlägt das Lenkrad ausschließlich beim Betätigen der Bremse (besonders aus höherem Tempo), sind oft die Bremsscheiben verzogen (Dickenabweichung), Radnabe rostig oder die vorderen Querlenkerlager weich!',
        symptom: 'Neue Scheiben fangen nach 2.000 km wieder an zu zittern? Meist war die Radnabe darunter nicht metallisch sauber — oder das Querlenkerlager ist hin!',
        checkTip: 'Vibrationen im Bremspedal/Sitz deuten oft eher auf hinten; im Lenkrad eher auf die Vorderachse.',
      },
      {
        code: 'GAS',
        title: 'NUR beim Beschleunigen',
        shortNote: 'Antrieb / Motorlager',
        detail:
          'Wackelt die ganze Vorderachse genau dann, wenn du Gas gibst — und hört es in der Sekunde auf, in der du vom Gas gehst? Sehr starker Hinweis auf das innere Gelenk der Antriebswelle (oder Hardyscheibe / Motorlager).',
        symptom: 'Typisch an leichten Autobahn-Steigungen unter kräftigem Durchzug.',
        checkTip: 'Nicht mit einer simplen Reifenunwucht verwechseln!',
      },
      {
        code: 'LOW',
        title: 'Schon im Stand an der Ampel',
        shortNote: 'Motorlager / Leerlauf',
        detail:
          'Brummt und vibriert das ganze Lenkrad bereits im Stillstand (besonders bei eingelegtem D)? Häufig verhärtete oder abgerissene Motor-/Getriebelager oder unrunder Motorlauf (Zündspule, Injektor).',
        symptom: 'Wird es in „N“ sofort viel ruhiger als in „D“? Klassiker für müde Motorlager!',
        checkTip: 'Zeitpunkt notieren (Tempo / Bremse / Gas / Stand) — das halbiert jede Diagnose sofort.',
      },
    ],
    takeaway:
      '80–120 km/h = Wuchten/Felge · Nur beim Bremsen = Scheibe/Nabe/Querlenker · Nur unter Gas = Antriebswelle · Im Stand = Motorlager!',
  },
  {
    id: 'why-car-pulls-side',
    tabLabel: 'Warum zieht Auto weg?',
    group: 'Warum passiert das?',
    kind: 'everyday-why',
    isNew: true,
    category: 'Alltags-Aha · Geradeauslauf',
    engine: 'Reifen, Spur & Bremse',
    title: 'Warum zieht mein Auto zur Seite — oder fährt Reifen schief ab?',
    intro:
      'Auf ebener Straße kurz das Lenkrad entlasten und das Auto wandert sofort nach rechts oder links weg? Bevor du direkt eine teure Achsvermessung buchst, prüfe erst diese drei banalen Dinge!',
    disclaimer:
      'Die leichte Straßenwölbung (Wasserablauf nach rechts) lässt fast jedes Auto ganz minimal nach rechts laufen — erst auf wirklich ebener Fahrbahn vergleichen.',
    steps: [
      {
        code: '01',
        title: 'Luftdruck & Straßenwölbung zuerst',
        shortNote: 'Kostenlos prüfen',
        detail:
          'Schon 0,4–0,5 bar weniger Luftdruck auf einer Seite lässt ein Auto spürbar zu dieser Seite ziehen! Und jede normale Straße fällt ganz leicht nach rechts ab, damit Regen abläuft.',
        symptom: 'Oft völlig unnötig bezahlte Achsvermessung wegen einem simplen schleichenden Plattfuß.',
        checkTip: 'Reifenkalt alle 4 Räder exakt auf Sollwert bringen, dann auf flacher Strecke gegenprüfen.',
        accent: true,
      },
      {
        code: '02',
        title: 'Hängender Bremssattel (einseitig)',
        shortNote: 'Fühl-Test!',
        detail:
          'Klemmt ein Bremssattel vorne rechts, bremst dieses eine Rad dauerhaft leicht mit — das Auto zieht spürbar nach rechts, verbraucht mehr und die Felge wird glühend heiß!',
        symptom: 'Nach 10 km Fahrt vorsichtig die Nähe jeder Felge vergleichen (Vorsicht: nicht verbrennen!) + leichter Brandgeruch.',
        checkTip: 'Bei heißer Felge nicht lange weiterfahren — Gefahr für Radlager, Bremsflüssigkeit und Scheibe.',
      },
      {
        code: '03',
        title: 'Schiefes Lenkrad & Reifenbild lesen',
        shortNote: 'Spur vs. Sturz',
        detail:
          'Innenkante glatt abgefahren = oft zu viel Nachspur oder negativer Sturz / tiefe Tieferlegung. Außenkante glatt = zu viel Vorspur. Mitte glatt = zu viel Luftdruck. Beide Ränder glatt = zu wenig Luftdruck!',
        symptom: 'Dein Reifenprofil liest sich genau wie eine Diagnose-Akte — schau immer auch an die schwer sichtbare INNENkante!',
        checkTip: 'Vorderräder voll einschlagen, dann siehst du die Innenkante sofort ohne Hebebühne.',
      },
      {
        code: '04',
        title: 'Wann es die Achsgelenke sind',
        shortNote: 'Erst reparieren, dann vermessen',
        detail:
          'Hat ein Querlenker, Traggelenk oder Spurstangenkopf Spiel, hilft die beste Achsvermessung nicht — der Winkel wandert beim Fahren sofort wieder weg.',
        symptom: 'Auch einseitig unterschiedliches Profil (Reifen links/rechts getauscht) oder „Sägezahn“ lässt das Auto ziehen.',
        checkTip: 'Immer erst Spiel beheben, dann sauber vermessen!',
      },
    ],
    takeaway:
      'Erst Luftdruck → Felgentemperatur (Sattel!) → Reifen-Innenkante ansehen → Spiel prüfen → erst dann vermessen lassen!',
  },
  {
    id: 'why-exhaust-water-smell',
    tabLabel: 'Gerüche & Wasser im Auspuff',
    group: 'Warum passiert das?',
    kind: 'everyday-why',
    isNew: true,
    category: 'Alltags-Aha · Deine Nase als Tester',
    engine: 'Harmlos vs. Alarmsignal',
    title: 'Wasser aus dem Auspuff & komische Gerüche: Was ist normal — was nicht?',
    intro:
      'Deine Nase ist eines der besten kostenlosen Diagnose-Werkzeuge am Auto! Vom völlig normalen Wasser-Rinnsal aus dem Endrohr bis zum faulen-Eier-Geruch oder süßlichem Kühlmittel — das steckt dahinter.',
    disclaimer:
      'Bei starkem Brandgeruch, Qualm oder plötzlich steigender Temperatur immer sofort sicher anhalten und Motor aus!',
    steps: [
      {
        code: 'H₂O',
        title: 'Wasser aus dem Auspuff = NORMAL!',
        shortNote: 'Reine Chemie',
        detail:
          'Bei der Verbrennung von Benzin oder Diesel entsteht zwangsläufig Wasserdampf (pro Liter Sprit etwa ein Liter Wasser!). Im kalten Auspuff kondensiert er und tropft morgens völlig harmlos hinten heraus.',
        symptom: 'Entwarnung: Geruchloses klares Wasser + leichter Dampf auf den ersten Minuten bei Kälte sind absolut gesund.',
        checkTip: 'Erst wenn dauerhaft dichter Dampf bei warmem Motor süßlich riecht UND Kühlwasser fehlt, wird’s ernst.',
      },
      {
        code: 'EI',
        title: '„Faule Eier“ (Schwefelgeruch)',
        shortNote: 'Katalysator / Kraftstoff',
        detail:
          'Ein kurzer Geruch nach faulen Eiern entsteht manchmal im Katalysator bei schwefelhaltigem Sprit oder nach langer Schleichfahrt mit plötzlichem Vollgas (Schwefelwasserstoff).',
        symptom: 'Bleibt der Geruch dauerhaft stark? Gemisch (zu fett!) oder alternden Kat prüfen lassen.',
        checkTip: 'Nach frischem Volltanken an einer anderen Tankstelle beobachten.',
      },
      {
        code: 'ÖL',
        title: 'Verbranntes Öl vs. verbrannte Kupplung',
        shortNote: '2 klare Gerüche',
        detail:
          'Öl auf dem heißen Krümmer riecht stechend-fettig nach „alter Frittenbude / heißem Metall“ (z. B. Ventildeckeldichtung!). Kupplung/Bremse riecht extrem beißend, scharf-süßlich nach verbrannter Chemie.',
        symptom: 'Beide riechen über die Lüftung sofort im Innenraum — niemals ignorieren (Brandgefahr bei Öl am Krümmer!).',
        checkTip: 'Sofort vorsichtig schauen, welche Ecke qualmt oder welche Felge heiß ist.',
        accent: true,
      },
      {
        code: 'SÜSS',
        title: 'Süßlicher Maggi-/Sirup-Geruch',
        shortNote: 'Kühlmittel-Leck!',
        detail:
          'Riecht es vorne am Motor oder direkt aus der Lüftung eigenartig süßlich (oft zusammen mit plötzlich beschlagenen Scheiben!), ist fast immer heißes Kühlmittel undicht — z. B. Schlauch, Flansch oder Heizungswärmetauscher.',
        symptom: 'Schnell den Kühlmittelstand kontrollieren (nur im kalten Zustand!).',
        checkTip: 'Lecks verdampfen oft sofort am warmen Block und hinterlassen weiße/rosa Krusten.',
      },
    ],
    takeaway:
      'Klares Tropfwasser hinten = normal · Faule Eier = Kat/Gemisch · Stechend-fettig = Öl am heißen Krümmer · Süßlich = Kühlmittel-Leck!',
  },

  // ========== OEM & ORIGINAL (TEIL 1–3) ==========
  {
    id: 'oem-part1-truth',
    tabLabel: 'OEM 1/3: Die Wahrheit',
    group: 'OEM & Original (1–3)',
    kind: 'cutaway',
    isNew: true,
    category: 'Teile-Wahrheit · Teil 1 von 3',
    engine: 'Original vs. OEM vs. OES vs. Aftermarket',
    title: 'OEM, OES, Original & Nachbau: Die ungeschönte Wahrheit über Autoteile!',
    intro:
      'Viele glauben, Mercedes, VW oder BMW würden jede Bremsscheibe, jeden Querlenker und jeden Luftfilter selbst bauen. Die Wahrheit? Ein riesiger Teil kommt von spezialisierten Zulieferern — oft vom exakt selben Band zum halben Preis!',
    image: '/src/assets/images/diag_oem_compare_1798342260883.jpg',
    imageAlt:
      'Zwei identisch gefräste Aluminium-Autoteile symmetrisch nebeneinander: links mit neutraler dunkler Verpackung, rechts durch eine rote Linie getrennt — Symbol für Originalteil vs. identisches OEM-Teil',
    disclaimer:
      'Schematische Funktionsdarstellung · Verknüpfte Mini-Serie (Teil 1/3) · Gilt sinngemäß für fast alle Automarken.',
    hotspots: [
      {
        number: '1',
        label: 'Originalteil (im Autohersteller-Karton)',
        x: 12,
        y: 48,
        role: 'Kommt über die offizielle Logistik der Automarke — mit eigenem Logo, Teilenummer, Qualitätskontrolle und hohem Marken-Aufschlag.',
        symptom: 'Tadellose Passgenauigkeit und volle Garantieabwicklung — aber oft 40 bis 120 % teurer als der direkte Zulieferer!',
        checkTip: 'Manchmal lohnt es sich trotzdem (dazu gleich mehr in Teil 2/3!).',
      },
      {
        number: '2',
        label: 'OEM / OES (Erstausrüster-Marke)',
        x: 33,
        y: 52,
        role: 'OEM = Zulieferer, der das Auto ab Werk beliefert (z. B. Bosch, Lemförder, Mahle, Mann, ATE, Sachs, ZF, Brembo, Bilstein, Valeo). OES = liefert genau dieses Teil in Erstausrüsterqualität für die Werkstatt!',
        symptom: 'Bekanntes Insider-Detail: Bei manchen OEM-Teilen (z. B. Querlenkern) wurde das Mercedes-Logo sauber ab Werk weggefräst — genau dasselbe Gussteil!',
        checkTip: 'Merke: „Erstausrüsterqualität“ auf dem Karton ist ein ungeschützter Werbebegriff — entscheidend ist die echte Zulieferer-Marke!',
      },
      {
        number: '3',
        label: 'Identische Fertigung — aber nicht immer!',
        x: 68,
        y: 52,
        role: 'Die ehrliche Wahrheit, die viele verschweigen: Nicht JEDES Aftermarket-Teil derselben Marke stammt automatisch aus derselben Linie. Manche Zulieferer bieten eine günstige „Zweitlinie“ mit leicht anderen Mischungen an.',
        symptom: 'Trotzdem sind echte Marken-Teile im freien Handel meist preis-leistungs-unschlagbar.',
        checkTip: 'Über die exakte Original-Teilenummer (OE-Nummer!) vergleichen, nicht nur nach „Auto-Modell“!',
      },
      {
        number: '4',
        label: 'Günstiger Nachbau (No-Name)',
        x: 50,
        y: 74,
        role: 'Komplett unabhängig nachgebaut — teils okay für simple Plastikclips, aber bei Sensoren, Dichtungsgummi, Querlenkern oder Bremsen oft extrem kurze Lebensdauer oder falsche Werte!',
        symptom: 'Wer einen Billig-Kurbelwellensensor oder No-Name-LMM verbaut, baut das Teil oft zweimal aus und zahlt am Ende doppelt!',
        checkTip: 'Weiter in Teil 2/3: Konkrete Liste — wann Original kaufen und wann OEM-Marke völlig reicht!',
      },
    ],
    takeaway:
      'Automarken bauen kaum Verschleißteile selbst! Marken-OEM spart oft 50 % — aber „Erstausrüsterqualität“ ist kein Siegel. Weiter: Teil 2/3!',
  },
  {
    id: 'oem-part2-when-original',
    tabLabel: 'OEM 2/3: Was wo kaufen?',
    group: 'OEM & Original (1–3)',
    kind: 'oem-guide',
    isNew: true,
    category: 'Teile-Wahrheit · Teil 2 von 3',
    engine: 'Praktische Kauf-Entscheidung',
    title: 'OEM Teil 2/3: Wann wirklich Original — und wann OEM-Marke die schlauere Wahl ist',
    intro:
      'Es gibt Teile, bei denen ich im Traum nicht am Marken-OEM vorbeikaufen würde — und andere, bei denen ich bewusst zum Original-Karton vom Tresen greife. Hier ist die ehrliche Schrauber-Aufteilung!',
    disclaimer:
      'Verknüpfte Mini-Serie (Teil 2/3) · Zurück: Teil 1/3 · Persönliche Werkstatt-Praxis, je nach Modell & Baujahr prüfen.',
    steps: [
      {
        code: 'OEM',
        title: 'Hier reicht OEM-Marke fast immer!',
        shortNote: 'Spart 40–60 % Geld',
        detail:
          'Bremsscheiben & -beläge (ATE, Brembo, Textar), Filter (Mann, Mahle, Hengst), Zünd-/Glühkerzen (NGK, Bosch, Beru), Querlenker/Lager (Lemförder, TRW, Meyle HD), Dämpfer (Sachs, Bilstein), Riemen (Conti, Gates, INA).',
        symptom: 'Genau dieselbe Leistung im Alltag wie der teure Logo-Karton.',
        checkTip: 'Achte immer auf die exakte Fahrzeug- & Ausstattungs-Zuordnung (z. B. Sportbremse vs. Serie).',
        accent: true,
      },
      {
        code: 'OE!',
        title: 'Hier lieber ORIGINAL (Tresen)!',
        shortNote: 'Wenn’s tief im Motor steckt',
        detail:
          'Spezielle Motordichtungen (z. B. Ölkühler/Thermostat-O-Ringe, rote Turbodichtung), Kurbelgehäuse-Entlüftung, Steuerkette/Spanner bei sensiblen Motoren, Kunststoff-Flansche, Stoppkabel und fahrzeugspezifische Sensoren!',
        symptom: 'Wenn eine 12-€-Billigdichtung im V-Raum nach 8 Monaten leckt, zahlst du wieder 10 Stunden Arbeitszeit!',
        checkTip: 'Grundregel: Je teurer die Einbauzeit, desto eher Original oder allerhöchster Zulieferer-Standard.',
      },
      {
        code: 'SENS',
        title: 'Sensoren: empfindliches Thema!',
        shortNote: 'Bosch / Continental / Hella / OE',
        detail:
          'Gerade Luftmassenmesser, Differenzdrucksensoren, NOx-Sonden, Kurbelwellen- und Nockenwellensensoren machen mit No-Name-Ware ständig mysteriöse Folgefehler (trotz „neuem Teil“!).',
        symptom: 'Neuteil eingebaut, Fehler trotzdem da = klassische Billig-Sensor-Falle.',
        checkTip: 'Hier nur exakt denselben Erstausrüster nehmen, der auch ab Werk drin saß — oder direkt Original.',
      },
      {
        code: 'ÖL',
        title: 'Öl & Flüssigkeiten: Freigabe zählt!',
        shortNote: 'Nicht nur „5W-30“',
        detail:
          'Nie nur auf die Viskosität schauen — bei Mercedes immer die exakte MB-Freigabenummer (z. B. 229.51 / 229.52 für DPF-Diesel, 229.5 für viele Benziner, 236.14/.15 für 7G-Tronic!) prüfen.',
        symptom: 'Falsches Öl ruiniert DPF, Steuerkette oder Getriebe schleichend.',
        checkTip: 'Weiter in Teil 3/3: Die große Gefahr mit gefälschten „Original“-Teilen im Internet!',
      },
    ],
    takeaway:
      'Einfach zu wechselnde Verschleißteile = Top-OEM-Marke. Tief verbaute Dichtungen, heikle Sensoren & Kette = lieber Original! Weiter: Teil 3/3!',
  },
  {
    id: 'oem-part3-fake-parts',
    tabLabel: 'OEM 3/3: Fälschungen',
    group: 'OEM & Original (1–3)',
    kind: 'oem-guide',
    isNew: true,
    category: 'Teile-Wahrheit · Teil 3 von 3 (Finale)',
    engine: 'Plagiate im Netz erkennen',
    title: 'OEM Teil 3/3: Gefälschte Autoteile & Billig-Öl — so fällst du nicht drauf rein!',
    intro:
      'Zündkerzen mit falschem Wärmewert, Bremsbeläge aus gepresster Pappe/Schrott, gefälschte „Original“-Sensoren und umgefülltes Billig-Öl im Markenkanister: Auf anonymen Online-Marktplätzen blüht das Geschäft mit Fälschungen.',
    disclaimer:
      'Abschluss der 3-teiligen OEM-Serie · Zu gute Preise sind bei sicherheitsrelevanten Markenteilen fast immer ein Warnsignal!',
    steps: [
      {
        code: 'PREIS',
        title: 'Der unrealistische Preis-Test',
        shortNote: 'Zu billig = verdächtig',
        detail:
          'Kostet eine Marken-Iridium-Zündkerze oder ein Marken-LMM überall ca. 140 € — und ein unbekannter Marktplatz-Händler verkauft sie „NEU & ORIGINAL“ für 39 €? Zu 99 % ein Plagiat oder B-Ware!',
        symptom: 'Besonders häufig gefälscht: Zündkerzen, Zündspulen, Bremsbeläge, Ölfilter, LMM, NOx-Sensoren und Marken-Motoröl!',
        checkTip: 'Lieber bei etablierten Fachhändlern oder direkt beim Hersteller kaufen — niemals aus unklarer Quelle.',
        accent: true,
      },
      {
        code: 'QR',
        title: 'Hologramm, QR-Code & Druckbild',
        shortNote: 'Direkt prüfen',
        detail:
          'Große Marken (z. B. Bosch, Mann, Mahle, NGK, Castrol) drucken heute fälschungssichere Sicherheitsetiketten & QR-Codes auf den Karton. Rechtschreibfehler, unscharfe Logos oder fehlendes Siegel = Finger weg!',
        symptom: 'Gefälschte Zündkerzen können brechen und deinen ganzen Motor zerstören — wegen 10 € Ersparnis!',
        checkTip: 'Code kurz direkt über die offizielle Website des Herstellers gegenprüfen.',
      },
      {
        code: 'ÖL',
        title: 'Motoröl-Fälschungen erkennen',
        shortNote: 'Verschluss & Chargendruck',
        detail:
          'Schlecht versiegelte Kappen, schief geklebte Etiketten, fehlender laser-geprägter Chargencode oder leicht untypische Farbe/Geruch. Ein Motorschaden durch falsches Öl ist extrem teuer.',
        symptom: 'Bei Markenölen gilt: Immer direkt vom autorisierten Händler statt vom billigsten Drittanbieter!',
        checkTip: 'Alten Kanister-Rest im Zweifel kurz neben eine frische Abfüllung halten.',
      },
      {
        code: 'FAZIT',
        title: 'Die sichere Einkaufs-Formel',
        shortNote: 'Rechnung aufheben',
        detail:
          '1. Richtige OE-Nummer prüfen · 2. Echte OEM-Marke oder Original wählen · 3. Bei seriösem Fachhändler bestellen · 4. Rechnung aufheben (Garantie + Nachweis beim Wiederverkauf!).',
        symptom: 'Gute Teile halten doppelt so lang und schützen deine Sicherheit beim Bremsen bei 180 km/h.',
        checkTip: 'Teile diese 3-teilige OEM-Serie mit jedem, der Autoteile online bestellt!',
      },
    ],
    takeaway:
      'Finger weg von 70-%-Rabatt-„Originalteilen“ auf Marktplätzen! Sicherheits- & Motorteile immer nur bei seriösen Fachhändlern und mit QR-/Siegel-Check kaufen.',
  },
];
