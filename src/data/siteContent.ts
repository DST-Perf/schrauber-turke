export type GuideCategory =
  | 'Turbo & Ladedruck'
  | 'Öl & Unterdruck'
  | 'Kraftstoff & Injektoren'
  | 'Wartung & Getriebe';

export type GalleryCategory =
  | 'SUV & Langstrecke'
  | 'DST-Performance'
  | 'Klassiker & Transport';

export interface OverviewPoint {
  code: string;
  label: string;
  detail: string;
}

export interface GalleryVehicle {
  id: string;
  category: GalleryCategory;
  model: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  plateNote: string;
  featured?: boolean;
}

export interface Om642Guide {
  id: string;
  code: string;
  category: GuideCategory;
  title: string;
  models: string;
  difficulty: 'Mittel' | 'Anspruchsvoll' | 'Basis';
  summary: string;
  symptoms: string[];
  likelyCause: string;
  steps: string[];
  checklist: string[];
  tip: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PerformancePrinciple {
  number: string;
  title: string;
  description: string;
}

export interface VideoEntry {
  id: string;
  topic: string;
  engine: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  url: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  handle: string;
  url: string;
  note: string;
}

export const IMAGES = {
  logoCompact: '/assets/web/dst_logo_compact.png',
  logoFull: '/assets/web/dst_logo_full.png',
  logoHallBanner: '/assets/web/hall_logo_banner.jpg',
  heroG63: '/src/assets/images/dst_g63_night_1798331787533.jpg',
  w213Front: '/assets/web/w213_front.jpg',
  w213Rear: '/assets/web/w213_rear.jpg',
  w213Garage: '/assets/web/w213_garage.jpg',
  w212Golden: '/src/assets/images/dst_w212_golden_1798331789882.jpg',
  mlW164Deck: '/src/assets/images/dst_ml_deck_1798331791676.jpg',
  ml420Pit: '/src/assets/images/dst_ml420_pit_1798333280443.jpg',
  mlGlRoadside: '/src/assets/images/dst_ml_gl_roadside_1798333280662.jpg',
  glMountainValley: '/assets/web/gl_mountain_valley.jpg',
  s211Mountain: '/src/assets/images/dst_s211_mountain_1798333281933.jpg',
  s211TrailerClassic: '/assets/web/s211_trailer.jpg',
  s211Side: '/assets/web/s211_side.jpg',
  oldtimerGrille: '/assets/web/oldtimer_grille.jpg',
  portraitOldtimer: '/assets/web/portrait_oldtimer.jpg',
  portraitWorkshop: '/assets/web/portrait_workshop.jpg',
  turboActuator: '/src/assets/images/st_turbo_actuator_1798327218694.jpg',
  workshopTools: '/src/assets/images/st_workshop_tools_1798327219385.jpg',
};

export const GALLERY_VEHICLES: GalleryVehicle[] = [
  {
    id: 'w213-front',
    category: 'DST-Performance',
    model: 'Mercedes-Benz W213',
    title: 'E-Klasse Frontumbau & Concave-Setup',
    caption:
      'Optisch geschärfte Front mit Panamericana-/Diamantgrill, tieferer Linienführung und sauberem Felgenstand.',
    image: IMAGES.w213Front,
    imageAlt: 'Schwarzer Mercedes-Benz W213 von vorne mit DST-Kennzeichen vor dunklen Garagentoren',
    plateNote: 'DST',
    featured: true,
  },
  {
    id: 'gl-valley',
    category: 'SUV & Langstrecke',
    model: 'Mercedes-Benz GL X164',
    title: 'Offroad- & Langstrecken-Einsatz im Gebirge',
    caption:
      'Für lange Etappen und unbefestigte Wege vorbereitet — hier oberhalb eines Bergdorfs bei Sonnenuntergang.',
    image: IMAGES.glMountainValley,
    imageAlt: 'Grauer Mercedes-Benz GL X164 SUV auf einer Bergwiese mit Talblick',
    plateNote: 'Ohne sichtbares Kennzeichen',
  },
  {
    id: 'w212-golden',
    category: 'DST-Performance',
    model: 'Mercedes-Benz W212',
    title: 'Klassische Limousine im Abendlicht',
    caption:
      'Schlichter, schwarzer Auftritt mit klaren Konkav-Felgen und geschwärztem Kühlergrill — dezent statt überladen.',
    image: IMAGES.w212Golden,
    imageAlt: 'Schwarzer Mercedes-Benz W212 mit DST-Kennzeichen bei Sonnenuntergang vor Garagen',
    plateNote: 'DST',
  },
  {
    id: 'ml-deck',
    category: 'SUV & Langstrecke',
    model: 'Mercedes-Benz ML W164',
    title: 'Alltags-SUV bei Nacht auf dem Parkdeck',
    caption:
      'Zuverlässiger Begleiter mit robustem Charakter, sauber gepflegter Optik und Trittbrettern für Alltag und Reise.',
    image: IMAGES.mlW164Deck,
    imageAlt: 'Silberner Mercedes-Benz ML W164 SUV mit DST-Kennzeichen bei Nacht auf einem Parkdeck',
    plateNote: 'DST',
  },
  {
    id: 'w213-rear',
    category: 'DST-Performance',
    model: 'Mercedes-Benz W213 Heck',
    title: 'Vier-Rohr-Optik & stimmiges Heckprofil',
    caption:
      'Sauber abgestimmte Heckansicht mit markanten Endrohrblenden, dezentem Heckspoiler und tiefem Stand.',
    image: IMAGES.w213Rear,
    imageAlt: 'Schwarzer Mercedes-Benz W213 von hinten mit DST Performance Kennzeichen',
    plateNote: 'DST PERFORMANCE',
  },
  {
    id: 's211-trailer',
    category: 'Klassiker & Transport',
    model: 'Mercedes-Benz S211',
    title: 'Zugfahrzeug für Oldtimer-Projekte',
    caption:
      'Praktischer Kombi für Langstrecke und Anhängerbetrieb — hier mit einer historischen Karosserie auf dem Trailer.',
    image: IMAGES.s211TrailerClassic,
    imageAlt: 'Silberner Mercedes-Benz S211 Kombi zieht eine Oldtimer-Karosserie auf einem Anhänger',
    plateNote: 'Ohne sichtbares Kennzeichen',
  },
  {
    id: 'w213-garage',
    category: 'DST-Performance',
    model: 'Mercedes-Benz W213 Garage',
    title: 'Feinschliff in der eigenen Halle',
    caption:
      'Abendliche Arbeit in der Garage — echte Projekte entstehen nicht im Prospekt, sondern direkt unter dem Rolltor.',
    image: IMAGES.w213Garage,
    imageAlt: 'Schwarzer Mercedes-Benz W213 mit offener Heckklappe und DST Performance Kennzeichen in der Garage',
    plateNote: 'DST PERFORMANCE',
  },
  {
    id: 'oldtimer-grille',
    category: 'Klassiker & Transport',
    model: 'Mercedes-Benz Klassiker',
    title: 'Chrom, Glas und echte Geschichte',
    caption:
      'Die Faszination für Mercedes-Benz beginnt weit vor dem V6-Diesel — zeitlose Details in Schwarz-Weiß festgehalten.',
    image: IMAGES.oldtimerGrille,
    imageAlt: 'Schwarz-Weiß-Nahaufnahme eines klassischen Mercedes-Benz Kühlergrills und Scheinwerfers',
    plateNote: 'Leerer Halter',
  },
  {
    id: 's211-side',
    category: 'SUV & Langstrecke',
    model: 'Mercedes-Benz S211',
    title: 'Langstrecken-Kombi auf Tiefbett-Felgen',
    caption:
      'Zeitlose S211-Linie kombiniert mit markanten Kreuzspeichen-Felgen — gebaut für Kilometer mit Charakter.',
    image: IMAGES.s211Side,
    imageAlt: 'Silberner Mercedes-Benz S211 Kombi Seitenansicht mit Kreuzspeichen-Felgen',
    plateNote: 'Ohne sichtbares Kennzeichen',
  },
  {
    id: 'ml-gl-roadside',
    category: 'SUV & Langstrecke',
    model: 'ML & GL X164',
    title: 'Notfall-Reparatur auf der Straße: Bremsleitung geplatzt',
    caption:
      'Unterwegs geplatzte Bremsleitung direkt am Straßenrand instand gesetzt — mit Wagenheber, Werkzeug und dem GL als mobiler Werkstatt daneben.',
    image: IMAGES.mlGlRoadside,
    imageAlt: 'Silberner Mercedes-Benz ML bei einer Notfall-Reparatur an der Bremsleitung neben einem grauen Mercedes-Benz GL mit offener Heckklappe und DST-Kennzeichen',
    plateNote: 'DST',
  },
  {
    id: 'ml420-pit',
    category: 'SUV & Langstrecke',
    model: 'Mercedes-Benz ML 420 CDI',
    title: 'Wartung & Kontrolle über der Werkstattgrube',
    caption:
      'Regelmäßige Durchsicht von Unterboden, Fahrwerk und Bremsen direkt über der Grube — solide Vorbereitung für lange Strecken.',
    image: IMAGES.ml420Pit,
    imageAlt: 'Silberner Mercedes-Benz ML 420 mit DST-Kennzeichen von hinten über einer Werkstattgrube aufgebockt',
    plateNote: 'DST',
  },
  {
    id: 's211-mountain',
    category: 'SUV & Langstrecke',
    model: 'Mercedes-Benz S211',
    title: '2.890 km am Stück bis nach Balıkesir',
    caption:
      'Ankunft vor dem Ortsschild in der Heimat Balıkesir in der Türkei — nach rund 2.890 Kilometern Fahrt an einem Stück im S211.',
    image: IMAGES.s211Mountain,
    imageAlt: 'Silberner Mercedes-Benz S211 Kombi mit DST-Kennzeichen vor dem Ortsschild in Balıkesir in der Türkei nach rund 2.890 km Fahrt',
    plateNote: 'DST',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'youtube',
    platform: 'YouTube',
    handle: '@Schrauber-turke',
    url: 'https://www.youtube.com/@Schrauber-turke',
    note: 'Ausführliche Anleitungen & Shorts',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    handle: '@schrauber_turke',
    url: 'https://www.tiktok.com/@schrauber_turke',
    note: 'Kurze Einblicke aus der Garage',
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@schrauber_turke',
    url: 'https://www.instagram.com/schrauber_turke/',
    note: 'Aktuelle Projekte & Updates',
  },
];

export const OVERVIEW_POINTS: OverviewPoint[] = [
  {
    code: 'OM642 / LS',
    label: '3,0-Liter V6-Diesel Fokus',
    detail: 'Wartung, Diagnose und typische Schwachstellen',
  },
  {
    code: 'SUV & Reise',
    label: 'Offroad & Langstrecke',
    detail: 'Praxis mit G-Klasse, GL X164, ML W164 & S211',
  },
  {
    code: 'DST-Perf.',
    label: 'dst-performance.de',
    detail: 'Optik, Effizienz & saubere Basis',
  },
  {
    code: 'EST. 2022',
    label: 'Der Schrauber-Türke',
    detail: 'von Ayhan Karabulut · langjährige Praxis',
  },
];

export const OM642_GUIDES: Om642Guide[] = [
  {
    id: 'ladedrucksteller',
    code: '01',
    category: 'Turbo & Ladedruck',
    title: 'Ladedrucksteller prüfen und tauschen',
    models: 'OM642 / OM642LS · z. B. W204, W211, W212',
    difficulty: 'Mittel',
    summary:
      'Sporadischer Notlauf oder Leistungsverlust unter Last liegen beim OM642 und OM642LS häufig am elektronischen Ladedrucksteller des Turboladers.',
    symptoms: [
      'Sporadischer Notlauf ohne klare Vorwarnung',
      'Fehlender Ladedruck beim Beschleunigen',
      'Ruckeln im Teillastbereich nach Kaltstart',
    ],
    likelyCause:
      'Verschlissene Zahnräder, gelötete Leiterbahnen im Gehäuse oder schwergängiges VTG-Gestänge durch Rußablagerungen.',
    steps: [
      'Motor vollständig abkühlen lassen und Fehlerspeicher vor dem Ausbau dokumentieren.',
      'Sicherungsclip am Gestänge lösen und auf Spiel sowie Leichtgängigkeit der VTG-Verstellung prüfen.',
      'Drei Befestigungsschrauben und den elektrischen Stecker sauber demontieren.',
      'Neuen oder geprüften Ladedrucksteller spannungsfrei montieren und Endlagen testen.',
    ],
    checklist: [
      'Passendes Werkzeug für schwer zugängliche Schrauben bereitlegen',
      'VTG-Gestänge vor dem Einbau von Hand auf Leichtgängigkeit testen',
      'Steckerverriegelung und Kabelverlauf auf Hitzeschäden prüfen',
      'Nach dem Einbau kurze Probefahrt mit Fehlerspeicher-Kontrolle',
    ],
    tip: 'Wechsle den Steller erst, wenn die Mechanik im Turbolader wirklich leichtgängig läuft — sonst ist das neue Teil schnell wieder belastet.',
  },
  {
    id: 'kurbelgehaeuseentlueftung',
    code: '02',
    category: 'Öl & Unterdruck',
    title: 'Kurbelgehäuseentlüftung erneuern',
    models: 'OM642 / OM642LS',
    difficulty: 'Basis',
    summary:
      'Eine gealterte Membran im Entlüftungsventil lässt vermehrt Ölnebel in den Ansaugtrakt gelangen und belastet Dichtungen sowie Turbolader.',
    symptoms: [
      'Starker Ölfilm im roten Ansaugstutzen vor dem Turbo',
      'Ölverlust an der Dichtung zum Turbolader-Eingang',
      'Unruhiger Leerlauf oder leichter Ölgeruch',
    ],
    likelyCause:
      'Verhärtete Dichtringe oder eingerissene Membran im Ventilgehäuse durch hohe Laufleistung und Temperaturwechsel.',
    steps: [
      'Motorabdeckung abnehmen und den Bereich rund um die Entlüftung sauber abwischen.',
      'Verbindungsrohr und Befestigungsschrauben des Ventils vorsichtig lösen.',
      'Alte Dichtringe vollständig entfernen und Dichtflächen entfetten.',
      'Neues Ventil samt frischen Dichtringen spannungsfrei einsetzen und anziehen.',
    ],
    checklist: [
      'Rote Turbolader-Dichtung gleich auf Risse oder Aufquellung prüfen',
      'Keine losen Schmutzpartikel in den Ansaugkanal fallen lassen',
      'Schrauben nur mit Gefühl im Kunststoff-/Alugehäuse anziehen',
      'Motorraum nach kurzer Fahrt auf frische Ölnebel prüfen',
    ],
    tip: 'Prüfe beim Tausch der Entlüftung immer gleich das Spiel der Turbolader-Welle und die große Formdichtung am Ansaugrohr mit.',
  },
  {
    id: 'ruecklaufleitungen',
    code: '03',
    category: 'Kraftstoff & Injektoren',
    title: 'Undichte Rücklaufleitungen & Dieselverlust',
    models: 'OM642 / OM642LS · alle Baujahre',
    difficulty: 'Mittel',
    summary:
      'Dieselgeruch im Innenraum oder feuchte Stellen um die Injektoren deuten beim V6-CDI sehr häufig auf spröde O-Ringe oder rissige Rücklaufleitungen hin.',
    symptoms: [
      'Deutlicher Dieselgeruch an der Ampel oder nach dem Abstellen',
      'Feuchte Injektorschächte bei abgenommener Akustikabdeckung',
      'Verlängertes Orgeln beim Kaltstart durch Luft im System',
    ],
    likelyCause:
      'Ausgehärtete Viton-O-Ringe an den Injektor-Rücklaufnippeln oder gealterte Kunststoff-T-Stücke durch dauerhafte Motorhitze.',
    steps: [
      'Akustikabdeckungen abnehmen und alle sechs Injektoren bei Tageslicht begutachten.',
      'Schläuche und Sicherungsklammern ohne Gewalt abheben — alte Clips brechen leicht.',
      'Neue Rücklaufleitung oder hochwertige O-Ringe leicht benetzt einsetzen.',
      'Zündung einschalten, entlüften lassen und im Leerlauf jede Verbindung beobachten.',
    ],
    checklist: [
      'Ersatz-Sicherungsklammern vorsorglich griffbereit haben',
      'Dichtflächen um die Rücklaufanschlüsse gründlich reinigen',
      'Lappen bereitlegen, damit kein Diesel auf den Keilriemen tropft',
      'Nach der Montage Dichtigkeitskontrolle bei betriebswarmem Motor',
    ],
    tip: 'Arbeite an den Kunststoff-T-Stücken mit viel Geduld: Ein sauber geöffneter Clip spart unnötiges Suchen nach Ersatzteilen am Wochenende.',
  },
  {
    id: 'unterdruckpumpe',
    code: '04',
    category: 'Öl & Unterdruck',
    title: 'Ölverlust an der Unterdruckpumpe erkennen',
    models: 'OM642 / OM642LS · Frontbereich Motor',
    difficulty: 'Mittel',
    summary:
      'Ölspuren am Keilriemen oder an der Lichtmaschine werden oft fälschlich dem Ölkühler zugeschrieben — eine typische Ursache sitzt direkt vorne an der Unterdruckpumpe.',
    symptoms: [
      'Ölspritzer oder dunkle Ablagerungen am Keilriemen',
      'Ölfilm am Gehäuse der Lichtmaschine',
      'Feuchtigkeit an der vorderen Stirnseite des Motors',
    ],
    likelyCause:
      'Gealterte Dichtung zwischen Unterdruckpumpe und Zylinderkopf oder Leckage direkt am Pumpengehäuse.',
    steps: [
      'Vorderen Motorbereich reinigen, damit frische Ölspuren eindeutig zuordenbar sind.',
      'Unterdruckpumpe, Dichtungsfuge und Umgebung der Lichtmaschine genau ableuchten.',
      'Keilriemen auf Aufquellung durch Öl prüfen — im Zweifel direkt mit einplanen.',
      'Pumpe abdichten oder erneuern und den Riemenantrieb sauber entfetten.',
    ],
    checklist: [
      'Vor der Demontage Quelle eindeutig vom V-Ölkühler abgrenzen',
      'Zustand der Lichtmaschine bei stärkerem Ölbefall mitkontrollieren',
      'Keilriemen und Umlenkrollen nach Ölverlust sorgfältig prüfen',
      'Nach kurzer Probefahrt Stirnseite noch einmal trocken abwischen',
    ],
    tip: 'Bevor der ganze V-Raum auf Verdacht zerlegt wird: Immer zuerst die vordere Unterdruckpumpe und die Turbo-Dichtung sauber ausschließen.',
  },
  {
    id: 'oelfiltergehaeuse',
    code: '05',
    category: 'Öl & Unterdruck',
    title: 'Dichtungen am Ölfiltergehäuse tauschen',
    models: 'OM642 / OM642LS',
    difficulty: 'Mittel',
    summary:
      'Ein feuchtes Ölfiltergehäuse an der Vorderseite des V6-Diesels sorgt oft für Ölgeruch im Stand und verschmutzte Riementriebe.',
    symptoms: [
      'Ölspuren direkt unterhalb des Ölfiltergehäuses',
      'Ölfilm läuft am Block nach unten Richtung Riemenscheibe',
      'Verbrannter Ölgeruch nach längerer Autobahnfahrt',
    ],
    likelyCause:
      'Ausgehärtete Profildichtungen zwischen Ölfiltergehäuse, Wärmetauscher und Motorblock durch thermische Alterung.',
    steps: [
      'Ölfiltereinsatz lösen, damit Öl sauber in die Wanne zurücklaufen kann.',
      'Umgebung gründlich reinigen, damit kein Schmutz in offene Ölkanäle gelangt.',
      'Gehäuse demontieren, Dichtflächen rückstandsfrei reinigen und neue Dichtungen einsetzen.',
      'Schrauben über Kreuz gleichmäßig anziehen und nach Probelauf prüfen.',
    ],
    checklist: [
      'Frischen Ölfilter und neue Dichtringe vorab bereitlegen',
      'Offene Ölkanäle während der Reinigung abdecken',
      'Riemenantrieb auf Ölbenetzung kontrollieren',
      'Nach erstem Warmfahren Dichtfuge nochmal mit Licht prüfen',
    ],
    tip: 'Löse immer erst den Ölfilterdeckel — so bleibt der Arbeitsplatz deutlich sauberer und es tropft kaum Öl nach.',
  },
  {
    id: 'getriebe-7229',
    code: '06',
    category: 'Wartung & Getriebe',
    title: '7G-Tronic 722.9 Ölwechsel & Wartung',
    models: 'Mercedes-Benz · z. B. kombiniert mit OM642',
    difficulty: 'Anspruchsvoll',
    summary:
      'Saubere Schaltvorgänge beim OM642 hängen maßgeblich vom Zustand des Automatikgetriebeöls im 7G-Tronic (722.9) ab.',
    symptoms: [
      'Spürbares Rucken beim Schalten zwischen 1. und 3. Gang',
      'Träges Ansprechen bei kaltem Getriebeöl',
      'Unklarer Wartungsstand bei höherer Laufleistung',
    ],
    likelyCause:
      'Gealtertes Automatikgetriebeöl, gesättigter Filter und feiner Abrieb in der Ölwanne über lange Wechselintervalle.',
    steps: [
      'Nur exakt freigegebenes Getriebeöl sowie passenden Filter und Wannendichtung verwenden.',
      'Ölwanne abnehmen, Magnete reinigen und Wanne auf auffällige Rückstände prüfen.',
      'Filter, Dichtung und neue Dehnschrauben sorgfältig montieren.',
      'Befüllstand genau bei der vorgeschriebenen Getriebeöltemperatur einpegeln.',
    ],
    checklist: [
      'Ölspezifikation nach Getriebenummer exakt abgleichen',
      'Temperaturmessung für den korrekten Füllstand bereithalten',
      'Neue Alu-Ölwannenschrauben verwenden',
      'Nach dem Wechsel ruhige Lernfahrt im Stadt- und Landbetrieb',
    ],
    tip: 'Der Ölstand beim 722.9 entscheidet sich exakt über die Temperatur — nimm dir für das Einpegeln lieber zehn Minuten mehr Zeit.',
  },
];

export const OM642_FAQS: FaqItem[] = [
  {
    id: 'diff-om642ls',
    question: 'Was ist der Unterschied zwischen OM642 und OM642LS?',
    answer:
      'Der OM642LS ist die weiterentwickelte Ausbaustufe des 3,0-Liter V6-Dieselmotors OM642 von Mercedes-Benz. Er arbeitet mit überarbeitetem Turbolader, geänderter Peripherie und höherem Wirkungsgrad. Typische Pflege- und Prüfpunkte wie Entlüftung, Dichtungen, saubere Ölwechselintervalle und der Zustand des Ladeluftsystems bleiben für beide Varianten zentral.',
  },
  {
    id: 'oil-leaks',
    question: 'Woher kommt Ölverlust am OM642 / OM642LS meistens?',
    answer:
      'Bevor pauschal der Ölkühler im V-Raum verdächtigt wird, lohnt sich ein sauberer Blick auf vier typische Stellen: Ölfiltergehäuse-Dichtungen, vordere Unterdruckpumpe (oft sichtbar am Keilriemen), Kurbelgehäuseentlüftung und die rote Dichtung am Turbolader-Eingang.',
  },
  {
    id: 'dst-domain',
    question: 'Gehört DST-Performance.de zu schrauber-turke.de?',
    answer:
      'Ja. DST-Performance.de wird auf dieselbe Seite weitergeleitet und bündelt die privaten Erfahrungen rund um Fahrverhalten, Effizienz und saubere technische Basisarbeit am Mercedes-Benz V6-Diesel (OM642 & OM642LS).',
  },
  {
    id: 'commercial',
    question: 'Werden Reparaturen oder Tuning gewerblich angeboten?',
    answer:
      'Nein. Sowohl schrauber-turke.de als auch dst-performance.de sowie der YouTube-Kanal Der Schrauber-Türke (@Schrauber-turke) sind ein rein privates Hobby-Projekt ohne gewerbliche Dienstleistungen.',
  },
];

export const PERFORMANCE_PRINCIPLES: PerformancePrinciple[] = [
  {
    number: '01.',
    title: 'Mechanische Basis zuerst',
    description:
      'Optimierung beginnt bei einem gesunden OM642 oder OM642LS: Dichtungen, Injektoren, Entlüftung und Ladeluftsystem müssen sauber arbeiten, bevor Leistung oder Kennfelder ein Thema sind.',
  },
  {
    number: '02.',
    title: 'Effizienz & Alltagstauglichkeit',
    description:
      'DST-Performance steht für ausgewogenes Fahrverhalten, sauberes Ansprechverhalten und ruhigen Lauf im Alltag — nicht für kurzlebige Maximalwerte auf dem Papier.',
  },
  {
    number: '03.',
    title: 'Thermik & Materialschutz',
    description:
      'Gerade beim 3,0-Liter V6-Diesel entscheiden saubere Temperaturen, regelmäßige Ölwechsel und vernünftiges Warm- sowie Kaltfahren über die Haltbarkeit.',
  },
  {
    number: '04.',
    title: 'Offener Erfahrungsaustausch',
    description:
      'Alle Inhalte sind echte Praxiserfahrungen aus den Projekten — transparent erklärt, damit andere Schrauber eigene Entscheidungen besser einschätzen können.',
  },
];

export const VIDEO_ENTRIES: VideoEntry[] = [
  {
    id: 'vid-turbo',
    topic: 'Turbo & Ladedruck',
    engine: 'OM642 · W204',
    title: 'Ladedrucksteller tauschen am OM642',
    description:
      'Praxisnahe Schritt-für-Schritt-Anleitung für den Aus- und Einbau des elektronischen Ladedruckstellers mit Hinweisen zum VTG-Gestänge.',
    image: IMAGES.turboActuator,
    imageAlt: 'Nahaufnahme eines Turboladers mit Aluminiumgehäuse, Ölleitungen und Gestänge',
    url: 'https://www.youtube.com/@Schrauber-turke/search?query=Ladedrucksteller',
  },
  {
    id: 'vid-kge',
    topic: 'Wartung & Ölfilter',
    engine: 'OM642 / OM642LS',
    title: 'Ölfiltergehäuse-Dichtungen & Entlüftung',
    description:
      'Typische Ölverlust-Quellen direkt vorne am Motor beheben — inklusive Dichtungs-Check an der Kurbelgehäuseentlüftung.',
    image: IMAGES.workshopTools,
    imageAlt: 'Geordnete Stecknüsse und Drehmomentschlüssel auf dunkler Werkstattmatte',
    url: 'https://www.youtube.com/@Schrauber-turke/search?query=%C3%96lfiltergeh%C3%A4use',
  },
  {
    id: 'vid-ruecklauf',
    topic: 'Kraftstoffsystem',
    engine: 'OM642',
    title: 'Undichte Rücklaufleitungen & Dieselverlust finden',
    description:
      'Schnelle Fehlersuche rund um Injektoren, O-Ringe und Kunststoff-Clips, wenn es nach Diesel riecht.',
    url: 'https://www.youtube.com/@Schrauber-turke/search?query=R%C3%BCcklaufleitung',
  },
  {
    id: 'vid-7229',
    topic: 'Getriebe & Wartung',
    engine: '7G-Tronic · 722.9',
    title: 'Getriebeölwechsel & Spülung beim 722.9',
    description:
      'Worauf beim Ölwechsel des 7-Gang-Automatikgetriebes zu achten ist, damit der V6-Diesel wieder weich schaltet.',
    url: 'https://www.youtube.com/@Schrauber-turke/search?query=722.9',
  },
];
