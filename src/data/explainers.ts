import { EXPLAINERS_BATCH_100 } from './explainersBatch100';
import { EXPLAINERS_FUTURE } from './explainersFuture';
import { EXPLAINERS_USED_OEM } from './explainersUsedOem';
import { EXPLAINERS_MERCEDES_HISTORY } from './explainersMercedesHistory';

export type ExplainerCategory =
  | 'OM642 & Diesel'
  | 'OM651 & 4-Zyl.'
  | 'Benziner & Zündung'
  | 'Riemen & Kette'
  | 'Fahrwerk-Teile'
  | 'Fahrschule & Alltag'
  | 'Autobahn, Recht & Polizei'
  | 'Assistenten & Licht'
  | 'Hybrid-Serie (Teil 1–5)'
  | 'E-Auto Faktencheck (1–6)'
  | 'Gebrauchtwagen (1–6)'
  | 'Warum passiert das?'
  | 'OEM & Original (1–3)'
  | 'Mercedes-Historie (1–12)'
  | 'Motor & Tuning'
  | 'Sicherheit & Assistenz'
  | 'Fahrwerk & Alltag'
  | 'Tipps & Tricks'
  | 'Folgefehler'
  | 'Profi-Diagnose'
  | 'Suchroutinen';

export interface ExplainerHotspot {
  number: string;
  label: string;
  x: number;
  y: number;
  role: string;
  symptom: string;
  checkTip: string;
}

export interface FlowStep {
  code: string;
  title: string;
  shortNote: string;
  detail: string;
  symptom: string;
  checkTip: string;
  accent?: boolean;
}

export type DiagramKind =
  | 'oil-flow'
  | 'dpf-cycle'
  | 'cruise-control'
  | 'ride-height'
  | 'tuev-tuning'
  | 'tire-braking'
  | 'drive-modes'
  | 'trailer-rules'
  | 'reset-sequence'
  | 'quick-tips'
  | 'chain-reaction'
  | 'sensor-compare'
  | 'search-routine'
  | 'engine-guide'
  | 'timing-chain'
  | 'mirror-cones'
  | 'chassis-overview'
  | 'driving-school'
  | 'traffic-rules'
  | 'assist-tech'
  | 'hybrid-series'
  | 'ev-facts'
  | 'used-car'
  | 'everyday-why'
  | 'oem-guide'
  | 'mb-timeline';

export type ExplainerTopic =
  | {
      id: string;
      tabLabel: string;
      group: ExplainerCategory;
      kind: 'cutaway';
      category: string;
      engine: string;
      title: string;
      intro: string;
      image: string;
      imageAlt: string;
      disclaimer: string;
      hotspots: ExplainerHotspot[];
      takeaway: string;
      isNew?: boolean;
    }
  | {
      id: string;
      tabLabel: string;
      group: ExplainerCategory;
      kind: DiagramKind;
      category: string;
      engine: string;
      title: string;
      intro: string;
      disclaimer: string;
      steps: FlowStep[];
      takeaway: string;
      isNew?: boolean;
    };

export const EXPLAINER_CATEGORIES: Array<'Alle' | ExplainerCategory> = [
  'Alle',
  'OM642 & Diesel',
  'OM651 & 4-Zyl.',
  'Benziner & Zündung',
  'Riemen & Kette',
  'Fahrwerk-Teile',
  'Fahrschule & Alltag',
  'Autobahn, Recht & Polizei',
  'Assistenten & Licht',
  'Hybrid-Serie (Teil 1–5)',
  'E-Auto Faktencheck (1–6)',
  'Gebrauchtwagen (1–6)',
  'Warum passiert das?',
  'OEM & Original (1–3)',
  'Mercedes-Historie (1–12)',
  'Motor & Tuning',
  'Sicherheit & Assistenz',
  'Fahrwerk & Alltag',
  'Tipps & Tricks',
  'Folgefehler',
  'Profi-Diagnose',
  'Suchroutinen',
];

export const EXPLAINER_TOPICS: ExplainerTopic[] = [
  // ---------- OM642 & DIESEL (6) ----------
  {
    id: 'om642-oilcooler',
    tabLabel: 'OM642 Ölkühler',
    group: 'OM642 & Diesel',
    kind: 'cutaway',
    category: 'V6-Diesel · Kühlung & Dichtung',
    engine: 'OM642 / OM642LS',
    title: 'Warum der Ölkühler im V-Raum so bekannt ist',
    intro:
      'Zwischen beiden Zylinderbänken sitzt beim OM642 der kompakte Öl-Wasser-Wärmetauscher. Werden die Dichtungen darunter durch Hitzewechsel hart, sammelt sich Öl im V-Tal und läuft hinten an der Getriebeglocke ab.',
    image: '/src/assets/images/diag_om642_oilcooler_1798334226999.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik eines V-Dieselmotors mit angehobenen Ansaugbrücken und freigelegtem Ölkühler samt roten Dichtungen im V-Raum',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Ansaugbrücken (Einlassbereich)',
        x: 39,
        y: 20,
        role: 'Führen die verdichtete Ladeluft zu beiden Zylinderbänken und sitzen direkt über dem V-Raum.',
        symptom: 'Verkokungen und Ölnebel durch Abgasrückführung und alternde Kurbelgehäuseentlüftung.',
        checkTip: 'Beim Ausbau sofort den Zustand von Stellmotor, Gestänge und Dichtungen im Einlass prüfen.',
      },
      {
        number: '2',
        label: 'Ölkühler (Wärmetauscher)',
        x: 53,
        y: 34,
        role: 'Gleicht die Öltemperatur über den Kühlkreislauf aus und verhindert thermische Überlastung.',
        symptom: 'Öl im Kühlwasser oder stärkerer Ölverlust, der nach hinten über das Getriebe abtropft.',
        checkTip: 'Bei fortgeschrittener Laufleistung die Planheit der Auflagefläche sauber kontrollieren.',
      },
      {
        number: '3',
        label: 'Dichtungen im V-Raum',
        x: 44,
        y: 39,
        role: 'Trennen Öl- und Kühlwasserkanäle zwischen Block und Wärmetauscher dauerhaft voneinander.',
        symptom: 'Klassischer Ölfilm auf dem Garagenboden mittig unterm Motor — häufig verwechselt mit Simmerring.',
        checkTip: 'Ältere orange Elastomer-Dichtungen durch aktuelle, hitzebeständigere Ausführungen ersetzen.',
      },
      {
        number: '4',
        label: 'Stirnseite & Zylinderbank',
        x: 31,
        y: 57,
        role: 'Vorne sitzen Unterdruckpumpe und Ölfiltergehäuse, die bei Leckagen ebenfalls Öl nach unten schicken.',
        symptom: 'Ölspuren am Keilriemen oder an der Lichtmaschine sprechen eher für vordere Dichtungen.',
        checkTip: 'Erst Stirnseite und Entlüftung sauber ausschließen, bevor der gesamte V-Raum zerlegt wird.',
      },
    ],
    takeaway:
      'Nicht jeder Öltropfen unterm OM642 ist sofort der Ölkühler im V-Raum — eine genaue Reihenfolge bei der Kontrolle spart viel unnötige Arbeit.',
  },
  {
    id: 'om642-vtg',
    tabLabel: 'VTG-Turbolader',
    group: 'OM642 & Diesel',
    kind: 'cutaway',
    category: 'V6-Diesel · Aufladung',
    engine: 'OM642 / OM642LS',
    title: 'Zusammenspiel aus VTG-Schaufeln, Steller und Ansaugdichtung',
    intro:
      'Der variable Turbolader liefert schon bei niedriger Drehzahl Schub. Entscheidend für sauberen Ladedruck sind drei Bauteile: leichtgängige VTG-Leitschaufeln, der elektronische Steller und eine dichte rote Eingangsringdichtung.',
    image: '/src/assets/images/diag_om642_intake_vtg_1798334227455.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik eines VTG-Turboladers mit roter Ansaugdichtung, Verdichterrad, Leitschaufeln und elektronischem Ladedrucksteller',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Rote Ansaugdichtung',
        x: 23,
        y: 55,
        role: 'Dichtet das Frischluftrohr direkt vor dem Verdichterrad gegen Nebenluft und austretenden Ölnebel ab.',
        symptom: 'Ölfilm außen am Rohr, der genau auf den darunter sitzenden Einlasskanal-Stellmotor tropft.',
        checkTip: 'Bei jedem Luftfilter- oder Entlüftungsservice kurz auf Risse und harten Sitz prüfen.',
      },
      {
        number: '2',
        label: 'Verdichterrad (Frischluft)',
        x: 37,
        y: 48,
        role: 'Baut den eigentlichen Ladedruck für die Ansaugluft auf — angetrieben über die Welle vom Abgasstrom.',
        symptom: 'Starkes Pfeifen, deutliches radiales Wellenspiel oder beschädigte Schaufelkanten.',
        checkTip: 'Welle vorsichtig von Hand drehen und auf schleifende Geräusche oder zu großes Spiel achten.',
      },
      {
        number: '3',
        label: 'VTG-Leitschaufeln',
        x: 58,
        y: 35,
        role: 'Verändern den Winkel des Abgasstroms auf das Turbinenrad und steuern den Druckaufbau je nach Drehzahl.',
        symptom: 'Träge Gasannahme untenrum oder plötzlicher Notlauf bei Volllast durch klemmenden Ruß.',
        checkTip: 'Bei ausgehängtem Gestänge muss sich der Verstellhebel ohne Hakeln bewegen lassen.',
      },
      {
        number: '4',
        label: 'Elektronischer Ladedrucksteller',
        x: 79,
        y: 61,
        role: 'Setzt die Vorgaben des Motorsteuergeräts per Schneckengetriebe und Koppelstange in Schaufelstellung um.',
        symptom: 'Sporadischer Notlauf ohne Dauerschaden, oft nach Neustart kurzfristig wieder verschwunden.',
        checkTip: 'Niemals einfach blind tauschen — klemmt die VTG-Mechanik, stirbt der neue Steller ebenfalls.',
      },
    ],
    takeaway:
      'Viele vermeintliche Turboladerschäden beim OM642 beginnen harmlos an einer alten Dichtung, einem schwergängigen Gestänge oder am elektronischen Steller.',
  },
  {
    id: 'cr-hdp',
    tabLabel: 'Hochdruckpumpe',
    group: 'OM642 & Diesel',
    kind: 'cutaway',
    isNew: true,
    category: 'Common-Rail · Kraftstoffdruck',
    engine: 'OM642 / Diesel-Common-Rail',
    title: 'Wie die Hochdruckpumpe aus Vordruck über 1.600 bar erzeugt',
    intro:
      'Im modernen Diesel reicht normaler Tankdruck nicht annähernd aus. Die mechanisch angetriebene Hochdruckpumpe verdichtet den Kraftstoff über drei radial angeordnete Kolben für das Common-Rail — deshalb ist sauberer Diesel so entscheidend.',
    image: '/src/assets/images/diag_cr_hdp_1798336598652.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik einer dreikolbigen Common-Rail-Hochdruckpumpe mit Exzenterwelle, Regelventil und Hochdruckausgang',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Antriebswelle & Exzenter',
        x: 33,
        y: 66,
        role: 'Wird vom Motor angetrieben und setzt die Drehbewegung in gleichmäßige Hubbewegungen der Förderkolben um.',
        symptom: 'Mahlende Geräusche oder Späne im System, wenn die Pumpe mangels Schmierung trocken lief.',
        checkTip: 'Nach Kraftstofffilterwechsel immer sauber vorbefüllen und entlüften — niemals trocken orgeln lassen.',
      },
      {
        number: '2',
        label: 'Förderkolben (Radial)',
        x: 49,
        y: 26,
        role: 'Pressen den angesaugten Diesel auf feinstem Spaltmaß auf sehr hohen Systemdruck für alle Zylinder.',
        symptom: 'Schwieriger Warm- oder Kaltstart sowie fehlender Raildruck unter Last bei verschlissenen Kolben.',
        checkTip: 'Wechselintervalle des Kraftstofffilters strikt einhalten, damit kein Wasser oder Schmutz in die Pumpe kommt.',
      },
      {
        number: '3',
        label: 'Mengen- / Druckregelventil',
        x: 74,
        y: 53,
        role: 'Dosiert exakt, wie viel Kraftstoff wirklich komprimiert wird, und regelt den Raildruck bedarfsgerecht.',
        symptom: 'Schwankender Leerlauf, Ruckeln oder Raildruck-Fehler beim starken Beschleunigen.',
        checkTip: 'Bei Druckproblemen nicht sofort die Pumpe tauschen — erst Ist-/Sollwerte von Raildrucksensor und Ventil prüfen.',
      },
      {
        number: '4',
        label: 'Hochdruckausgang zum Rail',
        x: 79,
        y: 28,
        role: 'Leitet den verdichteten Diesel über stabile Stahlleitungen direkt ins gemeinsame Druckrohr (Rail).',
        symptom: 'Feuchte Verschraubungen oder Sicherheitsrisiko durch extrem feine Hochdruckstrahlen.',
        checkTip: 'An Hochdruckleitungen niemals bei laufendem Motor schrauben — vorher Druck vollständig abbauen lassen.',
      },
    ],
    takeaway:
      'Der Kraftstoff schmiert und kühlt die Hochdruckpumpe gleichzeitig. Regelmäßiger Filterwechsel und sauberes Entlüften sind die günstigste Lebensversicherung für das gesamte System.',
  },
  {
    id: 'injector-return',
    tabLabel: 'Injektor & Rücklauf',
    group: 'OM642 & Diesel',
    kind: 'cutaway',
    isNew: true,
    category: 'Common-Rail · Einspritzung',
    engine: 'OM642 / OM642LS / CDI',
    title: 'Injektor & Lecköl-Rücklauf einfach von innen erklärt',
    intro:
      'Ein Diesel-Injektor öffnet und schließt mehrmals pro Verbrennung in Sekundenbruchteilen. Der kleine Rücklaufanschluss oben führt überschüssigen Steuer-Kraftstoff zurück zum Tank — klemmt dort etwas, drohen Dieselgeruch oder schlechtes Starten.',
    image: '/src/assets/images/diag_injector_return_1798336600077.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik eines Diesel-Injektors mit elektrischem Anschluss, Rücklauf-Stutzen mit rotem O-Ring, Steuerventil und Einspritzdüse',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Elektrischer Anschluss & Aktor',
        x: 51,
        y: 23,
        role: 'Erhält den exakten Impuls vom Motorsteuergerät und steuert per Piezo- oder Magneteinheit den Öffnungszeitpunkt.',
        symptom: 'Unrunder Motorlauf, Abschaltung eines Zylinders oder Einträge zu Injektor-Ansteuerung.',
        checkTip: 'Stecker auf festen Sitz, Kabelbruch und Korrosion prüfen, bevor ein Injektor ausgebaut wird.',
      },
      {
        number: '2',
        label: 'Rücklauf & O-Ring-Dichtung',
        x: 41,
        y: 33,
        role: 'Führt überschüssigen Steuer-Kraftstoff (Lecköl) über die Sammelleitung drucklos zurück in Richtung Tank.',
        symptom: 'Starker Dieselgeruch im Stand, nasse Injektorschächte oder Luftblasen nach längerer Standzeit.',
        checkTip: 'Spröde O-Ringe und Kunststoff-Clips vorsichtig tauschen — sie sind eine der häufigsten Kleinursachen.',
      },
      {
        number: '3',
        label: 'Steuerventil & Düsennadel',
        x: 50,
        y: 58,
        role: 'Nutzt den Kraftstoffdruck als hydraulischen Helfer, um die Nadel blitzschnell freizugeben und sauber zu schließen.',
        symptom: 'Hohe Rücklaufmenge sorgt dafür, dass beim Starten nicht genug Raildruck aufgebaut wird.',
        checkTip: 'Eine einfache Rücklaufmengen-Messung zeigt oft schnell, welcher einzelne Injektor aus der Reihe tanzt.',
      },
      {
        number: '4',
        label: 'Einspritzdüse & Strahlbild',
        x: 49,
        y: 82,
        role: 'Zerstäubt den Diesel extrem fein in den Brennraum für ruhigen Lauf, Leistung und saubere Verbrennung.',
        symptom: 'Nageln, dunkler Rauch, höherer Verbrauch oder im Extremfall thermische Schäden am Kolben.',
        checkTip: 'Nach dem Injektor-Wechsel immer neuen Kupferdichtring nutzen, Schacht sauber planen und Code anlernen.',
      },
    ],
    takeaway:
      'Nicht jeder unrunde Lauf braucht sofort sechs neue Injektoren: Oft verraten poröse Rücklauf-O-Ringe oder eine simple Rücklaufmengen-Prüfung die eigentliche Ursache.',
  },
  {
    id: 'oil-leak-flow',
    tabLabel: 'Ölverlust-Check',
    group: 'OM642 & Diesel',
    kind: 'oil-flow',
    category: 'Diagnose · Ablaufdiagramm',
    engine: 'OM642 / OM642LS',
    title: 'In welcher Reihenfolge man Ölverlust am OM642 prüft',
    intro:
      'Viele geben zu früh eine große Ölkühler-Reparatur im V-Raum in Auftrag. Dieses Ablaufdiagramm zeigt die sinnvolle Reihenfolge — von schnell und günstig vorne am Motor bis tief ins V-Tal.',
    disclaimer:
      'Diagnose-Ablaufdiagramm — ersetzt keine individuelle Fachprüfung am Fahrzeug.',
    steps: [
      {
        code: '01',
        title: 'Vordere Unterdruckpumpe & Keilriemen',
        shortNote: 'Stirnseite prüfen',
        detail:
          'Wenn vorne am Keilriemen, an den Umlenkrollen oder auf dem Gehäuse der Lichtmaschine Ölnebel sitzt, kommt die Ursache häufig direkt von der vorderen Unterdruckpumpe.',
        symptom: 'Ölspritzer im vorderen Motorbereich oder verölter Keilriemen.',
        checkTip: 'Zuerst sauber abwischen, kurz fahren und frisch austretende Tropfspur mit Lampe verfolgen.',
      },
      {
        code: '02',
        title: 'Ölfiltergehäuse-Dichtungen',
        shortNote: 'Gehäuse & Block',
        detail:
          'Verhärtete Profildichtungen zwischen Ölfiltergehäuse, Wärmetauscher und Motorblock lassen Öl außen an der Stirnseite nach unten laufen.',
        symptom: 'Deutlich feuchte Fuge direkt unter dem Ölfiltergehäuse.',
        checkTip: 'Erst den Ölfilterdeckel leicht lösen, damit beim Ausbau deutlich weniger Restöl nachläuft.',
      },
      {
        code: '03',
        title: 'Entlüftung & rote Turbodichtung',
        shortNote: 'Ansaugtrakt checken',
        detail:
          'Eine gealterte Kurbelgehäuseentlüftung fördert mehr Ölnebel in den Ansaugkanal. Über eine spröde rote Turbo-Dichtung tropft dieses Öl direkt in den V-Bereich.',
        symptom: 'Ölfilm außen am roten Dichtring vor dem Turbolader.',
        checkTip: 'Gleichzeitig Zustand von Einlasskanal-Stellmotor und Ladedruckrohr kontrollieren.',
      },
      {
        code: '04',
        title: 'Erst jetzt: Ölkühler im V-Raum',
        shortNote: 'Großer Eingriff',
        detail:
          'Erst wenn Punkte 01 bis 03 trocken sind und dennoch Motoröl mittig hinten über der Getriebeglocke herunterläuft, liegt der Verdacht klar bei den Dichtungen unter dem Ölkühler.',
        symptom: 'Starker Ölverlust mittig unter dem Getriebe bei trockener Motorstirnseite.',
        checkTip: 'Für die Demontage ausreichend Zeit, neue Einwegdichtungen und absolut sauberes Arbeiten einplanen.',
        accent: true,
      },
    ],
    takeaway:
      'Vom Einfachsten zum Aufwendigsten prüfen: Vor allem Punkte 01 bis 03 werden deutlich schneller übersehen, als man denkt.',
  },
  {
    id: 'dpf-regeneration',
    tabLabel: 'DPF & Kurzstrecke',
    group: 'OM642 & Diesel',
    kind: 'dpf-cycle',
    category: 'Dieseltechnik · Funktionsdiagramm',
    engine: 'Mercedes-Benz CDI / OM642',
    title: 'Wie die DPF-Regeneration arbeitet — und warum Kurzstrecke schadet',
    intro:
      'Ein Dieselpartikelfilter sammelt im Alltag Ruß und brennt ihn bei passender Fahrt selbstständig frei. Wird dieser Zyklus mehrfach abgebrochen, steigt der Gegendruck — und schlimmstenfalls verdünnt Kraftstoff das Motoröl.',
    disclaimer:
      'Funktionsdiagramm zur leicht verständlichen Erklärung des DPF-Prinzips.',
    steps: [
      {
        code: '01',
        title: 'Rußbeladung im Alltag',
        shortNote: 'Normalbetrieb',
        detail:
          'Bei jeder Fahrt bleiben feine Rußpartikel in den Kanälen des Filters hängen. Das ist völlig normal und gewünscht, bis ein festgelegter Füllgrad erreicht ist.',
        symptom: 'Keine Störung spürbar — solange regelmäßig längere Fahrten stattfinden.',
        checkTip: 'Sensoren, Thermostat und Ladeluftsystem gesund halten, damit der Motor zügig Betriebstemperatur erreicht.',
      },
      {
        code: '02',
        title: 'Differenzdrucksensor meldet Bedarf',
        shortNote: 'Messung vor / nach DPF',
        detail:
          'Das Steuergerät vergleicht den Abgasdruck vor und hinter dem Filter. Steigt der Druckunterschied über den Schwellwert, bereitet der Motor die Regeneration vor.',
        symptom: 'Unplausible Werte durch defekten Sensor oder poröse Druckschläuche lösen falsche Warnmeldungen aus.',
        checkTip: 'Bei plötzlicher DPF-Fehlermeldung zuerst Druckleitungen und Sensorwerte plausibel gegenprüfen.',
      },
      {
        code: '03',
        title: 'Aktives Freibrennen (~600 °C)',
        shortNote: 'Gleichmäßige Fahrt',
        detail:
          'Durch gezielte Nacheinspritzung steigt die Abgastemperatur auf rund 600 °C. Der gesammelte Ruß verbrennt zu deutlich weniger feiner Asche — der Filter wird wieder frei.',
        symptom: 'Etwas höherer Momentanverbrauch, leicht brummigerer Ton und nachlaufender Kühlerlüfter nach dem Abstellen.',
        checkTip: 'Läuft gerade eine Regeneration, das Fahrzeug nach Möglichkeit nicht sofort abstellen, sondern kurz weiterrollen.',
        accent: true,
      },
      {
        code: '04',
        title: 'Risiko bei ständigem Abbruch',
        shortNote: 'Kurzstrecken-Falle',
        detail:
          'Wird die Regeneration auf kurzen Strecken oft unterbrochen, startet sie immer wieder neu. Unverbrannter Kraftstoff aus der Nacheinspritzung kann ins Motoröl gelangen.',
        symptom: 'Steigender Ölstand am Peilstab, häufige Regenerationsversuche oder schließlich Notlauf wegen vollem Filter.',
        checkTip: 'Bei überwiegendem Stadtbetrieb Ölstand regelmäßig kontrollieren und Ölwechselintervalle konsequent verkürzen.',
      },
    ],
    takeaway:
      'Regelmäßige Überland- oder Autobahnfahrten bei warmem Motor halten DPF und Motoröl langfristig gesund — besonders bei V6-Dieseln mit viel Kurzstrecke.',
  },

  // ---------- MOTOR & TUNING (4) ----------
  {
    id: 'ignition-vs-glow',
    tabLabel: 'Zünd- & Glühkerze',
    group: 'Motor & Tuning',
    kind: 'cutaway',
    isNew: true,
    category: 'Verbrennung · Grundlagen',
    engine: 'Benziner vs. Diesel',
    title: 'Zündkerze vs. Glühkerze: Wo liegt der Unterschied?',
    intro:
      'Beide sehen von außen ähnlich aus, haben aber völlig verschiedene Aufgaben: Beim Benziner zündet die Zündkerze jede einzelne Verbrennung per Funken. Beim Diesel entzündet der Druck das Gemisch selbst — die Glühkerze heizt vor allem beim Kaltstart vor.',
    image: '/src/assets/images/diag_ignition_glow_1798337065829.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik mit einer Zündkerze im Benziner links (blauer Zündfunke) und einer Glühkerze im Diesel rechts (glühende Spitze)',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Zündkerze (Benziner)',
        x: 28,
        y: 49,
        role: 'Erzeugt in jedem Arbeitstakt einen Hochspannungsfunken, der das Benzin-Luft-Gemisch exakt im richtigen Moment entzündet.',
        symptom: 'Zündaussetzer, unruhiger Leerlauf, höherer Verbrauch oder Ruckeln unter Last bei abgenutzter Elektrode.',
        checkTip: 'Feste Wechselintervalle einhalten und Kerzenbild prüfen — es verrät viel über die Verbrennung.',
      },
      {
        number: '2',
        label: 'Kolben & Verdichtung (Benzin)',
        x: 28,
        y: 73,
        role: 'Verdichtet das vorgemischte Benzin-Luft-Gemisch sanfter als beim Diesel — ohne Funken würde es nicht zünden.',
        symptom: 'Schlechte Kompression oder verölte Kerzen deuten auf Kolbenringe, Ventilschaftdichtungen oder Zündung hin.',
        checkTip: 'Immer Zündspulen und Kabel mit betrachten, wenn ein einzelner Zylinder regelmäßig aussetzt.',
      },
      {
        number: '3',
        label: 'Glühkerze (Diesel)',
        x: 72,
        y: 51,
        role: 'Heizt den Brennraum beim Kaltstart in Sekunden auf über 800–1.000 °C vor — im warmen Lauf braucht der Diesel sie kaum noch.',
        symptom: 'Langes Orgeln im Winter, weißer Startrauch oder ruckelige erste Sekunden nach dem Kaltstart.',
        checkTip: 'Beim Wechsel an warmem Motor vorsichtig lösen — festgerostete Glühstifte reißen sonst leicht ab.',
      },
      {
        number: '4',
        label: 'Diesel-Injektor (Selbstzünder)',
        x: 81,
        y: 40,
        role: 'Spritzt den Kraftstoff direkt in die extrem hoch verdichtete, heiße Luft — er entzündet sich sofort von selbst.',
        symptom: 'Defekte Glühkerzen + schwache Batterie machen sich erst an kalten Morgen richtig bemerkbar.',
        checkTip: 'Bei Glühkerzen-Fehlern im Speicher auch immer das Vorglühsteuergerät mit in die Diagnose einbeziehen.',
      },
    ],
    takeaway:
      'Einfach gemerkt: Benziner brauchen ständig einen Funken (Zündkerze). Diesel zünden durch Hitze und Druck — die Glühkerze hilft beim Starten.',
  },
  {
    id: 'air-filter',
    tabLabel: 'Luftfilter',
    group: 'Motor & Tuning',
    kind: 'cutaway',
    isNew: true,
    category: 'Verbrennung · Ansaugsystem',
    engine: 'Alle Benziner & Diesel',
    title: 'Warum ein sauberer Luftfilter Leistung & Turbo schützt',
    intro:
      'Für jeden Liter Kraftstoff saugt ein Motor rund 10.000 Liter Luft an. Der Luftfilter hält Staub, Insekten und Sand zuverlässig zurück, bevor sie Zylinder, Kolbenringe oder das schnell drehende Turbolader-Rad beschädigen.',
    image: '/src/assets/images/diag_air_filter_1798337065476.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik eines Luftfilterkastens mit gefaltetem Filterelement, Schmutzseite und Luftmassenmesser',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Ansaugstutzen (Schmutzseite)',
        x: 25,
        y: 61,
        role: 'Leitet kühle Außenluft von der Front in den Filterkasten — inklusive Laub, Feuchtigkeit und feinem Straßenstaub.',
        symptom: 'Verstopfte Ansaugkanäle oder fehlende Abdeckungen ziehen unnötig warme Motorraumluft an.',
        checkTip: 'Beim Filterwechsel gleich den Kasten aussaugen, damit kein Schmutz in den Reinluftkanal fällt.',
      },
      {
        number: '2',
        label: 'Faltenpapier-Filtereinsatz',
        x: 42,
        y: 44,
        role: 'Die vielen Falten schaffen eine große Fläche für hohen Luftdurchsatz bei gleichzeitig feiner Filterwirkung.',
        symptom: 'Zugesetzter Filter erhöht den Ansaugwiderstand, lässt Leistung sinken und den Verbrauch steigen.',
        checkTip: 'Besser regelmäßig ersetzen als mit Druckluft ausblasen — Druckluft reißt feine Poren im Papier auf.',
      },
      {
        number: '3',
        label: 'Reinluftseite zum Turbo',
        x: 61,
        y: 47,
        role: 'Führt ausschließlich gefilterte Luft weiter Richtung Verdichter und Brennraum — jede Undichtigkeit hier ist gefährlich.',
        symptom: 'Fremdluft oder Staub hinter dem Filter wirkt im Turbo und Zylinder wie feines Schmirgelpapier.',
        checkTip: 'Gummidichtungen und Schellen am Filterdeckel sauber ansetzen, damit nichts gequetscht wird.',
      },
      {
        number: '4',
        label: 'Luftmassenmesser (LMM)',
        x: 72,
        y: 28,
        role: 'Misst exakt, wie viel Luftmasse gerade angesaugt wird — daraus berechnet das Steuergerät die Kraftstoffmenge.',
        symptom: 'Geölte Nachrüst-Filter oder Staub können den feinen Messdraht verschmutzen und Werte verfälschen.',
        checkTip: 'Bei unplausiblen LMM-Werten niemals direkt mit scharfem Bremsenreiniger absprühen.',
      },
    ],
    takeaway:
      'Ein guter Papier-Luftfilter kostet wenig, schützt aber teure Technik wie Turbolader und Luftmassenmesser zuverlässig vor feinem Verschleiß.',
  },
  {
    id: 'tuning-stages',
    tabLabel: 'Stage 1 / 2 / 3',
    group: 'Motor & Tuning',
    kind: 'cutaway',
    isNew: true,
    category: 'Performance · Aufbau & Grenzen',
    engine: 'Software & Hardware',
    title: 'Tuning erklärt: Was bedeuten Stage 1, Stage 2 und Stage 3?',
    intro:
      'Die Begriffe „Stage 1, 2 und 3“ sind nicht gesetzlich genormt, beschreiben in der Praxis aber klar aufeinander aufbauende Stufen: von reiner Software-Anpassung bis zu tiefgreifenden Hardware-Umbauten an Lader, Kühlung und Motor.',
    image: '/src/assets/images/diag_tuning_stages_1798337066333.jpg',
    imageAlt:
      'Schematische 3D-Übersicht der Tuning-Stufen: links Motorsteuergerät (Stage 1), mittig Ladeluftkühler und Downpipe (Stage 2), rechts größerer Turbolader und Schmiedekolben (Stage 3)',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Stage 1 · Reine Software',
        x: 18,
        y: 48,
        role: 'Optimiert Einspritzung, Ladedruck und Zündung/Kennfelder an einem komplett serienmäßigen, technisch gesunden Fahrzeug.',
        symptom: 'Typisches Ziel: spürbar mehr Drehmoment im Alltag innerhalb der Serienreserven von Lader und Kühlung.',
        checkTip: 'Vorher zwingend Basis prüfen — Dichtungen, Injektoren, Entlüftung und Bremsen müssen top sein.',
      },
      {
        number: '2',
        label: 'Stage 2 · Kühlung & Entlastung',
        x: 44,
        y: 57,
        role: 'Ergänzt den größeren Ladeluftkühler (für kältere Ansaugluft) und senkt die thermische Belastung unter Dauerlast.',
        symptom: 'Ohne bessere Kühlung bricht Leistung bei Hitze ein und die Abgastemperaturen steigen stark an.',
        checkTip: 'Auf geprüfte Bauteile mit Gutachten achten — sonst drohen Probleme bei Prüfung und Versicherung.',
      },
      {
        number: '3',
        label: 'Stage 2 · Ansaugung & Downpipe',
        x: 56,
        y: 38,
        role: 'Entdrosselt Luftzufuhr und Abgasseite, damit der Turbolader schneller anspricht und freier ausatmen kann.',
        symptom: 'Entfernung von Katalysator oder DPF ist im öffentlichen Straßenverkehr unzulässig und führt zum Erlöschen der BE.',
        checkTip: 'Immer legale Sportkats / geprüfte Anlagen mit ECE oder Teilegutachten einplanen.',
      },
      {
        number: '4',
        label: 'Stage 3 · Lader & Hardware-Umbau',
        x: 81,
        y: 41,
        role: 'Upgrade- oder Hybrid-Turbolader, verstärkte Einspritzung, oft angepasste Kupplung/Getriebe und verstärkte Kolben.',
        symptom: 'Hoher Aufwand, deutlich mehr Verschleiß und zwingende Einzelabstimmung samt passender Bremsanlage.',
        checkTip: 'Für Alltag und Langstrecke gilt: Standfestigkeit und Temperaturkontrolle schlagen reine Spitzenwerte.',
      },
    ],
    takeaway:
      'Merke: Stage 1 = Software auf Serie, Stage 2 = Peripherie (Kühlung/Abgas/Ansaugung) + Software, Stage 3 = größerer Lader und tiefere Hardware-Eingriffe.',
  },
  {
    id: 'tuev-tuning',
    tabLabel: 'TÜV & Eintragung',
    group: 'Motor & Tuning',
    kind: 'tuev-tuning',
    isNew: true,
    category: 'Recht & Praxis · Ablaufdiagramm',
    engine: 'DE · StVZO Grundlagen',
    title: 'Tuning & TÜV einfach erklärt: ABE, Teilegutachten & §21',
    intro:
      'Nicht jede Änderung darf einfach ans Auto geschraubt werden. Je nach Bauteil und Papier entscheidet sich, ob du sofort legal fährst, zur Abnahme musst oder eine aufwendige Einzelabnahme samt Abgas- und Geräuschprüfung brauchst.',
    disclaimer:
      'Allgemeine, unverbindliche Übersicht (keine Rechtsberatung). Maßgeblich sind immer die jeweiligen Gutachten und Prüforganisationen.',
    steps: [
      {
        code: '01',
        title: 'ABE / ECE-Genehmigung',
        shortNote: 'Eintragungsfrei*',
        detail:
          'Hat ein Teil eine ECE- oder ABE-Nummer genau für dein Fahrzeug, darf es meist ohne separate Eintragung gefahren werden — die Papiere müssen im Auto mitgeführt werden.',
        symptom: '*Kombiniert man mehrere Änderungen (z. B. Felgen + Fahrwerk), ist oft trotzdem eine Abnahme nötig.',
        checkTip: 'Auflagen im Kleingedruckten der ABE immer Wort für Wort gegen deinen Fahrzeugschein prüfen.',
      },
      {
        code: '02',
        title: 'Teilegutachten (§19 Abs. 3)',
        shortNote: 'Abnahme Pflicht',
        detail:
          'Nach dem Einbau von Fahrwerk, Spurplatten oder Felgen mit Teilegutachten muss eine Prüfstelle (TÜV, DEKRA, GTÜ, KÜS) den korrekten Einbau bestätigen.',
        symptom: 'Ohne zeitnahe Änderungsabnahme erlischt im Zweifel die Betriebserlaubnis des Fahrzeugs.',
        checkTip: 'Nach der Abnahme prüfen, ob die Änderung sofort in die Papiere eingetragen werden muss.',
      },
      {
        code: '03',
        title: 'Einzelabnahme (§21 StVZO)',
        shortNote: 'Kombination / Umbau',
        detail:
          'Gibt es kein passendes Teilegutachten oder werden mehrere Teile kombiniert (z. B. Stage 2/3, eigene Rad-Reifen-Kombi), entscheidet ein amtlich anerkannter Sachverständiger.',
        symptom: 'Bei Leistungssteigerungen sind häufig Nachweise zu Abgas, Geräusch, Festigkeit und Bremsleistung nötig.',
        checkTip: 'Vor dem Kauf und Einbau unbedingt vorab mit dem zuständigen Prüfer sprechen — spart Geld und Ärger.',
        accent: true,
      },
      {
        code: '04',
        title: 'Versicherung & Papiere',
        shortNote: 'Nie vergessen',
        detail:
          'Relevante Änderungen und insbesondere Leistungssteigerungen müssen der Kfz-Versicherung gemeldet werden — und Software-Änderungen ohne Gutachten sind im Straßenverkehr illegal.',
        symptom: 'Ohne gültige Betriebserlaubnis drohen Bußgeld, Stilllegung und Regress im Schadensfall.',
        checkTip: 'Alle Nachweise, Messprotokolle und Rechnungen sauber in einem Ordner im Fahrzeug oder zu Hause ablegen.',
      },
    ],
    takeaway:
      'Erst prüfen, dann schrauben: Mit dem richtigen Gutachten, sauberem Einbau und Meldung an Prüfer & Versicherung bist du sicher und entspannt unterwegs.',
  },

  // ---------- SICHERHEIT & ASSISTENZ (8) ----------
  {
    id: 'brake-fluid',
    tabLabel: 'Bremsflüssigkeit',
    group: 'Sicherheit & Assistenz',
    kind: 'cutaway',
    isNew: true,
    category: 'Sicherheit · Hydraulik',
    engine: 'Alle PKW & SUV',
    title: 'Warum Bremsflüssigkeit auch ohne Fahren getauscht werden muss',
    intro:
      'Klassische Bremsflüssigkeit (DOT 3 / 4 / 5.1) zieht über die Zeit automatisch Luftfeuchtigkeit an — sie ist hygroskopisch. Bei Passfahrten oder starken Bremsungen verdampft dieses Wasser im heißen Sattel: Es entstehen Dampfblasen, und das Pedal fällt ins Leere.',
    image: '/src/assets/images/diag_brake_fluid_1798336596784.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik eines hydraulischen Bremskreises mit Ausgleichsbehälter, Hauptbremszylinder, Bremssattel und markierten Dampfblasen',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Ausgleichsbehälter',
        x: 36,
        y: 24,
        role: 'Sammelt den Vorrat und gleicht den sinkenden Pegel bei zunehmender Belagabnutzung automatisch aus.',
        symptom: 'Sehr dunkle, trübe Flüssigkeit deutet oft auf überaltertes Medium hin — sicher ist aber nur eine Messung.',
        checkTip: 'Fehlt Bremsflüssigkeit, niemals einfach blind nachkippen — zuerst Belagstärke und Dichtheit prüfen.',
      },
      {
        number: '2',
        label: 'Hauptbremszylinder',
        x: 36,
        y: 43,
        role: 'Wandelt deinen Fußdruck direkt in hydraulischen Druck um — Flüssigkeiten lassen sich nicht zusammendrücken.',
        symptom: 'Weiches oder langsam nachgebendes Bremspedal bei längerem Halten an der Ampel.',
        checkTip: 'Beim Entlüften darauf achten, dass der Behälter niemals leerläuft, sonst gelangt Luft in den Block.',
      },
      {
        number: '3',
        label: 'Dampfblasen im Sattel',
        x: 58,
        y: 46,
        role: 'Genau hier entsteht beim Bremsen enorme Hitze. Wasser in alter Flüssigkeit beginnt zu kochen und bildet Gasblasen.',
        symptom: 'Gas lässt sich zusammendrücken — das Pedal wird schwammig und im Ernstfall verpufft die Bremswirkung.',
        checkTip: 'Deshalb alle zwei Jahre komplett wechseln — selbst wenn das Auto nur wenig Kilometer gefahren ist.',
      },
      {
        number: '4',
        label: 'Bremsscheibe & Wärme',
        x: 71,
        y: 63,
        role: 'Wandelt Bewegungsenergie in Hitze um; ein Teil dieser Temperatur zieht direkt über Belag und Kolben ins System.',
        symptom: 'Gerade beladen bergab oder im Stau steigen die Temperaturen am Sattel extrem schnell an.',
        checkTip: 'Auf langen Gefällestrecken rechtzeitig Motorbremse nutzen und nur die vorgeschriebene DOT-Spezifikation einfüllen.',
      },
    ],
    takeaway:
      'Bremsflüssigkeit altert nicht durch Kilometer, sondern durch Zeit und Feuchtigkeit. Alle zwei Jahre wechseln kostet wenig — und schützt im Notfall alles.',
  },
  {
    id: 'abs-esp',
    tabLabel: 'ABS & ESP',
    group: 'Sicherheit & Assistenz',
    kind: 'cutaway',
    isNew: true,
    category: 'Sicherheit · Fahrdynamik',
    engine: 'Alle modernen PKW & Mercedes',
    title: 'Wie ABS & ESP in Millisekunden eingreifen',
    intro:
      'Blockiert ein Rad beim Vollbremsen, kannst du nicht mehr lenken. ABS öffnet und schließt den Bremsdruck blitzschnell für dich. ESP geht einen Schritt weiter und bremst gezielt ein einzelnes Rad ab, wenn das Heck oder die Front ausbrechen will.',
    image: '/src/assets/images/diag_abs_esp_1798336597736.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik eines ABS/ESP-Hydraulikblocks mit Magnetventilen, Bremsleitungen, Bremsscheibe und Raddrehzahlsensor',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Raddrehzahlsensor & Geberring',
        x: 27,
        y: 62,
        role: 'Misst an jedem Rad einzeln, wie schnell es sich dreht — die wichtigste Informationsquelle für ABS und ESP.',
        symptom: 'ABS-/ESP-Warnleuchte im Tacho, oft ausgelöst durch Schmutz, Rost am Geberring oder gebrochenes Kabel.',
        checkTip: 'Im Alltag ist bei Warnmeldungen deutlich häufiger ein einzelner Sensor defekt als das teure Steuergerät.',
      },
      {
        number: '2',
        label: 'Hydraulikblock & Magnetventile',
        x: 53,
        y: 27,
        role: 'Regelt den Bremsdruck für jedes Rad getrennt — er kann halten, abbauen oder gezielt wieder aufbauen.',
        symptom: 'Spürbares Pulsieren im Bremspedal bei einer Vollbremsung ist völlig normal und kein Defekt.',
        checkTip: 'Bei Arbeiten an Bremsen oder Wechsel der Flüssigkeit auf absolute Sauberkeit achten.',
      },
      {
        number: '3',
        label: 'Steuergerät (Rechenzentrale)',
        x: 62,
        y: 17,
        role: 'Vergleicht Lenkwinkel, Geschwindigkeit und Querbeschleunigung permanent mit der echten Fahrtrichtung.',
        symptom: 'Weicht das Fahrzeug von deiner Lenkbewegung ab, fordert es sofort gezielten ESP-Eingriff an.',
        checkTip: 'Nach Achsvermessung oder Lenkradumbau muss der Lenkwinkelsensor oft sauber neu kalibriert werden.',
      },
      {
        number: '4',
        label: 'Einzelrad-Bremseingriff',
        x: 41,
        y: 70,
        role: 'Über gezielten Bremsdruck an nur einem Rad dreht ESP ein schleuderndes Fahrzeug zurück auf Spur.',
        symptom: 'Kurzes Aufflackern der ESP-Lampe auf Nässe oder Schnee zeigt aktiven Schutz.',
        checkTip: 'Die Physik bleibt Grenze: Gute Reifen und passendes Tempo kann auch das beste ESP nicht ersetzen.',
      },
    ],
    takeaway:
      'ABS hält das Auto beim Vollbremsen lenkbar — ESP verhindert das Ausbrechen durch gezieltes Abbremsen einzelner Räder.',
  },
  {
    id: 'airbag-logic',
    tabLabel: 'Airbag-Auslösung',
    group: 'Sicherheit & Assistenz',
    kind: 'cutaway',
    isNew: true,
    category: 'Sicherheit · Rückhaltesystem',
    engine: 'Alle modernen PKW',
    title: 'Warum ein Airbag auslöst — und warum manchmal bewusst nicht',
    intro:
      'Viele wundern sich nach einem Blechschaden, warum kein Airbag aufging. Das System schaut nicht nach dem Blechwert, sondern nach der plötzlichen Verzögerung und dem Aufprallwinkel — denn ein unnötiger Airbag kann selbst verletzen.',
    image: '/src/assets/images/diag_airbag_sensor_1798336597777.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik eines Airbag-Systems mit Front-Crashsensoren, Steuergerät, Gasgenerator und gefaltetem Luftsack im Lenkrad',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Front-Crashsensoren',
        x: 21,
        y: 41,
        role: 'Messen blitzschnell die Verzögerung direkt in der Knautschzone — bei leichten Parkremplern wird bewusst nicht gezündet.',
        symptom: 'Ein eingedrückter Kotflügel reicht oft nicht: Weiche Verformung nimmt Energie sanft auf.',
        checkTip: 'Bei starken Fronttreffern ohne Auslösung saß der Hauptimpuls oft seitlich, zu tief oder war einfach unter der Schwelle.',
      },
      {
        number: '2',
        label: 'Airbag-Steuergerät',
        x: 77,
        y: 51,
        role: 'Prüft die Signale mehrerer Sensoren gleichzeitig (Plausibilitäts-Check), damit niemals aus Versehen gezündet wird.',
        symptom: 'Leuchtet die Airbag-Kontrollleuchte dauerhaft, kann das System im Notfall ganz abgeschaltet sein.',
        checkTip: 'Deshalb bei brennender SRS-Leuchte nie ignorieren — und vor Arbeiten an Stecker/Lenkrad Batterie abklemmen.',
      },
      {
        number: '3',
        label: 'Gasgenerator im Lenkrad',
        x: 47,
        y: 45,
        role: 'Füllt den Luftsack innerhalb von rund 30 Millisekunden gezielt mit Gas — schneller als ein Wimpernschlag.',
        symptom: 'Einmal gezündet, sind Modul, Gurtstraffer und häufig auch das Steuergerät zu erneuern.',
        checkTip: 'Arbeiten an pyrotechnischen Bauteilen gehören ausschließlich in fachkundige Hände.',
      },
      {
        number: '4',
        label: 'Gefalteter Luftsack',
        x: 43,
        y: 32,
        role: 'Entfaltet sich genau so, dass er deinen Oberkörper nach dem Gurtstraffer sanft auffängt und über Öffnungen Gas ablässt.',
        symptom: 'Funktioniert nur im Zusammenspiel mit angelegtem Gurt — ohne Gurt sitzt man beim Zünden viel zu nah.',
        checkTip: 'Niemals Aufkleber, Handyhalter oder Gegenstände auf die Airbag-Abdeckung kleben.',
      },
    ],
    takeaway:
      'Kein Airbag bei einem Blechschaden bedeutet oft nicht „defekt“, sondern „richtig entschieden“: Gezündet wird nur bei gefährlich hoher Verzögerung aus dem passenden Winkel.',
  },
  {
    id: 'crumple-belt',
    tabLabel: 'Gurt & Knautschzone',
    group: 'Sicherheit & Assistenz',
    kind: 'cutaway',
    isNew: true,
    category: 'Sicherheit · Karosserie',
    engine: 'Passive Sicherheit',
    title: 'Warum moderne Autos sich „weich“ falten — und Gurtstraffer Leben retten',
    intro:
      'Früher hielt man steife Blechpanzer für sicherer — tatsächlich zerstört fehlende Verformung den Körper durch den plötzlichen Schlag. Heute baut die Knautschzone Energie ab, die Zelle bleibt hart, und der Gurtstraffer hält dich sicher fest.',
    image: '/src/assets/images/diag_crumple_belt_1798337069111.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik einer Sicherheitsfahrgastzelle mit vorderer Knautschzone und einem Gurtstraffer in der B-Säule',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Front-Knautschzone',
        x: 27,
        y: 68,
        role: 'Verformt sich gezielt wie eine Ziehharmonika und verlängert den Bremsweg deines Körpers beim Aufprall deutlich.',
        symptom: 'Starke Optik-Schäden an der Front nach einem Unfall sind oft genau das gewollte Ergebnis.',
        checkTip: 'Nach Unfallschäden an Längsträgern immer fachgerecht vermessen — niemals nur kalt zurückbiegen.',
      },
      {
        number: '2',
        label: 'Stabile Fahrgastzelle',
        x: 44,
        y: 39,
        role: 'Besteht aus hochfestem Stahl rund um A-, B-Säule und Dach, damit der Überlebensraum für Insassen erhalten bleibt.',
        symptom: 'Türen sollen sich nach Möglichkeit noch öffnen lassen, damit Hilfe schnell ankommt.',
        checkTip: 'Starke Korrosion an tragenden Schwellern und Säulen ist immer ein direktes Sicherheitsrisiko.',
      },
      {
        number: '3',
        label: 'Gurtstraffer (Pyrotechnik)',
        x: 76,
        y: 56,
        role: 'Zieht den Sicherheitsgurt noch vor dem Airbag in Sekundenbruchteilen stramm — beseitigt die gefährliche Gurtlose.',
        symptom: 'Dicke Winterjacken erzeugen Luft zwischen Körper und Gurt, wodurch der Gurt später greift.',
        checkTip: 'Jacke auf langen Fahrten lieber öffnen und den Gurt eng über Becken und Schulter führen.',
      },
      {
        number: '4',
        label: 'Gurtführung & Kraftbegrenzer',
        x: 75,
        y: 27,
        role: 'Lässt nach dem ersten Zug kontrolliert ein paar Zentimeter nach, um Rippen und Brustkorb vor zu hoher Belastung zu schützen.',
        symptom: 'Ausgefranste Gurte oder hakelige Aufroller müssen sofort ersetzt werden.',
        checkTip: 'Der Airbag ist nur die Ergänzung — das wichtigste Schutzsystem im Auto bleibt immer der angelegte Gurt.',
      },
    ],
    takeaway:
      'Knautschzone bremst die Energie ab, die Zelle schützt den Raum, der Gurtstraffer fixiert dich — erst danach übernimmt der Airbag.',
  },
  {
    id: 'belt-detail',
    tabLabel: 'Gurtstraffer Detail',
    group: 'Sicherheit & Assistenz',
    kind: 'cutaway',
    isNew: true,
    category: 'Sicherheit · Rückhaltesystem',
    engine: 'Pyrotechnik & Kraftbegrenzer',
    title: 'Gurtstraffer & Gurtkraftbegrenzer: Was in 15 Millisekunden passiert',
    intro:
      'Zwischen Gurtband und Körper liegt fast immer ein paar Zentimeter Luft — etwa durch Kleidung. Im Aufprall zieht der pyrotechnische Gurtstraffer das Band blitzschnell zurück, während der Drehstab danach kontrolliert Kraft abbaut, um den Brustkorb zu schonen.',
    image: '/src/assets/images/diag_belt_detail_1798337864336.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik eines Sicherheitsgurt-Aufrollers mit Gurtrolle, Drehstab als Gurtkraftbegrenzer, Sperrklinke und rotem Pyrotechnik-Gurtstrafferrohr',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Gurtrolle & Gurtband',
        x: 39,
        y: 41,
        role: 'Nimmt das aufgerollte Band auf und überträgt die gesamte Haltekraft beim Bremsen und Aufprall direkt auf die Karosserie.',
        symptom: 'Langsames Aufrollen oder schmutziges, ausgefranstes Band mindert die Schutzfunktion deutlich.',
        checkTip: 'Gurtband nur mit mildem Seifenwasser reinigen — niemals scharfe Reiniger oder Öle ans Gewebe lassen.',
      },
      {
        number: '2',
        label: 'Drehstab (Gurtkraftbegrenzer)',
        x: 50,
        y: 44,
        role: 'Sitzen wir fest im Gurt, tordiert sich dieser Metallstab gezielt und gibt wenige Zentimeter nach — weniger Rippen- & Schlüsselbeinbelastung.',
        symptom: 'Ohne Kraftbegrenzer würde der Gurt bei hohen Geschwindigkeiten selbst schwere innere Prellungen verursachen.',
        checkTip: 'Moderne Systeme stimmen Kraftbegrenzer und Airbag exakt aufeinander ab — sie bilden eine Einheit.',
      },
      {
        number: '3',
        label: 'Sperrklinke & Rückholfeder',
        x: 62,
        y: 44,
        role: 'Blockiert die Rolle mechanisch schon bei starkem Bremsen oder Schräglage — lange bevor die Pyrotechnik nötig ist.',
        symptom: 'Kurzer Ruck beim schnellen Herausziehen ist ein gewollter Test der mechanischen Blockierung.',
        checkTip: 'Nach einem Unfall mit Auslösung müssen Gurtaufroller und Schlösser zwingend komplett erneuert werden.',
      },
      {
        number: '4',
        label: 'Pyrotechnik-Rohr (Gurtstraffer)',
        x: 36,
        y: 72,
        role: 'Eine winzige Treibladung schießt Stahlkugeln durch das Rohr und dreht die Gurtspule in ca. 10–15 ms stramm zurück.',
        symptom: 'Reversibel-elektrische Straffer bei Mercedes (PRE-SAFE) ziehen vorab schon leicht vor, ohne auszulösen.',
        checkTip: 'Arbeiten an Gurtstraffern und gelben Steckern gehören wegen der Pyrotechnik nur in fachkundige Hände.',
      },
    ],
    takeaway:
      'Erst zieht der Gurtstraffer dich stramm in den Sitz, dann blockiert die Sperrklinke — und der Kraftbegrenzer fängt deinen Oberkörper kontrolliert ab.',
  },
  {
    id: 'distronic-radar',
    tabLabel: 'Distronic (Abstand)',
    group: 'Sicherheit & Assistenz',
    kind: 'cutaway',
    isNew: true,
    category: 'Assistenz · Radar',
    engine: 'Mercedes Distronic / ACC',
    title: 'Wie Distronic / Abstandstempomat den Verkehr „sieht“',
    intro:
      'Anders als ein einfacher Tempomat erkennt Distronic per Radarsensor hinter dem Kühlergrill vorausfahrende Autos. Das System misst Entfernung und Tempo laufend selbst — es bremst automatisch ab und beschleunigt bei freier Spur wieder hoch.',
    image: '/src/assets/images/diag_distronic_radar_1798337067159.jpg',
    imageAlt:
      'Schematische 3D-Illustration einer Fahrzeugfront mit Radarsensor im Kühlergrill und ausgesendeten Radarwellen zum vorausfahrenden Fahrzeug',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Radarsensor im Kühlergrill',
        x: 36,
        y: 49,
        role: 'Sendet hochfrequente Funkwellen nach vorne aus — sie funktionieren auch bei Dunkelheit, Regen oder leichtem Nebel.',
        symptom: 'Meldung „Abstandsassistent ohne Funktion“ tritt oft einfach bei Schnee, Schneematsch oder starkem Schmutz auf dem Emblem auf.',
        checkTip: 'Nach kleineren Frontremplern oder Grill-Umbauten muss der Radar oft neu justiert werden.',
      },
      {
        number: '2',
        label: 'Wellenlaufzeit & Tempo',
        x: 58,
        y: 55,
        role: 'Aus dem Echo der reflektierten Wellen berechnet das System in Echtzeit exakten Abstand und Geschwindigkeitsdifferenz.',
        symptom: 'Stehende Hindernisse am Fahrbahnrand oder Leitplanken in engen Kurven werden manchmal spät oder kurz falsch gedeutet.',
        checkTip: 'Den gewählten Abstand bei Nässe oder hoher Autobahn-Geschwindigkeit immer eine Stufe größer einstellen.',
      },
      {
        number: '3',
        label: 'Vorausfahrendes Fahrzeug',
        x: 83,
        y: 62,
        role: 'Wird als Ziel erfasst; bremst es stärker ab, reduziert dein Auto über Motorbremse und ESP-Hydraulik das Tempo mit.',
        symptom: 'Bei sehr spät einscherenden Autos bremst Distronic manchmal ruppiger als ein vorausschauender Fahrer.',
        checkTip: 'Distronic ist ein Komfort-Assistent, kein Autopilot — deine Augen und dein Fuß bleiben verantwortlich.',
      },
      {
        number: '4',
        label: 'Bremse & Anfahren im Stau',
        x: 22,
        y: 72,
        role: 'Bei neueren Modellen bremst das System bis zum Stillstand herunter und rollt auf kurzen Tipp wieder mit an.',
        symptom: 'Ein kurzer Tritt aufs Bremspedal schaltet den Assistenten wie beim klassischen Tempomat sofort aus.',
        checkTip: 'Bei fehlendem Original-Stern oder nicht radarfähigem Zubehör-Grill kann die Distronic komplett ausfallen.',
      },
    ],
    takeaway:
      'Radar misst Abstand zuverlässig durch Dunkelheit und Regen — aber bei Schnee auf dem Grill, stehenden Objekten und extremen Wetterlagen gilt immer: selbst aufpassen.',
  },
  {
    id: 'lane-assist',
    tabLabel: 'Spurhalte-System',
    group: 'Sicherheit & Assistenz',
    kind: 'cutaway',
    isNew: true,
    category: 'Assistenz · Kamera',
    engine: 'Mercedes Spurhalte-Assistent',
    title: 'Wie der Spurhalte-Assistent Linien erkennt & zurücklenkt',
    intro:
      'Direkt oben hinter der Frontscheibe sitzt eine kleine Kamera. Sie sucht fortlaufend nach dem Kontrast zwischen dunklem Asphalt und hellen Fahrbahnmarkierungen — überfährst du sie ohne Blinker, warnt das Lenkrad oder lenkt gezielt zurück.',
    image: '/src/assets/images/diag_lane_assist_1798337068197.jpg',
    imageAlt:
      'Schematische 3D-Illustration einer Windschutzscheibe mit Frontkamera am Innenspiegel, Sichtkegel und erkannten Fahrbahnmarkierungen',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Frontkamera am Innenspiegel',
        x: 54,
        y: 32,
        role: 'Nimmt den Bereich weit vor dem Fahrzeug auf und wertet Kontraste, Kurvenverlauf und Schilder in Echtzeit aus.',
        symptom: 'Stark beschlagene Scheibe, Gegenlicht oder eine Steinschlag-Reparatur im Sichtfeld schalten das System kurz ab.',
        checkTip: 'Nach jedem Windschutzscheiben-Tausch muss die Kamera zwingend neu kalibriert werden.',
      },
      {
        number: '2',
        label: 'Sichtkegel auf die Fahrbahn',
        x: 48,
        y: 56,
        role: 'Verfolgt den eigenen Kurs relativ zu beiden Linien und erkennt innerhalb von Sekundenbruchteilen ein ungewolltes Abdriften.',
        symptom: 'Verblasste Markierungen, gelbe Baustellenlinien oder schneebedeckte Straßen überfordern die Kamera schnell.',
        checkTip: 'Gute Scheibenwischer und sauberes Wischwasser sind direkte Pflege für Assistenzsysteme.',
      },
      {
        number: '3',
        label: 'Linke / rechte Fahrbahnmarkierung',
        x: 31,
        y: 74,
        role: 'Durchgezogene Linien bewertet das System oft strenger als gestrichelte — bei gesetztem Blinker bleibt der Eingriff bewusst aus.',
        symptom: 'Ohne Blinker in einer Baustelle zu wechseln löst spürbares Gegenlenken aus — deshalb immer bewusst blinken.',
        checkTip: 'Viele ältere Mercedes-Systeme steuern einen einseitigen Bremsimpuls statt direkt an der Lenkung zu drehen.',
      },
      {
        number: '4',
        label: 'Warnlinie & Lenkeingriff',
        x: 61,
        y: 77,
        role: 'Bei Annäherung an die rote Warnzone vibriert das Lenkrad zuerst — reagiert der Fahrer nicht, korrigiert der Assistent sanft.',
        symptom: 'Nimmst du die Hände dauerhaft vom Lenkrad, fordert das System per Meldung sofort wieder Übernahme.',
        checkTip: 'Gerade in engen Baustellen bei widersprüchlichen Linien den Assistenten ruhig kurz abschalten.',
      },
    ],
    takeaway:
      'Ein Spurhalte-System ist ein wachsamer Beifahrer, der nur so gut sieht wie seine Kamera und die Markierungen auf der Straße.',
  },
  {
    id: 'tire-braking',
    tabLabel: 'Reifen & Bremsweg',
    group: 'Sicherheit & Assistenz',
    kind: 'tire-braking',
    isNew: true,
    category: 'Sicherheit · Praxisdiagramm',
    engine: 'Alle PKW & SUV',
    title: 'Warum Profiltiefe & Reifendruck deinen Bremsweg entscheiden',
    intro:
      'Die ganze Leistung, Bremse und Elektronik deines Autos landen am Ende auf vier handflächengroßen Gummiflächen. Zu wenig Profil verdrängt bei Nässe kaum Wasser — und falscher Luftdruck ruiniert Haftung, Komfort und Reifen.',
    disclaimer:
      'Praxisdiagramm zur anschaulichen Darstellung von Profiltiefe, Luftdruck und Aquaplaning.',
    steps: [
      {
        code: '01',
        title: '1,6 mm Gesetz vs. Praxis',
        shortNote: 'Profiltiefe prüfen',
        detail:
          'Gesetzlich erlaubt sind 1,6 mm — bei starkem Regen verlängert sich der Bremsweg aber schon deutlich früher. Im Alltag empfehlen sich mind. 3 mm (Sommer) bzw. 4 mm (Winter).',
        symptom: 'Früheres Aufschwimmen (Aquaplaning) in Spurrillen schon bei moderatem Autobahntempo.',
        checkTip: 'Profil nicht nur außen, sondern über die komplette Lauffläche (innen, Mitte, außen) nachmessen.',
        accent: true,
      },
      {
        code: '02',
        title: 'Zu wenig Luftdruck',
        shortNote: 'Schultern fahren ab',
        detail:
          'Bei Unterdruck walkt die Flanke extrem stark: Der Reifen erhitzt sich übermäßig, verbraucht mehr Kraftstoff und verliert bei schnellem Ausweichen spürbar Seitenhalt.',
        symptom: 'Außenkanten stark abgefahren, schwammiges Lenkgefühl und erhöhtes Reifenschaden-Risiko auf der Autobahn.',
        checkTip: 'Luftdruck immer am kalten Reifen prüfen — und bei Urlaubsbeladung auf den höheren Wert erhöhen.',
      },
      {
        code: '03',
        title: 'Zu viel Luftdruck',
        shortNote: 'Mitte fährt ab',
        detail:
          'Ein stark überpumpter Reifen wölbt sich nach außen: Weniger echte Aufstandsfläche berührt die Straße, wodurch Grip und Bremswirkung spürbar nachlassen können.',
        symptom: 'Lauffläche in der Mitte schneller abgenutzt und unruhiges Poltern über kleine Bodenwellen.',
        checkTip: 'Herstellerwerte aus der Tankklappe oder B-Säule nutzen — niemals pauschal nach Gefühl aufpumpen.',
      },
      {
        code: '04',
        title: 'Reifenalter (DOT) nicht vergessen',
        shortNote: 'Gummi härtet aus',
        detail:
          'Auch bei gutem Profil altert die Gummimischung durch Sonne und Temperatur. Sehr alte Reifen werden hart wie Kunststoff und verlieren besonders bei Nässe enorm an Haftung.',
        symptom: 'Feine Risse in der Flanke oder durchdrehende Räder beim normalen Anfahren auf feuchtem Asphalt.',
        checkTip: 'Die vierstellige DOT-Zahl (Woche/Jahr) prüfen und ältere Reifen ab ca. 6–8 Jahren genau bewerten.',
      },
    ],
    takeaway:
      'Gute Reifen mit richtigem Luftdruck und gesundem Alter sind oft das wirksamste Sicherheits-Upgrade am ganzen Fahrzeug.',
  },

  // ---------- FAHRWERK & ALLTAG (11) ----------
  {
    id: 'airmatic-basics',
    tabLabel: 'Airmatic',
    group: 'Fahrwerk & Alltag',
    kind: 'cutaway',
    category: 'Mercedes-Benz · Fahrwerk',
    engine: 'ML / GL / S211 / E- & S-Klasse',
    title: 'So arbeitet die Airmatic-Luftfederung bei Mercedes-Benz',
    intro:
      'Gerade bei ML W164, GL X164 und S211 sorgt die Luftfederung für ruhige Langstrecke und variablen Stand im Gelände. Senkt sich das Auto über Nacht ab, hilft ein sauberer Blick auf Balg, Leitung und Ventilblock.',
    image: '/src/assets/images/diag_airmatic_strut_1798334228610.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik eines Luftfederbeins mit Gummibalg, Dämpferkolben, Druckluftleitung und Ventilblock',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Gummibalg & Luftkammer',
        x: 33,
        y: 37,
        role: 'Trägt das Fahrzeuggewicht über Luftdruck und hält die Fahrzeughöhe unabhängig von der Beladung konstant.',
        symptom: 'Einzelne Ecke hängt nach mehreren Stunden Standzeit tief — typisches Zeichen für feine Risse im Balg.',
        checkTip: 'Faltenbereich bei normaler und erhöhter Stufe mit Lecksuchspray oder Seifenwasser absprühen.',
      },
      {
        number: '2',
        label: 'Hydraulischer Dämpferkolben',
        x: 34,
        y: 72,
        role: 'Dämpft die Schwingungen unabhängig vom Luftbalg und passt sich bei ADS-Systemen der Fahrsituation an.',
        symptom: 'Nachschwingen nach Bodenwellen, Poltern oder sichtbarer Ölfilm am unteren Dämpfergehäuse.',
        checkTip: 'Ölspuren und Gummibuchsen am unteren Auge bei jeder Gruben- oder Bühnenkontrolle prüfen.',
      },
      {
        number: '3',
        label: 'Druckluftleitung & Messingfitting',
        x: 45,
        y: 54,
        role: 'Verbindet Federbein und Ventilblock unter hohem Betriebsdruck — kleine Undichtigkeiten reichen für langsamen Druckverlust.',
        symptom: 'Leises Zischen nach dem Abstellen oder verzögertes Hochpumpen des Kompressors.',
        checkTip: 'Anschlüsse nur handfest plus Vorgabe anziehen und Dichtkonus auf Kratzer kontrollieren.',
      },
      {
        number: '4',
        label: 'Ventilblock (Verteiler)',
        x: 74,
        y: 53,
        role: 'Steuert gezielt, welche Luftkammer befüllt oder abgelassen wird, und sperrt die Leitungen im Stand ab.',
        symptom: 'Beide Seiten einer Achse oder das ganze Fahrzeug sinken ab, obwohl die Bälge optisch dicht wirken.',
        checkTip: 'Kompressor und Relais mit prüfen — ein dauernd laufender Kompressor deutet fast immer auf ein Leck hin.',
      },
    ],
    takeaway:
      'Sinkt nur eine Seite ab, ist meist der jeweilige Luftbalg verdächtig. Sackt eine komplette Achse weg, lohnt sich zuerst der Blick auf Ventilblock und Leitungen.',
  },
  {
    id: 'gearbox-7229',
    tabLabel: '7G-Tronic 722.9',
    group: 'Fahrwerk & Alltag',
    kind: 'cutaway',
    category: 'Mercedes-Benz · Getriebe',
    engine: '722.9 · u. a. mit OM642',
    title: 'Innenleben der 7G-Tronic (722.9) einfach erklärt',
    intro:
      'Im Alltag entscheidet oft nicht der Motor allein, sondern der Zustand des Getriebeöls über weiche Schaltvorgänge. Das Schnittbild zeigt, warum Ölqualität, Filter und die korrekte Füllstand-Temperatur so wichtig sind.',
    image: '/src/assets/images/diag_7229_mechatronic_1798334227790.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik eines 7-Gang-Automatikgetriebes mit Drehmomentwandler, Planetenradsätzen, Mechatronik, Filter und Ölwanne',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Drehmomentwandler',
        x: 23,
        y: 44,
        role: 'Verbindet Motor und Getriebe hydraulisch und sorgt für weiches Anfahren sowie Überbrückung bei Reisetempo.',
        symptom: 'Leichtes Brummen oder Zittern beim konstanten Fahren durch verschlissene Überbrückungskupplung oder altes Öl.',
        checkTip: 'Bei einem gründlichen Wechsel sollte das Öl im Wandler — sofern eine Ablassschraube vorhanden ist — mit bedacht werden.',
      },
      {
        number: '2',
        label: 'Planetenradsätze & Lamellen',
        x: 50,
        y: 33,
        role: 'Setzen die sieben Vorwärtsgänge über fein abgestimmte Lamellenkupplungen ruckfrei um.',
        symptom: 'Ruppige Schaltübergänge zwischen dem 1., 2. und 3. Gang bei kaltem Getriebe.',
        checkTip: 'Nur exakt nach Getriebenummer freigegebenes ATF verwenden — falsches Öl zerstört das Reibverhalten.',
      },
      {
        number: '3',
        label: 'Mechatronik (Schaltschieberkasten)',
        x: 59,
        y: 66,
        role: 'Kombiniert Steuergerät, Drehzahlsensoren und Magnetventile — sie regelt jeden Schaltvorgang über Öldruck.',
        symptom: 'Hängen in einem Gang, Notlauf oder Drehzahlsensor-Einträge im Fehlerspeicher.',
        checkTip: 'Absolut sauber arbeiten: Schon feinste Partikel oder Fusseln stören die feinen Steuerkolben.',
      },
      {
        number: '4',
        label: 'Ölfilter, Wanne & Magnete',
        x: 49,
        y: 85,
        role: 'Sammeln Abrieb aus den Kupplungspaketen und sichern eine saubere Ölversorgung der gesamten Hydraulik.',
        symptom: 'Gesättigter Filter und schlammiger Belag auf den Magneten bei überzogenen Wechselintervallen.',
        checkTip: 'Immer neue Alu-Dehnschrauben nutzen und den Füllstand exakt bei vorgeschriebener Öltemperatur einpegeln.',
      },
    ],
    takeaway:
      'Regelmäßiger Öl- und Filterwechsel beim 722.9 verlängert die Lebensdauer von Wandler und Mechatronik spürbar — besonders bei SUV- und Anhängerbetrieb.',
  },
  {
    id: 'wheel-offset',
    tabLabel: 'Einpresstiefe (ET)',
    group: 'Fahrwerk & Alltag',
    kind: 'cutaway',
    isNew: true,
    category: 'Felgen & Räder · Grundlagen',
    engine: 'Alle PKW & SUV',
    title: 'Was die Einpresstiefe (ET) an der Felge wirklich bedeutet',
    intro:
      'Kurz erklärt: Die ET gibt in Millimetern an, wie weit die Anlagefläche der Felge von der exakten Felgenmitte entfernt sitzt. Je kleiner die ET-Zahl, desto weiter wandert das Rad nach außen — das wirkt satter, kann aber innen oder am Kotflügel knapp werden.',
    image: '/src/assets/images/diag_wheel_offset_1798336600437.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik einer Alufelge mit Reifen, Radnabe, rotem Bremssattel und Kotflügelbogen zur Darstellung der Einpresstiefe',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Felgenmitte (Reifenquerschnitt)',
        x: 49,
        y: 19,
        role: 'Die gedachte Mittellinie der Felge ist genau ET 0 — von ihr aus wird jeder Millimeter gemessen.',
        symptom: 'Ohne Vergleich mit Felgenbreite (z. B. 8,5J vs. 9,5J) sagt die ET allein noch nicht alles über den Stand.',
        checkTip: 'Beim Felgenwechsel immer Breite und ET gemeinsam vergleichen, sonst überrascht der Außenstand.',
      },
      {
        number: '2',
        label: 'Radnabe & Anlagefläche',
        x: 51,
        y: 52,
        role: 'Positive ET (z. B. ET 45): Die Anlagefläche liegt weiter außen — das Rad taucht tiefer ins Radhaus ein.',
        symptom: 'Zu große ET bringt das Rad gefährlich nah an Federbein, Achslenker oder Bremssattel.',
        checkTip: 'Bei kleinerer ET (z. B. ET 25) wächst die Spurweite — der Wagen lenkt spürbar anders ein und Lager tragen mehr Last.',
      },
      {
        number: '3',
        label: 'Bremssattel-Freigang',
        x: 59,
        y: 39,
        role: 'Auch bei passender ET entscheidet die Speichenform darüber, ob eine große Bremsanlage sauber frei läuft.',
        symptom: 'Schleifen der Felge am Sattel oder zu wenig Platz für Auswuchtgewichte.',
        checkTip: 'Freigängigkeit rundum immer im eingefederten Zustand und bei vollem Lenkeinschlag prüfen.',
      },
      {
        number: '4',
        label: 'Kotflügelkante (Außenstand)',
        x: 72,
        y: 23,
        role: 'Die Reifenlauffläche muss sauber abgedeckt sein und darf auch voll beladen nicht am Blech schleifen.',
        symptom: 'Schleifspuren an der Reifenflanke oder im Kunststoff-Innenkotflügel bei Bodenwellen.',
        checkTip: 'Extreme Spurplatten oder falsche ET verschlechtern oft Spurrillen-Verhalten und Radlager-Lebensdauer.',
      },
    ],
    takeaway:
      'Faustregel für den Alltag: Größere ET = Rad sitzt weiter innen. Kleinere ET = Rad wandert weiter nach außen.',
  },
  {
    id: 'cruise-control',
    tabLabel: 'Tempomat',
    group: 'Fahrwerk & Alltag',
    kind: 'cruise-control',
    isNew: true,
    category: 'Alltag · Regelkreis-Diagramm',
    engine: 'Mercedes Tempomat',
    title: 'Wie ein Tempomat dein Tempo konstant hält — und sofort loslässt',
    intro:
      'Ein Tempomat ist ein einfacher, verlässlicher Regelkreis: Du gibst das Wunschtempo vor, das Steuergerät misst laufend die echte Geschwindigkeit und passt Gas (bei moderneren Systemen auch leicht die Bremse) feinfühlig an.',
    disclaimer:
      'Funktionsdiagramm zur einfachen Erklärung der Geschwindigkeitsregelung.',
    steps: [
      {
        code: '01',
        title: 'Wunschtempo speichern',
        shortNote: 'Hebel / Taste',
        detail:
          'Mit einem Antippen am Lenkstockhebel oder Lenkrad merkt sich das System die aktuelle Geschwindigkeit als Sollwert.',
        symptom: 'Funktioniert erst ab einer Mindestgeschwindigkeit (meist ca. 30 km/h) und bei freier Sensorik.',
        checkTip: 'Ein kleiner Ruck oder Ausfall kommt manchmal einfach von einem müden Bremslichtschalter.',
      },
      {
        code: '02',
        title: 'Raddrehzahl dauerhaft vergleichen',
        shortNote: 'Ist vs. Soll',
        detail:
          'Über die ABS-/Raddrehzahlsensoren weiß das Steuergerät jederzeit exakt, ob du bergauf langsamer oder bergab schneller wirst.',
        symptom: 'Bei Ausfall eines ABS-Sensors schaltet der Tempomat aus Sicherheitsgründen automatisch ab.',
        checkTip: 'Funktioniert der Tempomat plötzlich nicht mehr, immer zuerst Raddrehzahl- & Bremsschalter prüfen.',
      },
      {
        code: '03',
        title: 'Sanft nachregeln',
        shortNote: 'Gas / leichte Bremse',
        detail:
          'Bergauf gibt die Motorsteuerung dosiert mehr Gas; bergab nimmt sie Gas weg und bremst bei neueren Mercedes-Systemen leicht mit.',
        symptom: 'Ruhiges Reisetempo senkt auf der Langstrecke oft spürbar die Ermüdung und den Verbrauch.',
        checkTip: 'Auf starker Nässe, Schnee oder Glatteis den Tempomat immer selbst ausschalten.',
        accent: true,
      },
      {
        code: '04',
        title: 'Sofort-Abbruch bei Pedaltritt',
        shortNote: 'Vorrang für Fahrer',
        detail:
          'Sobald du Bremse oder Kupplung antippst oder den Hebel ziehst, übernimmt sofort wieder der Fahrer — das System geht in Pause.',
        symptom: 'Kurzes Überholen mit dem Gaspedal ist jederzeit möglich; danach rollt das Auto zurück ins Wunschtempo.',
        checkTip: 'Bei Abstandstempomat (Distronic) zusätzlich Radarfeld am Grill sauber und schneefrei halten.',
      },
    ],
    takeaway:
      'Einfach gemerkt: Der Tempomat vergleicht laufend Ist- und Soll-Tempo — aber Bremspedal und Fahrer haben immer sofort Vorrang.',
  },
  {
    id: 'ride-height',
    tabLabel: 'Tiefe & Grenzen',
    group: 'Fahrwerk & Alltag',
    kind: 'ride-height',
    isNew: true,
    category: 'Fahrwerk · Praxisdiagramm',
    engine: 'Tieferlegung & Alltag',
    title: 'Warum ein Auto nur eine bestimmte Tiefe fahren darf',
    intro:
      'Tieferlegen sieht oft stimmig aus — aber zu tief macht ein Auto nicht schneller, sondern langsamer, unkomfortabler und gefährlich. Vier feste technische Grenzen geben vor, wie weit man sinnvoll (und legal) gehen darf.',
    disclaimer:
      'Praxisdiagramm — verbindliche Maße richten sich immer nach Gutachten und Fahrzeugpapieren.',
    steps: [
      {
        code: '01',
        title: 'Bodenfreiheit für Unterboden',
        shortNote: 'Ölwanne & Schweller',
        detail:
          'Feste Bauteile wie Ölwanne, Auspuff, Achsträger und Schweller brauchen Luft zu Bodenwellen, Bahnübergängen und Garageneinfahrten.',
        symptom: 'Ein einziger harter Aufsetzer auf der Ölwanne kann in Sekunden einen Motorschaden auslösen.',
        checkTip: 'Beladenes Fahrzeug mit Fahrer und Gepäck mitdenken — nicht nur leer auf ebenem Hallenboden messen.',
        accent: true,
      },
      {
        code: '02',
        title: 'Genug Restfederweg',
        shortNote: 'Aufsetzen verhindern',
        detail:
          'Liegt das Auto ständig auf den Begrenzern auf, können Reifen und Karosserie Bodenwellen nicht mehr sauber abfangen — der Wagen springt.',
        symptom: 'Hartes Durchschlagen, hoppelndes Heck und längerer Bremsweg auf unebenen Landstraßen.',
        checkTip: 'Ein gutes Fahrwerk arbeitet über kontrollierte Dämpfung und Federweg — niemals über bloßes „Anschlagfahren“.',
      },
      {
        code: '03',
        title: 'Achswinkel & Gelenkwellen',
        shortNote: 'Verschleiß & Spur',
        detail:
          'Bei extremer Tiefe stehen Querlenker, Spurstangen und Antriebswellen ungünstig schräg: Gummi-Lager, Manschetten und Reifen leiden stark.',
        symptom: 'Innen stark abgefahrene Reifen, knackende Gelenkwellen oder rissige Achsmanschetten.',
        checkTip: 'Nach jeder Höhenänderung sofort eine saubere Achsvermessung inklusive Scheinwerfer-Einstellung machen.',
      },
      {
        code: '04',
        title: 'Sichtbarkeit & Lichthöhe',
        shortNote: 'Scheinwerfer & Kennzeichen',
        detail:
          'Vorgeschriebene Mindesthöhen für Abblendlicht, Nebelleuchten und Kennzeichen sorgen dafür, dass du selbst gut siehst und gesehen wirst.',
        symptom: 'Zu tief sitzende Scheinwerfer verkürzen die eigene Sichtweite bei Nacht drastisch.',
        checkTip: 'Immer innerhalb des geprüften Verstellbereichs aus dem Teilegutachten bleiben — dann passt auch die Prüfung.',
      },
    ],
    takeaway:
      'Gute Tiefe heißt: satt auf der Straße stehen, aber mit Restfederweg, sauberen Achswinkeln und freiem Unterboden.',
  },
  {
    id: 'steering-param',
    tabLabel: 'Lenkung & Parameter',
    group: 'Fahrwerk & Alltag',
    kind: 'cutaway',
    isNew: true,
    category: 'Fahrwerk · Lenksystem',
    engine: 'Normal · Servo · Parameterlenkung',
    title: 'Lenkung erklärt: Normal, Servolenkung & Parameterlenkung',
    intro:
      'Eine rein mechanische Lenkung verlangt beim Einparken viel Kraft. Die Servolenkung hilft hydraulisch oder elektrisch mit — und die Mercedes-Parameterlenkung regelt diese Unterstützung zusätzlich genau passend zur Geschwindigkeit.',
    image: '/src/assets/images/diag_steering_param_1798337861909.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik einer Zahnstangen-Servolenkung mit Lenksäule, Ritzel, Hydraulikzylinder, rotem Parameter-Magnetventil und Spurstangen',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Lenksäule & Ritzel (Normal)',
        x: 38,
        y: 49,
        role: 'Das Grundprinzip jeder modernen Lenkung: Das Ritzel überträgt deine Drehung am Lenkrad rein mechanisch auf die Zahnstange.',
        symptom: 'Spürbares Spiel, Knacken beim Rangieren oder schief stehendes Lenkrad deuten auf verschlissene Gelenke oder verstellte Spur hin.',
        checkTip: 'Bei Ausfall der Unterstützung bleibt das Fahrzeug immer lenkbar — es geht nur spürbar schwerer.',
      },
      {
        number: '2',
        label: 'Zahnstange & Spurstangen',
        x: 47,
        y: 45,
        role: 'Wandelt die Drehbewegung in eine Links-/Rechts-Bewegung um und schwenkt beide Vorderräder exakt gemeinsam ein.',
        symptom: 'Ausgeschlagene Spurstangenköpfe oder gerissene Faltenbälge führen zu Poltern und schief ablaufenden Reifen.',
        checkTip: 'Bei jeder Bühnenkontrolle Gummimanschetten an der Zahnstange auf Risse und Ölaustritt prüfen.',
      },
      {
        number: '3',
        label: 'Hydraulik- / Servozylinder',
        x: 57,
        y: 35,
        role: 'Verstärkt deinen Lenkimpuls per Öldruck (hydraulisch) oder E-Motor (elektrisch), damit auch schwere SUVs mühelos rangieren.',
        symptom: 'Jaulende Servopumpe, schwerfällige Lenkung oder Schaum im Behälter sprechen für Ölverlust oder angesaugte Luft.',
        checkTip: 'Regelmäßig den Servoöl-Stand (mit exakt freigegebenem Öl!) kontrollieren und nicht dauerhaft am Anschlag halten.',
      },
      {
        number: '4',
        label: 'Parameter-Ventil (geschwindigkeitsabhängig)',
        x: 57,
        y: 54,
        role: 'Ein elektrisch gesteuertes Proportionalventil regelt die Kraft nach Tempo: extrem leicht beim Einparken, satt und ruhig auf der Autobahn.',
        symptom: 'Defekter Stecker, Kabelbruch oder Ventilfehler führen dazu, dass die Lenkung auch beim Rangieren plötzlich sehr straff wirkt.',
        checkTip: 'Gerade bei Mercedes (z. B. W211, W164) zuerst Fehlerspeicher, Stecker am Lenkgetriebe und Drehzahlsignal prüfen.',
      },
    ],
    takeaway:
      'Normal lenkt rein mechanisch, Servolenkung nimmt Kraft ab — und die Parameterlenkung macht das Auto im Stand federleicht und bei 160 km/h stabil.',
  },
  {
    id: 'shock-ads',
    tabLabel: 'Stoßdämpfer & ADS',
    group: 'Fahrwerk & Alltag',
    kind: 'cutaway',
    isNew: true,
    category: 'Fahrwerk · Dämpfung',
    engine: 'Serie vs. Mercedes ADS',
    title: 'Wie Stoßdämpfer arbeiten — und was ADS besser macht',
    intro:
      'Die Feder trägt das Auto — der Stoßdämpfer hält das Nachschwingen sofort auf, damit die Reifen am Asphalt kleben. Ein adaptiver ADS-Dämpfer ändert seine Ölventile elektronisch in Millisekunden zwischen weich (Comfort) und straff (Sport).',
    image: '/src/assets/images/diag_shock_ads_1798337862493.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik im Vergleich: links klassischer hydraulischer Stoßdämpfer, rechts adaptiver ADS-Stoßdämpfer mit externem Magnetventilblock und Kabelanschluss',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Klassischer Öldruckdämpfer (links)',
        x: 24,
        y: 49,
        role: 'Drückt beim Ein- und Ausfedern Öl durch feste Ventilbohrungen im Kolben — immer derselbe Kompromiss aus Komfort und Straffheit.',
        symptom: 'Deutliches Nachwippen nach Bodenwellen, längere Bremswege und unruhiges Heck in schnellen Kurven.',
        checkTip: 'Stoßdämpfer verschleißen schleichend — man gewöhnt sich daran. Immer paarweise pro Achse tauschen.',
      },
      {
        number: '2',
        label: 'Öl- & Druckkammer',
        x: 21,
        y: 67,
        role: 'Wandelt Bewegungsenergie durch Reibung im Öl in Wärme um; ein Gaspolster verhindert das Aufschäumen bei schlechten Straßen.',
        symptom: 'Sichtbarer Ölfilm oder dunkler Schmutzfilm am Dämpferrohr ist ein klares Zeichen für Undichtigkeit.',
        checkTip: 'Reifenbild mit auf „Sägezahn“-Muster prüfen — oft ein versteckter Hinweis auf müde Dämpfer.',
      },
      {
        number: '3',
        label: 'ADS-Ventileinheit (rechts)',
        x: 72,
        y: 69,
        role: 'Das Adaptive Dämpfungssystem öffnet oder schließt Zusatzkanäle im Ölfluss blitzschnell — weiches Gleiten geradeaus, straffe Abstützung in Kurven.',
        symptom: 'Bei Ausfall schaltet ADS aus Sicherheitsgründen automatisch auf eine spürbar härtere Grundkennlinie.',
        checkTip: 'Beim Wechsel auf die genaue ADS-Ausführung achten — ein Standarddämpfer ohne Ventil passt elektronisch nicht.',
      },
      {
        number: '4',
        label: 'Elektrische Ansteuerung',
        x: 84,
        y: 51,
        role: 'Verbindet das Ventil mit dem Steuergerät, das permanent Geschwindigkeit, Lenkwinkel, Bremse und Karosseriebewegung auswertet.',
        symptom: 'Ein einziger korrodierter Stecker oder ein gebrochenes Kabel am Federbein kann das komplette ADS auf „hart“ stellen.',
        checkTip: 'Stecker, Kabelverlauf im Radhaus und Höhen-/Beschleunigungssensoren prüfen, bevor man das Federbein tauscht.',
      },
    ],
    takeaway:
      'Ein klassischer Dämpfer ist ein fester Kompromiss — ADS passt die Dämpfung über elektronische Ventile in jeder Sekunde exakt der Straße an.',
  },
  {
    id: 'drive-modes',
    tabLabel: 'Fahrmodi C / S / M / A',
    group: 'Fahrwerk & Alltag',
    kind: 'drive-modes',
    isNew: true,
    category: 'Mercedes-Benz · Getriebe & Fahrwerk',
    engine: '7G-Tronic / Dynamic Select',
    title: 'Mercedes-Fahrmodi einfach erklärt: C, S, M und A / I',
    intro:
      'Ob kleiner Schalter neben dem Wählhebel (C/S oder C/S/M) oder Dynamic-Select-Wippe: Die Fahrmodi verändern nicht die Motorleistung selbst, sondern Schaltpunkte, Gaspedal-Kennlinie, Lenkkraft und — falls vorhanden — Airmatic/ADS.',
    disclaimer:
      'Allgemeine Übersicht über gängige Mercedes-Kürzel — genaue Belegung variiert je nach Baureihe, Baujahr und Getriebe.',
    steps: [
      {
        code: 'C',
        title: 'Comfort (früher W / E)',
        shortNote: 'Sanft & sparsam',
        detail:
          'Schaltet früh hoch, fährt bei vielen Automatik-Modellen sogar im 2. Gang an und sorgt für weiche Gasannahme — ideal für Stadt, Regen, Schnee und Langstrecke.',
        symptom: 'Geringere Drehzahlen, weniger Durchdrehen auf glatter Fahrbahn und sehr entspanntes Rollen.',
        checkTip: 'Bei kalter Maschine und Nässe oder Schnee ist Comfort meist die schonendste und sicherste Wahl.',
      },
      {
        code: 'S',
        title: 'Sport',
        shortNote: 'Wach & drehfreudig',
        detail:
          'Fährt im 1. Gang an, hält Gänge länger, schaltet direkter zurück und macht Gaspedal sowie Lenkung bzw. ADS spürbar straffer.',
        symptom: 'Spontanerer Durchzug beim Überholen und auf kurvigen Landstraßen — aber etwas höherer Verbrauch.',
        checkTip: 'Erst auf Sport wechseln, wenn Motor- und Getriebeöl sauber auf Betriebstemperatur sind.',
        accent: true,
      },
      {
        code: 'M',
        title: 'Manuell (Schaltwippen)',
        shortNote: 'Selbst schalten',
        detail:
          'Du wählst die Gänge per Schaltwippen oder Wählhebel selbst — perfekt für Motorbremse auf langen Passabfahrten oder mit schwerem Anhänger.',
        symptom: 'Verhindert nervöses Hoch- und Runterschalten an Steigungen und schont die Bremsanlage bergab.',
        checkTip: 'Schutz bleibt aktiv: Bei Überdrehzahl oder Stillstand greift die Elektronik trotzdem zum Schutz ein.',
      },
      {
        code: 'A / I',
        title: 'Agility / Individual / Offroad',
        shortNote: 'Je nach Modell',
        detail:
          'Je nach Baureihe steht „A“ für Agility (reagiert dynamischer auf deinen Fahrstil), „I“ für selbst zusammengestellte Kombinationen oder „Offroad“ für mehr Bodenfreiheit & sanfte Traktion.',
        symptom: 'Die exakten Bezeichnungen (z. B. E / S / S+ / A / M / Offroad) hängen vom jeweiligen Fahrzeug ab.',
        checkTip: 'Bei Allrad-SUVs wie ML/GL Offroad-Programme nur auf losem Untergrund nutzen — nicht auf trockenem Asphalt verspannen.',
      },
    ],
    takeaway:
      'C = ruhig & glattes Wetter, S = direkter & drehfreudiger, M = selbst schalten (Berge/Anhänger), A/I/Offroad = modellabhängige Zusatzprogramme.',
  },
  {
    id: 'wide-tires',
    tabLabel: 'Breitreifen',
    group: 'Fahrwerk & Alltag',
    kind: 'cutaway',
    isNew: true,
    category: 'Räder & Reifen · Vergleich',
    engine: 'Schmal vs. Breit',
    title: 'Breitreifen: Echte Vorteile — und die ehrlichen Nachteile',
    intro:
      'Breite Reifen sehen satt aus und bringen auf trockenem Asphalt starken Grip. Gleichzeitig wächst das Risiko für Aquaplaning, der Verbrauch steigt und jede Spurrille zieht spürbarer am Lenkrad. Es bleibt immer ein bewusster Kompromiss.',
    image: '/src/assets/images/diag_wide_tire_1798337865054.jpg',
    imageAlt:
      'Schematische 3D-Ansicht im Vergleich: links schmaler Tourenreifen, rechts breiter Niederquerschnittsreifen mit markierten roten Aufstandsflächen',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Schmaler Reifen (Aufstandsfläche)',
        x: 28,
        y: 85,
        role: 'Die Kontaktfläche ist schmaler und dafür länger — der höhere Flächendruck schneidet Wasser und Schneematsch leichter weg.',
        symptom: 'Vorteil: deutlich besseres Aquaplaning-Verhalten, weniger Rollwiderstand, günstiger und oft spürbar komfortabler.',
        checkTip: 'Für Winterbetrieb und lange Autobahnetappen im Regen oft die ruhigere und sicherere Wahl.',
      },
      {
        number: '2',
        label: 'Breitreifen (Aufstandsfläche)',
        x: 72,
        y: 85,
        role: 'Breite, kürzere Aufstandsfläche überträgt hohe Seiten- und Bremskräfte auf trockenem, warmem Asphalt sehr präzise.',
        symptom: 'Vorteil: kürzerer Bremsweg im Trockenen, direkteres Einlenken und sattere Optik im Radhaus.',
        checkTip: 'Auf trockener Landstraße stark — auf stehendem Wasser aber nie den eigenen Sicherheitsabstand überschätzen.',
      },
      {
        number: '3',
        label: 'Profilrillen & Wasserverdrängung',
        x: 60,
        y: 54,
        role: 'Je breiter die Lauffläche, desto mehr Wasser muss seitlich verdrängt werden, damit der Reifen nicht aufschwimmt.',
        symptom: 'Nachteil: früheres Aquaplaning bei abnehmendem Profil sowie spürbares Nachlaufen in tiefen Lkw-Spurrillen.',
        checkTip: 'Bei Breitreifen niemals bis auf 1,6 mm herunterfahren — schon ab 3 mm steigt die Aufschwimmgefahr deutlich.',
      },
      {
        number: '4',
        label: 'Seitenwand & Komfort / Radlager',
        x: 41,
        y: 52,
        role: 'Breite Reifen kommen meist mit flacherer Flanke: weniger Eigendämpfung, härteres Abrollen und etwas höhere Last auf Felgen und Lagern.',
        symptom: 'Nachteil: höherer Verbrauch, lauteres Abrollgeräusch und größere Gefahr von Bordsteinschäden.',
        checkTip: 'Nur Rad-/Reifengrößen fahren, die laut Papieren, COC oder Gutachten exakt freigegeben sind.',
      },
    ],
    takeaway:
      'Trockener Grip & Optik sprechen für Breitreifen — Regen, Schnee, Verbrauch, Komfort und Preis sprechen meist für die moderatere Größe.',
  },
  {
    id: 'tire-seasons',
    tabLabel: 'Sommer / Winter / Allwetter',
    group: 'Fahrwerk & Alltag',
    kind: 'cutaway',
    isNew: true,
    category: 'Reifen & Recht · Übersicht',
    engine: 'DE · 3PMSF Pflicht',
    title: 'Sommer-, Winter- & Allwetterreifen — und was gesetzlich gilt',
    intro:
      'Der Unterschied liegt nicht nur im Profil, sondern vor allem in der Gummimischung: Sommerreifen bleiben bei Hitze fest, Winterreifen bleiben bei Kälte weich und greifen mit feinen Lamellen. Und bei Schnee gilt in Deutschland eine klare Pflicht.',
    image: '/src/assets/images/diag_tire_seasons_1798337864343.jpg',
    imageAlt:
      'Schematische 3D-Ansicht dreier Reifenprofil-Querschnitte nebeneinander: links Sommerreifen, mittig Allwetterreifen, rechts Winterreifen mit feinen Lamellen',
    disclaimer:
      'Unverbindliche Übersicht zur allgemeinen Rechtslage in Deutschland — maßgeblich sind StVO/StVZO und lokale Beschilderung (z. B. Ausland).',
    hotspots: [
      {
        number: '1',
        label: 'Sommerreifen (Links)',
        x: 19,
        y: 49,
        role: 'Härtere Gummimischung mit großen Profilblöcken und breiten Längsrillen — maximale Stabilität bei Hitze und starker Wasserabfluss im Regen.',
        symptom: 'Bei Frost, Schnee oder Glatteis verhärtet das Gummi spürbar: extrem lange Bremswege und kaum Traktion.',
        checkTip: 'Bei winterlichen Straßenverhältnissen in Deutschland strikt verboten — es drohen Bußgeld, Punkte & Ärger im Schadensfall.',
      },
      {
        number: '2',
        label: 'Allwetterreifen (Mitte)',
        x: 50,
        y: 49,
        role: 'Kompromiss aus beiden Welten: spart zweimal jährlich das Umstecken, erreicht aber weder Sommer-Spitze bei Hitze noch Winter-Spitze im Tiefschnee.',
        symptom: 'Gute Lösung für moderate Fahrer mit wenig Kilometern in Regionen mit seltenem Starkwinter.',
        checkTip: 'Nur Allwetterreifen MIT Alpine-Symbol (Schneeflocke im Berg) sind bei Winterbedingungen legal!',
      },
      {
        number: '3',
        label: 'Winterreifen (Rechts)',
        x: 81,
        y: 49,
        role: 'Weichere Kälte-Mischung plus hunderte feine Zickzack-Lamellen, die sich regelrecht in Schnee und Eis verzahnen.',
        symptom: 'Im heißen Hochsommer verschleißen sie deutlich schneller und der Bremsweg auf trockenem Asphalt verlängert sich.',
        checkTip: 'Ideal für Vielfahrer, schwere SUVs, starke Motoren, Mittelgebirge und regelmäßige Winterreisen.',
      },
      {
        number: '4',
        label: 'Gesetz: Profil & Alpine-Symbol (3PMSF)',
        x: 81,
        y: 74,
        role: 'In Deutschland gilt situative Winterreifenpflicht (bei Glatteis, Schneeglätte, Schneematsch, Eis-/Reifglätte). Seit Oktober 2024 zählt ausschließlich das Alpine-Symbol (3PMSF)!',
        symptom: 'Reine „M+S“-Kennung ohne Bergpiktogramm/Schneeflocke reicht seit Oktober 2024 nicht mehr aus.',
        checkTip: 'Gesetzliches Mindestprofil: 1,6 mm (empfohlen: Sommer mind. 3 mm, Winter mind. 4 mm). Im Ausland (z. B. AT/CH) gelten teils strengere Regeln.',
      },
    ],
    takeaway:
      'Merke für Deutschland: Bei winterlichen Straßen ist das Alpine-Symbol (3PMSF) Pflicht — reine M+S-Reifen reichen seit Oktober 2024 nicht mehr.',
  },
  {
    id: 'trailer-rules',
    tabLabel: 'Anhänger: Wer darf was?',
    group: 'Fahrwerk & Alltag',
    kind: 'trailer-rules',
    isNew: true,
    category: 'Alltag & Recht · Ablaufdiagramm',
    engine: 'DE · B / B96 / BE',
    title: 'Anhänger fahren: Wer darf was? (B, B96, BE & 100 km/h)',
    intro:
      'Nicht das tatsächliche Gewicht entscheidet bei der Führerscheinklasse, sondern fast immer die zulässige Gesamtmasse (zG) in den Papieren. Hier die einfache Übersicht für Klasse B, B96, BE sowie Stützlast und Tempo 100.',
    disclaimer:
      'Unverbindliche Kurzübersicht (keine Rechtsberatung). Maßgeblich sind immer Fahrzeugpapiere, Anhängelast und die aktuelle FeV/StVZO.',
    steps: [
      {
        code: 'B',
        title: 'Klasse B (bis 3.500 kg zG Gespann)',
        shortNote: 'Basis-Pkw-Schein',
        detail:
          'Anhänger bis 750 kg zG darfst du immer ziehen (auch wenn das Auto schon 3.500 kg hat = 4.250 kg). Schwerere Anhänger über 750 kg sind erlaubt, solange Auto + Anhänger zusammen max. 3.500 kg zG bleiben.',
        symptom: 'Typischer Fehler: einen großen Wohnwagen oder Autotrailer dranhängen, obwohl die Summe der zG über 3,5 t liegt.',
        checkTip: 'Immer beide Felder „F.2“ (zG Auto und zG Anhänger) addieren — nicht das Leergewicht!',
      },
      {
        code: 'B96',
        title: 'Schlüsselzahl B96 (bis 4.250 kg zG)',
        shortNote: 'Ohne Prüfung nachrüstbar',
        detail:
          'Erweitert Klasse B für Kombinationen aus Zugfahrzeug bis 3.500 kg und Anhänger über 750 kg bis zu einer Gesamtmasse des Gespanns von 4.250 kg — ideal für Wohnwagen oder mittlere Pferdeanhänger.',
        symptom: 'Reicht für sehr schwere SUVs (z. B. 3,0 t zG) mit großem Doppelachser-Autotrailer (z. B. 2,7 t) oft noch nicht aus.',
        checkTip: 'Für B96 genügt eine eintägige Schulung in der Fahrschule — ganz ohne praktische Prüfung.',
      },
      {
        code: 'BE',
        title: 'Klasse BE (bis 7.000 kg zG)',
        shortNote: 'Schwere Anhänger',
        detail:
          'Zugfahrzeug bis 3.500 kg zG + Anhänger über 750 kg bis maximal 3.500 kg zG (Gespann somit bis 7.000 kg zG). Pflicht für schwere Autotrailer, Bootstrailer oder große Doppelachser.',
        symptom: 'Trotz BE gilt weiterhin das technische Limit des Autos: Die eingetragene Anhängelast (Feld O.1/O.2) darf nie überschritten werden.',
        checkTip: 'Gerade bei SUVs wie ML oder GL: Führerschein-Limit und Fahrzeug-Anhängelast sind zwei getrennte Prüfungen!',
        accent: true,
      },
      {
        code: '100',
        title: 'Stützlast, Ladung & 100-km/h-Regel',
        shortNote: 'Sicherheit am Haken',
        detail:
          'Zu wenig Stützlast lässt den Anhänger gefährlich schlingern — zu viel überlastet die Hinterachse. Tempo 100 auf Autobahnen gilt nur mit passender 100er-Plakette, Reifen max. 6 Jahre alt, Geschwindigkeitsindex ≥ L und passendem Masseverhältnis.',
        symptom: 'Ohne passende Bedingungen gilt auf Autobahnen strikt Tempo 80 — auch wenn der Anhänger eine Plakette trägt.',
        checkTip: 'Stützlast möglichst nahe am kleineren Maximalwert (Auto vs. Anhänger) beladen und Reifen-DOT vor jeder Urlaubsfahrt checken.',
      },
    ],
    takeaway:
      'Merke: B bis 3,5 t Gespann (750-kg-Anhänger immer), B96 bis 4,25 t, BE bis 3,5 t Zugfahrzeug + 3,5 t Anhänger — und immer Anhängelast & Stützlast prüfen.',
  },

  // ---------- TIPPS & TRICKS OHNE OBD (6) ----------
  {
    id: 'tcu-reset',
    tabLabel: 'Getriebe-Reset (ohne OBD)',
    group: 'Tipps & Tricks',
    kind: 'reset-sequence',
    isNew: true,
    category: 'Praxis-Trick · Kein Werkzeug',
    engine: 'Mercedes 5G / 7G-Tronic',
    title: 'Getriebe-Reset ohne OBD: Angelernten Fahrstil zurücksetzen',
    intro:
      'Automatikgetriebe passen sich über Wochen dem Fahrstil an — nach viel Stau oder Vorbesitzer-Kurzstrecke schaltet der Wagen manchmal träge oder unpassend. Mit diesem Gaspedal-Trick setzt du bei vielen Mercedes-Modellen (z. B. W211, W164, X164, W204, W212) die Fahrstil-Adaption ganz ohne Tester zurück.',
    disclaimer:
      'Hinweis: Löscht nur die Komfort-/Fahrstil-Adaption — nicht den mechanischen Kupplungsverschleiß. Ablauf kann je nach Modell/Keyless leicht abweichen.',
    steps: [
      {
        code: '01',
        title: 'Zündung auf Stufe 2 (nicht starten!)',
        shortNote: 'Motor bleibt aus',
        detail:
          'Stecke den Schlüssel ein und drehe auf Position 2, sodass alle Kontrollleuchten im Tacho angehen. Bei Keyless-Go den Startknopf zweimal kurz OHNE Bremse drücken.',
        symptom: 'Achtung: Den Motor auf keinen Fall starten — sonst zählt das Steuergerät den Ablauf nicht als Reset.',
        checkTip: 'Alle Verbraucher wie Radio, Klima und Licht vorher ausmachen und Türen geschlossen halten.',
      },
      {
        code: '02',
        title: 'Gaspedal voll durchtreten (ca. 10 Sek.)',
        shortNote: 'Über Kickdown-Punkt',
        detail:
          'Drücke das Gaspedal vollständig bis zum Boden über den kleinen Widerstand (Kickdown-Schalter) durch und halte es ruhig ca. 10–15 Sekunden gedrückt.',
        symptom: 'Wichtig ist wirklich der letzte Millimeter über dem spürbaren Druckpunkt am Pedalende.',
        checkTip: 'Zähle ruhig bis 12–15 statt zu früh loszulassen — lieber 2 Sekunden länger als zu kurz.',
        accent: true,
      },
      {
        code: '03',
        title: 'Zündung aus, dann Gas loslassen',
        shortNote: 'Reihenfolge wichtig',
        detail:
          'Drehe zuerst die Zündung zurück auf „0“ (bzw. Keyless-Knopf 1× ohne Bremse drücken), während dein Fuß noch auf dem Gas bleibt. Erst danach das Pedal loslassen.',
        symptom: 'Wer das Gas schon vor dem Ausschalten loslässt, bricht den Lern-Reset meist stillschweigend ab.',
        checkTip: 'Schlüssel stecken lassen und einfach entspannt sitzen bleiben.',
      },
      {
        code: '04',
        title: '2 Minuten still warten & einfahren',
        shortNote: 'Neu anlernen',
        detail:
          'Warte mindestens 2 Minuten, ohne die Tür zu öffnen oder neu zu starten. Danach auf den nächsten 30–50 km ruhig und gleichmäßig fahren — das Getriebe lernt neu.',
        symptom: 'Bleibt starkes Ruckeln, Schlagen oder Notlauf bestehen, hilft kein Reset — dann Ölwechsel oder Fehlerdiagnose!',
        checkTip: 'Bei 7G-Tronic 722.9 erst prüfen, wann der letzte Getriebeöl- und Filterwechsel war.',
      },
    ],
    takeaway:
      'Zündung an → Kickdown 10–15 s halten → Zündung aus → Fuß runter → 2 Min. warten. Setzt den Fahrstil zurück, ersetzt aber keinen Ölwechsel.',
  },
  {
    id: 'window-sunroof-init',
    tabLabel: 'Fenster & Schiebedach Reset',
    group: 'Tipps & Tricks',
    kind: 'reset-sequence',
    isNew: true,
    category: 'Praxis-Trick · Nach Batterie',
    engine: 'Ohne OBD · Fast alle PKW',
    title: 'Fensterheber & Schiebedach neu anlernen (ohne Diagnosegerät)',
    intro:
      'Nach einer leeren oder abgeklemmten Batterie funktioniert oft die Automatik-Funktion („einmal tippen, fährt komplett hoch/runter“) oder das Komfortschließen nicht mehr. Mit wenigen Sekunden Halten lernt das Steuergerät die Endanschläge wieder selbst.',
    disclaimer:
      'Funktioniert bei den meisten Mercedes- und modernen PKW-Modellen. Bei mechanischem Widerstand (Einklemmschutz) Dichtung prüfen.',
    steps: [
      {
        code: '01',
        title: 'Zündung einschalten',
        shortNote: 'Alle Türen zu',
        detail:
          'Alle Türen schließen und Zündung auf Stufe 2 stellen. Bei Bedarf auch das Auto kurz laufen lassen, damit genug Bordspannung anliegt.',
        symptom: 'Mit schwacher Batterie bricht das Anlernen wegen Unterspannung manchmal sofort wieder ab.',
        checkTip: 'Immer ein Fenster nach dem anderen sauber anlernen — nicht alle vier gleichzeitig.',
      },
      {
        code: '02',
        title: 'Ganz nach unten + 4 Sek. halten',
        shortNote: 'Unterer Anschlag',
        detail:
          'Den Fensterheberschalter ganz nach unten drücken (manuelle erste Stufe reicht) und nach dem Erreichen des unteren Endpunkts noch 3–5 Sekunden gedrückt halten.',
        symptom: 'Manchmal hört man ein sehr leises Klicken in der Tür — das Speichern hat geklappt.',
        checkTip: 'Schalter während des Haltens nicht kurz loslassen oder antippen.',
      },
      {
        code: '03',
        title: 'Ganz nach oben + 4 Sek. halten',
        shortNote: 'Oberer Anschlag',
        detail:
          'Jetzt die Scheibe komplett nach oben fahren und den Schalter im geschlossenen Zustand erneut 3–5 Sekunden nach oben gezogen halten.',
        symptom: 'Danach klappt die One-Touch-Automatik und das Komfortschließen per Schlüssel in der Regel wieder.',
        checkTip: 'Fährt die Scheibe kurz vor oben wieder zurück, hat der Einklemmschutz angesprochen.',
        accent: true,
      },
      {
        code: '04',
        title: 'Schiebedach gleich mit anlernen',
        shortNote: 'Schließen & kippen',
        detail:
          'Schiebedach komplett schließen und Taste ca. 3–5 Sekunden gedrückt halten — oft zusätzlich einmal komplett kippen und kurz halten.',
        symptom: 'Klappt es danach nicht, steckt häufig Schmutz oder fehlendes Schmiermittel in den Führungsschienen.',
        checkTip: 'Die Schienen regelmäßig sauber wischen und leicht pflegen (kein zähes Fett, das Staub bindet).',
      },
    ],
    takeaway:
      'Nach jedem Batteriewechsel in 30 Sekunden selbst erledigt: Scheibe runter halten, hoch halten — schon laufen Automatik & Komfort wieder.',
  },
  {
    id: 'steering-esp-sync',
    tabLabel: 'ESP nach Batterie-Tausch',
    group: 'Tipps & Tricks',
    kind: 'reset-sequence',
    isNew: true,
    category: 'Praxis-Trick · Lenkwinkel',
    engine: 'Mercedes & viele PKW',
    title: 'ESP-Warnung nach leerer Batterie beruhigen (Lenkanschlag-Trick)',
    intro:
      'War die Batterie komplett leer oder abgeklemmt, meckert der Tacho häufig sofort mit „ESP / ABS ohne Funktion“. Oft ist gar nichts kaputt — der Lenkwinkelsensor weiß nur kurz nicht mehr, wo exakt „geradeaus“ ist.',
    disclaimer:
      'Nur für vorübergehende Meldungen direkt nach Stromverlust. Bleibt die Warnlampe an, ist ein echter Defekt vorhanden — bitte auslesen lassen!',
    steps: [
      {
        code: '01',
        title: 'Sicher stehen & Motor starten',
        shortNote: 'Ebene Fläche',
        detail:
          'Stelle das Fahrzeug sicher auf ebener, fester Fläche ab (Getriebe in P bzw. Leerlauf, Fuß auf der Bremse) und starte den Motor.',
        symptom: 'Bei laufendem Motor liefert die Lichtmaschine stabile Spannung für das ESP-Steuergerät.',
        checkTip: 'Vorderräder sollten frei auf sauberem Boden stehen — nicht gegen einen Bordstein drücken.',
      },
      {
        code: '02',
        title: 'Langsam ganz nach LINKS drehen',
        shortNote: 'Kurz am Anschlag',
        detail:
          'Drehe das Lenkrad ruhig bis zum linken Anschlag und halte es dort etwa 2–3 Sekunden — aber nicht mit Gewalt gegen die Servopumpe stemmen.',
        symptom: 'Leises Summen am Anschlag ist normal; nur kurz halten, damit die Servopumpe geschont wird.',
        checkTip: 'Gleichmäßig drehen statt schnell hin- und herzureißen.',
      },
      {
        code: '03',
        title: 'Langsam ganz nach RECHTS drehen',
        shortNote: 'Kurz am Anschlag',
        detail:
          'Nun genauso ruhig komplett bis zum rechten Anschlag drehen und erneut 2–3 Sekunden halten — das Steuergerät erkennt beide Endpunkte.',
        symptom: 'Manchmal verschwindet die Meldung im Display schon direkt beim Zurückdrehen.',
        checkTip: 'Wiederholen, falls beim ersten Versuch zu schnell gedreht wurde.',
        accent: true,
      },
      {
        code: '04',
        title: 'In die Mitte drehen & kurz rollen',
        shortNote: 'Prüfung abgeschlossen',
        detail:
          'Lenkrad exakt in Mittelstellung bringen und wenige Meter geradeaus anrollen. Nach dem Stromverlust sollte die ESP-Leuchte nun erlöschen.',
        symptom: 'Bleibt ESP/ABS dauerhaft an, liegt ein echtes Signal- oder Sensorproblem vor (z. B. Raddrehzahlsensor).',
        checkTip: 'Leuchtet die Warnung trotz Trick weiter: Nicht einfach ignorieren, sondern Fehlerspeicher auslesen.',
      },
    ],
    takeaway:
      'Strom weg = ESP vergisst die Mitte. Einmal ruhig links, rechts, Mitte — oft ist die Lampe in 20 Sekunden weg. Bleibt sie an, wartet eine echte Ursache.',
  },
  {
    id: 'comfort-hidden-tricks',
    tabLabel: 'Versteckte Komfort-Tricks',
    group: 'Tipps & Tricks',
    kind: 'quick-tips',
    isNew: true,
    category: 'Mercedes-Alltag · Tasten-Tricks',
    engine: 'Viele Mercedes-Baureihen',
    title: '4 versteckte Mercedes-Tricks, die viele gar nicht kennen',
    intro:
      'Viele nützliche Funktionen schlummern ab Werk ganz ohne Codierung oder OBD im Fahrzeug — man muss sie nur einmal gezeigt bekommen. Von der HOLD-Bremse an der Ampel bis zum schnellen Schließen aller Fenster im Tunnel.',
    disclaimer:
      'Verfügbarkeit hängt von Baujahr, Baureihe und Ausstattung (z. B. Automatik/IR-Empfänger/Klimaautomatik) ab.',
    steps: [
      {
        code: '01',
        title: 'HOLD-Funktion an der Ampel',
        shortNote: 'Bremse kurz nachtreten',
        detail:
          'Sobald das Auto steht, das Bremspedal einfach einmal kurz und bestimmt tiefer nachtreten: Im Tacho erscheint „HOLD“, und dein Fuß kann entspannt von der Bremse.',
        symptom: 'Löst sich sofort butterweich, sobald du kurz das Gaspedal antippst — ideal am Berg oder im Stau.',
        checkTip: 'Spart im Stadtverkehr spürbar Fußarbeit; klappt nicht, wenn die Fahrertür geöffnet wird.',
        accent: true,
      },
      {
        code: '02',
        title: 'Tunnel-Umluft-Trick',
        shortNote: 'Umluft 2 Sek. halten',
        detail:
          'Vor einem Tunnel oder Staubwolke die Umluft-Taste ca. 2–3 Sekunden gedrückt halten: Alle offenen Fenster und das Schiebedach schließen automatisch.',
        symptom: 'Hältst du die Taste nach dem Tunnel erneut kurz gedrückt, fahren alle Scheiben exakt in ihre alte Position zurück.',
        checkTip: 'Besonders praktisch bei starkem Gestank, Rauch oder Baustellenstaub auf der Autobahn.',
      },
      {
        code: '03',
        title: 'Sommeröffnung & Komfortschließen',
        shortNote: 'Schlüssel halten',
        detail:
          'Im heißen Sommer die Öffnen-Taste am Schlüssel gedrückt halten (bei Infrarot-Griffen Richtung Fahrertürgriff zielen): Alle Fenster und das Dach lüften schon vor dem Einsteigen durch.',
        symptom: 'Mit Schließen-Taste gedrückt halten fährt abends alles wieder gemeinsam zu.',
        checkTip: 'Klappt es nicht, erst prüfen, ob die Fensterheber neu angelernt werden müssen (siehe Trick #2).',
      },
      {
        code: '04',
        title: 'Restwärme (REST) & Wischer-Service',
        shortNote: 'Winter-Komfort',
        detail:
          'Bei vielen Mercedes hält die „REST“-Taste bei ausgeschaltetem Motor den Innenraum noch ca. 20–30 Minuten über die Motor-Restwärme warm. Wischer immer in Servicestellung tauschen!',
        symptom: 'Trockenes Hochklappen ohne Servicestellung schlägt bei vielen Modellen direkt den Lack an der Motorhaube ab.',
        checkTip: 'Neue Wischerblätter im Winter schonen nicht nur die Sicht, sondern auch die Frontkamera für Assistenten.',
      },
    ],
    takeaway:
      'HOLD, Tunnel-Umluft, Sommeröffnung und REST: Vier kostenlose Alltagshelfer, die bereits in vielen Mercedes-Modellen eingebaut sind.',
  },
  {
    id: 'no-obd-checks',
    tabLabel: '4 Checks ohne Werkzeug',
    group: 'Tipps & Tricks',
    kind: 'quick-tips',
    isNew: true,
    category: 'Vorsorge · Geld sparen',
    engine: 'Alle PKW & SUV',
    title: '4 schnelle Auto-Checks ohne jedes Werkzeug (spart richtig Geld)',
    intro:
      'Man muss kein Schrauber sein, um teure Schäden früh zu erkennen. Diese vier Handgriffe dauern zusammen keine fünf Minuten, brauchen null Werkzeug und verhindern typische Wasserschäden, Schimmel und Pannen.',
    disclaimer:
      'Allgemeine Alltagstipps — bei sicherheitsrelevanten Mängeln oder Warnmeldungen bitte zeitnah eine Fachprüfung durchführen lassen.',
    steps: [
      {
        code: '01',
        title: '1-€- / 2-€-Münz-Test am Reifen',
        shortNote: '3 mm & 4 mm checken',
        detail:
          'Der goldene Rand einer 1-Euro-Münze ist exakt 3 mm breit (Empfehlung Sommerreifen). Bei der 2-Euro-Münze misst der silberne Rand knapp 4 mm (Empfehlung Winterreifen).',
        symptom: 'Verschwindet der Rand nicht mehr vollständig in der Rille, wird es bei Regen und Schnee Zeit für Ersatz.',
        checkTip: 'An jedem Reifen innen, in der Mitte und außen prüfen — ungleicher Abrieb verrät Luftdruck oder Spur.',
      },
      {
        code: '02',
        title: 'Klima 5 Min. vorher ausschalten',
        shortNote: 'Kein Muff & Schimmel',
        detail:
          'Kurz vor dem Abstellen „A/C“ ausschalten, aber die Lüftung normal weiterlaufen lassen. So trocknet der kalte Verdampfer ab, bevor das Auto steht.',
        symptom: 'Muffiger Geruch beim Losfahren oder ständig beschlagene Scheiben im Herbst entstehen meist genau durch Dauer-Nässe.',
        checkTip: 'Zusätzlich einmal im Jahr den Innenraum- / Pollenfilter wechseln — wirkt sofort Wunder.',
      },
      {
        code: '03',
        title: 'Wasserabläufe von Laub befreien',
        shortNote: 'Steuergeräte schützen',
        detail:
          'Einmal pro Herbst die Ecken unter der Windschutzscheibe, im Motorraum und am Schiebedach kontrollieren und nasses Laub von Hand herausnehmen.',
        symptom: 'Verstopfte Abläufe lassen Regenwasser unbemerkt in den Innenraum laufen — bei vielen Mercedes sitzen genau dort teure Steuergeräte!',
        checkTip: 'Bei feuchtem Teppich im Fußraum oder beschlagenen Scheiben sofort die Abläufe prüfen.',
        accent: true,
      },
      {
        code: '04',
        title: 'Früher Batterie- & Licht-Check',
        shortNote: 'Winter-Panne vermeiden',
        detail:
          'Vor dem ersten Frost genau beobachten: Dreht der Anlasser morgens schon müde oder bricht die Innenbeleuchtung extrem stark ein? Dann rechtzeitig laden oder testen lassen.',
        symptom: 'Viele Batterien sterben nicht plötzlich — sie kündigen sich wochenlang durch schwaches Starten und Kurzstrecken-Entladung an.',
        checkTip: 'Beim kurzen Rundgang ums Auto auch Bremslichter und Nebelschlussleuchte gegen eine Wand prüfen.',
      },
    ],
    takeaway:
      'Münz-Test, Klima trocknen, Laub aus den Abläufen und früher Batterie-Check: Fünf Minuten Aufmerksamkeit ersparen oft vierstellige Folgeschäden.',
  },
  {
    id: 'turbo-warmup-cooldown',
    tabLabel: 'Motor & Turbo schonen',
    group: 'Tipps & Tricks',
    kind: 'quick-tips',
    isNew: true,
    category: 'Fahrpraxis · Langlebigkeit',
    engine: 'Diesel, Benziner & Automatik',
    title: 'Kostenloses Lebensdauer-Plus: 4 Fahrregeln für Motor, Turbo & Getriebe',
    intro:
      'Wie alt Motor, Turbolader und Automatik werden, entscheidet sich oft gar nicht in der Werkstatt — sondern in den ersten und letzten fünf Minuten jeder Fahrt. Vier einfache Gewohnheiten kosten nichts und schonen die teuersten Bauteile.',
    disclaimer:
      'Gilt besonders für aufgeladene Motoren (z. B. OM642 V6-Diesel, Turbo-Benziner) sowie Wandler-Automatikgetriebe.',
    steps: [
      {
        code: '01',
        title: 'Warmfahren nach Öl, nicht Wasser',
        shortNote: 'Geduld auf km 1–10',
        detail:
          'Steht die Kühlwasseranzeige bei 90 °C, ist das Motoröl meist noch längst nicht auf Betriebstemperatur. Erst wenn auch das Öl warm ist, schmiert es bei Volllast perfekt.',
        symptom: 'Direkt kalt voll durchbeschleunigen belastet Kolbenringe, Laderwelle und Lager überproportional stark.',
        checkTip: 'Die ersten 10–15 km normal mit moderater Drehzahl und halbem Gas rollen — das reicht schon völlig.',
      },
      {
        code: '02',
        title: 'Turbo nach Autobahn „kaltfahren“',
        shortNote: 'Kein heißer Stopp',
        detail:
          'Nach zügiger Autobahnfahrt oder langen Passanstiegen ist der Turbolader glühend heiß. Einfach sofort auf dem Rastplatz abstellen stoppt den kühlenden Ölfluss.',
        symptom: 'Stehendes Öl im heißen Ladergehäuse kann verkoken und feine Ölkanäle sowie Lager langfristig zusetzen.',
        checkTip: 'Die letzten 3–5 Minuten einfach ruhig ausrollen (oder 30–60 Sek. nachlaufen lassen) — kostet null Euro!',
        accent: true,
      },
      {
        code: '03',
        title: 'Am Berg: Erst Feststellbremse, dann „P“',
        shortNote: 'Sperrklinke schonen',
        detail:
          'Halte am Hang die Fußbremse, ziehe die Feststellbremse an, gehe kurz auf N (Fuß weg, damit das Gewicht in der Bremse hängt) und stelle dann erst auf P.',
        symptom: 'Das laute „Knallen“ beim Rausziehen aus P am Hang zeigt, wie stark das ganze Autogewicht auf dem kleinen Sperrbolzen lastet.',
        checkTip: 'Kleine Gewohnheit, die sowohl Parksperre als auch Getriebelager über viele Jahre schont.',
      },
      {
        code: '04',
        title: 'Diesel nicht leerfahren & DPF beachten',
        shortNote: 'Pumpe schützen',
        detail:
          'Beim Diesel regelmäßig deutlich vor „furztrocken“ tanken — Kraftstoff schmiert und kühlt die Hochdruckpumpe. Und läuft spürbar eine DPF-Regeneration, kurz zu Ende fahren.',
        symptom: 'Verbrauch, Luftfilter und Startverhalten danken dir diese zwei einfachen Regeln dauerhaft.',
        checkTip: 'Gerade vor langen Urlaubs- oder Winterfahrten ein kurzer Check von Ölstand, Kühlwasser und Reifendruck.',
      },
    ],
    takeaway:
      'Sanft warmfahren, Turbo kaltrollen, am Hang erst die Handbremse und Diesel nicht leerfahren — das beste Tuning für Langlebigkeit kostet gar nichts.',
  },

  // ---------- FOLGEFEHLER & KETTENREAKTIONEN (6) ----------
  {
    id: 'ff-dds-sensor',
    tabLabel: 'DDS-Sensor → Ruckeln',
    group: 'Folgefehler',
    kind: 'chain-reaction',
    isNew: true,
    category: 'Kettenreaktion · Diesel / DPF',
    engine: 'OM642 / CDI / Diesel',
    title: 'Differenzdrucksensor liefert falsche Werte — Ruckeln & Notlauf',
    intro:
      'Ein kleiner, vergleichsweise günstiger Differenzdrucksensor (DDS) misst den Druck vor und hinter dem Partikelfilter. Liefert er durch Alterung, Feuchtigkeit oder einen porösen Schlauch falsche Werte, entsteht oft eine teure Kettenreaktion bis hin zu Ruckeln, unrundem Schalten und Notlauf.',
    disclaimer:
      'Ursache-Wirkungs-Diagramm — vor einem Teiletausch immer Ist-Werte plausibel prüfen.',
    steps: [
      {
        code: '01',
        title: 'Ursache: DDS oder Druckschlauch',
        shortNote: 'Kleines Bauteil',
        detail:
          'Kondenswasser, Hitzeeinfluss oder ein rissiger Silikonschlauch lassen den Differenzdrucksensor einen völlig falschen Abgasgegendruck melden.',
        symptom: 'Manchmal schon im Leerlauf ein unplausibel hoher oder negativer Druckwert im Tester.',
        checkTip: 'Immer auch beide Druckschläuche und die feinen Metallröhrchen auf Risse oder Verstopfung prüfen.',
      },
      {
        code: '02',
        title: 'Steuergerät rechnet falsch',
        shortNote: 'Falsches Lastbild',
        detail:
          'Das Motorsteuergerät glaubt, der Partikelfilter sei randvoll — obwohl er eigentlich noch frei ist. Es passt Drehmomentbegrenzung und Einspritzung falsch an.',
        symptom: 'Dauerhafte oder ständige unnötige Regenerationsversuche trotz ruhiger Landstraßenfahrt.',
        checkTip: 'Nicht sofort einen neuen DPF kaufen! Zuerst den DDS-Wert bei Zündung ein (Motor aus) auf ca. 0 hPa prüfen.',
      },
      {
        code: '03',
        title: 'Symptom: Ruckeln & falsches Schalten',
        shortNote: 'Verwirrte Automatik',
        detail:
          'Durch schwankendes Motordrehmoment und dauernde Nacheinspritzung ruckelt der Motor spürbar — und die Automatik verschiebt Schaltpunkte oder schaltet unruhig.',
        symptom: 'Zäh wirkender Durchzug, nervöses Runterschalten oder plötzliches Zucken beim leichten Beschleunigen.',
        checkTip: 'Viele verdächtigen fälschlich sofort das Getriebe, obwohl die Ursache in der Motorsteuerung liegt.',
      },
      {
        code: '04',
        title: 'Folgefehler: Ölverdünnung & Notlauf',
        shortNote: 'Teure Kette',
        detail:
          'Laufen Regenerationen pausenlos durch, gelangt Kraftstoff ins Motoröl, der Ölstand steigt — und irgendwann sperrt der Wagen im Notlauf oder schädigt den Lader.',
        symptom: 'Motorkontrollleuchte, steigender Ölstand am Peilstab oder deutlich höherer Dieselverbrauch.',
        checkTip: 'Nach dem Tausch des Sensors zwingend die Lernwerte des Differenzdrucksensors zurücksetzen.',
        accent: true,
      },
    ],
    takeaway:
      'Ein kleiner defekter Differenzdrucksensor kann Ruckeln, seltsame Schaltpunkte, Ölverdünnung und DPF-Alarm auslösen — immer erst Sensorwerte prüfen.',
  },
  {
    id: 'ff-gearbox-oil',
    tabLabel: 'Wenig Getriebeöl → Ruckeln',
    group: 'Folgefehler',
    kind: 'chain-reaction',
    isNew: true,
    category: 'Kettenreaktion · Automatik',
    engine: '7G-Tronic 722.9 / Automatik',
    title: 'Zu wenig oder altes Getriebeöl: So entsteht Ruckeln & Verschleiß',
    intro:
      'Im Automatikgetriebe schmiert das Öl nicht nur — es ist die eigentliche Kraft- und Steuerhydraulik. Fehlt durch eine kleine Undichtigkeit Öl oder ist es stark gealtert, entstehen Schaltrucken, Wandlerbrummen und langfristig teure Folgeschäden.',
    disclaimer:
      'Ursache-Wirkungs-Diagramm — korrekten Ölstand immer nach Temperaturvorgabe prüfen.',
    steps: [
      {
        code: '01',
        title: 'Ursache: Ölverlust oder altes ATF',
        shortNote: 'Kleine Leckage / Alter',
        detail:
          'Eine schwitzende Ölwannendichtung, ein undichter Stecker-O-Ring oder überzogene Wechselintervalle lassen Pegel und Reibwert des ATF-Öls langsam absinken.',
        symptom: 'Leichte Ölflecken unter der Mitte des Fahrzeugs oder dunkelbraunes, verbrannt riechendes Öl.',
        checkTip: 'Regelmäßig bei trockener Bühne auf Ölnebel rund um Getriebeölwanne, Kühlleitungen und Wandler achten.',
      },
      {
        code: '02',
        title: 'Druckabfall & Schaumbildung',
        shortNote: 'Hydraulik gestört',
        detail:
          'Bei zu niedrigem Ölstand saugt die Pumpe in Kurven oder bergauf kurz Luft an. Der Arbeitsdruck in den feinen Kanälen der Mechatronik bricht sofort ein.',
        symptom: 'Verzögertes Greifen beim Einlegen von D oder R — besonders direkt nach dem Kaltstart.',
        checkTip: 'Ölstand bei der 7G-Tronic niemals „pi mal Daumen“ nachfüllen — nur bei exakt vorgeschriebener Öltemperatur.',
      },
      {
        code: '03',
        title: 'Symptom: Ruckeln & Drehzahl-Sprung',
        shortNote: 'Schlupf beim Schalten',
        detail:
          'Lamellenkupplungen schließen zu langsam oder zu ruckartig, die Wandlerüberbrückung rutscht leicht — der Motor dreht kurz hoch, bevor der Gang hart reinknallt.',
        symptom: 'Deutliches Schaltrucken zwischen 1., 2. und 3. Gang oder leichtes Brummen bei gleichmäßiger Fahrt.',
        checkTip: 'Vor teuren Elektronik-Reparaturen immer erst Ölstand, Ölqualität und Filter prüfen.',
      },
      {
        code: '04',
        title: 'Folgefehler: Kupplung & Mechatronik',
        shortNote: 'Überhitzung & Abrieb',
        detail:
          'Anhaltender Schlupf überhitzt das Restöl und reibt feinen Kupplungsbelag ab. Dieser Schlamm verstopft Filter und Magnetventile — das komplette Getriebe leidet.',
        symptom: 'Hängen in einem Gang, Getriebe-Notlauf oder verbrannte Lamellenpakete mit hohen Reparaturkosten.',
        checkTip: 'Bei schwerer Nutzung (SUV, Anhänger, Kurzstrecke) regelmäßig frisches, freigegebenes ATF samt Filter wechseln.',
        accent: true,
      },
    ],
    takeaway:
      'Ruckeln beim Schalten hat oft eine simple Ursache: Zu wenig oder verbrauchtes Getriebeöl. Früh wechseln verhindert Schäden an Wandler und Mechatronik.',
  },
  {
    id: 'ff-thermostat',
    tabLabel: 'Thermostat (~60 °C) → DPF',
    group: 'Folgefehler',
    kind: 'chain-reaction',
    isNew: true,
    category: 'Kettenreaktion · Kühlung',
    engine: 'Mercedes Diesel & Benziner',
    title: 'Defekter Thermostat (~60 °C): Schutz vor Überhitzung — aber mit Folgefehlern',
    intro:
      'Viele Thermostate bleiben im Defektfall absichtlich offen stehen (Fail-Safe), um den Motor vor gefährlicher Überhitzung zu schützen. Die Kühlmitteltemperatur klettert dann oft kaum über 55–65 °C — und genau das löst bei Mercedes leise eine ganze Reihe teurer Folgefehler aus.',
    disclaimer:
      'Ursache-Wirkungs-Diagramm — die ideale Betriebstemperatur liegt meist bei ca. 85–92 °C.',
    steps: [
      {
        code: '01',
        title: 'Ursache: Thermostat klemmt offen',
        shortNote: 'Bleibt bei ~60 °C',
        detail:
          'Das Wachs-Element ermüdet und schließt den großen Kühlkreislauf nicht mehr. Das Kühlwasser läuft sofort durch den großen Fahrtwind-Kühler — der Motor bleibt dauerhaft zu kalt.',
        symptom: 'Selbst nach 20 km Autobahn steht die Anzeige nur bei rund 55–65 °C und fällt bergab sogar noch weiter ab.',
        checkTip: 'Gutes Indiz: Wird der dicke obere Kühlerschlauch schon nach wenigen Minuten lauwarm, schließt er nicht mehr dicht.',
      },
      {
        code: '02',
        title: 'Schutzmodus vs. fehlende Wärme',
        shortNote: 'Zu kaltes Gemisch',
        detail:
          'Das Offenbleiben verhindert zwar einen Hitzeschaden — aber das Steuergerät spritzt im dauerhaften „Kaltlauf“ länger mehr Kraftstoff ein, und der Innenraum heizt kaum.',
        symptom: 'Spürbar höherer Verbrauch (oft 0,5–1,5 l/100 km mehr) und nur mäßig warme Luft aus der Heizung im Winter.',
        checkTip: 'Thermostat nicht auf die lange Bank schieben — im Winter merken es Verbrauch und Heizung sofort.',
      },
      {
        code: '03',
        title: 'Folgefehler: Keine DPF-Regeneration',
        shortNote: 'Unter Mindesttemperatur',
        detail:
          'Bei vielen Mercedes-Dieseln startet das Freibrennen des Partikelfilters erst ab stabiler Betriebstemperatur (ca. 75–80 °C+). Bleibt der Motor bei 60 °C, wird es dauerhaft blockiert.',
        symptom: 'Der DPF füllt sich unbemerkt mit Ruß, obwohl du regelmäßig lange Strecken auf der Autobahn fährst.',
        checkTip: 'Bei wiederholten DPF-Problemen auf Langstrecke immer zuerst die echte Kühlmitteltemperatur prüfen.',
      },
      {
        code: '04',
        title: 'Teure Kette: Verkokung & voller DPF',
        shortNote: 'Motor & Öl belastet',
        detail:
          'Dauernder Kaltlauf verstärkt Rußbildung, Verkokung im AGR-/Ansaugbereich, Kondenswasser im Motoröl und höheren Verschleiß — bis irgendwann der Filter zu ist.',
        symptom: 'DPF-Warnlampe, Notlauf und deutlich kürzere Lebensdauer von Motoröl und Abgasnachbehandlung.',
        checkTip: 'Ein neues Thermostat ist vergleichsweise günstig und gehört bei ~60 °C sofort auf die To-do-Liste.',
        accent: true,
      },
    ],
    takeaway:
      'Steht dein Mercedes dauerhaft bei ~60 °C, schützt das offene Thermostat zwar vor Überhitzung — blockiert aber oft DPF-Regeneration, Heizleistung und saubere Verbrennung.',
  },
  {
    id: 'ff-maf-sensor',
    tabLabel: 'LMM → Hartes Schalten',
    group: 'Folgefehler',
    kind: 'chain-reaction',
    isNew: true,
    category: 'Kettenreaktion · Sensorik',
    engine: 'Mercedes OM642 / Benziner',
    title: 'Defekter Luftmassenmesser: Warum sogar die Automatik hart schaltet',
    intro:
      'Kaum jemand denkt bei ruppigen Schaltvorgängen an den Luftmassenmesser (LMM). Doch Motor- und Getriebesteuergerät teilen sich die berechnete Motorlast in Echtzeit — meldet der LMM falsche Luftmengen, schaltet selbst ein gesundes Getriebe plötzlich seltsam.',
    disclaimer:
      'Ursache-Wirkungs-Diagramm — niemals blind tauschen, erst Soll-/Istwerte prüfen.',
    steps: [
      {
        code: '01',
        title: 'Ursache: Verschmutzter / müder LMM',
        shortNote: 'Ölnebel oder Staub',
        detail:
          'Feiner Staub, zu viel Filteröl oder ein alterndes Sensorelement verfälschen die gemessene Luftmasse — oft völlig ohne sofortige Fehlermeldung im Tacho.',
        symptom: 'Schleichender Leistungsverlust, leichtes Rußen beim Diesel oder träge Gasannahme bergauf.',
        checkTip: 'Den LMM niemals mit aggressivem Bremsenreiniger absprühen — das zerstört den empfindlichen Messfilm.',
      },
      {
        code: '02',
        title: 'Falsches Drehmoment-Signal',
        shortNote: 'Motor ↔ Getriebe',
        detail:
          'Aus Luftmasse und Kraftstoff errechnet das Motorsteuergerät das aktuelle Drehmoment und schickt diesen Wert per CAN-Bus direkt ans Automatikgetriebe.',
        symptom: 'Das Getriebe erwartet z. B. wenig Last, bekommt aber in Wirklichkeit deutlich mehr Druck auf die Welle.',
        checkTip: 'Auch eine kleine Undichtigkeit im Ladeluftschlauch verfälscht das Verhältnis genauso wie ein defekter LMM.',
      },
      {
        code: '03',
        title: 'Symptom: Hartes oder spätes Schalten',
        shortNote: 'Falscher Öldruck',
        detail:
          'Das Getriebe passt seinen Schaltdruck nach dem falschen Lastwert an — Gänge knallen härter rein oder bleiben an leichten Steigungen ungewöhnlich lange stehen.',
        symptom: 'Fahrer vermuten oft einen teuren Getriebeschaden, obwohl die Automatik eigentlich korrekt auf falsche Zahlen reagiert.',
        checkTip: 'Vor jeder Getriebereparatur kurz LMM-Werte und Ladeluftsystem auf Dichtheit plausibilisieren.',
      },
      {
        code: '04',
        title: 'Folgefehler: Verbrauch & DPF-Ruß',
        shortNote: 'Schlechte Verbrennung',
        detail:
          'Falsches Luft-Kraftstoff-Verhältnis sorgt langfristig für erhöhten Verbrauch, stärkere Rußentwicklung und schnellere Beladung von AGR und Partikelfilter.',
        symptom: 'Dunklere Abgasfahne unter Last und häufigere DPF-Regenerationen.',
        checkTip: 'Bei Ersatz nur hochwertige Erstausrüster-Qualität verbauen — Billig-LMM liefern oft schon neu falsche Kennlinien.',
        accent: true,
      },
    ],
    takeaway:
      'Schaltet deine Automatik plötzlich komisch und der Motor wirkt gleichzeitig müde? Schau auch auf Luftmassenmesser und Ladeluftschläuche.',
  },
  {
    id: 'ff-glow-dpf',
    tabLabel: 'Glühkerzen → DPF dicht',
    group: 'Folgefehler',
    kind: 'chain-reaction',
    isNew: true,
    category: 'Kettenreaktion · Kaltstart & DPF',
    engine: 'OM642 / Moderne Diesel',
    title: 'Defekte Glühkerzen oder Relais: Warum der DPF voll läuft',
    intro:
      '„Im Sommer startet er ja noch super — die eine Glühkerze wechsle ich nächstes Jahr.“ Bei modernen Dieseln kann genau dieses Abwarten teuer werden: Ein Fehler im Glühsystem sperrt bei vielen Modellen im Hintergrund die DPF-Regeneration.',
    disclaimer:
      'Ursache-Wirkungs-Diagramm — konkretes Sperrverhalten hängt vom jeweiligen Motorsteuergerät ab.',
    steps: [
      {
        code: '01',
        title: 'Ursache: Einzelne Kerze oder Endstufe',
        shortNote: 'Oft unbemerkt',
        detail:
          'Eine durchgebrannte Glühkerze oder eine kalte Lötstelle im Vorglühsteuergerät bleibt bei warmen Temperaturen im Alltag oft monatelang unauffällig.',
        symptom: 'Nach dem Start leuchtet die Vorglühspirale kurz erneut auf oder bleibt ca. 30–60 Sekunden an.',
        checkTip: 'Bei OM642 gehen häufig gleichzeitig mehrere Kerzen oder das Vorglühsteuergerät selbst kaputt.',
      },
      {
        code: '02',
        title: 'Unruhiger Kaltstart & Ruß',
        shortNote: 'Schlechte Zündung',
        detail:
          'Fehlt die Vorwärmung auf einem Zylinder, verbrennt der eingespritzte Diesel in den ersten Minuten unvollständig — mehr Ruß und Kraftstoff gelangen in den Auspuff.',
        symptom: 'Raues Schütteln in den ersten Sekunden im Winter und kurzer grauer/weißer Startqualm.',
        checkTip: 'Auch eine geschwächte Batterie verschlimmert das Starten deutlich, weil Vorglühen sehr viel Strom zieht.',
      },
      {
        code: '03',
        title: 'Sperre: Regeneration unterbleibt',
        shortNote: 'Sicherheitsschranke',
        detail:
          'Viele Steuergeräte nutzen die Glühkerzen als Nachglüh-Hilfe und setzen bei abgelegtem Glühsystem-Fehler die aktive DPF-Regeneration vorsorglich aus.',
        symptom: 'Der Filter füllt sich trotz regelmäßiger Autobahnfahrten unaufhaltsam weiter.',
        checkTip: 'Bei vollem DPF immer den kompletten Fehlerspeicher lesen — nicht nur den DPF-Code löschen.',
      },
      {
        code: '04',
        title: 'Folgefehler: DPF zu & Notlauf',
        shortNote: 'Teurer als Kerzen',
        detail:
          'Aus ein paar vernachlässigten Glühkerzen wird ein überladener Partikelfilter samt hohem Abgasgegendruck, Notlauf und unnötig teurer Zwangsreinigung.',
        symptom: 'Dauerhafte Motorkontrollleuchte, keine Leistung und deutlich höherer Verbrauch.',
        checkTip: 'Glühkerzen vorsichtig am warmen Motor lösen — niemals mit roher Gewalt abreißen.',
        accent: true,
      },
    ],
    takeaway:
      'Leuchtet die Vorglühlampe nach dem Start kurz nach, ist das nicht nur ein Winterproblem — viele Diesel blockieren sonst heimlich die DPF-Regeneration.',
  },
  {
    id: 'ff-pcv-ekas',
    tabLabel: 'Entlüftung → Stellmotor (OM642)',
    group: 'Folgefehler',
    kind: 'chain-reaction',
    isNew: true,
    category: 'Kettenreaktion · OM642 Klassiker',
    engine: 'OM642 / OM642LS',
    title: 'Alte Entlüftung & Ölnebel: Die klassische OM642-Kettenreaktion',
    intro:
      'Beim OM642 hängen viele bekannte Fehler an einer einzigen unscheinbaren Stelle zusammen: Eine gealterte Kurbelgehäuseentlüftung drückt mehr Ölnebel in die Ansaugung, die rote Turbo-Dichtung gibt auf — und das Öl tropft exakt auf den Einlasskanal-Stellmotor.',
    disclaimer:
      'Ursache-Wirkungs-Diagramm — eines der bekanntesten Praxisbeispiele am V6-Diesel.',
    steps: [
      {
        code: '01',
        title: 'Ursache: Alte Kurbelgehäuseentlüftung',
        shortNote: 'Membran verhärtet',
        detail:
          'Wird die Membran im Ölabscheider mit den Jahren spröde oder setzt sich zu, trennt sie Ölnebel nicht mehr sauber von den Blow-by-Gasen.',
        symptom: 'Deutlich mehr Ölfilm direkt im Frischluftrohr vor dem Verdichterrad des Turboladers.',
        checkTip: 'Bei hoher Laufleistung die Entlüftung vorbeugend mitwechseln — sie ist schnell erreichbar und bezahlbar.',
      },
      {
        code: '02',
        title: 'Rote Ansaugdichtung wird weich',
        shortNote: 'Tropfstelle oben',
        detail:
          'Ölnebel und Hitze lassen den großen roten Dichtring vor dem Turbolader verhärten und undicht werden — dort beginnt der schleichende Ölaustritt.',
        symptom: 'Sichtbare Ölpfütze außen am Turbo-Eingang, genau über der Mitte des V-Raums.',
        checkTip: 'Nach jedem Abziehen des Ansaugrohrs immer einen neuen, passgenauen Dichtring einsetzen.',
      },
      {
        code: '03',
        title: 'Öl läuft genau auf den EKAS-Steller',
        shortNote: 'Direkt darunter',
        detail:
          'Die Schwerkraft erledigt den Rest: Das austretende Öl tropft direkt ins Gehäuse und in die Steckverbindung des darunter liegenden Einlasskanal-Stellmotors.',
        symptom: 'Elektrischer Kurzschluss, Verölung und Ausfall der Klappen-Verstellung im Ansaugtrakt.',
        checkTip: 'Nur den Stellmotor zu erneuern, ohne die Dichtung oben zu beheben, lässt den neuen Motor wieder sterben!',
      },
      {
        code: '04',
        title: 'Folgefehler: Notlauf & Fehldiagnose',
        shortNote: 'Oft mit Ölkühler verwechselt',
        detail:
          'Das Ergebnis sind plötzlicher Notlauf, Fehler an den Drallklappen und manchmal sogar Öltropfen nach hinten — was vorschnell für den großen Ölkühler gehalten wird.',
        symptom: 'Begrenzte Drehzahl, Motorkontrollleuchte und aufwendige, unnötige Reparaturangebote.',
        checkTip: 'Immer von oben nach unten prüfen: Entlüftung → rote Dichtung → Stellmotor → erst danach tiefer ins V-Tal.',
        accent: true,
      },
    ],
    takeaway:
      'Erst die Ursache oben abdichten (Entlüftung + rote Dichtung), dann unten ersetzen — sonst killt dasselbe Öl den nächsten Stellmotor sofort wieder.',
  },

  // ---------- PROFI-DIAGNOSE: SENSORWERTE ABGLEICHEN (6) ----------
  {
    id: 'pro-temp-check',
    tabLabel: 'Temperatur-Abgleich',
    group: 'Profi-Diagnose',
    kind: 'sensor-compare',
    isNew: true,
    category: 'Live-Daten · Plausibilität',
    engine: 'Kaltstart · Zündung EIN',
    title: 'Temperatur-Sensoren kalt abgleichen: Wer lügt sofort?',
    intro:
      'Der einfachste Profi-Check der Welt: Hat das Auto über Nacht gestanden (Zündung auf Stufe 2, Motor AUS), müssen ALLE Temperatursensoren ungefähr die gleiche Außentemperatur anzeigen — selbst ohne jeden Eintrag im Fehlerspeicher.',
    disclaimer:
      'Typische Richtwerte (modellabhängig). Maßgeblich sind immer die technischen Vorgaben des jeweiligen Fahrzeugherstellers.',
    steps: [
      {
        code: '±3 °C',
        title: 'Kühlmittel vs. Außenluft',
        shortNote: 'Kalt ca. gleich',
        detail:
          'Nach einer Nacht Standzeit (Schatten/Garage) müssen Außenluft- und Kühlmitteltemperatur fast exakt übereinstimmen — ideal innerhalb von ±2 bis 3 °C (max. ~5 °C bei Sonne).',
        symptom: 'Zeigt die Anzeige bei 8 °C draußen schon 40 °C oder −40 °C (Kabelbruch!), lügt der Sensor garantiert.',
        checkTip: 'Ein hängender Sensor erzeugt oft gar keinen Fehlercode — er täuscht dem Motor einfach die falsche Warmlaufphase vor.',
      },
      {
        code: '±3 °C',
        title: 'Ansaugluft (IAT) & Kraftstoff',
        shortNote: 'Im selben Bereich',
        detail:
          'Auch Ansaugluft-, Ladeluft- und Kraftstofftemperatur liegen nach langer Standzeit nah an der Umgebungstemperatur — meist innerhalb von ±2 bis 4 °C.',
        symptom: 'Weicht ein einzelner Wert stark um 15–30 °C ab, verschiebt das Steuergerät Einspritzmenge und Vorglühzeit.',
        checkTip: 'Prüfung immer VOR dem allerersten Motorstart machen — schon 2 Minuten Motorlauf verfälschen die Werte.',
      },
      {
        code: '±5 °C',
        title: 'Abgastemperatur-Sensoren (EGT)',
        shortNote: 'Vor/nach Turbo & DPF',
        detail:
          'Vor dem Start liegen auch alle Abgastemperatursensoren nahe Raum-/Außentemperatur (modellabhängig teils mit leichtem Offset bis ~±5–10 °C oder festem Startwert wie 100 °C).',
        symptom: 'Springt ein einzelner EGT-Sensor kalt schon auf 450 °C oder 900 °C, ist er oder seine Leitung defekt.',
        checkTip: 'Unplausible EGT-Werte sind eine häufige versteckte Ursache für abgebrochene DPF-Regenerationen.',
        accent: true,
      },
      {
        code: '90 °C',
        title: 'Gegencheck: Betriebswarm',
        shortNote: 'Thermostat-Prüfung',
        detail:
          'Nach 15–20 km Fahrt sollte das Kühlwasser stabil bei ca. 85–92 °C liegen; Öltemperatur folgt verzögert und klettert meist auf ca. 85–105 °C.',
        symptom: 'Bleibt das Kühlwasser dauerhaft bei 55–65 °C kleben, schließt das Thermostat nicht mehr richtig.',
        checkTip: 'Temperatur immer gleichzeitig digital im Tester mitlesen — manche Tachonadeln sind stark „beruhigt“.',
      },
    ],
    takeaway:
      'Morgens vor dem Start Zündung an: Alle Temperatursensoren müssen sich innerhalb weniger Grad treffen (ca. ±3–5 °C). Jeder Ausreißer ist sofort entlarvt.',
  },
  {
    id: 'pro-pressure-check',
    tabLabel: 'Drucksensoren abgleichen',
    group: 'Profi-Diagnose',
    kind: 'sensor-compare',
    isNew: true,
    category: 'Live-Daten · Druck-Vergleich',
    engine: 'Baro · MAP · DDS',
    title: 'Drucksensoren im Stand prüfen: Umgebungsdruck, Ladedruck & DDS',
    intro:
      'Bevor man teure Turbolader oder Partikelfilter verdächtigt, lohnt ein 30-Sekunden-Check bei stehendem Motor (Zündung EIN). Ohne laufenden Motor herrscht überall derselbe Luftdruck — Abweichungen verraten sofort driftende Sensoren.',
    disclaimer:
      'Typische Richtwerte (auf Meereshöhe ca. 1.013 hPa). Je 100 Höhenmeter sinkt der Umgebungsdruck um ca. 11–12 hPa.',
    steps: [
      {
        code: '1013',
        title: 'Umgebungsdruck (Baro) als Basis',
        shortNote: '990–1.020 hPa',
        detail:
          'Auf Meereshöhe liegt der normale Luftdruck meist zwischen 990 und 1.020 hPa (in den Bergen entsprechend niedriger). Dieser Wert dient als Referenz für alle anderen Drucksensoren.',
        symptom: 'Steht der Baro-Wert plötzlich auf 600 hPa oder 1.500 hPa, stimmt die gesamte Ladedruck-Berechnung nicht.',
        checkTip: 'Kurz mit dem aktuellen Wetterbericht-Luftdruck deines Ortes vergleichen.',
      },
      {
        code: '±20',
        title: 'Ladedrucksensor (MAP) vs. Baro',
        shortNote: 'Differenz max. ~20 hPa',
        detail:
          'Bei Motor AUS gibt es keinen Ladedruck. Der Ladedrucksensor muss deshalb nahezu denselben Wert zeigen wie der Umgebungsdruck — typische Toleranz max. ±15 bis 20 hPa.',
        symptom: 'Meldet der MAP-Sensor im Stand schon 150 hPa mehr oder weniger, ist er verschoben oder verkabelt defekt.',
        checkTip: 'Verstopfte Bohrungen durch AGR-Ruß und Ölnebel sind ein häufiger Grund für träge MAP-Sensoren.',
      },
      {
        code: '0 hPa',
        title: 'Differenzdrucksensor (DDS) Motor AUS',
        shortNote: '−5 bis +10 hPa',
        detail:
          'Ohne Abgasstrom ist der Druck vor und hinter dem DPF identisch: Der DDS muss deshalb bei Zündung EIN nahe 0 hPa liegen (Richtwert etwa −5 bis +10 hPa).',
        symptom: 'Zeigt er schon ohne laufenden Motor +35 bis +80 hPa an, glaubt das Auto dauerhaft an einen vollen DPF!',
        checkTip: 'Bei negativem oder stark springendem Wert immer auch Kondenswasser in den Schläuchen ausschließen.',
        accent: true,
      },
      {
        code: '20',
        title: 'DDS im warmen Leerlauf',
        shortNote: 'Freier DPF ~5–25 hPa',
        detail:
          'Läuft der Motor warm im Leerlauf, liegt ein gesunder, freier DPF meist grob bei ca. 5 bis 25 hPa (stark modellabhängig — genaue Sollwerte im Tester beachten).',
        symptom: 'Werte dauerhaft deutlich über 40–50 hPa im Leerlauf oder über ~250–300 hPa unter Last deuten auf Beladung oder Problem hin.',
        checkTip: 'Ein kleiner DDS-Tausch plus Lernwert-Reset hat schon unzählige „tote“ DPFs gerettet.',
      },
    ],
    takeaway:
      'Motor AUS = überall gleicher Druck: Ladedruck ≈ Umgebungsdruck (±20 hPa) und DDS ≈ 0 hPa (−5 bis +10 hPa). Schneller kannst du Sensoren kaum prüfen.',
  },
  {
    id: 'pro-rail-injectors',
    tabLabel: 'Raildruck & Injektoren',
    group: 'Profi-Diagnose',
    kind: 'sensor-compare',
    isNew: true,
    category: 'Live-Daten · Common-Rail',
    engine: 'OM642 / CDI Diesel',
    title: 'Raildruck & Injektor-Korrekturmengen richtig lesen',
    intro:
      'Springt ein Diesel schlecht an oder läuft leicht unrund, helfen zwei Live-Werte enorm weiter: der Raildruck (Soll vs. Ist) und die Mengenkorrektur der einzelnen Injektoren. Sie grenzen das Problem schnell auf Kraftstoffseite oder einzelnen Zylinder ein.',
    disclaimer:
      'Typische Richtwerte für gängige Common-Rail-Diesel. Korrekturmengen sind nur im Verbund mit Rücklaufmengen-Test wirklich aussagekräftig!',
    steps: [
      {
        code: '250+',
        title: 'Start-Raildruck (Anlasser dreht)',
        shortNote: 'Min. ~200–300 bar',
        detail:
          'Bei Zündung EIN liegt der Raildruck nahe 0 bar. Beim Orgeln muss er zügig über ca. 200–300 bar steigen — darunter gibt das Steuergerät die Einspritzung gar nicht frei!',
        symptom: 'Bleibt der Wert beim Starten bei 80–120 bar hängen: Luft im System, verstopfter Filter, Regelventil oder hohe Leckölmenge.',
        checkTip: 'Oft verrät schon diese eine Zahl, warum der Motor orgelt, aber einfach nicht anspringt.',
      },
      {
        code: '±20',
        title: 'Leerlauf: Raildruck Soll vs. Ist',
        shortNote: 'Abweichung ~±10–25 bar',
        detail:
          'Im ruhigen warmen Leerlauf sollte der Istwert eng um den Sollwert stehen (meist ±10 bis 25 bar). Starkes Sägen spricht für das Druckregelventil oder Mengenregelventil.',
        symptom: 'Deutlich schwankende Drehzahl oder kurzes Rucken direkt nach dem Kaltstart.',
        checkTip: 'Soll- und Istwert unter Beschleunigung mitloggen — fällt Ist unter Volllast stark ab, droht Hochdruck-Mangel.',
      },
      {
        code: '±1,5',
        title: 'Mengenkorrektur (gesunder Bereich)',
        shortNote: 'mm³/Hub warm',
        detail:
          'Das Steuergerät gleicht kleine Unterschiede pro Zylinder aus: Optimal sind Werte nahe 0,0 mm³/Hub; grob ±0,0 bis ±1,5 mm³/Hub gelten meist noch als unauffällig.',
        symptom: 'Wichtig: Korrekturwerte im kalten Motor sind noch ungenau — immer erst warm im Leerlauf vergleichen!',
        checkTip: 'Auch eine schlechte Kompression auf einem Zylinder erzeugt hohe Korrekturwerte — nicht nur der Injektor.',
      },
      {
        code: '±3,0',
        title: 'Ausreißer & Gegenprobe (Rücklauf)',
        shortNote: 'Ab ±2,5–3,0 prüfen',
        detail:
          'Weicht ein Zylinder dauerhaft Richtung ±2,5 bis ±3,0 mm³/Hub (oder mehr) ab, ist er deutlich auffällig. Achtung: Das System kompensiert oft mit dem Nachbarzylinder gegen!',
        symptom: 'Unrunder Leerlauf, Nageln oder Startprobleme — aber nicht blind gleich den Nachbarzylinder tauschen.',
        checkTip: 'Immer mit einer echten Rücklaufmengen-Messung (Messbecher) und ggf. Kompressionsprüfung absichern.',
        accent: true,
      },
    ],
    takeaway:
      'Startdruck >200–300 bar, Leerlauf Soll≈Ist (±25 bar), Korrektur möglichst innerhalb ±1,5 mm³/Hub — ab ±2,5–3,0 immer per Rücklaufmessung gegenprüfen.',
  },
  {
    id: 'pro-wheel-steering',
    tabLabel: 'ABS-Sensoren & Lenkwinkel',
    group: 'Profi-Diagnose',
    kind: 'sensor-compare',
    isNew: true,
    category: 'Live-Daten · ABS / ESP',
    engine: 'Raddrehzahl · Lenkwinkel',
    title: 'ABS-Raddrehzahlen & Lenkwinkel live abgleichen',
    intro:
      'Leuchtet ABS oder ESP auf, musst du nicht raten: Auf einer kurzen, geraden Probefahrt siehst du in den Live-Daten innerhalb von 60 Sekunden, welches einzelne Rad aus der Reihe tanzt — oder ob einfach die Lenkwinkel-Mitte verschoben ist.',
    disclaimer:
      'Typische Richtwerte für geradeaus auf ebener Fahrbahn. Live-Daten niemals selbst während der Fahrt ablesen — immer mit Beifahrer oder als Log!',
    steps: [
      {
        code: '<1',
        title: 'Geradeaus: Alle 4 Räder gleich',
        shortNote: 'Diff. < 0,5–1,0 km/h',
        detail:
          'Bei konstanter Geradeausfahrt (z. B. 50 km/h) müssen VL, VR, HL und HR nahezu identische Werte liefern — eine gesunde Differenz liegt meist unter 0,5 bis 1,0 km/h.',
        symptom: 'Unterschiedliches Profil, falscher Luftdruck oder ein Notrad erzeugen eine kleine dauerhafte Abweichung.',
        checkTip: 'Nach Möglichkeit mit vier gleich großen, korrekt aufgepumpten Reifen prüfen.',
      },
      {
        code: '0',
        title: 'Ausreißer: Einzelrad fällt ab',
        shortNote: 'Springt auf 0 / zuckt',
        detail:
          'Fällt genau ein Rad kurz auf 0 km/h oder zeigt Zacken nach oben, liegt der Fehler genau an diesem Rad: Sensor, Kabelbruch im Radhaus oder rostiger Geberring.',
        symptom: 'Sporadisches ABS-Eingreifen schon bei normalem Bremsen kurz vor dem Stillstand!',
        checkTip: 'Bevor man einen neuen Sensor kauft, immer zuerst den Geberring auf Rostaufblühung oder Risse checken.',
        accent: true,
      },
      {
        code: '±3°',
        title: 'Lenkwinkelsensor geradeaus',
        shortNote: '0° ± ca. 2–5°',
        detail:
          'Steht das Fahrzeug auf ebener Straße exakt geradeaus (auch das Lenkrad!), sollte der Lenkwinkelsensor nahe 0° anzeigen — typische Toleranz etwa ±2 bis 5°.',
        symptom: 'Zeigt er bei geradem Lenkrad dauerhaft +10° oder −15°, droht ein falscher ESP-Eingriff in schnellen Kurven.',
        checkTip: 'Nach Spureinstellung oder Fahrwerksarbeit Lenkradstand und Nullpunkt-Kalibrierung prüfen.',
      },
      {
        code: '0,0',
        title: 'Querbeschleunigung & Gierrate',
        shortNote: 'Im Stand nahe 0',
        detail:
          'Steht das Auto ruhig auf waagerechtem Boden, müssen Querbeschleunigung und Gierrate nahezu 0 anzeigen — ein deutlicher Drift im Stand verrät einen müden Sensor.',
        symptom: 'ESP-Leuchte geht erst bei bestimmten Kurven oder völlig ohne Rutschen plötzlich an.',
        checkTip: 'Im Stand niemals nur einen Fehler löschen — erst plausibel auf ebener Fläche gegenprüfen.',
      },
    ],
    takeaway:
      'Geradeausfahrt: 4 Räder innerhalb <1 km/h gleich, Lenkwinkel ≈ 0° (±2–5°), Drehrate im Stand ≈ 0. So triffst du genau das defekte Rad.',
  },
  {
    id: 'pro-battery-lambda',
    tabLabel: 'Batterie, Lima & Lambda',
    group: 'Profi-Diagnose',
    kind: 'sensor-compare',
    isNew: true,
    category: 'Live-Daten · Spannung',
    engine: '12V-Bordnetz & Sonden',
    title: 'Batterie- & Spannungswerte prüfen (gegen Phantomfehler!)',
    intro:
      'Unglaublich viele „Elektronik-Fehler“ an Mercedes-Modellen (ESP, Getriebe, Airmatic, Licht) sind in Wahrheit reine Unterspannungs-Folgen. Ein einfaches Multimeter oder ein Blick auf die Live-Spannung entlarvt eine müde Batterie sofort.',
    disclaimer:
      'Typische Richtwerte für klassische 12-V-Blei-/AGM-Batterien. Neuere Modelle mit intelligentem Lademanagement regeln die Ladespannung bedarfsgerecht.',
    steps: [
      {
        code: '12,6V',
        title: 'Ruhespannung (mind. 2 Std. Standzeit)',
        shortNote: 'Voll ~12,6–12,7 V',
        detail:
          'Eine gesunde, volle Batterie zeigt nach mindestens 2 Stunden ohne Last ca. 12,6 bis 12,7 V (AGM bis ~12,8 V). Bei ca. 12,2 V ist sie schon nur noch etwa halb voll!',
        symptom: 'Unter 12,0 V im Ruhezustand ist sie tiefentladen oder vorgeschädigt — Fehler im Speicher vorprogrammiert.',
        checkTip: 'Direkt nach dem Abstellen ist die Spannung künstlich zu hoch (Oberflächenladung) — kurz warten.',
      },
      {
        code: '>9,6V',
        title: 'Spannung während des Startens',
        shortNote: 'Darf nicht einbrechen',
        detail:
          'Beim Anlassen zieht der Anlasser extrem viel Strom. Die Spannung sollte möglichst nicht unter ca. 9,6 bis 10,0 V abfallen.',
        symptom: 'Bricht sie kurz auf 7,5–8,5 V ein, melden zahlreiche Steuergeräte sofort Phantomfehler beim Starten.',
        checkTip: 'Wenn nach jedem Kaltstart kurz „ESP“ oder „Komfort abgeschaltet“ erscheint: erst Batterie testen!',
        accent: true,
      },
      {
        code: '14,2V',
        title: 'Ladespannung (Motor läuft)',
        shortNote: 'Klassisch 13,8–14,5 V',
        detail:
          'Bei laufendem Motor lädt eine gesunde Lichtmaschine klassisch mit ca. 13,8 bis 14,5 V. Bei Fahrzeugen mit Energiemanagement schwankt der Wert bewusst (ca. 12,5–14,8 V).',
        symptom: 'Dauerhaft unter ~13,2 V trotz entladener Batterie spricht für Regler, Lichtmaschine oder Masseband.',
        checkTip: 'Auch eine oxidierte Masseverbindung zwischen Motorblock und Karosserie kann die Ladespannung ruinieren.',
      },
      {
        code: '0,1–0,9',
        title: 'Bonus: Lambda-Sprungsonde (Benziner)',
        shortNote: 'Sauberes Pendeln',
        detail:
          'Eine klassische Sprungsonde vor dem Kat muss warm im Leerlauf lebendig zwischen ca. 0,1 V (mager) und 0,9 V (fett) hin und her pendeln.',
        symptom: 'Bleibt die Linie flach bei ~0,45 V hängen, ist die Sonde meist träge, defekt oder die Heizung ausgefallen.',
        checkTip: 'Achtung: Moderne Breitband-Sonden zeigen statt Volt oft einen Lambda-Wert um ca. 1,00!',
      },
    ],
    takeaway:
      'Ruhe ~12,6 V · Start >9,6 V · Ladung ~13,8–14,5 V: Bevor du Steuergeräte jagst, miss immer zuerst die Bordspannung unter Last.',
  },
  {
    id: 'pro-maf-boost',
    tabLabel: 'Soll vs. Ist (Luft & Ladedruck)',
    group: 'Profi-Diagnose',
    kind: 'sensor-compare',
    isNew: true,
    category: 'Live-Daten · Fahrtest',
    engine: 'Turbo · LMM · AGR',
    title: 'Ladedruck & Luftmasse: Soll vs. Ist unter Last abgleichen',
    intro:
      'Im Leerlauf wirkt fast jeder Turbomotor unauffällig. Die Wahrheit zeigt sich erst unter gleichmäßiger Last (z. B. 3. Gang, 2.000–3.500 U/min): Wenn du „Soll“ und „Ist“ für Ladedruck und Luftmasse nebeneinander legst, findest du Lecks sofort.',
    disclaimer:
      'Typische Richtwerte für einen stationären Fahrbetrieb (Lastkurve modellabhängig). Immer mit Beifahrer oder Datenlogger arbeiten!',
    steps: [
      {
        code: '±80',
        title: 'Ladedruck Soll vs. Ist (konstante Last)',
        shortNote: 'Ziel ±50–100 hPa',
        detail:
          'Bei gleichmäßigem Beschleunigen sollte der gemessene Ladedruck-Istwert sauber dem Sollwert folgen — typisch innerhalb von ±50 bis 100 hPa (0,05–0,10 bar).',
        symptom: 'Kurzzeitiges Überschwingen beim schlagartigen Gasgeben ist normal; dauerhaftes Zurückbleiben nicht.',
        checkTip: 'Werte als Grafik aufzeichnen — so erkennst du zeitliche Verzögerungen zehnmal besser als mit einzelnen Zahlen.',
      },
      {
        code: '>250',
        title: 'Ist deutlich unter Soll (Ladedruck)',
        shortNote: 'Leck oder VTG',
        detail:
          'Hinkt der Istwert dauerhaft 200–300 hPa oder mehr hinter dem Sollwert her, entweicht meist verdichtete Luft — oder der Turbolader baut nicht genug Druck auf.',
        symptom: 'Zischen beim Beschleunigen, dunkler Ruß beim Diesel oder plötzlicher Notlauf am Berg.',
        checkTip: 'Erst Ladeluftschläuche, Dichtringe und Kühler abdrücken, dann erst VTG-Gestänge und Steller prüfen.',
        accent: true,
      },
      {
        code: 'AGR',
        title: 'Luftmasse (LMM) Soll vs. Ist',
        shortNote: 'Richtung verrät AGR',
        detail:
          'Ist die gemessene Luftmasse dauerhaft deutlich ZU NIEDRIG, zieht der Motor oft Abgas über ein offen klemmendes AGR-Ventil (oder ein Leck nach dem LMM).',
        symptom: 'Ist sie dagegen massiv zu hoch, bleibt das AGR oft geschlossen — oder der Luftmassenmesser selbst driftet.',
        checkTip: 'Den LMM-Wert immer zusammen mit der AGR-Ansteuerquote (%) anzeigen lassen.',
      },
      {
        code: 'CHECK',
        title: 'Profi-Regel vor jedem Teilekauf',
        shortNote: 'Messen statt raten',
        detail:
          'Ein einzelner komischer Messwert kann auch von einem porösen Schlauch, einem Kabel oder einem Nachbarbauteil kommen — immer erst die Gegenprobe machen.',
        symptom: 'Wer blind auf Fehlercodes tauscht, bezahlt häufig doppelt und sucht danach denselben Fehler weiter.',
        checkTip: 'Soll/Ist-Abgleich + Rauch-/Drucktest + Sichtprüfung: In 9 von 10 Fällen hast du danach den echten Täter.',
      },
    ],
    takeaway:
      'Unter Last immer Soll vs. Ist gemeinsam vergleichen: Ladedruck eng beieinander (±50–100 hPa), Luftmasse immer zusammen mit AGR-Quote bewerten.',
  },

  // ---------- OM651 & 4-ZYLINDER (6) ----------
  {
    id: 'om651-chain',
    tabLabel: 'OM651 Steuerkette',
    group: 'OM651 & 4-Zyl.',
    kind: 'cutaway',
    isNew: true,
    category: '4-Zylinder Diesel · Steuertrieb',
    engine: 'Mercedes OM651 (200/220/250 CDI)',
    title: 'Warum die OM651-Steuerkette hinten sitzt — und Rasseln ernst ist',
    intro:
      'Anders als bei vielen älteren Motoren läuft die einreihige Steuerkette beim OM651 hinten an der Getriebeseite. Lässt der hydraulische Kettenspanner im Alter Öldruck fallen oder längt sich die Kette, rasselt es beim Kaltstart — und Ignorieren wird richtig teuer.',
    image: '/src/assets/images/diag_om651_chain_1798340108680.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik eines Vierzylinder-Dieselmotors von der Getriebeseite mit Nockenwellenrädern, Steuerkette, rotem Kettenspanner und Gleitschienen',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Nockenwellenräder (oben)',
        x: 62,
        y: 17,
        role: 'Werden von der hinteren Kette angetrieben und halten Einlass- und Auslassnockenwelle exakt synchron zur Kurbelwelle.',
        symptom: 'Bei starker Kettenlängung wandern die Steuerzeiten — rauer Lauf, Leistungsverlust oder Nockenwellen-Fehlercodes.',
        checkTip: 'Immer Steuerzeiten auf Markierung gegenprüfen, bevor man vorschnell Sensoren tauscht.',
      },
      {
        number: '2',
        label: 'Steuerkette hinten (Getriebeseite)',
        x: 67,
        y: 50,
        role: 'Wurde kompakt und für Fußgängerschutz hinten platziert — dadurch ist sie bei Kompletttausch deutlich aufwendiger zu erreichen.',
        symptom: 'Metallisches Rasseln für 1–3 Sekunden (später dauerhaft!) direkt nach dem morgendlichen Kaltstart.',
        checkTip: 'Rasselt sie nur kurz? Früh reagieren! Ein reiner Spanner-Tausch ist oft deutlich günstiger als der Folgeschaden.',
      },
      {
        number: '3',
        label: 'Hydraulischer Kettenspanner (rot)',
        x: 56,
        y: 55,
        role: 'Hält die Kette über Federkraft und Motoröldruck auf Spannung — verliert er im Stand Öl, schlägt die Kette beim Start kurz an.',
        symptom: 'Auffällig nach längerer Standzeit über Nacht oder kurz vor fälligem Ölwechsel mit stark gealtertem Öl.',
        checkTip: 'Regelmäßige Ölwechsel (kurze Intervalle, z. B. 10–15.000 km) mit passender Freigabe verlängern die Ketten-Lebensdauer spürbar.',
      },
      {
        number: '4',
        label: 'Gleitschienen & Kurbelwellenrad',
        x: 63,
        y: 78,
        role: 'Führen die Kette spielfrei; eingelaufene Kunststoffschienen oder ein überspringender Zahn können Kolben und Ventile treffen.',
        symptom: 'Dauerhaftes Rasseln auch bei warmem Motor oder Metallspäne im Ölfiltergehäuse.',
        checkTip: 'Spätestens bei dauerhaftem Geräusch nicht weiterfahren — beim OM651 droht sonst ein kapitaler Motorschaden.',
      },
    ],
    takeaway:
      'Kurzes Kaltstart-Rasseln beim OM651 niemals aussitzen: Oft beginnt es beim Kettenspanner — frühe Kontrolle und kurze Ölwechsel-Intervalle retten den Motor.',
  },
  {
    id: 'om651-waterpump-coolant',
    tabLabel: 'OM651 Wasser & Ölfilter',
    group: 'OM651 & 4-Zyl.',
    kind: 'cutaway',
    isNew: true,
    category: '4-Zylinder Diesel · Kühlung',
    engine: 'Mercedes OM651',
    title: 'OM651-Schwachstelle Kühlwasser: Wasserpumpe, Ölfiltergehäuse & Stutzen',
    intro:
      'Der OM651 ist eigentlich extrem langlebig — aber seine Kunststoff-Kühlmittelbauteile altern mit Hitze und Jahren. Wenn Kühlwasser verschwindet oder sich unter dem Auto rosa/blaue Spuren zeigen, lohnt der gezielte Blick genau auf diese vier Stellen.',
    image: '/src/assets/images/diag_om651_coolant_1798340109330.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik des seitlichen Kühl- und Ölmoduls eines Vierzylinder-Diesels mit Wasserpumpe, Ölfiltergehäuse, Thermostat und rotem Kühlmittelstutzen',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Wasserpumpe (schaltbar)',
        x: 20,
        y: 46,
        role: 'Regelt den Kühlwasserfluss bedarfsgerecht für schnelleres Warmwerden — manche Versionen sind per Unterdruck schaltbar.',
        symptom: 'Kühlmittelverlust vorne am Riementrieb, mahlendes Lagergeräusch oder undichter Unterdruckanschluss.',
        checkTip: 'Trockene Krusten an der Ablaufbohrung der Pumpe sind der erste stumme Hinweis auf den baldigen Ausfall.',
      },
      {
        number: '2',
        label: 'Ölfiltergehäuse (Kunststoff)',
        x: 48,
        y: 50,
        role: 'Verbindet Ölfilter, Öl-Wasser-Wärmetauscher und Kühlkanäle — im Alter verzieht sich das Kunststoffgehäuse oder die Dichtung gibt auf.',
        symptom: 'Schleichender Kühlmittelverlust an der Motorseite oder Öl-Wasser-Mischung im Ausgleichsbehälter.',
        checkTip: 'Bei wiederholter Undichtigkeit nicht nur die Dichtung erneuern — das Gehäuse selbst auf Haar-Risse und Verzug prüfen.',
      },
      {
        number: '3',
        label: 'Thermostat-Kammer',
        x: 73,
        y: 46,
        role: 'Hält den Motor auf stabiler Betriebstemperatur (~85–92 °C); klemmt es offen, bleibt er kalt und verhindert DPF-Regenerationen.',
        symptom: 'Kühlwasser erreicht im Winter kaum 60 °C, hoher Verbrauch und laue Innenraumheizung.',
        checkTip: 'Beim Wechsel immer das richtige Kühlmittel mit Mercedes-Freigabe nutzen und System sauber entlüften.',
      },
      {
        number: '4',
        label: 'Kunststoff-Kühlmittelstutzen (rot)',
        x: 87,
        y: 38,
        role: 'Der berühmte OM651-Kandidat: Der Kunststoffflansch wird durch jahrelange Hitze spröde und reißt plötzlich am Schlauchansatz ab.',
        symptom: 'Plötzlicher, massiver Kühlwasserverlust oder feuchte Spuren seitlich/hinten am Motorblock.',
        checkTip: 'Bei Arbeiten am Kühlsystem diesen günstigen Stutzen immer vorbeugend mitwechseln — er spart im Urlaub den Abschlepper.',
      },
    ],
    takeaway:
      'Wasserpumpe, Ölfiltergehäuse, Thermostat und der spröde Kühlmittelstutzen: Wer diese vier OM651-Stellen im Blick hat, fährt entspannt viele Hunderttausend Kilometer.',
  },
  {
    id: 'om651-biturbo',
    tabLabel: 'OM651 Biturbo',
    group: 'OM651 & 4-Zyl.',
    kind: 'cutaway',
    isNew: true,
    category: '4-Zylinder Diesel · Aufladung',
    engine: 'OM651 (220 / 250 CDI Biturbo)',
    title: 'So arbeitet die zweistufige Biturbo-Aufladung beim OM651',
    intro:
      'Für starken Schub schon ab Leerlaufdrehzahl nutzen die größeren OM651 zwei Turbolader in Reihe: einen kleinen für untenrum und einen großen für hohe Drehzahlen. Das Geheimnis — und die häufigste Notlauf-Ursache — sind die Bypassklappe und ihre Unterdrucksteuerung.',
    image: '/src/assets/images/diag_om651_biturbo_1798340109349.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik einer zweistufigen Biturbo-Einheit mit kleinem oberem Hochdrucklader, großem unterem Niederdrucklader, roter Bypassklappe und Unterdruckdose',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Hochdruck-Lader (klein, oben)',
        x: 50,
        y: 24,
        role: 'Kommt dank geringer Masse sofort auf Touren und liefert spontanes Drehmoment bereits knapp über Leerlauf.',
        symptom: 'Fehlt untenrum komplett die Kraft, aber obenrum zieht er? Oft ist die Klappensteuerung zum kleinen Lader gestört.',
        checkTip: 'Immer erst Unterdruckleitungen und Druckwandler prüfen, bevor ein ganzer Biturbo-Satz getauscht wird.',
      },
      {
        number: '2',
        label: 'Niederdruck-Lader (groß, unten)',
        x: 65,
        y: 65,
        role: 'Übernimmt bei höheren Drehzahlen und Autobahn-Tempo den großen Luftmassenbedarf für volle Leistung.',
        symptom: 'Starkes Pfeifen, spürbares Wellenspiel oder Leistungsabbruch erst bei höherer Drehzahl unter Volllast.',
        checkTip: 'Soll-/Ist-Ladedruckkurve immer im Fahrtest über den gesamten Drehzahlbereich aufzeichnen.',
      },
      {
        number: '3',
        label: 'Bypass- & Regelklappe (rot)',
        x: 58,
        y: 54,
        role: 'Leitet den Abgasstrom stufenlos vom kleinen zum großen Lader um — sorgt für nahtlosen Übergang ohne Turboloch.',
        symptom: 'Klemmende Klappe durch Ruß oder ausgeschlagene Welle verursacht Ladedruck-Abweichung und sofortigen Notlauf.',
        checkTip: 'Bei ausgebautem Gestänge prüfen, ob alle Klappen sauber und spielfrei über den vollen Weg laufen.',
      },
      {
        number: '4',
        label: 'Unterdruckdose & Steuerleitung',
        x: 81,
        y: 45,
        role: 'Zieht die Klappen über Unterdruck aus dem System; schon ein winziger Riss im Gummischlauch legt die Regelung lahm.',
        symptom: 'Sporadischer Notlauf ohne Dauerschaden — oft nach Marderbiss, Hitze-Riss oder müdem Druckwandler.',
        checkTip: 'Alle dünnen Unterdruckschläuche mit einer einfachen Hand-Vakuumpumpe auf Dichtheit testen.',
      },
    ],
    takeaway:
      'Zwei Lader sind beim OM651 sehr haltbar — die meisten Notläufe kommen schlicht von undichten Unterdruckschläuchen, Druckwandlern oder einer hakenden Bypassklappe.',
  },
  {
    id: 'om651-injectors-piezo',
    tabLabel: 'OM651 Injektoren',
    group: 'OM651 & 4-Zyl.',
    kind: 'search-routine',
    isNew: true,
    category: '4-Zylinder Diesel · Einspritzung',
    engine: 'OM651 Delphi (Piezo / Magnet)',
    title: 'OM651-Injektoren verstehen: Delphi Piezo vs. Magnetventil',
    intro:
      'Frühe OM651-Baujahre (ca. 2008–2011) wurden bekannt durch empfindliche Delphi-Piezo-Injektoren — später stellte Mercedes auf robustere Magnetventil-Injektoren um. So erkennst du Probleme rechtzeitig und vermeidest Fehlkäufe.',
    disclaimer:
      'Baujahrabhängige Übersicht — genaue Zuordnung immer anhand der Fahrzeug-Identifizierungsnummer (FIN) prüfen.',
    steps: [
      {
        code: '01',
        title: 'Frühe Piezo- vs. spätere Magnet-Injektoren',
        shortNote: 'Version prüfen',
        detail:
          'Die frühen Piezo-Injektoren (oft mit eigener Rücklauf-Rückführung) fielen häufiger aus und wurden teils im Rahmen von Kulanz/Umrüstung auf Magnet-Injektoren getauscht.',
        symptom: 'Wichtig beim Gebrauchtkauf: Prüfen, welche Generation verbaut ist und ob bereits umgerüstet wurde.',
        checkTip: 'Niemals Piezo- und Magnet-Injektoren mischen — Steuergerät, Leitungen und Halter müssen zueinander passen.',
      },
      {
        code: '02',
        title: 'Typische Zeichen im Alltag',
        shortNote: 'Nageln & Startprobleme',
        detail:
          'Defekte oder verschmutzte Injektoren zeigen sich durch hartes Nageln unter Last, unrunden Leerlauf, schlechtes Anspringen oder stark erhöhten Verbrauch.',
        symptom: 'Im Fehlerspeicher tauchen oft Fehler zu Aussetzern, Einspritzkorrektur oder Raildruck auf.',
        checkTip: 'Vor dem Tausch immer Mengenkorrektur (warm) UND eine echte Rücklaufmengen-Messung durchführen.',
      },
      {
        code: '03',
        title: 'Kupferdichtring & Verkokung („Black Death“)',
        shortNote: 'Pfeifen & Dieselgeruch',
        detail:
          'Wird der Kupferring unten im Schacht undicht, bläst heißes Abgas vorbei und backt rund um den Injektor eine steinharte, schwarze Kruste fest.',
        symptom: 'Zischendes „Tsch-Tsch“-Geräusch im Leerlauf und starker Abgasgeruch im Innenraum.',
        checkTip: 'Sofort beheben — je länger man wartet, desto fester sitzt der Injektor im Zylinderkopf!',
        accent: true,
      },
      {
        code: '04',
        title: 'Nach dem Wechsel: IMA-Code & Entlüften',
        shortNote: 'Unbedingt einlernen',
        detail:
          'Jeder neue oder überholte Injektor trägt einen individuellen Kalibrierungscode. Ohne korrekte Codierung im Motorsteuergerät läuft der Motor oft rau und nagelt.',
        symptom: 'Immer neue Dehnschraube, neuen Kupferring und gereinigten Dichtsitz verwenden — und sauber entlüften!',
        checkTip: 'Hochwertigen Kraftstofffilter nutzen und regelmäßig wechseln, um die feinen Düsen vor Spänen zu schützen.',
      },
    ],
    takeaway:
      'Erst Injektorgeneration prüfen, Kupferdichtringe bei Diesel-/Abgasgeruch sofort tauschen — und nach jedem Wechsel korrekt codieren und entlüften.',
  },
  {
    id: 'om651-intake-swirl',
    tabLabel: 'OM651 Ansaugbrücke & AGR',
    group: 'OM651 & 4-Zyl.',
    kind: 'search-routine',
    isNew: true,
    category: '4-Zylinder Diesel · Ansaugtrakt',
    engine: 'OM651',
    title: 'OM651-Ansaugbrücke aus Kunststoff: Risse, Lecks & Verkokung',
    intro:
      'Durch die Mischung aus AGR-Ruß und Ölnebel wächst die Kunststoff-Ansaugbrücke beim OM651 über die Jahre zu. Noch bekannter sind feine Haarrisse oder abgesprungene Schrauben — ein klassischer versteckter Ladedruckverlust.',
    disclaimer:
      'Praxis-Diagramm — Sichtprüfung und Druck-/Rauchtest liefern sofort Klarheit.',
    steps: [
      {
        code: '01',
        title: 'Ölnebel + AGR-Ruß = zähe Paste',
        shortNote: 'Langsame Verkokung',
        detail:
          'Abgasrückführung und Kurbelgehäuseentlüftung treffen in der Ansaugbrücke aufeinander. Mit den Jahren verengt eine schwarze, klebrige Schicht die Kanäle spürbar.',
        symptom: 'Zähes Ansprechverhalten, steigender Verbrauch und unruhiger Teillastlauf.',
        checkTip: 'Bei hoher Laufleistung Einlasskanäle, Drosselklappe und AGR-Steller gemeinsam begutachten.',
      },
      {
        code: '02',
        title: 'Typisches Problem: Risse & lose Bolzen',
        shortNote: 'Ladedruck pfeift ab',
        detail:
          'Die Kunststoffbrücke altert durch ständige Hitze- und Druckwechsel. Es entstehen feine Risse oder undichte Dichtungen — manchmal brechen sogar Halteschrauben ab.',
        symptom: 'Zischendes Geräusch beim Beschleunigen, Ölnebel seitlich am Block und Ladedruck-Unterschreitung.',
        checkTip: 'Oft schon an schwarzen, öligen Sprühspuren direkt neben der Ansaugbrücke mit der Taschenlampe zu erkennen.',
        accent: true,
      },
      {
        code: '03',
        title: 'Ladeluftschlauch & Dichtringe prüfen',
        shortNote: 'Einfachste Ursache',
        detail:
          'Gerissene Ladeluftschläuche zwischen Ladeluftkühler und Drosselklappe sind noch schneller getauscht als die Brücke selbst — zeigen aber exakt dasselbe Zischen und denselben Notlauf.',
        symptom: 'Plötzlicher Leistungsverlust mit zischendem Geräusch ab ~1.800 U/min.',
        checkTip: 'Ein kurzer Nebel-/Rauchtest am Ansaugsystem findet selbst winzigste Lecks in unter 5 Minuten.',
      },
      {
        code: '04',
        title: 'Folgefehler: DPF & Turbolader',
        shortNote: 'Nicht weiterfahren',
        detail:
          'Fährt man lange mit einem Ladedruckleck, überdreht der Turbolader um den fehlenden Druck auszugleichen — und durch Luftmangel rußt der DPF rasend schnell voll.',
        symptom: 'Zuerst kleiner Schlauch/Riss, später voller DPF oder angeschlagener Lader.',
        checkTip: 'Jedes deutliche Zischen unter Last sofort abdrücken und beheben.',
      },
    ],
    takeaway:
      'Zischt der OM651 beim Gasgeben oder wirkt schlapp? Mit einem kurzen Rauch- oder Drucktest entlarvst du Schlauch, Dichtung oder gerissene Ansaugbrücke sofort.',
  },
  {
    id: 'om651-oil-leak-check',
    tabLabel: 'OM651 Leck-Routine',
    group: 'OM651 & 4-Zyl.',
    kind: 'search-routine',
    isNew: true,
    category: '4-Zylinder Diesel · Diagnose',
    engine: 'OM651',
    title: 'OM651 Diagnose-Routine: Öl- & Kühlwasserverlust in 4 Schritten',
    intro:
      'Sieht man unterm OM651 einen nassen Fleck, hilft eine feste Reihenfolge. Von vorne und oben nach unten und hinten spart stundenlanges Suchen und unnötigen Teiletausch.',
    disclaimer:
      'Suchroutine — nach dem Reinigen immer kurz warmfahren und frische Spur verfolgen.',
    steps: [
      {
        code: '01',
        title: 'Kühlwasser-Check: Stutzen & Pumpe',
        shortNote: 'Vorne & seitlich',
        detail:
          'Zuerst prüfen, ob es überhaupt Öl oder doch Kühlwasser ist: Wasserpumpe vorne am Riemen sowie der bekannte Kunststoff-Kühlmittelstutzen seitlich/hinten.',
        symptom: 'Getrocknete weiße, rosa oder bläuliche Kristallkrusten am Block.',
        checkTip: 'Kühlsystem im kalten Zustand vorsichtig auf ~1,2–1,4 bar abdrücken — Lecks zeigen sich sofort.',
      },
      {
        code: '02',
        title: 'Ölfiltergehäuse & Wärmetauscher',
        shortNote: 'Linke Motorseite',
        detail:
          'Dichtet das Kunststoff-Ölfiltergehäuse nicht mehr sauber gegen den Block ab, läuft sowohl Öl als auch Kühlmittel außen an der Seite nach unten.',
        symptom: 'Nasser Schmutzfilm seitlich unterm Filtergehäuse — manchmal auch leichter Ölfilm im Kühlwasserbehälter.',
        checkTip: 'Ölfiltergehäuse inklusive Dichtungen und ggf. Wärmetauscher komplett auf Planheit prüfen.',
        accent: true,
      },
      {
        code: '03',
        title: 'Ladeluft, Ventildeckel & Injektoren',
        shortNote: 'Oben prüfen',
        detail:
          'Ölnebel rund um die Ladeluftschläuche, eine schwitzende Ventildeckeldichtung oder ein undichter Rücklauf/Injektor-Schacht laufen oft weit nach unten ab.',
        symptom: 'Verölter Unterboden, obwohl die Ölwanne selbst eigentlich trocken ist.',
        checkTip: 'Immer von der höchsten feuchten Stelle aus nach oben suchen — Öl fließt nur nach unten.',
      },
      {
        code: '04',
        title: 'Rückseite & Ölwanne / Kurbelwelle',
        shortNote: 'Erst ganz zuletzt',
        detail:
          'Erst wenn Schritte 01 bis 03 sicher trocken sind, rücken Ölwannendichtung oder der hintere Kurbelwellen-Simmerring in den Fokus.',
        symptom: 'Öltropfen genau mittig zwischen Motor und Getriebe bei komplett trockener Oberseite.',
        checkTip: 'Vor einem großen Ausbau immer erst reinigen, kurz fahren und frisch bestätigen.',
      },
    ],
    takeaway:
      'OM651 sauber eingrenzen: Erst Kühlwasserstutzen & Pumpe → Ölfiltergehäuse → Oberseite/Ladeluft → erst zuletzt Ölwanne & Simmerring.',
  },

  // ---------- SUCHROUTINEN: OM642, OM651 & DIESEL (6) ----------
  {
    id: 'sr-om642-limp',
    tabLabel: 'OM642 Notlauf-Routine',
    group: 'Suchroutinen',
    kind: 'search-routine',
    isNew: true,
    category: 'Suchroutine · Leistung / Notlauf',
    engine: 'OM642 / OM642LS',
    title: 'OM642 Suchroutine: Plötzlicher Notlauf / keine Leistung',
    intro:
      'Der V6 dreht plötzlich nicht mehr über 3.000 U/min oder hat kaum noch Schub? Mit dieser festen 4-Schritt-Routine findest du die Ursache systematisch — ohne blind teure Turbolader oder Steuergeräte zu tauschen.',
    disclaimer:
      'Fehlersuchroutine — vor jeder Reparatur alle Hinweise am Fahrzeug bestätigen.',
    steps: [
      {
        code: '01',
        title: 'Fehlerspeicher + Sensor-Abgleich (kalt)',
        shortNote: 'DDS · MAP · EGT',
        detail:
          'Kompletten Fehlerspeicher lesen (nicht löschen!) und vorab im Stand prüfen: DDS ≈ 0 hPa, Ladedruck ≈ Umgebungsdruck (±20 hPa) und alle Temperaturen plausibel.',
        symptom: 'Ein einziger ausreißender Sensor erklärt oft sofort den ganzen Notlauf.',
        checkTip: 'Notiere exakte Codes und Umgebungsbedingungen (Drehzahl, Last, Temperatur) vor dem Löschen.',
      },
      {
        code: '02',
        title: 'Ladeluftstrecke & rote Dichtung prüfen',
        shortNote: 'Druck- / Rauchtest',
        detail:
          'Rote Eingangsringdichtung vor dem Turbo, Ladeluftschläuche, Dichtringe am Ladeluftkühler und den Luftfilter kontrollieren — am besten mit Nebel-/Drucktest.',
        symptom: 'Zischen unter Last, Ölnebel außen am Schlauch oder stark verschmutzter Luftfilter.',
        checkTip: 'Gerade beim ML/GL reißen die Ladeluftschläuche oft unauffällig an der Unterseite.',
      },
      {
        code: '03',
        title: 'VTG-Gestänge & Ladedrucksteller',
        shortNote: 'Leichtgängigkeit testen',
        detail:
          'Koppelstange aushängen und den Verstellhebel am Turbolader von Hand bewegen: Er muss sich federleicht und ohne jedes Hakeln bis zu beiden Anschlägen führen lassen.',
        symptom: 'Nach Neustart kurz wieder Leistung, beim Überholen sofort wieder Notlauf.',
        checkTip: 'Klemmt die VTG-Mechanik durch Ruß, zerstört das sofort auch einen neuen Steller.',
        accent: true,
      },
      {
        code: '04',
        title: 'EKAS-Stellmotor, Gestänge & LMM',
        shortNote: 'Drallklappen prüfen',
        detail:
          'Schau unter den Turbo-Eingang auf den Einlasskanal-Stellmotor (verölt?) und prüfe, ob das Gestänge noch sauber eingehängt ist. Dazu LMM & AGR-Werte unter Last loggen.',
        symptom: 'Kombination aus Ölnebel von oben + EKAS-Fehlercode ist der OM642-Klassiker Nr. 1.',
        checkTip: 'Vor dem Stellmotor-Tausch immer zuerst die Ursache oben (Entlüftung + rote Dichtung) abdichten.',
      },
    ],
    takeaway:
      'OM642-Notlauf Schritt für Schritt: Live-Werte → Ladeluft/Dichtung → VTG-Mechanik/Steller → EKAS/LMM. In den allermeisten Fällen steckt der Fehler genau hier.',
  },
  {
    id: 'sr-om642-nostart',
    tabLabel: 'OM642 Start-Routine',
    group: 'Suchroutinen',
    kind: 'search-routine',
    isNew: true,
    category: 'Suchroutine · Springt nicht an',
    engine: 'OM642 / OM642LS',
    title: 'OM642 Suchroutine: Orgelt, springt aber nicht an',
    intro:
      'Ein Diesel braucht zum Starten genau drei Dinge: genug Anlasserdrehzahl, passenden Raildruck und saubere Sensoren/Wärme. Mit dieser Reihenfolge grenzt du einen Startfehler beim OM642 in Minuten ein.',
    disclaimer:
      'Fehlersuchroutine — an Hochdruckleitungen niemals bei laufendem Startversuch schrauben!',
    steps: [
      {
        code: '01',
        title: 'Batterie & Anlasserdrehzahl',
        shortNote: 'Min. >9,6 V beim Start',
        detail:
          'Spannung beim Orgeln prüfen: Bricht sie stark unter ~9,6 V ein oder dreht der Anlasser träge, erreicht die Hochdruckpumpe zu wenig Förderleistung und Steuergeräte streiken.',
        symptom: 'Besonders im Winter fällt eine altersschwache Batterie sofort bei den ersten Frostnächten auf.',
        checkTip: 'Sauberes Überbrücken testen — springt er damit sofort an, ist die Batterie/Masse zuerst dran.',
      },
      {
        code: '02',
        title: 'Start-Raildruck prüfen (>200–300 bar)',
        shortNote: 'Entscheidender Wert',
        detail:
          'Live-Wert beim Drehen des Anlassers ansehen: Steigt der Raildruck schnell über ca. 200–300 bar? Darunter sperrt das Steuergerät die Einspritzung komplett.',
        symptom: 'Bleibt er bei 0–120 bar: Luft nach Filterwechsel, defektes Regelventil oder interne Undichtigkeit.',
        checkTip: 'Bei fehlendem Druck zuerst Kraftstofffilter, Vorförderpumpe und Rücklaufleitungen prüfen.',
        accent: true,
      },
      {
        code: '03',
        title: 'Rücklaufmenge & Glühsystem',
        shortNote: 'Kalt vs. warm',
        detail:
          'Springt er warm schlecht an oder nur kalt? Kalt deutet stark auf Glühkerzen / Vorglühsteuergerät hin — warm eher auf einen Injektor mit hoher innerer Leckölmenge.',
        symptom: 'Schlechte Rücklaufwerte klauen genau beim Starten den nötigen Raildruck für alle anderen Zylinder.',
        checkTip: 'Vorglühlampe beim Einschalten beobachten — brennt sie nach dem Start weiter, sofort Fehlerspeicher prüfen.',
      },
      {
        code: '04',
        title: 'Kurbelwellen- & Nockenwellensensor',
        shortNote: 'Drehzahlsignal live',
        detail:
          'Zeigt der Tester beim Orgeln überhaupt eine stabile Motordrehzahl (~180–250 U/min)? Bleibt sie auf 0, erkennt das Steuergerät den Start schlicht nicht.',
        symptom: 'Typisch für sterbenden Kurbelwellensensor: geht warm plötzlich aus und startet erst nach Abkühlen wieder.',
        checkTip: 'Stecker, Kabel und Synchronisation zwischen Kurbel- und Nockenwelle prüfen.',
      },
    ],
    takeaway:
      'OM642 orgelt nur? 1. Spannung/Anlasser → 2. Raildruck >200–300 bar → 3. Glühsystem/Rücklauf → 4. Drehzahlsignal.',
  },
  {
    id: 'sr-om651-limp',
    tabLabel: 'OM651 Notlauf-Routine',
    group: 'Suchroutinen',
    kind: 'search-routine',
    isNew: true,
    category: 'Suchroutine · Leistung / Notlauf',
    engine: 'OM651 (200 / 220 / 250 CDI)',
    title: 'OM651 Suchroutine: Leistungsverlust & Notlauf systematisch finden',
    intro:
      'Ob plötzlich fehlender Durchzug oder immer wiederkehrender Notlauf auf der Autobahn — beim OM651 sind vier klare Prüfpunkte für die große Mehrheit aller Fälle verantwortlich.',
    disclaimer:
      'Fehlersuchroutine — vor einem Teilekauf immer erst Unterdruck und Dichtheit prüfen.',
    steps: [
      {
        code: '01',
        title: 'Unterdruckschläuche & Druckwandler',
        shortNote: 'Häufigste Ursache',
        detail:
          'Alle dünnen Unterdruckleitungen (Marderbiss, Hitzerisse, abgerutschte Bögen) sowie die elektrischen Druckwandler für Biturbo/Bypass prüfen.',
        symptom: 'Gerade beim OM651 reicht ein winziges Vakuum-Leck, um sofort die gesamte Laderregelung zu stören.',
        checkTip: 'Mit Hand-Vakuumpumpe schnell prüfen, ob das System den Unterdruck sauber hält.',
        accent: true,
      },
      {
        code: '02',
        title: 'Ladeluftschlauch & Kunststoff-Brücke',
        shortNote: 'Druck- / Rauchtest',
        detail:
          'Alle Schläuche, Dichtringe und die bekannte Kunststoff-Ansaugbrücke auf Risse, lose Schrauben oder Ölnebelspuren absuchen.',
        symptom: 'Deutliches Pfeifen/Zischen beim Beschleunigen oder schwarzer Ruß.',
        checkTip: 'Nicht nur oben schauen — Risse sitzen oft versteckt an der Unterseite oder den Flanschen.',
      },
      {
        code: '03',
        title: 'DDS-Sensor, DPF & Thermostat',
        shortNote: 'Abgaswerte abgleichen',
        detail:
          'Differenzdrucksensor bei Motor AUS (nahe 0 hPa) und echte Kühlwassertemperatur unter Last (ca. 85–92 °C) prüfen.',
        symptom: 'Klemmt das Thermostat offen (~60 °C), füllt sich der DPF heimlich voll und löst Notlauf aus.',
        checkTip: 'Druckschläuche zum DDS gleich mit auf Risse oder Kondenswasser prüfen.',
      },
      {
        code: '04',
        title: 'Biturbo-Bypassklappe & Injektoren',
        shortNote: 'Mechanik testen',
        detail:
          'Läuft die Bypassklappe zwischen kleinem und großem Lader leichtgängig über den gesamten Weg? Falls Ladedruck stimmt: Injektorwerte und Kraftstofffilter prüfen.',
        symptom: 'Leistungsloch genau im Übergangsbereich zwischen 1.800 und 2.600 U/min.',
        checkTip: 'Erst nach bestandenem Unterdruck- und Lecktest weiter in Richtung Turbolader gehen.',
      },
    ],
    takeaway:
      'OM651 im Notlauf: Erst Unterdruck → Ladeluft/Ansaugbrücke → DDS/Thermostat → dann erst Bypassklappe & Lader.',
  },
  {
    id: 'sr-om651-rattle',
    tabLabel: 'OM651 Rassel-Routine',
    group: 'Suchroutinen',
    kind: 'search-routine',
    isNew: true,
    category: 'Suchroutine · Geräusche',
    engine: 'OM651',
    title: 'OM651 Suchroutine: Rasseln beim Kaltstart richtig einordnen',
    intro:
      'Nicht jedes Klappern am OM651 ist sofort die Steuerkette — aber genau dort muss man zuerst genau hinhören! Dauer, Tonlage und Position verraten erstaunlich zuverlässig, wo das Geräusch herkommt.',
    disclaimer:
      'Hör- und Prüfanleitung — bei Verdacht auf Steuerkette den Motor sicherheitshalber vor der Weiterfahrt prüfen lassen.',
    steps: [
      {
        code: '01',
        title: 'Erster Check: Wie lange rasselt es?',
        shortNote: '2 Sek. vs. dauerhaft',
        detail:
          'Metallisches Rasseln für 1–3 Sekunden direkt beim Start und danach Ruhe weist typisch auf einen leer gelaufenen Kettenspanner hin. Bleibt es dauerhaft: Risiko akut!',
        symptom: 'Tritt besonders nach langer Standzeit über Nacht oder mit dünnem, stark gealtertem Öl auf.',
        checkTip: 'Geräusch beim Kaltstart kurz per Smartphone an der Motorrückseite (Spritzwand) aufnehmen.',
        accent: true,
      },
      {
        code: '02',
        title: 'Steuerkette hinten & Ölstand',
        shortNote: 'Spritzwand hören',
        detail:
          'Ölstand und letztes Wechseldatum prüfen — kommt das metallische Rasseln klar hinten Richtung Getriebe, stehen Kettenspanner, Schienen und Kette ganz oben auf der Liste.',
        symptom: 'Im schlimmsten Fall zusätzlich Einträge zur Nockenwellen-/Kurbelwellen-Korrelation.',
        checkTip: 'Mit Stethoskop oder langem Schraubendreher vorsichtig (weg von rotierenden Teilen!) grob abhören.',
      },
      {
        code: '03',
        title: 'Riementrieb, Freilauf & Wasserpumpe',
        shortNote: 'Vorne ausschließen',
        detail:
          'Kommt das Klappern, Zwitschern oder Schlagen klar von VORNE am Motor, sind häufig Generator-Freilauf, Spannrolle, Umlenkrolle oder Wasserpumpe schuld.',
        symptom: 'Ändert sich das Geräusch beim Einschalten von Klima/Heckscheibenheizung oder beim Lenken?',
        checkTip: 'Kurzer Probelauf ohne Keilrippenriemen (nur wenige Sekunden, kalt!) schließt den gesamten Riementrieb sofort aus.',
      },
      {
        code: '04',
        title: 'Zweimassenschwungrad & Injektoren',
        shortNote: 'Kupplung / Gas testen',
        detail:
          'Dumpfes Klackern unten zwischen Motor und Getriebe, das sich beim Treten der Kupplung (Schalter) verändert, spricht fürs ZMS — helles Nageln unter Last eher für Injektoren.',
        symptom: 'Vorsicht: Verwechslungen mit der Steuerkette kommen häufig vor — erst Position sauber eingrenzen!',
        checkTip: 'Jedes Geräusch nach Ort (vorne/hinten), Zeitpunkt (kalt/warm) und Lastzustand einordnen.',
      },
    ],
    takeaway:
      'Dauer stoppen & Richtung hören: Hinten + Kaltstart = Kette/Spanner. Vorne + Verbraucher = Riementrieb. Kupplung ändert es = ZMS.',
  },
  {
    id: 'sr-diesel-smoke',
    tabLabel: 'Diesel-Rauch deuten',
    group: 'Suchroutinen',
    kind: 'search-routine',
    isNew: true,
    category: 'Suchroutine · Abgasbild',
    engine: 'OM642 / OM651 / CDI',
    title: 'Diesel-Suchroutine: Schwarzer, weißer oder blauer Rauch',
    intro:
      'Die Farbe des Rauchs aus dem Auspuff ist eine der ältesten und ehrlichsten Schnell-Diagnosen beim Diesel — vorausgesetzt, man unterscheidet echten Rauch sauber von normalem Wasserdampf im Winter.',
    disclaimer:
      'Orientierungshilfe für die erste Eingrenzung — bei starkem Rauch oder Leistungsverlust zeitnah prüfen lassen.',
    steps: [
      {
        code: '01',
        title: 'Schwarzer Rauch = Luftmangel / zu viel Diesel',
        shortNote: 'Unverbrannter Ruß',
        detail:
          'Schwarze Wolken unter Last bedeuten fast immer: Zu wenig Luft oder zu viel Kraftstoff. Klassiker sind ein Ladeluftleck, klemmendes AGR-Ventil, dichter Luftfilter oder tropfender Injektor.',
        symptom: 'Oft zusammen mit Zischen, höherem Verbrauch oder trägem Ladedruckaufbau.',
        checkTip: 'Zuerst Luftfilter, Ladeluftschläuche und LMM-/AGR-Soll-Ist-Werte prüfen.',
      },
      {
        code: '02',
        title: 'Weißer Rauch = Dampf, Glühkerzen oder Wasser',
        shortNote: 'Geruch entscheidet',
        detail:
          'Kurzer weißer Dampf morgens bei Kälte ist normal. Beißender Dieselgeruch beim Kaltstart deutet auf Glühkerzen/Einspritzung hin — dauerhaft dichter, süßlich riechender Nebel auf Kühlwasser!',
        symptom: 'Sinkt gleichzeitig der Kühlmittelstand im Ausgleichsbehälter? Sofort abstellen und abdrücken lassen!',
        checkTip: 'AGR-Kühler (innen undicht!) vor der Kopfdichtung immer als Erstes mit ausschließen.',
        accent: true,
      },
      {
        code: '03',
        title: 'Blauer Rauch = verbranntes Motoröl',
        shortNote: 'Ölverbrauch prüfen',
        detail:
          'Bläulich-grauer Rauch mit typischem Ölgeruch entsteht, wenn Motoröl mitverbrannt wird: verschlissener Turbolader, defekte Kurbelgehäuseentlüftung, Ventilschaftdichtungen oder Kolbenringe.',
        symptom: 'Sichtbarer Ölverbrauch und stark verölter Ladeluftkühler oder Auspuff.',
        checkTip: 'Bei OM642 zuerst Kurbelgehäuseentlüftung und Wellenspiel am Turbolader kontrollieren.',
      },
      {
        code: '04',
        title: 'Wichtiger Hinweis bei DPF-Fahrzeugen',
        shortNote: 'Filter verdeckt viel',
        detail:
          'Ein intakter Partikelfilter hält selbst stärkeren Ruß lange zurück — deshalb zeigt sich Rauch manchmal erst spät oder genau dann, wenn der Filter selbst gerissen/geschädigt ist.',
        symptom: 'Stark verrußte Endrohre bei eigentlich aktivem DPF sprechen für ein Problem im Filter selbst.',
        checkTip: 'Rauchbild immer zusammen mit Ölstand, Kühlwasserstand und Live-Daten bewerten.',
      },
    ],
    takeaway:
      'Schwarz = Luft/AGR/Injektor · Weiß = Kälte/Glühkerzen oder Kühlwasser · Blau = Motoröl. Immer erst Flüssigkeitsstände mitprüfen!',
  },
  {
    id: 'sr-coolant-loss',
    tabLabel: 'Wasserverlust ohne Pfütze',
    group: 'Suchroutinen',
    kind: 'search-routine',
    isNew: true,
    category: 'Suchroutine · Kühlmittel',
    engine: 'OM642 / OM651 / Benziner',
    title: 'Suchroutine: Kühlwasser fehlt — aber keine Pfütze unterm Auto?',
    intro:
      'Wenn du immer wieder Kühlmittel nachfüllen musst, der Boden aber knochentrocken bleibt, verdampft oder verschwindet es meist im Motor selbst — oder genau dann, wenn Druck drauf ist. Diese 4 Schritte finden es sicher.',
    disclaimer:
      'Achtung Verbrennungsgefahr! Ausgleichsbehälter niemals bei heißem Motor öffnen — immer komplett abkühlen lassen.',
    steps: [
      {
        code: '01',
        title: 'Behälterdeckel & Verdampfen am Block',
        shortNote: 'Oft übersehen',
        detail:
          'Ein müder Ausgleichsbehälter-Deckel hält den Systemdruck nicht mehr und lässt Wasser als Dampf entweichen. Ebenso verdampft Kühlmittel an heißen Stellen (Stutzen, Schlauch), bevor es tropft.',
        symptom: 'Getrocknete weiße/rosa Krusten an Schlauchschellen, Deckel oder rund um das Thermostat.',
        checkTip: 'Kaltes System mit Tester abdrücken (ca. 1,2–1,4 bar) — so zeigt sich selbst ein winziges Leck sofort.',
      },
      {
        code: '02',
        title: 'AGR-Kühler (innen undicht)',
        shortNote: 'Klassiker beim Diesel',
        detail:
          'Reißt der innere Wärmetauscher des AGR-Kühlers, drückt Kühlwasser direkt in den Abgastrakt und verschwindet spurlos über den Auspuff — völlig ohne Pfütze und ohne Öl im Wasser!',
        symptom: 'Regelmäßiger leichter Wasserverlust, gelegentlicher weißer Dampf, außen aber alles staubtrocken.',
        checkTip: 'Den AGR-Kühler unbedingt prüfen, BEVOR man an eine teure Zylinderkopfdichtung denkt.',
        accent: true,
      },
      {
        code: '03',
        title: 'Öl-Wasser-Wärmetauscher / Heizungskühler',
        shortNote: 'Innenraum & Öl checken',
        detail:
          'Prüfe den Öldeckel/Peilstab auf helle Wasser-Emulsion (bei viel Kurzstrecke leicht normal!) sowie den Innenraum-Fußraum auf süßlichen Geruch oder dauernd beschlagene Scheiben.',
        symptom: 'Schmieriger Film im Kühlmittel-Ausgleichsbehälter deutet auf Undichtigkeit zwischen Öl- und Wasserkreislauf.',
        checkTip: 'Bei OM642 und OM651 immer Ölfiltergehäuse bzw. Ölkühler sauber mit in Betracht ziehen.',
      },
      {
        code: '04',
        title: 'CO₂-Test auf Zylinderkopfdichtung',
        shortNote: 'Letzte Gewissheit',
        detail:
          'Mit einem einfachen CO₂-Indikator-Test über dem offenen Ausgleichsbehälter (nur nach Werkstatt-/Sicherheitsregel) lässt sich Abgas im Kühlwasser zuverlässig nachweisen.',
        symptom: 'Extrem harte Kühlerschläuche kurz nach dem Kaltstart oder Blubbern im Behälter.',
        checkTip: 'Erst wenn Punkte 01–03 sicher ausgeschlossen sind, steht der große Eingriff am Zylinderkopf an.',
      },
    ],
    takeaway:
      'Wasser weg ohne Pfütze: 1. Deckel/Abdrücken → 2. AGR-Kühler → 3. Öl-Wärmetauscher & Heizung → erst ganz zuletzt Kopfdichtung (per CO₂-Test).',
  },

  // ---------- BENZINER & ZÜNDUNG (5) ----------
  {
    id: 'spark-plug-faces',
    tabLabel: 'Zündkerzen-Bilder',
    group: 'Benziner & Zündung',
    kind: 'cutaway',
    isNew: true,
    category: 'Benziner · Verbrennung lesen',
    engine: 'Alle Benzinmotoren',
    title: 'Zündkerzen-Bilder richtig lesen: Rehbraun, verrußt, verölt oder überhitzt',
    intro:
      'Eine ausgebaute Zündkerze ist das ehrlichste Protokoll deines Brennraums. An Farbe und Belag von Isolatorfuß und Elektrode erkennst du in Sekunden, ob der Motor gesund läuft, zu fett verbrennt, Öl zieht oder gefährlich überhitzt.',
    image: '/src/assets/images/diag_spark_plug_faces_1798340668772.jpg',
    imageAlt:
      'Vier nebeneinander aufgeschnittene Zündkerzenspitzen im Vergleich: normal rehbraun-grau, trocken schwarz verrußt, feucht glänzend verölt und weiß überhitzt mit angeschmolzenem Isolator',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Normal: rehbraun / hellgrau',
        x: 15,
        y: 36,
        role: 'Sauberer, trockener Isolatorfuß in hellem Grau bis Rehbraun mit scharfkantigen Elektroden: Gemisch, Wärmewert und Zündzeitpunkt passen perfekt.',
        symptom: 'Kein Fehler — genau so soll jede Zündkerze über das empfohlene Wechselintervall aussehen.',
        checkTip: 'Immer alle Kerzen nebeneinander aufreihen und zylinderweise vergleichen (z. B. 1 bis 6).',
      },
      {
        number: '2',
        label: 'Verrußt: trocken, samtschwarz',
        x: 38,
        y: 36,
        role: 'Trockener, matter Rußbelag zeigt eine unvollständige Verbrennung oder ein dauerhaft zu fettes Luft-Kraftstoff-Gemisch.',
        symptom: 'Auslöser sind oft viel Kurzstrecke, zugesetzter Luftfilter, schwache Zündspule, hängender Injektor oder defekte Lambdasonde.',
        checkTip: 'Nur ein Zylinder schwarz? Zuerst Zündspule & Injektor dort prüfen — alle schwarz? Gemisch/Luft/Kurzstrecke checken.',
      },
      {
        number: '3',
        label: 'Verölt: feucht, dunkel glänzend',
        x: 62,
        y: 36,
        role: 'Ölig-glänzende Kruste oder feuchtes Gewinde bedeutet, dass Motoröl in den Brennraum gelangt und dort nicht sauber verbrannt wird.',
        symptom: 'Zündaussetzer, bläulicher Auspuffrauch beim Gasgeben/Schiebebetrieb und messbarer Ölverbrauch.',
        checkTip: 'Ventildeckeldichtung (Öl im Kerzenschacht!), Kurbelgehäuseentlüftung, Ventilschaftdichtungen und Kolbenringe prüfen.',
      },
      {
        number: '4',
        label: 'Überhitzt: weiß, blasig / geschmolzen',
        x: 85,
        y: 36,
        role: 'Kreideweißer, poriger Isolator und stark abgebrannte Elektroden sind ein ernstes Warnsignal für zu hohe Brennraumtemperatur.',
        symptom: 'Gefahr von Glühzündungen, Klopfen und im Extremfall einem Loch im Kolben — besonders unter Volllast!',
        checkTip: 'Falschluft, zu mageres Gemisch, falschen Wärmewert der Kerze oder zu frühen Zündzeitpunkt sofort abklären.',
      },
    ],
    takeaway:
      'Kerzen beim Wechsel niemals blind wegwerfen: Nummeriere sie nach Zylinder — das Kerzenbild verrät dir den Zustand des Motors kostenlos.',
  },
  {
    id: 'm272-m273-basics',
    tabLabel: 'M272 / M273 V6 & V8',
    group: 'Benziner & Zündung',
    kind: 'cutaway',
    isNew: true,
    category: 'V6 & V8 Sauger · Mercedes-Klassiker',
    engine: 'Mercedes M272 (V6) / M273 (V8)',
    title: 'M272 & M273 einfach erklärt: Was diese V6-/V8-Klassiker wirklich ausmacht',
    intro:
      'Die frei saugenden M272 (V6, z. B. 280/300/350) und M273 (V8, 500/550) zählen zu den laufruhigsten Mercedes-Benzinern ihrer Zeit — haben aber vier bekannte Schwachstellen, die man vor dem Kauf oder bei Motorkontrollleuchte kennen sollte.',
    image: '/src/assets/images/diag_m272_v6_cutaway_1798340668261.jpg',
    imageAlt:
      'Schematische 3D-Schnittgrafik eines V6-Saugbenziners mit offenem vorderen Kettentrieb, rotem Ausgleichswellen-Kettenrad, Saugrohr-Verstellgestänge, Nockenwellenmagnet und Ölabscheider',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Kettenrad Ausgleichswelle (frühe Bj.)',
        x: 42,
        y: 54,
        role: 'Das zentrale Zahnrad treibt beim M272 die Ausgleichswelle an (beim M273 das Umlenkrad). Frühe Baujahre (ca. 2004–2006/07) litten unter zu weichem Material.',
        symptom: 'Spitze, abgefressene Zähne verursachen Korrelationsfehler zwischen Kurbel- und Nockenwelle (z. B. P0016 / P0017).',
        checkTip: 'Beim Gebrauchtkauf unbedingt die Motornummer prüfen — ab der geänderten Serie ist das Problem behoben.',
      },
      {
        number: '2',
        label: 'Saugrohr & Drallklappen-Hebel',
        x: 45,
        y: 22,
        role: 'Verstellbare Klappen in der Ansaugbrücke schalten je nach Drehzahl zwischen langem (Drehmoment) und kurzem (Leistung) Ansaugweg um.',
        symptom: 'Der Kunststoff-Umlenkhebel bricht mit dem Alter — Leistungseinbruch, unrunder Lauf und Motorkontrollleuchte (P2004–P2006).',
        checkTip: 'Oft gibt es stabile Aluminium-Reparatursätze statt einer komplett neuen teuren Ansaugbrücke.',
      },
      {
        number: '3',
        label: 'Nockenwellen-Magneten (Verstellung)',
        x: 55,
        y: 35,
        role: 'Steuern den Öldruck für die variable Nockenwellenverstellung auf Ein- und Auslassseite für sauberen Durchzug und niedrigen Verbrauch.',
        symptom: 'Ruckeln, träges Ansprechen oder Fehlercodes zur Nockenwellenverstellung — manchmal schwitzen die Magneten Öl in den Stecker.',
        checkTip: 'Stecker abziehen und auf Öl prüfen; bei M272/M273 immer frühzeitig mit den Stopp-/Dichtsätzen sichern.',
      },
      {
        number: '4',
        label: 'Ölabscheider / Entlüftung hinten',
        x: 79,
        y: 24,
        role: 'Trennt Öldampf aus dem Kurbelgehäuse ab und führt ihn sauber zurück. Die integrierte Membran härtet durch Hitzewechsel aus.',
        symptom: 'Zischendes Falschluft-Geräusch, hoher Ölverbrauch, Ölaustritt an den hinteren Kunststoff-Blindstopfen und Magerlauf-Fehler.',
        checkTip: 'Die runden Verschlussdeckel hinten am Zylinderkopf gleich zusammen mit der Kurbelgehäuseentlüftung mitmachen.',
      },
    ],
    takeaway:
      'Gepflegte M272/M273 laufen wunderbar langlebig — entscheidend sind Motornummer (Kettenrad), Saugrohrhebel, Magneten und ein dichter Ölabscheider.',
  },
  {
    id: 'm271-kompressor-turbo',
    tabLabel: 'M271 Kompressor & Turbo',
    group: 'Benziner & Zündung',
    kind: 'engine-guide',
    isNew: true,
    category: '4-Zylinder Benziner · Klassiker',
    engine: 'Mercedes M271 (KE / EVO / CGI)',
    title: 'Mercedes M271 erklärt: Kompressor, Turbo und die 4 wichtigsten Schwachstellen',
    intro:
      'Der M271 steckt millionenfach in C-, E- und CLK-Klasse (z. B. 180 / 200 / 250 Kompressor bzw. CGI). Die Grundmechanik ist sehr robust — wer diese vier typischen Punkte rechtzeitig kennt, fährt ihn günstig und sicher über hohe Laufleistungen.',
    disclaimer:
      'Modellabhängiger Praxisüberblick — genaue Motorkennung (KE mit Kompressor vs. EVO/CGI mit Turbo) immer beachten.',
    steps: [
      {
        code: '01',
        title: 'Einreihige Steuerkette & Nockenwellenräder',
        shortNote: 'Größtes Risiko',
        detail:
          'Sowohl der Kompressor-M271 als auch der spätere EVO/CGI-Turbo nutzen eine schmale einreihige Steuerkette. Besonders durch lange Ölintervalle längt sie sich und schädigt die weichen Nockenwellenversteller-Zahnräder.',
        symptom: 'Rasseln beim Kaltstart (1–3 Sek.), Fehlercodes zur Steuerzeit oder Motorkontrollleuchte.',
        checkTip: 'Bei jeder Inspektion Kaltstart genau anhören und ab ~120.000 km Kettenlängung & Zahnräder vorsorglich prüfen lassen.',
        accent: true,
      },
      {
        code: '02',
        title: 'Öl im Kabelbaum (Ölstoppkabel!)',
        shortNote: 'Günstige Vorsorge',
        detail:
          'Undichte Nockenwellen-Verstellmagneten drücken Öl per Kapillarwirkung durch das Kabel bis in den Motorkabelbaum und im schlimmsten Fall in die Lambdasonde und das Motorsteuergerät.',
        symptom: 'Ölfeuchte Stecker vorne am Motor, später teure Lambdasonden- oder Steuergeräte-Fehler.',
        checkTip: 'Original-Ölstoppkabel (Adapterstücke) zwischen Magnet und Kabelbaum nachrüsten — schützt tausende Euro Technik.',
      },
      {
        code: '03',
        title: 'Kurbelgehäuseentlüftung (Schlauch)',
        shortNote: 'Unterm Luftfilter',
        detail:
          'Der kleine Gummi-Entlüftungsschlauch unterhalb des Kompressors/Luftfilterkastens wird durch Ölnebel und Hitze weich, porös und reißt auf.',
        symptom: 'Unrunder Leerlauf, Falschluft, Magerlauf-Fehlercode (z. B. P0171) und leichter Ölgeruch.',
        checkTip: 'Bei Wartungen gezielt prüfen — oft ist der Schlauch selbst spottbillig, nur schlecht sichtbar verbaut.',
      },
      {
        code: '04',
        title: 'Kompressor-Öl & Zündkerzen',
        shortNote: 'Pflege macht ihn stark',
        detail:
          'Bei den Kompressor-Modellen altert auch das separate Kompressoröl über die Jahre (kein echtes „Lifetime“). Dazu mag der M271 frische Zündkerzen und regelmäßige Ölwechsel alle 10–15 tkm.',
        symptom: 'Spürbares Singen/Heulen am Kompressor oder leichtes Ruckeln beim Beschleunigen.',
        checkTip: 'Kurze Wechselintervalle sind beim M271 die beste Lebensversicherung für Kette, Versteller und Lader.',
      },
    ],
    takeaway:
      'M271 merken: Kette & Räder im Blick behalten, Ölstoppkabel verbauen, Entlüftungsschlauch prüfen und das Öl nicht 25.000 km fahren.',
  },
  {
    id: 'm274-m276-direct',
    tabLabel: 'M274 / M276 Direkteinspr.',
    group: 'Benziner & Zündung',
    kind: 'engine-guide',
    isNew: true,
    category: 'Moderne Benziner · Direkteinspritzung',
    engine: 'Mercedes M274 (4-Zyl.) / M276 (V6)',
    title: 'Moderne Direkteinspritzer (M274 & M276): Stärken & typische Baustellen',
    intro:
      'Mit M274 (4-Zyl. Turbo) und M276 (V6 Sauger & Biturbo) zog die Benzin-Direkteinspritzung bei Mercedes großflächig ein: viel Drehmoment, niedriger Verbrauch — aber auch spezielle Anforderungen an Öl, Spanner, Ventile und Zündanlage.',
    disclaimer:
      'Praxisübersicht ohne Gewähr — je nach Baujahr und Softwarestand unterscheiden sich einzelne Komponenten.',
    steps: [
      {
        code: '01',
        title: 'Kettenspanner & Rückschlagventil (Kaltstart)',
        shortNote: 'Typisch bei M276',
        detail:
          'Gerade frühe M276-Motoren können beim Kaltstart kurz rasseln, weil Öl aus dem Kettenspanner zurückläuft. Nachgerüstete Rückschlagventile und verbesserte Spanner beheben die Ursache zuverlässig.',
        symptom: 'Kurzes metallisches Rasseln (1–2 Sekunden) morgens direkt nach dem Anlassen.',
        checkTip: 'Kaltstart-Rasseln niemals ignorieren — früh behoben bleibt der gesamte Steuertrieb sauber erhalten.',
        accent: true,
      },
      {
        code: '02',
        title: 'Einlassventil-Verkokung (Direkteinspritzer)',
        shortNote: 'Kein Benzin auf Ventilen',
        detail:
          'Weil der Kraftstoff direkt in den Brennraum gespritzt wird, spült er die Einlassventile nicht mehr sauber. Öldämpfe aus der Entlüftung brennen dort mit der Zeit fest.',
        symptom: 'Schlechterer Kaltstart, leichtes Ruckeln und spürbarer Leistungsverlust über höhere Laufleistungen.',
        checkTip: 'Hochwertiger Kraftstoff, gutes Öl und gelegentliches Freibahren halten die Ablagerungen deutlich geringer.',
      },
      {
        code: '03',
        title: 'Zündspulen, Kerzen & Hochdruckpumpe',
        shortNote: 'Fein abgestimmte Zündung',
        detail:
          'Direkteinspritzer arbeiten mit sehr hohen Drücken und zünden extrem präzise. Gealterte Zündkerzen überlasten die Zündspulen deutlich schneller — genau wie schlechte Kurzstrecken-Schmierung.',
        symptom: 'Zündaussetzer unter Last, Ruckeln beim Überholen oder verzögerter Warmstart.',
        checkTip: 'Kerzenintervalle konsequent einhalten und nicht bis zum ersten Aussetzer hinauszögern.',
      },
      {
        code: '04',
        title: 'Ölqualität & Kurzstrecke (LSPI-Schutz)',
        shortNote: 'Besonders beim M274',
        detail:
          'Kleine aufgeladene Direkteinspritzer (z. B. M274) mögen weder überlange Ölintervalle noch frühes Vollgas im kalten Zustand. Sauberes freigegebenes Öl beugt Vorentzündungen (LSPI) und Kolbenschäden vor.',
        symptom: 'Ölverdünnung durch Kraftstoff bei dauerhafter Kurzstrecke (Öl riecht nach Benzin).',
        checkTip: 'Ölwechsel lieber jährlich / alle 10–15 tkm machen statt maximale Flex-Intervalle auszureizen.',
      },
    ],
    takeaway:
      'Direkteinspritzer danken dir frisches Markenöl, kurze Wechselintervalle, pünktliche Zündkerzen und aufmerksames Zuhören beim Kaltstart.',
  },
  {
    id: 'petrol-misfire-check',
    tabLabel: 'Zündaussetzer-Check',
    group: 'Benziner & Zündung',
    kind: 'search-routine',
    isNew: true,
    category: 'Suchroutine · Benziner ruckelt',
    engine: 'Alle Benzinmotoren (P0300–P030x)',
    title: 'Benziner-Suchroutine: Zündaussetzer & Ruckeln richtig eingrenzen',
    intro:
      'Motorkontrollleuchte blinkt, der Benziner läuft auf drei oder fünf Zylindern und schüttelt sich? Mit dieser einfachen Ausschluss-Routine findest du meist in unter 15 Minuten heraus, ob es Kerze, Spule, Falschluft oder Einspritzung ist.',
    disclaimer:
      'Bei blinkender Motorkontrollleuchte sofort vom Gas gehen — unverbrannter Kraftstoff überhitzt sonst den Katalysator!',
    steps: [
      {
        code: '01',
        title: 'Zylinder auslesen & Kerze ansehen',
        shortNote: 'P0301–P0308 nutzen',
        detail:
          'Steht ein fester Zylinder im Fehlerspeicher (z. B. P0303 = Zylinder 3)? Dort beginnen! Ist es P0300 (zufällig auf mehreren), zuerst an Falschluft, Kraftstoffdruck oder Zündspannung denken.',
        symptom: 'Blinkende MKL zeigt akute Verbrennungsaussetzer — Weiterfahrt schädigt den Kat.',
        checkTip: 'Kerzenbild des betroffenen Zylinders sofort mit dem gesunden Nachbarzylinder vergleichen.',
      },
      {
        code: '02',
        title: 'Der Quertausch-Trick (Spule & Kerze)',
        shortNote: '0 Euro Diagnose',
        detail:
          'Tausche nur die Zündspule von Zylinder X auf einen gesunden Nachbarzylinder, lösche den Fehler und fahre kurz. Wandert der Fehler mit? Spule sicher defekt! Bleibt er? Kerze genauso quertauschen.',
        symptom: 'Spart sofort unnötige Teilekäufe — in der Praxis der zuverlässigste Benziner-Check überhaupt.',
        checkTip: 'Niemals Spule und Kerze gleichzeitig tauschen, sonst weißt du nicht, wer wirklich schuld war.',
        accent: true,
      },
      {
        code: '03',
        title: 'Falschluft & Kurbelgehäuseentlüftung',
        shortNote: 'Nach dem LMM prüfen',
        detail:
          'Alle Schläuche, Dichtungen und Membranen hinter dem Luftmassenmesser auf Risse und Zischen prüfen. Schon ein kleiner Riss lässt ungemessene Luft einströmen und bringt den Leerlauf durcheinander.',
        symptom: 'Ruckeln vor allem im Stand/Leerlauf; bei höherer Drehzahl wirkt es oft deutlich ruhiger.',
        checkTip: 'Live-Werte „Kurzzeit-Trim / STFT“ ansehen: stark im Plus (+15 bis +25 %) schreit nach Falschluft.',
      },
      {
        code: '04',
        title: 'Einspritzventil & Kompression prüfen',
        shortNote: 'Wenn Zündung ok ist',
        detail:
          'Wandert der Fehler weder mit Spule noch mit Kerze und es gibt keine Falschluft, folgen Injektor/Einspritzventil (ebenfalls prüfbar) sowie ein einfacher Kompressionstest des Zylinders.',
        symptom: 'Dauerhaft ein fehlender Zylinder bei warmer und kalter Maschine trotz guter Zündung.',
        checkTip: 'Ein Kompressionstest dauert Minuten und schließt mechanische Schäden (Ventil, Ring) sicher aus.',
      },
    ],
    takeaway:
      'Erst auslesen → einzeln quertauschen (Spule dann Kerze) → Falschluft ausschließen → erst dann Injektor & Kompression.',
  },

  // ---------- RIEMEN & KETTE (5) ----------
  {
    id: 'serpentine-belt',
    tabLabel: 'Keilrippenriemen',
    group: 'Riemen & Kette',
    kind: 'cutaway',
    isNew: true,
    category: 'Nebentrieb · Grundwissen',
    engine: 'Fast alle Pkw (Benzin & Diesel)',
    title: 'Keilrippenriemen einfach erklärt: Was er antreibt — und wann er reißt',
    intro:
      'Der Keilrippenriemen (auch Rippen- oder Poly-V-Riemen) ist das Arbeitstier vorne am Motor: Ein einziges Gummiband verbindet die Kurbelwelle mit deinen wichtigsten Nebenaggregaten. Reißt er, bleibt die Fahrt meist sofort stehen.',
    image: '/src/assets/images/diag_serpentine_belt_1798340670430.jpg',
    imageAlt:
      'Frontansicht eines kompletten Keilrippenriementriebs mit Kurbelwellen-Riemenscheibe, Lichtmaschine, Klimakompressor, Wasserpumpe sowie Spanner und Umlenkrolle mit roter Riemenkante',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Kurbelwellen-Riemenscheibe',
        x: 50,
        y: 74,
        role: 'Der „Antrieb“ des ganzen Riemens: Die große Riemenscheibe unten besitzt meist einen integrierten Gummidämpfer gegen Motorvibrationen.',
        symptom: 'Reißt der Gummikern im Schwingungsdämpfer, läuft die Scheibe schief, klappert oder wirft den Riemen ab.',
        checkTip: 'Bei jedem Riemenwechsel mit Kreide prüfen, ob die äußere und innere Ringhälfte noch fest zueinander stehen.',
      },
      {
        number: '2',
        label: 'Lichtmaschine (Generator)',
        x: 70,
        y: 29,
        role: 'Wandelt die Motorkraft in Strom (ca. 14 V) um und lädt dauerhaft Batterie sowie alle Steuergeräte.',
        symptom: 'Reißt der Riemen, leuchtet sofort die rote Batterie-Warnlampe — danach läuft das Auto nur noch kurz auf Reststrom.',
        checkTip: 'Generatorfreilauf auf Ruckfreiheit prüfen, damit die Lichtmaschine den Riemen nicht dauernd schlägt.',
      },
      {
        number: '3',
        label: 'Spanner & Umlenkrollen',
        x: 61,
        y: 51,
        role: 'Halten den Riemen straff auf Zug und führen ihn um enge Winkel, damit jede Scheibe ausreichend Umschlingung hat.',
        symptom: 'Flattern, Zwitschern oder Heulen beim Kaltstart sind fast immer müde Spanner oder trockene Kugellager.',
        checkTip: 'Niemals nur den Riemen allein erneuern — verschlissene Rollen zerstören einen neuen Riemen im Zeitraffer.',
      },
      {
        number: '4',
        label: 'Klimakompressor & Wasserpumpe',
        x: 29,
        y: 69,
        role: 'Je nach Motor treibt der Keilrippenriemen auch Servolenkung, Klimakompressor und die Wasserpumpe zur Motorkühlung an.',
        symptom: 'Fällt der Riemen ab, geht oft die Lenkung sofort schwerer — und bei riemengetriebener Wasserpumpe droht Überhitzung!',
        checkTip: 'Vor dem Abnehmen unbedingt ein Foto vom exakten Riemenverlauf machen — spart später langes Rätseln.',
      },
    ],
    takeaway:
      'Regelmäßige Sichtprüfung lohnt sich: Risse in den Rippen, glänzende/ausgefranste Kanten oder lautes Quietschen heißen — komplett als Satz tauschen.',
  },
  {
    id: 'alternator-freewheel',
    tabLabel: 'Lichtmaschine & Freilauf',
    group: 'Riemen & Kette',
    kind: 'cutaway',
    isNew: true,
    category: 'Nebentrieb · Stromversorgung',
    engine: 'Alle Pkw (Generator / OAP)',
    title: 'Lichtmaschine & Freilauf (OAP): Wie Strom entsteht — und warum es flattert',
    intro:
      'Ohne Lichtmaschine wäre selbst die neueste Batterie nach kurzer Fahrt leer. Kaum jemand kennt aber das unscheinbare Bauteil ganz vorne auf der Welle: den Generatorfreilauf — und genau der löst erstaunlich oft mysteriöses Riemenflattern!',
    image: '/src/assets/images/diag_alternator_oap_1798340671305.jpg',
    imageAlt:
      'Aufgeschnittene 3D-Schnittgrafik einer Lichtmaschine mit Kupfer-Statorwicklung, Rotor, hinterem Laderegler und rot markierter vorderer Generatorfreilauf-Riemenscheibe',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Stator-Wicklung (Kupfer)',
        x: 56,
        y: 26,
        role: 'In den festen Kupferspulen entsteht Wechselspannung, sobald sich der magnetische Rotor im Inneren dreht.',
        symptom: 'Wicklungsschluss oder Hitzeschaden liefert zu wenig Strom — Licht flackert oder Batterie wird nicht mehr geladen.',
        checkTip: 'Ölundichtigkeiten über der Lichtmaschine (z. B. Ölfiltergehäuse!) früh beheben — Öl killt Wicklung und Kohlen.',
      },
      {
        number: '2',
        label: 'Rotor & Lüfterrad',
        x: 45,
        y: 50,
        role: 'Erzeugt ein rotierendes Magnetfeld und kühlt gleichzeitig das Innere mit Luft durch das offene Aluminiumgehäuse.',
        symptom: 'Ausgeschlagene Kugellager an der Welle erzeugen ein drehzahlabhängiges Jaulen oder Schleifen.',
        checkTip: 'Bei abgenommenem Riemen kurz per Hand drehen: muss geräuschlos, spielfrei und seidenweich laufen.',
      },
      {
        number: '3',
        label: 'Laderegler & Kohlebürsten',
        x: 31,
        y: 35,
        role: 'Wandelt Wechsel- in Gleichstrom (Gleichrichter) und regelt die Ladespannung konstant auf ca. 13,8–14,5 V.',
        symptom: 'Abgenutzte Kohlen sind die häufigste Ursache für eine ausfallende Lichtmaschine — teils einzeln wechselbar!',
        checkTip: 'Mit Multimeter messen: Motor AUS ~12,2–12,6 V · Motor AN ~13,8–14,5 V (je nach Lademanagement).',
      },
      {
        number: '4',
        label: 'Generatorfreilauf (OAP)',
        x: 71,
        y: 57,
        role: 'Eine Einwegkupplung in der Riemenscheibe: Nimmt der Motor kurz Drehzahl weg, darf die schwere Lichtmaschine frei weiterdrehen.',
        symptom: 'Ist der Freilauf festgerostet, zerrt die Schwungmasse ruckartig am Riemen — lautes Schlagen, Rattern beim Lenken & Riemenriss!',
        checkTip: 'Mit Spezialwerkzeug blockieren: In eine Richtung greift sie, in die Gegenrichtung muss sie sauber durchrutschen.',
      },
    ],
    takeaway:
      'Schlägt dein Keilrippenriemen im Leerlauf wild hin und her? Nicht nur den Spanner tauschen — prüfe unbedingt zuerst den Generatorfreilauf!',
  },
  {
    id: 'belt-tensioner-idlers',
    tabLabel: 'Spanner & Umlenkrollen',
    group: 'Riemen & Kette',
    kind: 'cutaway',
    isNew: true,
    category: 'Nebentrieb · Einzeln erklärt',
    engine: 'Fast alle Pkw (Federspanner & Rollen)',
    title: 'Riemenspanner & Umlenkrollen: Die unterschätzten Helfer am Riemen',
    intro:
      'Viele Autofahrer tauschen beim Quietschen nur den günstigen Gummiriemen — doch die eigentliche Arbeit leisten Spanner und Umlenkrollen. Verliert eine Rolle ihr Fett oder erlahmt die Feder, hält selbst der beste Markenriemen nicht lange.',
    image: '/src/assets/images/diag_tensioner_idlers_1798340671189.jpg',
    imageAlt:
      '3D-Schnittdarstellung einer Spann- und Umlenkrolleneinheit mit aufgeschnittener Torsionsfeder und rotem Ring links, offenem Kugellager einer glatten Umlenkrolle in der Mitte und gerippter Führungsrolle rechts',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Automatischer Federspanner',
        x: 22,
        y: 48,
        role: 'Eine starke Spiralfeder im Schwenkarm hält den Riemen dauerhaft straff und gleicht Längung sowie Lastspitzen automatisch aus.',
        symptom: 'Lahmt die Feder oder schlägt die Buchse aus, steht die Rolle leicht schräg — der Riemen wandert oder fliegt ab.',
        checkTip: 'Markierung/Anschlag prüfen: Zittert der Spanner im Leerlauf hektisch, auch Freilauf & Schwingungsdämpfer testen.',
      },
      {
        number: '2',
        label: 'Glatte Umlenkrolle (Kugellager)',
        x: 49,
        y: 55,
        role: 'Läuft auf der glatten Rückseite des Riemens und lenkt ihn mit möglichst wenig Reibung um andere Bauteile herum.',
        symptom: 'Trockenes, ausgewaschenes Kugellager macht ein helles Surren, Heulen oder metallisches Kratzen beim Kaltstart.',
        checkTip: 'Mit der Hand anstoßen: Dreht eine Rolle ewig „leer“ und laut nach, ist das Lagerfett längst verbraucht.',
      },
      {
        number: '3',
        label: 'Gerippte Führungsrolle',
        x: 79,
        y: 44,
        role: 'Die feinen Nuten passen genau in die Rippen des Riemens und verhindern seitliches Verrutschen unter großer Last.',
        symptom: 'Beschädigte oder verharzte Rippen fräsen Gummistaub ab und sägen den Riemen langsam von der Seite an.',
        checkTip: 'Bei jeder Inspektion auf Gummibrösel oder feinen schwarzen Staub rund um den Riementrieb achten.',
      },
      {
        number: '4',
        label: 'Riemenkontakt & exakte Flucht',
        x: 92,
        y: 54,
        role: 'Alle Scheiben und Rollen müssen in einer einzigen schnurgeraden Linie (Flucht) stehen, damit der Riemen nicht seitlich scheuert.',
        symptom: 'Sitzt der Riemen eine Rippe versetzt oder zeigt scharfe Glanzstellen an den Flanken, droht baldiger Abriss.',
        checkTip: 'Deshalb die goldene Werkstattregel: Riemen, Spanner und alle Umlenkrollen immer gemeinsam als Komplettsatz tauschen.',
      },
    ],
    takeaway:
      'Nur den Riemen allein zu wechseln ist falsche Sparsamkeit: Ein festgehendes 15-Euro-Rollenlager reißt dir im schlimmsten Fall den ganzen Riementrieb ab.',
  },
  {
    id: 'timing-chain-basics',
    tabLabel: 'Steuerkette einzeln',
    group: 'Riemen & Kette',
    kind: 'timing-chain',
    isNew: true,
    category: 'Steuertrieb · Einzeln erklärt',
    engine: 'Benzin & Diesel mit Steuerkette',
    title: 'Steuerkette einfach erklärt: Aufbau, Spanner — und warum sie nicht „ewig“ hält',
    intro:
      'Die Steuerkette synchronisiert Kurbelwelle (Kolben) und Nockenwelle (Ventile) auf den Millimeter genau — im geschlossenen Ölbad. Sie gilt oft als „wartungsfrei“, doch schlechtes Öl und Kurzstrecke machen genau ihr das Leben schwer.',
    disclaimer:
      'Schematischer Überblick — je nach Motor gibt es Simplex- (einreihig), Duplex- (zweireihig) oder Zahnketten.',
    steps: [
      {
        code: '01',
        title: 'Kettenbauart (Simplex / Duplex / Zahn)',
        shortNote: 'Kraftübertragung in Öl',
        detail:
          'Alte Mercedes-Motoren nutzten oft massive Duplex-Ketten, moderne leichtere Motoren schmale Simplex- oder Zahnketten. Je dünner die Glieder, desto stärker wirkt sich Verschleiß an den Bolzen aus.',
        symptom: 'Durch winzigen Abrieb an dutzenden Kettengliedern summiert sich schnell eine echte Kettenlängung.',
        checkTip: 'Steuerkette arbeitet immer im Motoröl — sie lebt und stirbt mit der Ölqualität!',
      },
      {
        code: '02',
        title: 'Hydraulischer Kettenspanner',
        shortNote: 'Braucht Öldruck',
        detail:
          'Der Spanner drückt per Federkraft und sofort nach dem Start mit Motoröldruck gegen die Spannschiene. Verliert er über Nacht sein Öl (Rückschlagventil müde), schlägt die Kette beim Anlassen kurz frei.',
        symptom: '1–3 Sekunden deutliches metallisches Rasseln beim Kaltstart, danach scheinbar alles ruhig.',
        checkTip: 'Kurzes Rasseln ernst nehmen und früh prüfen lassen — ein neuer Spanner verhindert oft den Totalschaden.',
        accent: true,
      },
      {
        code: '03',
        title: 'Gleitschienen & Kettenräder',
        shortNote: 'Führung ohne Spiel',
        detail:
          'Kunststoffbeschichtete Gleitschienen führen die Kette ruhig. Wird das Material spröde oder schlägt eine gelängte Kette zu hart dagegen, brechen Schienenstücke ab oder Zähne werden spitz.',
        symptom: 'Dauerhaftes Rasseln, Kunststoffkrümel im Ölfilter oder ungenaue Steuerzeiten im Fehlerspeicher.',
        checkTip: 'Beim Ölwechsel immer einen Blick in den Ölfilter werfen — Späne oder dunkle Kunststoffteile sind ein Alarmsignal.',
      },
      {
        code: '04',
        title: 'So schützt du deine Steuerkette',
        shortNote: 'Prävention wirkt',
        detail:
          'Regelmäßige Ölwechsel (lieber alle 10–15 tkm statt 30 tkm!), immer exakt die freigegebene Viskosität und kein hohes Gasgeben direkt nach dem Kaltstart verlängern das Kettenleben massiv.',
        symptom: 'Springt die Kette über einen Zahn über, treffen bei Freiläufer-freien Motoren Kolben und Ventile aufeinander!',
        checkTip: 'Merksatz: Steuerketten sind langlebig — aber garantiert nicht immun gegen verschleppten Ölservice.',
      },
    ],
    takeaway:
      'Steuerkette = kein fixes Wechselintervall, aber Ölsache! Gutes Öl alle 10–15 tkm und Kaltstart-Rasseln niemals ignorieren.',
  },
  {
    id: 'timing-belt-basics',
    tabLabel: 'Zahnriemen einzeln',
    group: 'Riemen & Kette',
    kind: 'cutaway',
    isNew: true,
    category: 'Steuertrieb · Einzeln erklärt',
    engine: 'Benzin & Diesel mit Zahnriemen',
    title: 'Zahnriemen einfach erklärt: Verzahnung, Wechselintervall & Wasserpumpe',
    intro:
      'Anders als der Keilrippenriemen arbeitet der Zahnriemen mit festen Zähnen — formschlüssig und rutschfrei! Reißt er oder verliert Zähne, stimmt sofort der Takt zwischen Kolben und Ventilen nicht mehr. Deshalb gilt beim Zahnriemen keine Ausrede.',
    image: '/src/assets/images/diag_timing_belt_cutaway_1798340672685.jpg',
    imageAlt:
      '3D-Schnittdarstellung eines Zahnriementriebs mit zwei oberen Nockenwellenrädern, unterem Kurbelwellenrad, Wasserpumpe, Spannrolle und rot hervorgehobener Innenverzahnung des Zahnriemens',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Nockenwellenräder (oben)',
        x: 28,
        y: 30,
        role: 'Werden genau im Verhältnis 1:2 zur Kurbelwelle angetrieben und öffnen/schließen die Ventile auf die Millisekunde exakt.',
        symptom: 'Schon 1–2 Zähne versetzt reichen für massiven Leistungsverlust, rauen Lauf oder direkten Ventilkontakt!',
        checkTip: 'Beim Wechsel immer passendes Absteckwerkzeug nutzen — niemals „Pi mal Daumen“ mit Edding allein arbeiten.',
      },
      {
        number: '2',
        label: 'Zahnriemen (trocken vs. Ölbad)',
        x: 50,
        y: 14,
        role: 'Glasfaserverstärktes Gummi mit exakten Innenzähnen: extrem leise und reibungsarm, altert aber durch Zeit, Hitze und Ozon.',
        symptom: 'Risse, ausgefranstes Gewebe oder abgelöste Gummipartikel (bei „Wet-Belt“-Riemen im Ölbad besonders kritisch!).',
        checkTip: 'Immer beide Grenzen einhalten: Kilometer UND Jahre (was zuerst eintritt) — auch Wenigfahrer müssen wechseln!',
      },
      {
        number: '3',
        label: 'Wasserpumpe (meist mitgetrieben)',
        x: 39,
        y: 54,
        role: 'Läuft bei vielen Zahnriemenmotoren direkt über den Zahnriemen mit — sie fördert das Kühlwasser durch den gesamten Block.',
        symptom: 'Klemmt später das alte Pumpenlager, reißt es sofort den neuen Zahnriemen ab → kapitaler Motorschaden.',
        checkTip: 'Deshalb beim Zahnriemenwechsel fast immer direkt die Wasserpumpe und frisches Kühlmittel mit erneuern.',
      },
      {
        number: '4',
        label: 'Spannrolle & Kurbelwellenrad',
        x: 62,
        y: 60,
        role: 'Das untere Kurbelwellenrad treibt den gesamten Takt an; die Spannrolle stellt exakt die vorgeschriebene Riemenspannung ein.',
        symptom: 'Zu stramm = pfeift & killt Lager. Zu locker = Riemen schlägt und kann im Schubbetrieb überspringen.',
        checkTip: 'Beim Gebrauchtkauf ohne Nachweis/Rechnung den Zahnriemen-Satz zur Sicherheit sofort komplett einplanen.',
      },
    ],
    takeaway:
      'Zahnriemen verzeiht kein Überziehen: Immer Kilometer UND Alter beachten und grundsätzlich als Komplettsatz mit Rollen & Wasserpumpe tauschen.',
  },
  ...EXPLAINERS_BATCH_100,
  ...EXPLAINERS_FUTURE,
  ...EXPLAINERS_USED_OEM,
  ...EXPLAINERS_MERCEDES_HISTORY,
];
