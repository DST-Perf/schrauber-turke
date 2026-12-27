import type { ShortScript } from './shortScripts';

export const SHORT_SCRIPTS_USED_OEM: Record<string, ShortScript> = {
  // ---------- GEBRAUCHTWAGEN (TEIL 1–6) ----------
  'used-part1-coldstart': {
    title: 'Gebrauchtwagen 1/6: Warum der Motor beim Kauf KALT sein muss!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Kalt-Test an Haube, Öl/Kühlwasser, ersten 10 Sekunden beim Anlassen und Auspuffrauch — so entlarvst du Blender.',
    voiceover: '',
    hashtags:
      '#Gebrauchtwagen #Autokauf #Kaltstart #Steuerkette #Tipps #SchrauberTurke #DSTPerformance',
  },
  'used-part2-body-paint': {
    title: 'Gebrauchtwagen 2/6: Lackdichte (µm), Spachtel & Unfall entlarven!',
    durationHint: 'ca. 55 Sek.',
    description:
      '90–150 µm Werkslack vs. Nachlackierung vs. 500–1.500 µm Spachtel, Schrauben, Glas-Codes und Spaltmaße.',
    voiceover: '',
    hashtags:
      '#Gebrauchtwagen #Lackdichte #Unfallwagen #Autokauf #Spachtel #SchrauberTurke #DSTPerformance',
  },
  'used-part3-testdrive': {
    title: 'Gebrauchtwagen 3/6: Probefahrt richtig — Radio AUS & genau testen!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Automatik/DSG kalt & warm, Kupplung/ZMS, Geradeauslauf, Bremsen, Poltern und die Klima-Ausrede erklärt.',
    voiceover: '',
    hashtags:
      '#Gebrauchtwagen #Probefahrt #Autokauf #Automatik #Getriebe #SchrauberTurke #DSTPerformance',
  },
  'used-part4-obd-fraud': {
    title: 'Gebrauchtwagen 4/6: Frisch gelöschte Fehler & Tacho-Tricks!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Alle Warnlampen bei Zündung-AN, „km seit Fehlerlöschung“, Readiness-Codes und Verschleiß vs. Tachostand.',
    voiceover: '',
    hashtags:
      '#Gebrauchtwagen #OBD #Tachomanipulation #Autokauf #Diagnose #SchrauberTurke #DSTPerformance',
  },
  'used-part5-papers-law': {
    title: 'Gebrauchtwagen 5/6: FIN, Papiere & „Im Kundenauftrag“-Falle!',
    durationHint: 'ca. 55 Sek.',
    description:
      'FIN an 3 Stellen prüfen, alte HU-Berichte statt blankem Scheckheft, Bastlerfahrzeug-Trick & kein Zeitdruck.',
    voiceover: '',
    hashtags:
      '#Gebrauchtwagen #Kaufvertrag #FIN #Gewährleistung #Autokauf #SchrauberTurke #DSTPerformance',
  },
  'used-part6-budget-checklist': {
    title: 'Gebrauchtwagen 6/6 (Finale): Pflicht-Puffer & wann du gehst!',
    durationHint: 'ca. 55 Sek.',
    description:
      '10–20 % Rücklage nach dem Kauf, klare Red Flags, unabhängiger Vorab-Check und der Tag-1-Service-Reset.',
    voiceover: '',
    hashtags:
      '#Gebrauchtwagen #Autokauf #Budget #Checkliste #KFZTipps #SchrauberTurke #DSTPerformance',
  },

  // ---------- WARUM PASSIERT DAS? (6) ----------
  'why-brakes-squeal': {
    title: 'Warum quietschen Bremsen wirklich? (Harmlos vs. sofort wechseln!)',
    durationHint: 'ca. 55 Sek.',
    description:
      'Schwingungsresonanz, Anti-Quietsch-Blech, Keramikpaste, verglaste Beläge, Flugrost und gefährliches Kratzen.',
    voiceover: '',
    hashtags:
      '#Bremsen #Quietschen #KFZWissen #Sicherheit #Werkstatt #SchrauberTurke #DSTPerformance',
  },
  'why-oil-mayo-cap': {
    title: 'Gelber Schleim am Öldeckel — Kopfdichtung? Meist ENTWARNUNG!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Warum Kurzstrecke im Winter Kondenswasser-Schleim bildet — und ab wann es wirklich die Kopfdichtung ist.',
    voiceover: '',
    hashtags:
      '#Öldeckel #Schleim #Kopfdichtung #Kurzstrecke #Motoröl #SchrauberTurke #DSTPerformance',
  },
  'why-ac-smells-moldy': {
    title: 'Klimaanlage riecht muffig? Der 0-Euro-5-Minuten-Trick!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Verdampfer-Feuchtigkeit trocknen, Aktivkohlefilter jährlich wechseln und Klima auch im Winter laufen lassen.',
    voiceover: '',
    hashtags:
      '#Klimaanlage #Geruch #Alltagstipps #AutoPflege #KFZTipps #SchrauberTurke #DSTPerformance',
  },
  'why-steering-vibrates': {
    title: 'Lenkrad zittert? Tempo vs. Bremse vs. Gas verrät es sofort!',
    durationHint: 'ca. 55 Sek.',
    description:
      '80–120 km/h (Unwucht), nur beim Bremsen (Scheibe/Querlenker), nur unter Gas (Antriebswelle) oder im Stand (Motorlager).',
    voiceover: '',
    hashtags:
      '#LenkradZittert #Unwucht #Bremsscheibe #Diagnose #KFZWissen #SchrauberTurke #DSTPerformance',
  },
  'why-car-pulls-side': {
    title: 'Auto zieht zur Seite oder Reifen schief? Erst diese 3 Checks!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Luftdruck & Straßenwölbung, heißer Bremssattel, Reifen-Innenkante lesen und Achsgelenke vor jeder Vermessung.',
    voiceover: '',
    hashtags:
      '#Reifen #Spur #Achsvermessung #Bremssattel #KFZTipps #SchrauberTurke #DSTPerformance',
  },
  'why-exhaust-water-smell': {
    title: 'Wasser aus dem Auspuff & komische Gerüche: Normal vs. Alarm!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Warum Tropfwasser hinten normal ist — und was faule Eier, Ölgeruch, verbrannte Kupplung und süßlicher Duft bedeuten.',
    voiceover: '',
    hashtags:
      '#Auspuff #Geruch #Kühlmittel #Motoröl #KFZWissen #SchrauberTurke #DSTPerformance',
  },

  // ---------- OEM & ORIGINAL (TEIL 1–3) ----------
  'oem-part1-truth': {
    title: 'OEM, OES & Original: Die ganze Wahrheit über Autoteile!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Wer baut die Teile wirklich? Warum das OEM-Teil oft exakt dasselbe Band zum halben Preis ist — und wann nicht.',
    voiceover: '',
    hashtags:
      '#OEM #Originalteile #Autoteile #Erstausrüster #KFZWissen #SchrauberTurke #DSTPerformance',
  },
  'oem-part2-when-original': {
    title: 'OEM 2/3: Wann Original kaufen — und wann Marke 50 % spart!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Bremsen/Filter/Querlenker vs. tief verbaute Dichtungen, Kette, Sensoren und echte Öl-Freigaben.',
    voiceover: '',
    hashtags:
      '#OEM #Originalteile #Autoteile #Werkstatt #Spartipps #SchrauberTurke #DSTPerformance',
  },
  'oem-part3-fake-parts': {
    title: 'OEM 3/3 (Finale): Gefälschte Autoteile & Billig-Öl im Netz!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Warum 70-%-Rabatt-Markenteile oft Fälschungen sind — und wie du QR-Code, Siegel, Öl & Händler sicher prüfst.',
    voiceover: '',
    hashtags:
      '#Plagiate #Autoteile #Motoröl #Fälschung #OEM #SchrauberTurke #DSTPerformance',
  },
};
