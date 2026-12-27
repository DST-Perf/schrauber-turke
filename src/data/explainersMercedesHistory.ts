import type { ExplainerTopic } from './explainers';

export const EXPLAINERS_MERCEDES_HISTORY: ExplainerTopic[] = [
  {
    id: 'mb-hist-01-origins',
    tabLabel: '01 · Ursprung (1886–1926)',
    group: 'Mercedes-Historie (1–12)',
    kind: 'mb-timeline',
    isNew: true,
    category: 'Mercedes-Geschichte · Teil 1 von 12',
    engine: 'Benz · Daimler · Maybach · Jellinek',
    title: 'Mercedes-Historie 1/12: Wie aus zwei Erfindern & einer Tochter der Stern entstand',
    intro:
      'Warum heißt ein Auto von Carl Benz eigentlich „Mercedes“ — und gar nicht „Benz“? Hinter dem Stern stecken zwei Pioniere, die mutigste erste Fernfahrt der Welt und der Vorname einer zehnjährigen Tochter!',
    disclaimer:
      'Verknüpfte Historien-Serie (Teil 1/12) · Weiter: Teil 2/12 (Die Sicherheits-Erfindungen von Mercedes-Benz).',
    steps: [
      {
        code: '1886',
        title: 'Patent-Motorwagen (Carl Benz)',
        shortNote: 'Die Geburtsstunde',
        detail:
          'Am 29. Januar 1886 meldete Carl Benz in Mannheim das Patent für das erste echte Automobil an (Dreirad mit Verbrenner). Fast zeitgleich baute Gottlieb Daimler mit Wilhelm Maybach in Cannstatt seine erste Motorkutsche.',
        symptom: 'Spannendes Detail: Benz und Daimler lebten kaum 100 km voneinander entfernt — und begegneten sich wohl nie persönlich!',
        checkTip: 'Der Stern steht übrigens seit 1909 für Daimlers Motoren zu Land, zu Wasser und in der Luft.',
      },
      {
        code: '1888',
        title: 'Bertha Benz: Erste Fernfahrt!',
        shortNote: '106 km ohne Erlaubnis',
        detail:
          'Ohne Wissen ihres Mannes fuhr Bertha Benz mit ihren zwei Söhnen von Mannheim nach Pforzheim: Sie reinigte die verstopfte Benzinleitung mit einer Hutnadel, flickte eine Zündleitung mit einem Strumpfband und erfand nebenbei den Bremsbelag!',
        symptom: 'In Wiesloch kaufte sie Waschbenzin in der Apotheke — der ersten „Tankstelle“ der Welt.',
        checkTip: 'Ohne Berthas Mut hätte die Welt den Patent-Motorwagen vielleicht für zu kompliziert gehalten.',
        accent: true,
      },
      {
        code: '1900',
        title: 'Wie der Name „Mercédès“ entstand',
        shortNote: 'Emil Jellineks Tochter',
        detail:
          'Der wohlhabende Geschäftsmann und Rennfahrer Emil Jellinek bestellte bei Daimler 36 moderne Renn-/Reisewagen — unter einer Bedingung: Die Autos sollten nach seiner Tochter Mercédès heißen!',
        symptom: 'Der „Mercedes 35 PS“ (1900/01) gilt durch tiefen Schwerpunkt und Wabenkühler als erstes wirklich modernes Auto.',
        checkTip: 'Der Name wurde so erfolgreich, dass er sich weltweit sofort einprägte.',
      },
      {
        code: '1926',
        title: 'Fusion zu Mercedes-Benz',
        shortNote: 'Stern + Lorbeerkranz',
        detail:
          'In wirtschaftlich schweren Zeiten schlossen sich Benz & Cie. (Lorbeerkranz) und Daimler-Motoren-Gesellschaft (Stern) 1926 zusammen: So entstand das berühmte kombinierte Markenzeichen und die Marke „Mercedes-Benz“.',
        symptom: 'Der erste gemeinsame Start einer Weltmarke, die das Auto mehrfach neu erfunden hat.',
        checkTip: 'Weiter in Teil 2/12: Welche Sicherheits-Erfindungen heute in fast JEDEM Auto stecken!',
      },
    ],
    takeaway:
      '1886 Patent-Motorwagen → 1888 Bertha Benz → 1900 Tochter Mercédès → 1926 Fusion zu Mercedes-Benz. Weiter in Teil 2/12!',
  },
  {
    id: 'mb-hist-02-inventions',
    tabLabel: '02 · Pionier-Technik',
    group: 'Mercedes-Historie (1–12)',
    kind: 'mb-timeline',
    isNew: true,
    category: 'Mercedes-Geschichte · Teil 2 von 12',
    engine: 'Was Mercedes erfand',
    title: 'Mercedes-Historie 2/12: Diese 4 Erfindungen retten heute in JEDEM Auto Leben!',
    intro:
      'Viele denken bei Mercedes zuerst an Luxus — in Wahrheit hat kaum ein Hersteller so viele heute völlig selbstverständliche Sicherheitssysteme in Serie gebracht. Fast jedes Auto auf der Straße fährt heute mit dieser DNA.',
    disclaimer:
      'Verknüpfte Historien-Serie (Teil 2/12) · Weiter: Teil 3/12 (Wie Mercedes-Namen & W/S/X-Codes funktionieren).',
    steps: [
      {
        code: '1951',
        title: 'Knautschzone (Béla Barényi)',
        shortNote: 'Serienstart 1959 (W111)',
        detail:
          'Früher glaubten alle: „Je steifer ein Auto, desto sicherer.“ Mercedes-Ingenieur Béla Barényi bewies das Gegenteil: Eine starre Sicherheitsfahrgastzelle in der Mitte — vorne und hinten gezielt verformbare Zonen, die Aufprallenergie schlucken!',
        symptom: 'Premiere in Serie in der „Heckflosse“ (W111) — noch heute das Grundprinzip jedes modernen Pkw.',
        checkTip: 'Einziger Grund, warum moderne Autos nach einem Crash oft dramatischer aussehen, die Insassen aber unverletzt aussteigen.',
      },
      {
        code: '1978',
        title: 'ABS in Serie (W116 S-Klasse)',
        shortNote: 'Gemeinsam mit Bosch',
        detail:
          '1978 brachte die S-Klasse (W116) das elektronische Anti-Blockier-System (ABS) erstmals weltweit in Serie — ab da blieb ein Auto selbst bei einer Vollbremsung lenkbar!',
        symptom: 'Seit 2004 in jedem neuen Pkw in der EU gesetzlich Pflicht.',
        checkTip: 'Zuvor blockierten die Räder sofort und man rutschte unkontrollierbar geradeaus.',
      },
      {
        code: '1981',
        title: 'Airbag + Gurtstraffer (W126)',
        shortNote: 'Das Duo in Serie',
        detail:
          '1981 führte Mercedes den Fahrer-Airbag zusammen mit dem pyrotechnischen Gurtstraffer in der S-Klasse (W126) in Serie ein — wenige Jahre später folgte der Beifahrer-Airbag.',
        symptom: 'Die enorme Schutzwirkung entsteht immer nur im perfekten Zusammenspiel aus Gurtstraffer + Airbag!',
        checkTip: 'Weiterentwickelt zu Seiten-, Kopf-, Knie- und sogar Gurtairbags.',
        accent: true,
      },
      {
        code: '1995+',
        title: 'ESP (1995) & Pre-Safe (2002)',
        shortNote: 'Schleuderschutz & Vorsorge',
        detail:
          'Nach dem legendären Elchtest der A-Klasse (1997) machte Mercedes ESP schlagartig zum weltweiten Standard in der Kompaktklasse. 2002 folgte in der S-Klasse (W220) Pre-Safe — das Auto reagiert schon VOR dem Crash!',
        symptom: 'Die S-Klasse war immer das Technik-Labor: Was dort startet, landet 10 Jahre später im Kleinwagen.',
        checkTip: 'Weiter in Teil 3/12: Was bedeuten W, S, C, A, X, R und „300“ wirklich?',
      },
    ],
    takeaway:
      '1951 Knautschzone → 1978 ABS → 1981 Airbag & Gurtstraffer → 1995 ESP → 2002 Pre-Safe. Echte Auto-Geschichte in Serie!',
  },
  {
    id: 'mb-hist-03-codes',
    tabLabel: '03 · Baureihen & Codes',
    group: 'Mercedes-Historie (1–12)',
    kind: 'mb-timeline',
    isNew: true,
    category: 'Mercedes-Geschichte · Teil 3 von 12',
    engine: 'W / S / C / A / X / V / R',
    title: 'Mercedes-Historie 3/12: W211, S211, X164 & Co. — alle Codes einfach geknackt!',
    intro:
      'Jeder echte Mercedes-Schrauber sagt nicht „mein Kombi“, sondern „mein S211“ oder „der W124“! Und was heißt eigentlich „350 CDI“ oder „220 d“? Nach diesen 4 Karten verstehst du jeden Mercedes-Code sofort.',
    disclaimer:
      'Verknüpfte Historien-Serie (Teil 3/12) · Einzelne historische Ausnahmen gibt es — hier sind die wichtigsten Regeln für die Praxis.',
    steps: [
      {
        code: 'W/S',
        title: 'Karosserie-Buchstaben vor der Zahl',
        shortNote: 'Sofort Bauform erkennen',
        detail:
          'W = Limousine (Wagen, z. B. W212) · S = T-Modell/Kombi (S211) · C = Coupé (C219 CLS / C207) · A = Cabrio · V = Langversion (z. B. V222 S-Klasse) · R = Roadster (R129 SL) · X = SUV/Geländewagen (X164 GL) · W463 = G-Klasse!',
        symptom: 'Die dreistellige Zahl dahinter nennt die exakte Generation (z. B. E-Klasse: 124 → 210 → 211 → 212 → 213 → 214).',
        checkTip: 'Beim Teilekauf immer genau auf den Buchstaben achten (S211 Kombi hat hinten z. B. Luftfederbälge!).',
        accent: true,
      },
      {
        code: '1993',
        title: 'Die große Namenswende (C, E, S)',
        shortNote: 'Buchstabe nach VORNE',
        detail:
          'Früher stand der Buchstabe HINTEN („300 E“ = Einspritzer, „300 D“ = Diesel, „300 CE“ = Coupé). Ab 1993 stellte Mercedes die Buchstaben nach vorne als Klasse: C-Klasse, E-Klasse, S-Klasse!',
        symptom: 'Genau deshalb heißt ein W124 ab 1993 (Mopf 2) plötzlich offiziell „E-Klasse“ statt „300 E“.',
        checkTip: 'Mopf = „Modellpflege“ (so nennt Mercedes ein Facelift, z. B. W211 Mopf ab 2006!).',
      },
      {
        code: '2015',
        title: 'SUV-Namen vereinheitlicht (M→GLE, GL→GLS)',
        shortNote: 'Klare Logik',
        detail:
          'Ab 2015 bekamen alle SUVs den Vorsatz „GL“ (von der G-Klasse abgeleitet) + den Buchstaben der passenden Pkw-Klasse: GLA (= A), GLB (= B), GLC (= C, vorher GLK), GLE (= E, vorher ML/M-Klasse), GLS (= S, vorher GL)!',
        symptom: 'Kraftstoff-Endungen: früher CDI (Diesel) → heute einfach „d“ · Benziner ohne Zusatz · „e“ = Plug-in-Hybrid.',
        checkTip: 'Super leicht zu merken: GL + E = E-Klasse-SUV (ehem. ML)!',
      },
      {
        code: 'HUB',
        title: 'Warum „350“ nicht mehr 3,5 Liter ist',
        shortNote: 'Früher vs. Turbo-Ära',
        detail:
          'Bis in die 2000er verriet die Zahl fast immer den echten Hubraum (z. B. 320 = 3,2 l, 420 = 4,2 l, 500 = 5,0 l). Durch Turbo und Downsizing beschreibt die Zahl heute meist nur noch die grobe Leistungsklasse!',
        symptom: 'Beispiel: Ein moderner „C 300“ oder „E 300“ hat heute meist einen 2,0-Liter-Vierzylinder Turbo statt 3,0 l V6.',
        checkTip: 'Weiter in Teil 4/12: Das Flaggschiff — die Geschichte der S-Klasse (mit Blueprint-Skizze)!',
      },
    ],
    takeaway:
      'W=Limo, S=Kombi, C=Coupé, X=SUV, R=Roadster · Mopf=Facelift · Ab 2015: ML→GLE, GL→GLS, GLK→GLC. Weiter: Teil 4/12 (S-Klasse)!',
  },
  {
    id: 'mb-hist-04-s-class',
    tabLabel: '04 · S-Klasse (W116–W223)',
    group: 'Mercedes-Historie (1–12)',
    kind: 'cutaway',
    isNew: true,
    category: 'Mercedes-Geschichte · Teil 4 von 12',
    engine: 'W116 · W126 · W140 · W220–W223',
    title: 'Mercedes-Historie 4/12: S-Klasse Evolution — das rollende Technik-Labor',
    intro:
      'Seit 1972 trägt das Flaggschiff offiziell den Namen „S-Klasse“ (Sonderklasse). Jede Generation zeigte der ganzen Autowelt zehn Jahre im Voraus, welche Technik bald zum Standard wird — schau dir den Wandel in unserer Blueprint-Skizze an!',
    image: '/src/assets/images/diag_hist_s_class_1798342787692.jpg',
    imageAlt:
      'Minimalistische technische Seitenprofil-Evolutionsskizze dreier Luxuslimousinen auf tiefschwarzem Hintergrund: links kantiger Klassiker der 1970er/80er, mittig wuchtiges 1990er-Flaggschiff, rechts aerodynamisches modernes Flaggschiff',
    disclaimer:
      'Schematische Evolutionsskizze · Verknüpfte Historien-Serie (Teil 4/12) · Weiter: Teil 5/12 (E-Klasse).',
    hotspots: [
      {
        number: '1',
        label: 'W116 (1972) & W126 (1979)',
        x: 18,
        y: 52,
        role: 'W116: erste offizielle S-Klasse, brachte 1978 ABS in Serie! W126 (bis 1991 gebaut!): zeitlose Eleganz, erste Kunststoff-Prallschutzleisten, Airbag & Gurtstraffer (1981) in Serie.',
        symptom: 'Der W126 gilt unter Fans bis heute als eine der schönsten und solidesten S-Klassen überhaupt.',
        checkTip: 'Erste echte Verbindung aus klassischer Wertarbeit und moderner Aerodynamik.',
      },
      {
        number: '2',
        label: 'W140 (1991–1998) · „Kathedrale“',
        x: 49,
        y: 50,
        role: 'Legendär wuchtig & bis ins Detail überkonstruiert: erster Mercedes-V12, Doppelverglasung, ausfahrbare Peilstäbe beim Rückwärtsfahren, Servo-Schließhilfe, später ESP (1995) & Einparkhilfe (Parktronic)!',
        symptom: 'Berühmt für seinen fast absurden Qualitätsanspruch — aber heute im Unterhalt anspruchsvoll (Kabelbäume bei frühen Bj.).',
        checkTip: 'Ab 1996/97 mit 5-Gang-Automatik deutlich moderner.',
      },
      {
        number: '3',
        label: 'W220 (1998) · W221 (2005) · W222 (2013)',
        x: 52,
        y: 38,
        role: 'W220: deutlich schlanker, Airmatic-Luftfederung, Distronic & Pre-Safe! W221: Nachtsicht & Bremsassistent Plus. W222: Magic Body Control (Kamera scannt Bodenwellen!) & teilautonome Assistenten.',
        symptom: 'Beim frühen W220 war Rost ein großes Thema — W221 und besonders W222 machten wieder einen riesigen Qualitätssprung!',
        checkTip: 'Im W221/W222 fuhr auch der berühmte OM642-V6-Diesel in zigtausenden Langstrecken-Fahrzeugen.',
      },
      {
        number: '4',
        label: 'W223 (ab 2020) · Moderne Ära',
        x: 81,
        y: 49,
        role: 'Aerodynamisch bis ins letzte Detail: bündige Türgriffe, Hinterachslenkung (bis 10° — wendig wie ein Kleinwagen!), Digital Light mit über 1 Mio. Mikrospiegeln pro Seite, AR-HUD & hochautomatisiertes Level-3-Fahren (Drive Pilot)!',
        symptom: 'Die enorme Technik-Dichte macht Gebrauchtwagen-Kaufchecks heute wichtiger denn je.',
        checkTip: 'Weiter in Teil 5/12: Das Rückgrat von Mercedes — die Geschichte der E-Klasse!',
      },
    ],
    takeaway:
      'W116=ABS · W126=Airbag · W140=V12 & ESP · W220=Airmatic & Pre-Safe · W221/222=Kamera-Fahrwerk · W223=Hinterachslenkung & Level-3. Weiter: Teil 5/12!',
  },
  {
    id: 'mb-hist-05-e-class',
    tabLabel: '05 · E-Klasse (W123–W214)',
    group: 'Mercedes-Historie (1–12)',
    kind: 'mb-timeline',
    isNew: true,
    category: 'Mercedes-Geschichte · Teil 5 von 12',
    engine: 'W123 · W124 · W210–W214',
    title: 'Mercedes-Historie 5/12: E-Klasse — vom unkaputtbaren W124 bis zum W214',
    intro:
      'Die E-Klasse ist das Herz und Rückgrat von Mercedes-Benz: Taxi, Familien-Kombi (T-Modell), Langstrecken-Diesel oder E 63 AMG. Kaum eine Baureihe zeigt so deutlich, wie Design, Technik und Raumgefühl sich über 45 Jahre entwickelt haben!',
    disclaimer:
      'Verknüpfte Historien-Serie (Teil 5/12) · Weiter: Teil 6/12 (C-Klasse & der legendäre 190er W201).',
    steps: [
      {
        code: 'W124',
        title: 'W123 (1976) & W124 (1984–1997)',
        shortNote: 'Die Legende der Qualität',
        detail:
          'Schon der W123 (erster T-Modell-Kombi!) lief Millionen Kilometer. Der W124 brachte die berühmte Raumlenker-Hinterachse, den großen Einarmwischer, Top-Aerodynamik und hieß ab 1993 erstmals offiziell „E-Klasse“.',
        symptom: 'Gilt bei vielen Schraubern als das letzte „für die Ewigkeit“ gebaute Auto ohne überladene Elektronik.',
        checkTip: 'Gepflegte W124 steigen als Klassiker stabil im Wert (immer auf Wagenheberaufnahmen/Rost achten!).',
      },
      {
        code: 'W210',
        title: 'W210 (1995) & W211 (2002–2009)',
        shortNote: 'Vieraugen-Gesicht & OM642!',
        detail:
          'Der W210 brach mit den runden „Vieraugen“-Scheinwerfern die Tradition (leider berühmt für Rost!). Der W211 (auch als S211 Kombi!) brachte ein traumhaftes Design, ab 2005/06 den starken OM642 V6-Diesel & 7G-Tronic — ab Mopf (2006) ohne die anspruchsvolle SBC-Bremse!',
        symptom: 'Genau der S211/W211 ist bis heute einer der beliebtesten Langstrecken-Mercedes überhaupt.',
        checkTip: 'Bei frühen W211 (vor 06/2006) gezielt auf SBC-Einheit achten — ab Mopf deutlich unkomplizierter!',
        accent: true,
      },
      {
        code: 'W212',
        title: 'W212 (2009–2016) · Kantig & solid',
        shortNote: 'Zurück zur Strenge',
        detail:
          'Markante Ponton-Linie am hinteren Kotflügel (Hommage an die 50er!), erst geteilte, ab Mopf (2013) wieder einteilige Scheinwerfer. Extrem robust, viel OM651 & OM642LS, moderne Assistenten & top Rostvorsorge!',
        symptom: 'Einer der vernünftigsten gebrauchten Mercedes der Neuzeit — gerade als später Mopf-Kombi (S212).',
        checkTip: 'Achte bei Vierzylindern (OM651) auf die Steuerkette hinten, bei V6 (OM642) auf Ölkühler/Entlüftung.',
      },
      {
        code: 'W213/4',
        title: 'W213 (2016) & W214 (ab 2023)',
        shortNote: 'Widescreen bis Superscreen',
        detail:
          'W213: weiches Design, riesiges Widescreen-Cockpit, 9G-Tronic und neue Reihensechszylinder/OM654! W214: klassische Limousinen-Proportionen mit riesigem MBUX-Superscreen, Hybrid-Fokus & Top-Aerodynamik.',
        symptom: 'Die E-Klasse bleibt der Maßstab für entspannte 1.000-km-Etappen — früher wie heute.',
        checkTip: 'Weiter in Teil 6/12: Wie der „Baby-Benz“ 190er die C-Klasse erschuf!',
      },
    ],
    takeaway:
      'W123/124=Ewigkeit · W210=Vieraugen · W211=Design & OM642 · W212=Kantig & robust · W213/214=Hightech & 9G-Tronic. Weiter: Teil 6/12!',
  },
  {
    id: 'mb-hist-06-c-class',
    tabLabel: '06 · C-Klasse (190er–W206)',
    group: 'Mercedes-Historie (1–12)',
    kind: 'mb-timeline',
    isNew: true,
    category: 'Mercedes-Geschichte · Teil 6 von 12',
    engine: 'W201 · W202 · W203–W206',
    title: 'Mercedes-Historie 6/12: Vom „Baby-Benz“ 190er zur modernen C-Klasse',
    intro:
      'Bis 1982 galt: Ein richtiger Mercedes ist groß. Dann kam der kompakte 190er (W201) — ein mutiger Schritt, der zum gewaltigen Erfolg und zur heutigen C-Klasse wurde!',
    disclaimer:
      'Verknüpfte Historien-Serie (Teil 6/12) · Weiter: Teil 7/12 (Die Legende: G-Klasse!).',
    steps: [
      {
        code: 'W201',
        title: '190er „Baby-Benz“ (1982–1993)',
        shortNote: 'Der Ur-Vater!',
        detail:
          'Entworfen für ein jüngeres Publikum und die DTM: revolutionäre Raumlenker-Hinterachse (später im W124!), kompakt, agil und überragend verarbeitet. Als 190E 2.3-16 / 2.5-16 Evo bis heute Motorsport-Kult!',
        symptom: 'Knapp 1,9 Millionen Stück gebaut — Retter des jüngeren Markenimages.',
        checkTip: 'Erste echte Sportlimousine im kompakten Mercedes-Format.',
      },
      {
        code: 'W202/3',
        title: 'W202 (1993) & W203 (2000)',
        shortNote: 'Erste echte „C-Klasse“',
        detail:
          'Der W202 führte 1993 als erstes Modell den Namen „C-Klasse“ ein (plus erster AMG in offizieller Kooperation: C 36 AMG!). Der W203 brachte geschwungenes Design, Sportcoupé und starke CDI-Diesel — litt aber leider stark unter Rost.',
        symptom: 'Bei W202/W203 ist Rost an Radläufen, Türen und Hinterachsträgern das entscheidende Prüfthema.',
        checkTip: 'Gepflegte rostfreie Exemplare werden langsam rar.',
      },
      {
        code: 'W204',
        title: 'W204 (2007–2014) · Volltreffer!',
        shortNote: 'Robuster Allrounder',
        detail:
          'Schärfere Kanten, klassisch ehrliche Knöpfe, viel weniger Rost (Achtung: Hinterachsträger bei Kulanz prüfen!) und extrem beliebte Motoren: vom sparsamen OM651 über OM642 (C 320/350 CDI) bis zum legendären 6,2-Liter-V8 C 63 AMG!',
        symptom: 'Für viele bis heute die beste Preis-Leistungs-C-Klasse auf dem Gebrauchtmarkt.',
        checkTip: 'Mopf ab 2011 hat einen deutlich edleren Innenraum!',
        accent: true,
      },
      {
        code: 'W205/6',
        title: 'W205 (2014) & W206 (ab 2021)',
        shortNote: 'Kleine S-Klasse',
        detail:
          'W205: optisch eine geschrumpfte S-Klasse (W222), erstmals sogar mit Luftfederung (Airmatic) in der Mittelklasse! W206: großes Hochkant-Display im S-Klasse-Stil, Hinterachslenkung & komplett elektrifizierte Vierzylinder (Mild-/Plug-in-Hybrid).',
        symptom: 'Beim W206 kontrovers diskutiert: Selbst der C 63 bekam dort einen 4-Zylinder-Hybrid statt V8.',
        checkTip: 'Weiter in Teil 7/12: Der unzerstörbare Klassiker aus Graz — die G-Klasse!',
      },
    ],
    takeaway:
      'W201=Kult-Start · W202/203=Namens-Premiere · W204=Gebrauchtwagen-Liebling · W205/206=Mini-S-Klasse. Weiter: Teil 7/12 (G-Klasse)!',
  },
  {
    id: 'mb-hist-07-g-class',
    tabLabel: '07 · G-Klasse (W460–W465)',
    group: 'Mercedes-Historie (1–12)',
    kind: 'mb-timeline',
    isNew: true,
    category: 'Mercedes-Geschichte · Teil 7 von 12',
    engine: 'W460 · W461 · W463 · G 580 EQ',
    title: 'Mercedes-Historie 7/12: G-Klasse — vom Arbeitsgerät zur Luxus-Ikone',
    intro:
      'Kaum ein Auto auf der Welt ist seiner Ur-Form von 1979 so treu geblieben wie das „G-Modell“: gerade Scheiben, sichtbare Türscharniere, Leiterrahmen und drei 100-%-Differenzialsperren. Wie wurde aus dem Feldarbeiter ein Statussymbol?',
    disclaimer:
      'Verknüpfte Historien-Serie (Teil 7/12) · Weiter: Teil 8/12 (Die Geschichte der M-Klasse / ML → GLE).',
    steps: [
      {
        code: '1979',
        title: 'W460 & Steyr-Puch in Graz',
        shortNote: 'Rein fürs Gelände gebaut',
        detail:
          'Entstanden als gemeinsames Projekt mit Steyr-Puch in Österreich (bis heute bei Magna Steyr in Graz gebaut!) — ursprünglich für Forst, Militär, Bergrettung und Expeditionen. Innen karg, robust, abwaschbar und praktisch unaufhaltsam!',
        symptom: 'Markenzeichen seit Tag 1: massiver Leiterrahmen, Starrachsen & echte mechanische Sperren.',
        checkTip: 'Die kantige Form hat einen simplen Grund: im engen Gelände kann man jede Ecke auf den Zentimeter genau abschätzen!',
      },
      {
        code: '1990',
        title: 'W463: Permanenter Allrad & Luxus',
        shortNote: 'Der Kult beginnt',
        detail:
          'Mit dem W463 zog 1990 der permanente Allradantrieb, ABS, Holz, Leder und die berühmten drei elektrischen Sperr-Tasten (Mitte, hinten, vorne!) in der Mittelkonsole ein. Aus dem Nutzfahrzeug wurde Schritt für Schritt ein Luxus-Unikat — später bis hin zum G 55 / G 63 AMG!',
        symptom: 'Parallel lief der robuste W461 weiter für Behörden, Militär und harte Einsätze („Professional“).',
        checkTip: 'Ein echter G hält auch nach Jahrzehnten extrem stabil seinen Wert.',
        accent: true,
      },
      {
        code: '2018',
        title: 'W463A: Die erste echte Neukonstruktion!',
        shortNote: 'Vorne endlich komfortabel',
        detail:
          'Fast 40 Jahre nach dem Start bekam die G-Klasse 2018 einen komplett neuen Leiterrahmen, mehr Breite im Innenraum und vorne erstmals eine moderne Einzelradaufhängung (hinten blieb die Starrachse!). Plötzlich fuhr sie auch auf der Autobahn souverän — ohne im Gelände etwas zu verlieren!',
        symptom: 'Und das berühmte satte „Klack“-Geräusch beim Schließen der Türgriffe blieb natürlich erhalten.',
        checkTip: 'Immer wieder ein Test im Schöckl-Gebirge bei Graz: Jeder G muss dort tausende harte Geländekilometer überstehen.',
      },
      {
        code: '2024',
        title: 'W465 & elektrischer G 580 EQ',
        shortNote: '4 Motoren · G-Turn!',
        detail:
          '2024 folgte die neueste Überarbeitung (W465) inkl. 48V-Reihensechszylinder — und mit dem G 580 die erste vollelektrische G-Klasse mit vier einzelnen Motoren (je einer pro Rad!), die sich sogar auf der Stelle drehen kann („G-Turn“)!',
        symptom: 'Die Silhouette? Nach 45+ Jahren auf den ersten Blick sofort als echte G-Klasse erkennbar.',
        checkTip: 'Weiter in Teil 8/12: Wie die M-Klasse (ML) 1997 die SUV-Welle losgetreten hat!',
      },
    ],
    takeaway:
      '1979 W460 Graz → 1990 W463 (3 Sperren & Luxus) → 2018 Neukonstruktion mit Einzelrad vorne → 2024 W465 & G 580 EQ. Weiter: Teil 8/12!',
  },
  {
    id: 'mb-hist-08-ml-gle',
    tabLabel: '08 · ML / M-Klasse → GLE',
    group: 'Mercedes-Historie (1–12)',
    kind: 'mb-timeline',
    isNew: true,
    category: 'Mercedes-Geschichte · Teil 8 von 12',
    engine: 'W163 · W164 · W166 · W167',
    title: 'Mercedes-Historie 8/12: M-Klasse (ML) bis GLE — das Herz von schrauber-turke!',
    intro:
      '1997 wagte Mercedes etwas völlig Neues: einen echten Luxus-Geländewagen fürs Alltagsleben — gebaut im neuen Werk in Tuscaloosa (USA)! Die charakteristische schräge C-Säule ist seit Tag 1 das Markenzeichen vom W163 bis zum heutigen GLE.',
    disclaimer:
      'Verknüpfte Historien-Serie (Teil 8/12) · Weiter: Teil 9/12 (Der große Bruder: GL → GLS!).',
    steps: [
      {
        code: 'W163',
        title: 'W163 (1997–2005) · Der Pionier!',
        shortNote: 'Leiterrahmen & 4ETS',
        detail:
          'Bekannt aus „Jurassic Park“: noch auf echtem Leiterrahmen mit Untersetzung, aber erstmals mit 4-Rad-Einzelradaufhängung und elektronischer Traktion (4ETS statt klassischer Sperren!). Das legte den Grundstein für die moderne Premium-SUV-Welle.',
        symptom: 'Frühe US-Baujahre kämpften stark mit Verarbeitungsqualität, Elektronik und Rost (ab Mopf 2001 deutlich besser!).',
        checkTip: 'Erste markante, nach vorn geneigte C-Säule — noch heute an jedem GLE zu erkennen!',
      },
      {
        code: 'W164',
        title: 'W164 (2005–2011) · Der große Sprung!',
        shortNote: 'OM642 + 7G + Airmatic',
        detail:
          'Komplett neu auf selbsttragender Karosserie: endlich fuhr die M-Klasse wie eine elegante Mercedes-Limousine! Dazu zogen OM642 (ML 280/320/350 CDI), OM629 (ML 420/450 CDI V8!), 7G-Tronic (722.9) und Airmatic ein — optional sogar mit Offroad-Pro-Paket (echte Untersetzung + 2 Sperren!).',
        symptom: 'Genau der W164 ist ein echter Langstrecken- & Zugmaschinen-Klassiker (bis 3,5 t Anhängelast!).',
        checkTip: 'Beim Kauf besonders prüfen: OM642-Ölkühler, Airmatic-Luftbälge, Hinterachslager & Rost an den Schwellern.',
        accent: true,
      },
      {
        code: 'W166',
        title: 'W166 (2011–2018) · Aus ML wird GLE',
        shortNote: 'Mopf 2015: neuer Name',
        detail:
          'Riesiger Komfort- und Innenraum-Sprung, sparsamere OM651 (250 CDI/BlueTEC) und überarbeitete OM642LS (350 CDI/d)! Zum Facelift 2015 wurde aus der M-Klasse offiziell der „GLE“ — plus erstmals das sportliche GLE Coupé (C292).',
        symptom: 'Deutlich leiser, sparsamer und hochwertiger im Innenraum als der W164.',
        checkTip: 'Achtung bei BlueTEC-Modellen auf AdBlue-Tankheizung, NOx-Sensoren und DPF-Kurzstrecke.',
      },
      {
        code: 'W167',
        title: 'W167 (ab 2018) · Hightech-GLE',
        shortNote: 'E-Active Body Control',
        detail:
          'Enormes Raumangebot (optional sogar als 7-Sitzer!), großes Widescreen-MBUX, Reihensechszylinder-Diesel (OM656) & Plug-in-Hybride mit rund 100 km E-Reichweite! Highlight: das optionale 48V-Fahrwerk, das das Auto im Sand sogar „freihüpfen“ lässt!',
        symptom: 'Vom robusten Leiterrahmen-Abenteurer zum extrem fähigen Luxus-Reise-SUV.',
        checkTip: 'Weiter in Teil 9/12: Wenn es noch größer sein darf — die Geschichte von GL bis GLS!',
      },
    ],
    takeaway:
      'W163=Leiterrahmen-Pionier · W164=OM642/7G/Airmatic & 3,5 t · W166=Umbau auf GLE (2015) · W167=MBUX, PHEV & 48V-Fahrwerk. Weiter: Teil 9/12!',
  },
  {
    id: 'mb-hist-09-gl-gls',
    tabLabel: '09 · GL → GLS (X164–X167)',
    group: 'Mercedes-Historie (1–12)',
    kind: 'mb-timeline',
    isNew: true,
    category: 'Mercedes-Geschichte · Teil 9 von 12',
    engine: 'X164 · X166 · X167',
    title: 'Mercedes-Historie 9/12: GL & GLS — die echte „S-Klasse unter den SUVs“',
    intro:
      'Als der W164 vielen Großfamilien und US-Kunden noch zu klein war, streckte Mercedes die Plattform auf über 5 Meter Länge, setzte eine vollwertige dritte Sitzreihe hinein und baute ab 2006 den GL — ab 2015 offiziell den GLS!',
    disclaimer:
      'Verknüpfte Historien-Serie (Teil 9/12) · Weiter: Teil 10/12 (SL-Ikonen & der CLS als Erfinder des 4-Türer-Coupés).',
    steps: [
      {
        code: 'X164',
        title: 'X164 (2006–2012) · Der Ur-GL',
        shortNote: '5,09 m & 7 echte Sitze',
        detail:
          'Technisch eng mit dem W164 verwandt, aber deutlich größer und serienmäßig mit Airmatic + meist Offroad-Pro-Paket (echte Untersetzung + Sperren!). Berühmte Zugmaschinen: GL 320/350 CDI (OM642), der bärenstarke GL 420/450 CDI V8-Diesel (OM629) und der GL 500 V8!',
        symptom: 'Dank hohem Gewicht & 2,5+ Tonnen brauchen Airmatic, Reifen, Bremsen und Querlenker hier liebevolle Pflege.',
        checkTip: 'Beim Gebrauchtkauf unbedingt Airmatic-Kompressor/Dichtigkeit, Ölkühler (V6/V8) und 7G-Tronic-Service prüfen!',
        accent: true,
      },
      {
        code: 'X166',
        title: 'X166 (2012–2019) · Aus GL wird GLS',
        shortNote: 'Leiser, edler, breiter',
        detail:
          'Auf Basis des W166: moderneres Cockpit, deutlich gediegenere Dämmung, aktive Wankstabilisierung und neue Assistenten. Zur Modellpflege 2015/16 wurde auch hier aus dem GL der „GLS“ — inklusive starkem GLS 63 AMG V8-Biturbo!',
        symptom: 'Einer der beeindruckendsten Autobahn-Kreuzer Europas mit echtem Platz für sieben Erwachsene.',
        checkTip: 'Durch das Format vor dem Kauf kurz prüfen, ob die eigene Garage wirklich über 5,15 m lang und breit genug ist!',
      },
      {
        code: 'X167',
        title: 'X167 (ab 2019) · Luxus bis Maybach',
        shortNote: 'Bis 5,21 m Länge!',
        detail:
          'Das aktuelle Flaggschiff-SUV: serienmäßige Airmatic, optional E-Active Body Control, elektrische 2. & 3. Sitzreihe, Reihensechszylinder-Diesel (GLS 350 d / 400 d / 450 d) — und ganz oben sogar der ultrafeine Mercedes-Maybach GLS 600!',
        symptom: 'Mehr Platz, Ruhe und Langstrecken-Souveränität gibt es bei Mercedes kaum.',
        checkTip: 'Bei Maybach & V8-Modellen steigen Wartungs- und Reifenkosten allerdings deutlich in die Oberklasse.',
      },
      {
        code: 'FAZIT',
        title: 'GL/GLS vs. ML/GLE vs. G-Klasse',
        shortNote: 'Kurz eingeordnet',
        detail:
          'G-Klasse = unverfälschte Ikone & härtestes Gelände (Leiterrahmen). ML/GLE = der perfekte Allrounder für Alltag, Urlaub & 3,5 t Hänger. GL/GLS = maximale Länge, 7 echte Plätze & S-Klasse-Reisekomfort!',
        symptom: 'Alle drei gehören zusammen zur großen Mercedes-Geländewagen-Familie.',
        checkTip: 'Weiter in Teil 10/12: Flügeltürer SL, Pagode, R129 & der CLS!',
      },
    ],
    takeaway:
      'X164=Ur-GL (5,09 m, V6/V8 Diesel & Sperren) · X166=Umbenennung zu GLS · X167=5,21 m bis Maybach. Weiter: Teil 10/12 (SL & CLS)!',
  },
  {
    id: 'mb-hist-10-sl-cls',
    tabLabel: '10 · SL, CLK & CLS',
    group: 'Mercedes-Historie (1–12)',
    kind: 'mb-timeline',
    isNew: true,
    category: 'Mercedes-Geschichte · Teil 10 von 12',
    engine: 'SL-Legenden & C219 CLS',
    title: 'Mercedes-Historie 10/12: SL-Ikonen & wie der CLS eine neue Klasse erfand',
    intro:
      'Mercedes besteht nicht nur aus Limousinen und SUVs: Die Traumwagen der SL-Reihe (Sport Leicht) schreiben seit 1954 Designgeschichte — und 2004 erfand der CLS mit einem einzigen Federstrich das 4-türige Coupé!',
    disclaimer:
      'Verknüpfte Historien-Serie (Teil 10/12) · Weiter: Teil 11/12 (A-, B-, CLA- & V-Klasse).',
    steps: [
      {
        code: '1954',
        title: '300 SL Flügeltürer (W198) & Pagode',
        shortNote: 'Weltberühmte Ikonen',
        detail:
          'Der 300 SL „Gullwing“ (1954) gilt dank Gitterrohrrahmen, Benzindirekteinspritzung und nach oben öffnenden Türen bis heute als eines der berühmtesten Autos der Welt! 1963 folgte der W113 mit dem konkaven Dach — liebevoll „Pagode“ genannt.',
        symptom: 'Gitterrohrrahmen war der echte Grund für die Flügeltüren — ein normaler Türausschnitt ging dort nicht!',
        checkTip: 'Heute unbezahlbare Sammlerstücke im hohen sechs- bis siebenstelligen Bereich.',
        accent: true,
      },
      {
        code: 'R107/129',
        title: 'R107 (1971) & R129 (1989–2001)',
        shortNote: 'Ewige Traum-Roadster',
        detail:
          'Der R107 lief unglaubliche 18 Jahre (weltberühmt aus Film & TV!). Der R129 brachte 1989 erstmals den blitzschnell ausklappenden automatischen Überrollbügel und das ikonische Bruno-Sacco-Design — zeitlos bis heute!',
        symptom: 'Späte R129 & frühe R230/R231 (Vario-Klappdach!) sind bei Fans gefragte Youngtimer.',
        checkTip: 'Beim R230 immer auf die komplexe Hydraulik (ABC-Fahrwerk & Variodach) achten!',
      },
      {
        code: '2004',
        title: 'C219 CLS: Erfinder des 4-Türer-Coupés!',
        shortNote: 'Alle kopierten ihn',
        detail:
          'Auf der technischen Basis des beliebten W211 setzte Mercedes 2004 eine flache, sinnlich geschwungene Coupé-Linie mit rahmenlosen Türen und vier Einstiegen: Den CLS (C219)! Kurz darauf zogen fast alle Konkurrenten mit eigenen Modellen nach.',
        symptom: 'Es folgten C218 (inkl. wunderschönem Shooting Brake!) und C257 — die Ära des CLS endete schließlich 2023.',
        checkTip: 'Gerade ein gepflegter C219 CLS 320/350 CDI (OM642) ist heute ein echter Design-Geheimtipp.',
      },
      {
        code: 'CLK/CL',
        title: 'CLK, S-Coupé (CL) & neuer SL (R232)',
        shortNote: 'Coupé-Tradition',
        detail:
          'Ob der legendäre SEC (C126), der kompakte CLK (C208/209) oder der neueste AMG SL (R232, erstmals wieder mit leichtem Stoffverdeck & 2+2 Sitzen!): Mercedes prägte Coupé- & Cabrio-Kultur wie kaum eine zweite Marke.',
        symptom: 'Rahmenlose Seitenscheiben machen beim Öffnen sofort echtes Coupé-Flair.',
        checkTip: 'Weiter in Teil 11/12: Vom Elchtest der A-Klasse bis zur V-Klasse!',
      },
    ],
    takeaway:
      '1954 Flügeltürer · 1963 Pagode · 1971/89 R107 & R129 · 2004 CLS erfindet das 4-Türer-Coupé. Weiter in Teil 11/12!',
  },
  {
    id: 'mb-hist-11-compact-v',
    tabLabel: '11 · A-, B-, CLA- & V-Klasse',
    group: 'Mercedes-Historie (1–12)',
    kind: 'mb-timeline',
    isNew: true,
    category: 'Mercedes-Geschichte · Teil 11 von 12',
    engine: 'Kompaktwagen & Großraum-Vans',
    title: 'Mercedes-Historie 11/12: A-Klasse (Elchtest!), CLA & V-Klasse erklärt',
    intro:
      'Die kleinste und die geräumigste Mercedes-Welt: Wie ein missglückter Elchtest 1997 die Sicherheit in ganz Europa revolutionierte — und warum V-Klasse & Sprinter heute aus keinem Alltag mehr wegzudenken sind.',
    disclaimer:
      'Verknüpfte Historien-Serie (Teil 11/12) · Weiter: Teil 12/12 (Die AMG-Geschichte — Finale!).',
    steps: [
      {
        code: '1997',
        title: 'W168 A-Klasse & der Elchtest',
        shortNote: 'Aus Krise wurde Pionier',
        detail:
          'Mit cleverem Sandwichboden (Motor rutscht beim Frontalcrash sicher schräg unter die Fahrgastzelle!) baute Mercedes 1997 seinen ersten kompakten Fronttriebler. Als ein schwedisches Magazin beim extremen Ausweichtest kippte, reagierte Mercedes mutig: Auslieferungsstopp und SERIEN-ESP für alle!',
        symptom: 'Diese Entscheidung zwang die gesamte Konkurrenz, ESP in der Kompaktklasse ebenfalls einzuführen.',
        checkTip: 'Bis zum W169 (2004–2012) blieb die A-Klasse ein hoch sitzender, erstaunlich praktischer Raumwunder-Mercedes.',
        accent: true,
      },
      {
        code: '2012',
        title: 'W176 & W177: Vom Rentner- zum Sport-Look',
        shortNote: 'Riesiger Imagewechsel',
        detail:
          '2012 drehte Mercedes alles auf links: flach, sportlich, jugendlich — die neue A-Klasse (W176) wurde über Nacht zum Verkaufsschlager für eine völlig neue Kundengruppe! Mit dem W177 (2018) zog sogar erstmals das Sprachsystem „Hey Mercedes“ (MBUX) ein.',
        symptom: 'Daraus entstanden B-Klasse, CLA (Coupé & Shooting Brake) sowie die SUVs GLA & GLB!',
        checkTip: 'Die ältere W169/W245-Generation war dank Sandwichboden oft überraschend geräumig — bei Wartung im engen Motorraum aber manchmal knifflig.',
      },
      {
        code: 'V/W447',
        title: 'V-Klasse, Vito & Marco Polo',
        shortNote: 'Familie & Shuttle-König',
        detail:
          'Ob Viano (W639, sogar mit OM642-V6!) oder moderne V-Klasse (W447): Sie bringen das Mercedes-Cockpit in einen riesigen Van mit bis zu 8 Sitzen, elektrischen Schiebetüren und als „Marco Polo“ sogar komplett als luxuriösen Camper!',
        symptom: 'Vito = robuste Nutzfahrzeug-Basis · V-Klasse = deutlich edlere Dämmung, Fahrwerk & Innenraum.',
        checkTip: 'Achtung bei W639 auf Rost & Kardanwelle, bei frühen W447 auf Rückrufe & elektrische Schiebetüren.',
      },
      {
        code: 'VAN',
        title: 'Sprinter: Das weltweite Arbeitstier',
        shortNote: 'Seit 1995 ein Begriff',
        detail:
          'Seit 1995 prägt der Sprinter als Nachfolger des legendären „Bremer“ Transporters (T1) Handwerk, Paketzustellung, Rettungswagen und Wohnmobile weltweit — sogar in USA & Australien!',
        symptom: 'Fun Fact: Der Sprinter ist weltweit eines der meistgenutzten Basisfahrzeuge für Rettungswagen & Camper-Umbauten.',
        checkTip: 'Weiter zum großen Finale — Teil 12/12: Die AMG-Geschichte!',
      },
    ],
    takeaway:
      'Elchtest 1997 brachte ESP für alle! 2012 A-Klasse-Wende · 2018 MBUX · V-Klasse & Sprinter als Raum-Champions. Finale: Teil 12/12 (AMG)!',
  },
  {
    id: 'mb-hist-12-amg-story',
    tabLabel: '12 · Die AMG-Geschichte',
    group: 'Mercedes-Historie (1–12)',
    kind: 'mb-timeline',
    isNew: true,
    category: 'Mercedes-Geschichte · Teil 12 von 12 (Finale)',
    engine: 'Aufrecht · Melcher · Großaspach',
    title: 'Mercedes-Historie 12/12: Die AMG-Geschichte — von der Scheune zur Weltmarke',
    intro:
      'Zwei ehemalige Mercedes-Ingenieure, eine alte Mühle in der Provinz und eine feuerrote Luxuslimousine, die auf der Rennstrecke plötzlich alle auslachte: Das ist die legendäre Geschichte hinter den drei Buchstaben AMG!',
    disclaimer:
      'Finale der 12-teiligen Mercedes-Historien-Serie · Jetzt weißt du von 1886 bis heute praktisch die komplette Geschichte hinter dem Stern!',
    steps: [
      {
        code: '1967',
        title: 'Was „A · M · G“ wirklich bedeutet',
        shortNote: 'Alte Mühle in Burgstall',
        detail:
          'Hans Werner Aufrecht (A) und Erhard Melcher (M) gründeten 1967 ihr eigenes Konstruktionsbüro in einer alten Mühle — Geburtsort von Aufrecht war Großaspach (G)! Gestartet haben sie mit Rennmotoren für Mercedes-Kunden.',
        symptom: 'Früher war AMG eine komplett eigenständige, kleine Tuning-Manufaktur — erst ab 1999/2005 komplett zu Mercedes gehörig!',
        checkTip: 'Genau daher kommt auch der besondere Stolz der alten „echten“ AMG-Umbauten.',
      },
      {
        code: '1971',
        title: 'Die „Rote Sau“ (300 SEL 6.8 AMG)',
        shortNote: 'Der Durchbruch in Spa!',
        detail:
          'Aus einer schweren, luxuriösen S-Klasse (W109) bauten sie einen 6,8-Liter-Rennboliden (~428 PS) für die 24 Stunden von Spa. Alle lachten — bis das riesige rote Schiff völlig sensationell den 2. Platz im Gesamtklassement und den Klassensieg holte!',
        symptom: 'Über Nacht kannte ganz Europa den Namen AMG.',
        checkTip: 'Bis heute das berühmteste Symbol der gesamten AMG-Historie.',
        accent: true,
      },
      {
        code: '1993+',
        title: 'C 36, Kompressor-Ära & 6.2L V8 (M156)',
        shortNote: 'Legendäre Motoren',
        detail:
          '1993 erschien mit dem C 36 AMG das erste gemeinsame Serienmodell. Danach folgten die brutalen 55er-Kompressor-V8 (M113K!), der erste komplett selbst entwickelte AMG-Motor (6,2-Liter-Sauger M156 im C 63/E 63/SLS!) und später die 4,0-Liter-Biturbo-Ära (M177/M178).',
        symptom: 'Unvergesslicher Sound & ehrlicher Charakter — genau deshalb sind M113K und M156 heute moderne Legenden.',
        checkTip: 'Einziger Nachteil vieler AMGs: Bremsen, Reifen & Verbrauch spielen natürlich in einer komplett eigenen Liga.',
      },
      {
        code: '1:1',
        title: '„One Man, One Engine“ (Affalterbach)',
        shortNote: 'Persönliche Plakette!',
        detail:
          'Viele große AMG-Motoren werden in Affalterbach tatsächlich komplett von einem einzigen Motorenbauer von Hand montiert — und tragen am Ende dessen echte Unterschrifts-Plakette oben auf dem Motorblock!',
        symptom: 'Echte Motorsport-Handwerkskunst mit direktem Namen hinter jedem Motor.',
        checkTip: 'Alle 12 Mercedes-Historien-Teile durch? Speicher dir die Serie für deine nächste Short-Staffel!',
      },
    ],
    takeaway:
      'A=Aufrecht · M=Melcher · G=Großaspach (1967) → 1971 „Rote Sau“ → 1993 C 36 → M113K & M156 → „One Man, One Engine“ in Affalterbach!',
  },
];
