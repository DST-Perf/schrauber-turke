import type { ExplainerTopic } from './explainers';

export const EXPLAINERS_FUTURE: ExplainerTopic[] = [
  // ========== ASSISTENTEN & LICHT (6) ==========
  {
    id: 'matrix-multibeam-led',
    tabLabel: 'Matrix / Multibeam-LED',
    group: 'Assistenten & Licht',
    kind: 'cutaway',
    isNew: true,
    category: 'Lichttechnik · Moderne Scheinwerfer',
    engine: 'Matrix-LED / Mercedes Multibeam',
    title: 'Matrix- & Multibeam-LED erklärt: Dauerfernlicht ohne zu blenden',
    intro:
      'Statt nur stumpf zwischen Abblend- und Fernlicht zu schalten, arbeiten in modernen Scheinwerfern dutzende einzeln steuerbare LEDs. Die Frontkamera erkennt andere Autos und schneidet sie in Sekundenbruchteilen millimetergenau aus dem Lichtkegel aus!',
    image: '/src/assets/images/diag_matrix_led_1798341703600.jpg',
    imageAlt:
      '3D-Schnittdarstellung eines Matrix-LED-Scheinwerfers mit Reihe einzelner Micro-LED-Chips, Projektionslinse mit rotem Akzentring, Kühlkörper und Kupfer-Heatpipes',
    disclaimer:
      'Schematische Funktionsdarstellung (vereinfachte Prinzipansicht).',
    hotspots: [
      {
        number: '1',
        label: 'Matrix-LED-Chips (einzeln dimmbar)',
        x: 68,
        y: 45,
        role: 'Bis zu 84 (oder bei Digital Light Millionen Mikrospiegel!) einzeln angesteuerte Lichtpunkte formen das Fernlicht wie ein Schachbrett.',
        symptom: 'Fällt ein Modul oder die Kalibrierung aus, dunkelt das System oft sicherheitshalber ab oder meldet Störung.',
        checkTip: 'Einziger großer Nachteil: Bei Defekt oder Steinschlag ist meist der komplette Scheinwerfer sehr teuer (Teilkasko checken!).',
      },
      {
        number: '2',
        label: 'Projektionslinse & Optik',
        x: 48,
        y: 50,
        role: 'Bündelt das Licht messerscharf auf die Straße und legt einen dunklen „Tunnel“ exakt um den Gegenverkehr oder Vorausfahrende.',
        symptom: 'Schmutz, Eis oder Salzkruste auf der Scheibe streuen das Licht — die Blendwirkung steigt sofort spürbar.',
        checkTip: 'Im Winter öfter mal die Scheinwerfergläser mit weichem Tuch & Wasser reinigen.',
      },
      {
        number: '3',
        label: 'Kühlkörper & Heatpipes',
        x: 29,
        y: 44,
        role: 'Hochleistungs-LEDs erzeugen hinten überraschend viel Hitze. Aluminiumrippen und Kupferrohre schützen die Chips vor dem Durchbrennen.',
        symptom: 'Bei manchen Fahrzeugen sorgt ein kleiner Lüfter dahinter für Kühlung — leichter Kondensnebel innen nach Wäsche ist meist normal.',
        checkTip: 'Stehende Wassertropfen oder Aquarium-Effekt innen = Dichtung prüfen lassen.',
      },
      {
        number: '4',
        label: 'Kamera-Abgleich (Frontscheibe)',
        x: 18,
        y: 36,
        role: 'Die Kamera oben an der Windschutzscheibe erkennt entgegenkommende Scheinwerfer und rote Rücklichter in bis zu hunderten Metern Entfernung.',
        symptom: 'Nach einem Frontscheibentausch ohne saubere Kamera-Kalibrierung blendet das System zu spät ab!',
        checkTip: 'Bei entgegenkommenden Lkw hinter Mittelleitplanken rechtzeitig manuell abblenden.',
      },
    ],
    takeaway:
      'Matrix/Multibeam ist ein riesiger Sicherheitsgewinn bei Nacht — aber Scheibe sauber halten und nach jedem Glastausch sauber kalibrieren lassen.',
  },
  {
    id: 'hud-ar-display',
    tabLabel: 'Head-Up-Display & AR',
    group: 'Assistenten & Licht',
    kind: 'assist-tech',
    isNew: true,
    category: 'Cockpit · Blick auf der Straße',
    engine: 'HUD & Augmented Reality',
    title: 'Head-Up-Display (HUD) & AR-Navigation: Warum es mehr als Spielerei ist',
    intro:
      'Tempo, Tempolimit und Abbiegepfeile direkt im Sichtfeld vor dir — so muss dein Blick bei 130 km/h nicht ständig nach unten auf den Tacho springen. Bei AR-HUDs schweben die Pfeile sogar optisch direkt über der echten Spur.',
    disclaimer:
      'Hinweis: Polarisierte Sonnenbrillen können das Bild mancher Head-Up-Displays deutlich abdunkeln oder fast unsichtbar machen.',
    steps: [
      {
        code: '01',
        title: 'Spiegel-Projektion (2–3 m voraus)',
        shortNote: 'Auge muss kaum wechseln',
        detail:
          'Eine kleine Optik im Armaturenbrett spiegelt das Bild auf eine spezielle Keilfolie in der Windschutzscheibe — dein Auge sieht es scharf schwebend über der Motorhaube.',
        symptom: 'Günstige Nachrüst-Geräte werfen ohne Spezialfolie manchmal ein leichtes Doppelbild an die Scheibe.',
        checkTip: 'Beim Scheibentausch unbedingt die richtige HUD-Verbundscheibe verbauen lassen!',
      },
      {
        code: '02',
        title: '28–55 m blind gespart!',
        shortNote: 'Schnellere Reaktion',
        detail:
          'Ein kurzer Blick nach unten auf den Tacho dauert oft rund 1 Sekunde — bei 130 km/h sind das über 36 Meter! Mit HUD bleibt der Straßenverkehr peripher voll im Blick.',
        symptom: 'Besonders in Baustellen, fremden Städten und auf unbekannten Autobahnen extrem entlastend.',
        checkTip: 'Helligkeit nachts leicht dimmen, damit es nicht blendet oder ablenkt.',
        accent: true,
      },
      {
        code: '03',
        title: 'Augmented Reality (AR-Pfeile)',
        shortNote: 'Echtzeit-Überlagerung',
        detail:
          'AR-Systeme koppeln Kamera- und Navidaten: Der blaue Abbiegepfeil „klebt“ scheinbar direkt auf der richtigen Abzweigung oder markiert das vorausfahrende Auto.',
        symptom: 'Funktioniert nur präzise, wenn Kamera, GPS und Lenkwinkelsensor sauber kalibriert sind.',
        checkTip: 'Die Schacht-Öffnung oben auf dem Armaturenbrett niemals mit Tüchern oder Parkscheiben abdecken!',
      },
      {
        code: '04',
        title: 'Ehrlicher Nachteil im Alltag',
        shortNote: 'Brille & Scheibenkosten',
        detail:
          'Polarisierte Sonnenbrillen filtern genau das Licht weg, das das HUD nutzt. Zudem kostet eine spezielle HUD-Windschutzscheibe bei Steinschlag spürbar mehr (meist über Teilkasko abgedeckt).',
        symptom: 'Wenn das HUD „plötzlich kaputt“ wirkt: Erstmal die Sonnenbrille kurz abnehmen!',
        checkTip: 'Beim Sonnenbrillenkauf für HUD-Autos kurz ohne Polarisierung testen.',
      },
    ],
    takeaway:
      'HUD spart echte Blick-Sekunden auf jeder Fahrt. Nur bei polarisierten Sonnenbrillen und beim Scheibentausch kurz mitdenken.',
  },
  {
    id: 'blindspot-exit-assist',
    tabLabel: 'Totwinkel & Ausstieg',
    group: 'Assistenten & Licht',
    kind: 'assist-tech',
    isNew: true,
    category: 'Sicherheit · Radar hinten',
    engine: 'Totwinkel- / Ausstiegswarner',
    title: 'Totwinkel- & Ausstiegswarner: Wie dein Auto seitlich nach hinten „schaut“',
    intro:
      'Hinter den Ecken der hinteren Stoßstange sitzen versteckte Radarsensoren. Sie warnen nicht nur beim Spurwechsel — sondern bei modernen Autos auch beim Öffnen der Tür vor herannahenden Radfahrern!',
    disclaimer:
      'Assistenzsysteme unterstützen dich — ersetzen aber niemals den eigenen Schulterblick oder den „Holländischen Griff“!',
    steps: [
      {
        code: '01',
        title: 'Zwei Heck-Radarsensoren',
        shortNote: 'Hinter der Stoßstange',
        detail:
          'Links und rechts in den hinteren Ecken scannen unsichtbare Radarwellen dauerhaft die Nachbarspuren neben und schräg hinter deinem Fahrzeug — selbst bei Regen und Dunkelheit.',
        symptom: 'Starker Schneematsch, Salzkruste oder ein kleiner Parkrempler verstellen den Sensor leicht → Warnung „deaktiviert“.',
        checkTip: 'Heckstoßstange nach einem Rempler auch innen auf verbogene Radar-Halter prüfen lassen!',
      },
      {
        code: '02',
        title: 'Leuchtendes Dreieck + Lenkeingriff',
        shortNote: 'Spurwechsel-Schutz',
        detail:
          'Fährt jemand im toten Winkel, leuchtet das Warndreieck im Spiegel. Setzt du trotzdem den Blinker, piept es lautstark — manche Systeme bremsen einseitig sanft gegen.',
        symptom: 'Gerade nachts oder bei dichtem Autobahnverkehr eine enorme Entlastung.',
        checkTip: 'Motorräder können zwischen zwei Spuren spät auftauchen — Schulterblick bleibt Pflicht!',
        accent: true,
      },
      {
        code: '03',
        title: 'Ausstiegswarner (Dooring-Schutz)',
        shortNote: 'Schützt Radfahrer',
        detail:
          'Auch noch Minuten nach dem Motorabstellen überwachen manche Systeme den Bereich neben dem Auto: Zieht jemand die Tür auf, während ein Radfahrer kommt, blitzt die Ambientebeleuchtung rot und warnt laut!',
        symptom: 'Verhindert einen der gefährlichsten Stadtunfälle („Dooring“).',
        checkTip: 'Der kostenlose Profi-Trick für jedes Auto: „Holländischer Griff“ — Tür mit der weiter entfernten Hand öffnen (dreht den Oberkörper automatisch nach hinten!).',
      },
      {
        code: '04',
        title: 'Querverkehr-Assistent beim Ausparken',
        shortNote: 'Rückwärts aus der Lücke',
        detail:
          'Dieselben Eck-Radare sehen beim langsamen Rückwärts-Ausparken um parkende Transporter herum und stoppen im Notfall vor kreuzenden Autos oder Radlern.',
        symptom: 'Im Anhängerbetrieb werden Totwinkel-Systeme je nach Modell automatisch eingeschränkt.',
        checkTip: 'Immer trotzdem langsam rollen — die Sensoren sehen nur bei freier seitlicher Abdeckung zuverlässig.',
      },
    ],
    takeaway:
      'Heck-Radar hilft beim Spurwechsel, Ausparken & Aussteigen — und mit dem „Holländischen Griff“ klappt der Radfahrer-Check sogar im ältesten Auto.',
  },
  {
    id: 'aeb-presafe',
    tabLabel: 'Notbrems & Pre-Safe',
    group: 'Assistenten & Licht',
    kind: 'assist-tech',
    isNew: true,
    category: 'Sicherheit · Kollisionsschutz',
    engine: 'AEB / Aktiver Brems-Assistent',
    title: 'Notbremsassistent & Pre-Safe: Was in den letzten 2 Sekunden passiert',
    intro:
      'Wenn du einen plötzlichen Stau oder Fußgänger eine halbe Sekunde zu spät bemerkst, greift der Notbremsassistent (AEB) schneller ein als jeder Mensch. Systeme wie Mercedes Pre-Safe bereiten sogar schon vor dem Aufprall das ganze Auto vor!',
    disclaimer:
      'Kein System garantiert einen kompletten Unfallstopp — aber selbst 20 km/h weniger Tempo halbieren oft die Aufprallenergie massiv.',
    steps: [
      {
        code: '01',
        title: 'Radar + Kamera berechnen Gefahr',
        shortNote: 'Time-to-Collision',
        detail:
          'Der Bordcomputer misst ständig Abstand und Relativgeschwindigkeit zu Autos, Radfahrern und Fußgängern. Droht ein Einschlag ohne Reaktion des Fahrers, läuft eine dreistufige Kette an.',
        symptom: 'Erst optische/akustische Warnung (rotes Symbol + Piepton) — sofort reagieren!',
        checkTip: 'Verschmutztes Frontemblem (Radar) oder beschlagene Kamera schalten das System kurzzeitig ab.',
      },
      {
        code: '02',
        title: 'Bremskraft verstärken oder Vollbremsung',
        shortNote: 'Bis 100 % Bremsdruck',
        detail:
          'Reagierst du gar nicht, bremst das System automatisch bis zur Vollbremsung ab. Trittst du zwar selbst, aber zu zaghaft, erhöht es den Bremsdruck sofort auf das Maximum.',
        symptom: 'Fehlwarnung in engen Kurven mit Leitplanke oder stehendem Schild kann selten vorkommen — kurz ruhig gegenlenken/Gas geben.',
        checkTip: 'Niemals mit Absicht auf ein Hindernis zufahren, um den Assistenten zu „testen“!',
        accent: true,
      },
      {
        code: '03',
        title: 'Pre-Safe: Das Auto spannt sich an',
        shortNote: 'Vor dem Aufprall!',
        detail:
          'Erkennt das Auto eine akute Gefahr (z. B. Schleudern oder Notbremsung), strafft es schon VOR dem Crash reversibel die Gurte, stellt Beifahrersitze aufrecht und schließt Fenster/Schiebedach!',
        symptom: 'Spürt man einen kurzen Ruck am Gurt nach starkem Bremsen — das System arbeitet genau richtig.',
        checkTip: 'Manche Systeme spielen sogar ein kurzes Schutzrauschen (Pre-Safe Sound) ab, um dein Innenohr vor dem Knall zu schützen.',
      },
      {
        code: '04',
        title: 'Nach dem Stopp: Multikollisionsbremse',
        shortNote: 'Zweitcrash verhindern',
        detail:
          'Löst der Airbag aus, bremsen moderne Fahrzeuge automatisch weiter bis zum Stillstand, damit man nach dem ersten Stoß nicht unkontrolliert in den Gegenverkehr rollt.',
        symptom: 'Warnblinkanlage und Notruf (eCall) gehen oft automatisch mit an.',
        checkTip: 'Assistenten im Alltag immer eingeschaltet lassen — genau für die eine unachtsame Sekunde sind sie gemacht.',
      },
    ],
    takeaway:
      'Warnung → selbstständige Vollbremsung → Gurt straffen & Fenster zu (Pre-Safe) → Zweitcrash verhindern. Modernste Lebensretter!',
  },
  {
    id: 'tpms-rdks-systems',
    tabLabel: 'RDKS / Reifendruck',
    group: 'Assistenten & Licht',
    kind: 'assist-tech',
    isNew: true,
    category: 'Sicherheit · Sensorik am Rad',
    engine: 'RDKS (aktiv vs. passiv)',
    title: 'Reifendruckkontrolle (RDKS): Direkt vs. indirekt — wo liegt der Unterschied?',
    intro:
      'Seit Ende 2014 ist ein Reifendruck-Kontrollsystem (RDKS) in allen Neuwagen Pflicht. Trotzdem sorgt es beim Reifenwechsel ständig für Fragezeichen — weil es zwei völlig unterschiedliche Techniken gibt!',
    disclaimer:
      'Auch mit aktivem RDKS sollte der Luftdruck regelmäßig kalt an der Tankstelle kontrolliert werden.',
    steps: [
      {
        code: '01',
        title: 'Indirekt (passiv über ABS-Sensoren)',
        shortNote: 'Ohne Sensor im Rad',
        detail:
          'Verliert ein Reifen Luft, wird sein Abrollumfang winzig kleiner — er dreht sich schneller als die anderen drei. Der ABS-Raddrehzahlsensor erkennt den Unterschied und schlägt Alarm.',
        symptom: 'Günstig beim Reifenwechsel (keine extra Sensoren!), aber erkennt schleichenden Druckverlust an allen 4 Rädern gleichzeitig schwer.',
        checkTip: 'Nach JEDEM Reifenwechsel oder Aufpumpen im Bordmenü neu „abspeichern / anlernen“!',
      },
      {
        code: '02',
        title: 'Direkt (aktiv mit Funk-Sensor im Ventil)',
        shortNote: 'Exakter bar-Wert!',
        detail:
          'In jedem Rad sitzt ein kleiner Druck- und Temperatursensor direkt am Ventil. Er funkt den exakten Wert live ans Auto — meist bis auf 0,1 bar genau (typisch bei Mercedes!).',
        symptom: 'Warnt blitzschnell sogar bei sehr kleinem Nagel-Druckverlust im Stand oder auf der Autobahn.',
        checkTip: 'Ehrlicher Nachteil: Die eingegossene Batterie hält ca. 5–7 Jahre, danach müssen Sensoren ersetzt werden.',
        accent: true,
      },
      {
        code: '03',
        title: 'Kälte-Effekt im Herbst/Winter',
        shortNote: 'Kein Defekt!',
        detail:
          'Sinkt die Außentemperatur um 10 °C, fällt der Reifendruck physikalisch um etwa 0,1 bar! Deswegen leuchtet die gelbe RDKS-Warnlampe jeden Oktober morgens bei tausenden Autos gleichzeitig.',
        symptom: 'Meist nur 0,2–0,3 bar zu wenig — an der Tankstelle kalt rundherum sauber korrigieren.',
        checkTip: 'Niemals aus warm gefahrenem Reifen einfach Luft ablassen!',
      },
      {
        code: '04',
        title: 'TÜV-Pflicht & Winterräder',
        shortNote: 'Nicht ignorieren',
        detail:
          'Eine dauerhaft leuchtende RDKS-Warnung oder fehlende Sensoren bei direkt messenden Systemen gelten bei der Hauptuntersuchung als Mangel!',
        symptom: 'Bei gebrauchten Winterkompletträdern vor dem Kauf prüfen, ob funktionierende RDKS-Sensoren drin sind.',
        checkTip: 'Metall-Ventilkappen bei Alusensoren nicht festgammeln lassen — lieber Kunststoffkappen nutzen.',
      },
    ],
    takeaway:
      'Indirekt = ABS-Vergleich (billig, nachpumpen & speichern). Direkt = Funk-Sensor im Rad (0,1 bar genau, aber Batterie hält ca. 5–7 Jahre).',
  },
  {
    id: 'park-360-isa-fatigue',
    tabLabel: '360°, ISA & Müdigkeit',
    group: 'Assistenten & Licht',
    kind: 'assist-tech',
    isNew: true,
    category: 'Technik · Neue Alltags-Helfer',
    engine: 'Moderne Neuwagen-Assistenten',
    title: '360°-Kamera, Verkehrszeichen/ISA & Müdigkeitswarner kurz erklärt',
    intro:
      'Neue Autos piepen und warnen an jeder Ecke — doch drei clevere Systeme erklären wir hier ohne Marketing-Blabla: wie sie arbeiten, wann sie wirklich helfen und warum manche dich manchmal nerven.',
    disclaimer:
      'Verlass dich bei Tempolimits und beim Rangieren immer auf echte Schilder und deinen eigenen Blick.',
    steps: [
      {
        code: '360°',
        title: '360°-Vogelperspektive (4 Kameras)',
        shortNote: 'Zusammengerechnet',
        detail:
          'Je eine Weitwinkelkamera vorne, hinten und in beiden Außenspiegeln wird live zu einer künstlichen Draufsicht zusammengerechnet — perfekt für Felgenschutz an engen Bordsteinen und Parkhäusern.',
        symptom: 'Im Regen oder bei Dreck auf einer Spiegelkamera sieht genau diese Seite kurz verzerrt aus.',
        checkTip: 'Ein Wisch mit dem Finger über die kleine Heck- & Frontlinse wirkt sofort Wunder.',
      },
      {
        code: 'ISA',
        title: 'Tempolimit-Warner (EU-Pflicht)',
        shortNote: 'Seit Juli 2024 neu',
        detail:
          'Neue Pkw in der EU müssen einen intelligenten Geschwindigkeitsassistenten (ISA) haben: Kamera + Kartendaten erkennen Schilder und warnen (meist per Piepton), sobald du zu schnell bist.',
        symptom: 'Falsches Schild im Navi oder nicht erkannte Aufhebung können gelegentlich zu Fehlpiepen führen.',
        checkTip: 'Lässt sich für die aktuelle Fahrt meist über einen Shortcut am Lenkrad/Display stummschalten — startet aber bei jedem Neustart neu.',
        accent: true,
      },
      {
        code: '☕',
        title: 'Müdigkeitswarner (Attention Assist)',
        shortNote: 'Lenkmuster-Analyse',
        detail:
          'Überwacht dein Lenkverhalten in den ersten Minuten: Plötzliches „Nichts-Tun“ gefolgt von hektischen kleinen Korrekturen verrät Mikroschlaf-Risiko — dann erscheint die Kaffeetasse im Tacho!',
        symptom: 'Noch verlässlicher sind Systeme mit kleiner Innenraum-Kamera, die Lidschlag und Blickrichtung beobachten.',
        checkTip: 'Wenn die Kaffeetasse erscheint: nicht wegdrücken — 15 Minuten Pause & frische Luft retten Leben!',
      },
      {
        code: 'eCall',
        title: 'Automatischer Notruf (eCall)',
        shortNote: 'Seit 2018 EU-Pflicht',
        detail:
          'Bei einem schweren Unfall (Airbag-Auslösung) wählt das Auto selbstständig die 112 und sendet automatisch exakte GPS-Koordinaten, Fahrtrichtung und Kraftstoffart — auch wenn niemand mehr sprechen kann.',
        symptom: 'Die kleine Notruf-Pufferbatterie muss irgendwann gewechselt werden (zeigt eine Fehlermeldung im Tacho).',
        checkTip: 'Zusätzlich kann man per SOS-Taste oben im Dach auch bei fremden schweren Unfällen schnell Hilfe holen.',
      },
    ],
    takeaway:
      '360° schützt Felgen, ISA piept bei falschen Schildern manchmal mit, Attention Assist warnt ernsthaft — und eCall ruft im Notfall automatisch die 112.',
  },

  // ========== HYBRID-SERIE (VERKNÜPFT: TEIL 1 BIS 5) ==========
  {
    id: 'hybrid-part1-mhev',
    tabLabel: 'Hybrid 1/5: Mild-Hybrid',
    group: 'Hybrid-Serie (Teil 1–5)',
    kind: 'cutaway',
    isNew: true,
    category: 'Hybrid-Serie · Teil 1 von 5',
    engine: '48V Mild-Hybrid (MHEV / ISG)',
    title: 'Hybrid-Serie Teil 1/5: Mild-Hybrid (48V) — was er wirklich kann (und was nicht)',
    intro:
      '„Hybrid“ steht heute auf fast jedem zweiten Neuwagen — aber ein 48V Mild-Hybrid ist KEIN echtes E-Auto auf Kurzstrecke! In Teil 1 unserer 5-teiligen Serie schauen wir ins Innere von Startergenerator & 48V-Akku.',
    image: '/src/assets/images/diag_mhev_48v_1798341702121.jpg',
    imageAlt:
      '3D-Schnittgrafik eines 48V-Mild-Hybrid-Antriebs mit kompaktem integriertem Startergenerator zwischen Motor und Getriebe, rotem 48V-Kabel, kleinem Lithium-Akku und DC-DC-Wandler',
    disclaimer:
      'Schematische Funktionsdarstellung · Verknüpfte Hybrid-Serie: weiter in Teil 2/5 (Voll-Hybrid / HEV).',
    hotspots: [
      {
        number: '1',
        label: 'ISG / Startergenerator (ca. 10–17 kW)',
        x: 50,
        y: 56,
        role: 'Sitzt als flache E-Scheibe direkt zwischen Motor und Getriebe (oder per Riemen vorne als RSG). Er startet den Motor lautlos und gibt beim Anfahren einen kurzen „Boost“.',
        symptom: 'Spürbar weicheres Start-Stopp und besseres Ansprechen aus dem Drehzahlkeller — aber kaum alleiniges E-Fahren!',
        checkTip: 'Ersetzt klassischen Anlasser und Lichtmaschine in einem kompakten Bauteil.',
      },
      {
        number: '2',
        label: 'Kleiner 48V-Lithium-Akku (~0,5–1 kWh)',
        x: 24,
        y: 28,
        role: 'Speichert beim Bremsen und Ausrollen (Segeln) zurückgewonnene Energie. Winzig klein — reicht nicht für kilometerlange E-Fahrten.',
        symptom: 'Vorteil: kaum Mehrgewicht, kein Ladekabel nötig. Nachteil: echte Ersparnis im Alltag oft nur ca. 0,3–0,7 l/100 km!',
        checkTip: 'Achtung im Alter: Fällt der 48V-Akku oder die Elektronik aus, ist die Reparatur spürbar teurer als eine 12V-Batterie.',
      },
      {
        number: '3',
        label: 'DC/DC-Wandler (48V → 12V)',
        x: 42,
        y: 22,
        role: 'Versorgt die normale 12V-Bordelektronik (Licht, Radio, Steuergeräte) aus dem 48V-Netz.',
        symptom: 'Störungen im 48V-Bordnetz können bei manchen Modellen sofort zu „Weiterfahrt nicht möglich“-Meldungen führen.',
        checkTip: 'Bei langen Standzeiten (Urlaub) auf den Ladezustand achten — tiefentladene 48V-Akkus schalten sich ab.',
      },
      {
        number: '4',
        label: 'Verbrennungsmotor bleibt Hauptantrieb',
        x: 71,
        y: 40,
        role: 'Der Benziner oder Diesel leistet praktisch die gesamte Arbeit — der E-Teil unterstützt nur beim Boosten, Starten und Segeln.',
        symptom: 'Wer einen „echten“ Stromer für die Stadt erwartet, ist vom Mild-Hybrid enttäuscht.',
        checkTip: 'Weiter in Teil 2/5: Was ein ECHTER Voll-Hybrid (HEV) im Vergleich dazu besser kann!',
      },
    ],
    takeaway:
      'Mild-Hybrid (48V) = sanfter Start-Stopp + kleiner Boost + ~0,5 l Ersparnis, ohne Stecker. Weiter geht’s in Teil 2/5: Voll-Hybrid (HEV)!',
  },
  {
    id: 'hybrid-part2-hev',
    tabLabel: 'Hybrid 2/5: Voll-Hybrid',
    group: 'Hybrid-Serie (Teil 1–5)',
    kind: 'hybrid-series',
    isNew: true,
    category: 'Hybrid-Serie · Teil 2 von 5',
    engine: 'Voll-Hybrid (HEV · ohne Stecker)',
    title: 'Hybrid-Serie Teil 2/5: Voll-Hybrid (HEV) — wann er wirklich glänzt',
    intro:
      'Nach dem kleinen Mild-Hybrid (Teil 1) kommt jetzt der echte Voll-Hybrid: Er lädt sich komplett selbst beim Bremsen und Fahren, rollt in der Stadt wirklich rein elektrisch an — und braucht niemals eine Steckdose.',
    disclaimer:
      'Verknüpfte Hybrid-Serie · Zurück: Teil 1/5 (Mild-Hybrid) · Weiter: Teil 3/5 (Plug-in-Hybrid / PHEV).',
    steps: [
      {
        code: '01',
        title: 'Aufbau: parallel vs. Leistungsverzweigung',
        shortNote: 'Kein Kabel nötig',
        detail:
          'Größerer E-Motor (ca. 40–100+ kW) und ca. 1–2 kWh Akku: Beide Antriebe können einzeln oder gemeinsam antreiben (bekannt z. B. durch das Planetengetriebe ohne klassische Kupplung).',
        symptom: 'Im Stop-and-Go der Stadt schaltet sich der Verbrenner oft für Minuten komplett ab!',
        checkTip: 'Großer Pluspunkt für Zuverlässigkeit: Viele HEVs haben weder Anlasser, Kupplung noch Zweimassenschwungrad.',
      },
      {
        code: '02',
        title: 'Stärke: Stadtverkehr & Landstraße',
        shortNote: 'Oft 4–5 l/100 km real',
        detail:
          'Jedes Bremsen lädt den Akku nach (Rekuperation) und das Auto nutzt den Strom beim nächsten Anfahren. Genau in der Stadt, wo normale Benziner saufen, spart der HEV am meisten!',
        symptom: 'Bremsbeläge halten oft extrem lange — manchmal rosten die Scheiben hinten sogar vor lauter Rekuperation.',
        checkTip: 'Ab und zu bewusst kräftiger bremsen hält die Bremsscheiben schön blank.',
        accent: true,
      },
      {
        code: '03',
        title: 'Schwäche: schnelle Autobahn',
        shortNote: 'Wenig Vorteil bei 160',
        detail:
          'Bei dauerhaftem Schnellfahren auf der Autobahn kann der Akku nicht mehr rekuperieren — der Benziner arbeitet allein und der Verbrauchsvorteil schrumpft stark zusammen (teils lauteres „Gummiband“-Hochdrehen).',
        symptom: 'Für reine Außendienstler mit 90 % Autobahn ist ein sparsamer Diesel meist überlegen.',
        checkTip: 'Stärke genau dort nutzen, wofür er gebaut ist: Stadt, Stau, Pendeln & Landstraße.',
      },
      {
        code: '04',
        title: 'Übergang zu Teil 3/5: Der Stecker!',
        shortNote: 'Was fehlt noch?',
        detail:
          'Weil der HEV-Akku klein ist (~1–2 kWh), reicht er rein elektrisch nur für wenige Kilometer. Wer seine komplette tägliche Strecke elektrisch fahren will, landet beim Plug-in-Hybrid — mit ganz neuen Vor- und Nachteilen!',
        symptom: 'Doppelt so große Technik = auch beim Kauf & späteren Reparaturen genau hinsehen.',
        checkTip: 'Weiter in Teil 3/5: Plug-in-Hybrid (PHEV) — Traum oder Kostenfalle?',
      },
    ],
    takeaway:
      'Voll-Hybrid (HEV) = super in der Stadt, extrem alltagstauglich ohne Ladekabel, aber schwächer bei Vollgas-Autobahn. Weiter in Teil 3/5: Plug-in-Hybrid!',
  },
  {
    id: 'hybrid-part3-phev',
    tabLabel: 'Hybrid 3/5: Plug-in',
    group: 'Hybrid-Serie (Teil 1–5)',
    kind: 'cutaway',
    isNew: true,
    category: 'Hybrid-Serie · Teil 3 von 5',
    engine: 'Plug-in-Hybrid (PHEV · mit Stecker)',
    title: 'Hybrid-Serie Teil 3/5: Plug-in-Hybrid — genial mit Wallbox, Falle ohne!',
    intro:
      'In Teil 1 & 2 ging alles ohne Kabel. Der Plug-in-Hybrid (PHEV) schleppt einen echten großen Akku (ca. 12–30 kWh) UND einen kompletten Verbrenner mit — genial für tägliche Pendler mit Steckdose, aber teuer wenn man nie lädt.',
    image: '/src/assets/images/diag_phev_powertrain_1798341702151.jpg',
    imageAlt:
      '3D-Schnittdarstellung eines Plug-in-Hybrid-Fahrgestells mit Vierzylinder-Benziner und E-Motor vorne sowie großem Hochvolt-Akku im Heckboden mit orange-roten HV-Kabeln',
    disclaimer:
      'Schematische Funktionsdarstellung · Verknüpfte Hybrid-Serie · Zurück: Teil 2/5 · Weiter: Teil 4/5 (Range Extender).',
    hotspots: [
      {
        number: '1',
        label: 'Kompletter Verbrennungsmotor vorne',
        x: 23,
        y: 44,
        role: 'Für Langstrecke & Urlaub übernimmt der Benziner (bei Mercedes teils sogar Diesel-PHEV!) komplett ohne Reichweitenangst.',
        symptom: 'Achtung: Im Mischbetrieb schaltet sich der Motor oft kalt direkt auf der Autobahn mit Last zu — genau das stresst den Motor!',
        checkTip: 'Wer weiß, dass es gleich auf die Autobahn geht: vorher gezielt auf Hybrid/Charge stellen statt kalt Vollgas im E-Modus zu starten.',
      },
      {
        number: '2',
        label: 'Starker E-Motor im Getriebe',
        x: 39,
        y: 50,
        role: 'Fährt moderne PHEVs oft 60–110 km rein elektrisch — lautlos und spritzig durch die ganze Arbeitswoche.',
        symptom: 'Ohne regelmäßiges Laden fährt man nur einen schweren Verbrenner mit leerem Ballast.',
        checkTip: 'Die ehrliche Rechnung: täglich laden = super günstig · nie laden = 1,5–2,5 l MEHR Verbrauch als ohne Hybrid!',
      },
      {
        number: '3',
        label: 'Hochvolt-Kabel (orange / rot)',
        x: 54,
        y: 48,
        role: 'Verbindet Akku, Leistungselektronik und E-Motor unter ca. 350–400 V Gleichspannung. Niemals selbst öffnen oder beschädigen!',
        symptom: 'Arbeiten an HV-Bauteilen dürfen nur speziell geschulte Hochvolt-Techniker durchführen.',
        checkTip: 'Auf Marderbiss oder Beschädigungen im Unterboden achten — orange Kabel sind streng geschützt.',
      },
      {
        number: '4',
        label: 'Großer PHEV-Akku (~200–300 kg extra!)',
        x: 64,
        y: 38,
        role: 'Sitzt im Heck oder Unterboden — kostet spürbar Kofferraumvolumen und macht das Auto deutlich schwerer (Bremsen, Reifen, Fahrwerk).',
        symptom: 'Doppelte Wartung: Ölservice + Zündkerzen + Auspuff UND komplettes Hochvolt-System + Bordlader!',
        checkTip: 'Weiter in Teil 4/5: Gibt es ein System, das noch einfacher koppelt? Der Range Extender (EREV)!',
      },
    ],
    takeaway:
      'PHEV lohnt sich NUR, wenn du fast täglich lädst! Ohne Steckdose zahlst du mehr Gewicht, weniger Kofferraum, doppelte Technik & höheren Verbrauch. Weiter: Teil 4/5!',
  },
  {
    id: 'hybrid-part4-erev',
    tabLabel: 'Hybrid 4/5: Range Extender',
    group: 'Hybrid-Serie (Teil 1–5)',
    kind: 'hybrid-series',
    isNew: true,
    category: 'Hybrid-Serie · Teil 4 von 5',
    engine: 'Serieller Hybrid / EREV',
    title: 'Hybrid-Serie Teil 4/5: Range Extender (EREV) — Benzinmotor nur als Stromgenerator',
    intro:
      'Nach Mild-, Voll- und Plug-in-Hybrid kommt eine schlaue Sonderform: Beim seriellen Hybrid bzw. Range Extender treibt der Verbrenner die Räder gar nicht mehr direkt an — er läuft nur noch als ruhiger Bord-Generator!',
    disclaimer:
      'Verknüpfte Hybrid-Serie · Zurück: Teil 3/5 (PHEV) · Weiter: Teil 5/5 (Der große Hybrid-Vergleich).',
    steps: [
      {
        code: '01',
        title: 'Prinzip: Räder IMMER elektrisch!',
        shortNote: 'Kein Schaltgetriebe',
        detail:
          'Du fährst zu 100 % wie ein echtes E-Auto: direktes Drehmoment, kein Ruckeln, kein klassisches Mehrstufen-Getriebe. Wenn der Akku leer wird, springt ein kleiner Benziner an und lädt einfach nach!',
        symptom: 'Fühlt sich im Alltag erstaunlich geschmeidig und leise an.',
        checkTip: 'Bekannt z. B. von Nissan e-POWER, früher BMW i3 REx oder vielen neuen Langstrecken-Modellen.',
      },
      {
        code: '02',
        title: 'Stärke: Motor im besten Wirkungsgrad',
        shortNote: 'Optimaler Drehzahlbereich',
        detail:
          'Weil der Verbrenner mechanisch nicht mehr an dein Tempo gekoppelt ist, kann er ruhig und konstant in seinem sparsamsten Drehzahlfenster laufen.',
        symptom: 'In Stadt und Landstraße oft extrem harmonisch und sparsam.',
        checkTip: 'Kein Reichweitenstress im Urlaub — einfach nachtanken und weiterfahren.',
        accent: true,
      },
      {
        code: '03',
        title: 'Ehrlicher Nachteil: Umwandlungsverluste',
        shortNote: 'Strom → Akku → Motor',
        detail:
          'Auf schneller Autobahn verliert man bei jedem Umwandlungsschritt (Sprit → Mechanik → Generator → Akku → E-Motor) etwas Energie. Dort ist ein direkter Diesel/Benziner oft effizienter.',
        symptom: 'Bei leerem Akku und langer Steigung kann der kleine Generator teils merklich hochdrehen.',
        checkTip: 'Deshalb immer auf die realistischen Autobahn-Verbrauchstests statt nur auf WLTP schauen!',
      },
      {
        code: '04',
        title: 'Weiter in Teil 5/5: Das ehrliche Fazit',
        shortNote: 'Welcher passt zu dir?',
        detail:
          'Mild, Voll, Plug-in oder Range Extender — am Ende bleibt eine einzige Frage: Wie viele Kilometer fährst du täglich, wo kannst du laden und wie lange willst du das Auto halten?',
        symptom: 'Genau das fassen wir im Finale unserer 5-teiligen Serie glasklar zusammen!',
        checkTip: 'Weiter in Teil 5/5: Welcher Hybrid lohnt sich für wen wirklich?',
      },
    ],
    takeaway:
      'Range Extender (EREV) = E-Auto-Fahrgefühl ohne Getriebe + Tanken auf Langstrecke, aber leichte Verluste bei Vollgas-Autobahn. Finale in Teil 5/5!',
  },
  {
    id: 'hybrid-part5-verdict',
    tabLabel: 'Hybrid 5/5: Vergleich',
    group: 'Hybrid-Serie (Teil 1–5)',
    kind: 'hybrid-series',
    isNew: true,
    category: 'Hybrid-Serie · Teil 5 von 5 (Finale)',
    engine: 'MHEV vs. HEV vs. PHEV vs. EREV',
    title: 'Hybrid-Serie Teil 5/5: Das ehrliche Fazit — welcher Hybrid lohnt sich wirklich?',
    intro:
      'Du hast alle vier Systeme gesehen (Teile 1 bis 4). Hier ist die ungeschönte Kauf-Entscheidungshilfe ohne Verkaufs-Floskeln — inkl. Gewicht, Reparaturrisiko und genau dem Profil, für das sich jeder Typ lohnt.',
    disclaimer:
      'Abschluss der 5-teiligen Hybrid-Serie · Weiter geht’s direkt in der nächsten Serie: „E-Auto Faktencheck“ (Teil 1–6)!',
    steps: [
      {
        code: '48V',
        title: 'Mild-Hybrid (MHEV) kaufen, wenn…',
        shortNote: 'Günstigster Einstieg',
        detail:
          '…du einfach einen modernen Verbrenner ohne Ladekabel willst und dich über weicheres Start-Stopp + ~0,5 l weniger Verbrauch freust. Achte nach Ablauf der Garantie aber auf mögliche 48V-Komponenten-Kosten.',
        symptom: 'Kein echtes E-Fahren — rein ein kleiner Helfer.',
        checkTip: 'Beste Alternative, wenn du oft Autobahn fährst und keinen Stecker hast.',
      },
      {
        code: 'HEV',
        title: 'Voll-Hybrid (HEV) kaufen, wenn…',
        shortNote: 'Stadt-Champion',
        detail:
          '…du viel Stadt & Landstraße fährst, keine Wallbox hast und niedrigen Verbrauch bei hoher Zuverlässigkeit willst (wenige klassische Verschleißteile!).',
        symptom: 'Bei 160+ auf der Autobahn kein großer Sparvorteil mehr.',
        checkTip: 'Einer der stressfreiesten Alltagsantriebe ohne Ladezwang.',
        accent: true,
      },
      {
        code: 'PHEV',
        title: 'Plug-in (PHEV) NUR kaufen, wenn…',
        shortNote: 'Heimstrom ist Pflicht!',
        detail:
          '…du zu Hause oder im Büro täglich günstig laden kannst, deine Pendelstrecke im E-Bereich liegt und du trotzdem Urlaubs-Reichweite brauchst. Sonst ist ein PHEV zu schwer und im Alter komplex (doppelte Technik!).',
        symptom: 'Vorsicht beim Gebrauchtkauf: Wie oft wurde der Akku ge-/entladen? Akku-Zustand (SoH) prüfen lassen!',
        checkTip: 'Als Firmenwagen oft steuerlich günstig — privat nur mit eigenem Ladepunkt sinnvoll.',
      },
      {
        code: 'EREV',
        title: 'Oder gleich voll elektrisch?',
        shortNote: 'Übergang zur nächsten Serie',
        detail:
          'Viele stellen nach der Rechnung fest: „Zwei komplette Antriebe (Verbrenner + Akku + Elektronik) kosten im Alter doppelt Geld.“ Genau deshalb klären wir jetzt in der nächsten Serie alle Fakten rund ums E-Auto!',
        symptom: 'Hybrid ist eine clevere Brücke — aber selten die einfachste Mechanik.',
        checkTip: 'Direkt weiterschauen: E-Auto Faktencheck Teil 1/6 (Verbrauch & Reichweite)!',
      },
    ],
    takeaway:
      'Kurz & ehrlich: Ohne Ladekabel → HEV oder Diesel/Benziner. Mit Wallbox & kurzer Pendelstrecke → PHEV (oder direkt E-Auto!).',
  },

  // ========== E-AUTO FAKTENCHECK (VERKNÜPFT: TEIL 1 BIS 6) ==========
  {
    id: 'ev-part1-consumption-range',
    tabLabel: 'E-Auto 1/6: Reichweite',
    group: 'E-Auto Faktencheck (1–6)',
    kind: 'cutaway',
    isNew: true,
    category: 'E-Auto Faktencheck · Teil 1 von 6',
    engine: 'Realität vs. Prospekt',
    title: 'E-Auto Teil 1/6: Echter Verbrauch & Reichweite (Sommer, Winter & 130 km/h)',
    intro:
      'Im Prospekt stehen „600 km nach WLTP“ — auf der winterlichen Autobahn bist du plötzlich nach 340 km an der Ladesäule. Keine Lüge, aber reine Physik! So liest du echte Reichweiten vor dem Kauf sofort richtig.',
    image: '/src/assets/images/diag_ev_skate_battery_1798341703799.jpg',
    imageAlt:
      '3D-Schnittdarstellung einer Elektroauto-Plattform mit offenem Unterboden-Akku, prismatischen Zellmodulen, roter Kühlplatte sowie vorderem und hinterem E-Antrieb',
    disclaimer:
      'Schematische Funktionsdarstellung · Verknüpfte Serie (Teil 1/6) · Werte sind typische Praxis-Richtwerte je nach Modell & Größe.',
    hotspots: [
      {
        number: '1',
        label: 'Netto-Akku (z. B. 75 kWh nutzbar)',
        x: 45,
        y: 36,
        role: 'Achte immer auf kWh NETTO (wirklich nutzbar), nicht brutto! Typischer Alltags-Realverbrauch: Sommer ~15–20 kWh/100 km · Autobahn 130 km/h ~19–25 kWh · Winter ~20–28 kWh.',
        symptom: 'Realistische Langstrecken-Formel: Netto-kWh ÷ Verbrauch × 100 — und von 80 % auf 10 % sind es nur 70 % des Akkus!',
        checkTip: 'Beispiel: 75 kWh netto × 0,70 = 52 kWh → bei 21 kWh/100 km ca. 250 km zwischen zwei schnellen Ladestopps!',
      },
      {
        number: '2',
        label: 'Kühlplatte & Winter-Heizung',
        x: 54,
        y: 58,
        role: 'Ein Verbrenner heizt gratis mit Abwärme — ein E-Auto muss Strom aus dem Akku verheizen (Wärmepumpe spart hier im Winter spürbar!).',
        symptom: 'Bei Minusgraden und Kurzstrecke schrumpft die Reichweite oft um ca. 20–35 % — bei kalter Kurzstrecke manchmal noch mehr.',
        checkTip: 'Tipp: Sitz- und Lenkradheizung nutzen statt den ganzen Innenraum auf 24 °C aufzuheizen!',
      },
      {
        number: '3',
        label: 'E-Antrieb & Tempo-Physik',
        x: 27,
        y: 52,
        role: 'In der Stadt ist der E-Motor extrem effizient (~85–90 %!). Auf der Autobahn explodiert der Luftwiderstand im Quadrat — 160 km/h kosten drastisch mehr Strom als 120 km/h.',
        symptom: 'Lustig aber wahr: Oft bist du mit 120–130 km/h & weniger Ladestopps genauso schnell am Ziel wie mit 160 km/h!',
        checkTip: 'Aerodynamik (Limousine vs. Schrankwand-SUV) zählt beim E-Auto doppelt.',
      },
      {
        number: '4',
        label: 'Ladeverluste nicht vergessen!',
        x: 74,
        y: 32,
        role: 'Du bezahlst an der Wallbox oder Säule oft ca. 8–15 % mehr kWh, als wirklich im Akku landen (Wärme, Umwandlung, Akkutemperierung).',
        symptom: 'Bordcomputer zeigt 17 kWh/100 km — auf der Stromrechnung stehen real eher ~19–20 kWh!',
        checkTip: 'Weiter in Teil 2/6: Was kostet das E-Auto unterm Strich WIRKLICH pro Kilometer?',
      },
    ],
    takeaway:
      'Merksatz: WLTP × 0,75 (Sommer-Autobahn) oder × 0,60 (Winter). Für echte Stopps immer nur 10 → 80 % rechnen! Weiter in Teil 2/6: Echte Kosten!',
  },
  {
    id: 'ev-part2-real-costs',
    tabLabel: 'E-Auto 2/6: Kosten',
    group: 'E-Auto Faktencheck (1–6)',
    kind: 'ev-facts',
    isNew: true,
    category: 'E-Auto Faktencheck · Teil 2 von 6',
    engine: 'Reale Kostenrechnung (DE)',
    title: 'E-Auto Teil 2/6: Echte Kosten — Wallbox-Sparen vs. Schnelllader-Schock!',
    intro:
      '„E-Autos sind spottbillig“ und „Strom ist teurer als Diesel“ — beides stimmt je nach Steckdose! Hier ist die nackte, ehrliche Beispielrechnung pro 100 km ohne Schönrechnerei.',
    disclaimer:
      'Verknüpfte Serie (Teil 2/6) · Zurück: Teil 1/6 · Richtwerte abhängig von aktuellem Strom-/Kraftstoffpreis & Tarif (inkl. Ladeverlusten).',
    steps: [
      {
        code: 'HEI',
        title: 'Zu Hause / PV: unschlagbar günstig',
        shortNote: 'ca. 30–35 ct/kWh (PV ~8–12 ct)',
        detail:
          'Bei 20 kWh realem Verbrauch (inkl. Ladeverlust) zahlst du an der eigenen Wallbox ~6–7 €/100 km — mit eigener Solaranlage sogar nur ca. 2 €/100 km! Da kommt kein Verbrenner ran.',
        symptom: 'Ein vergleichbarer Benziner (7 l × 1,75 €) liegt bei ca. 12 €/100 km, ein Diesel (6 l × 1,65 €) bei ca. 10 €/100 km.',
        checkTip: 'Heimstrom-Möglichkeit entscheidet über fast die gesamte Ersparnis!',
        accent: true,
      },
      {
        code: 'HPC',
        title: 'Öffentlicher Schnelllader: oft genauso teuer!',
        shortNote: 'ca. 55–89 ct/kWh ohne Abo',
        detail:
          'Ohne Lade-Abo kosten 20 kWh an der Autobahn schnell 12–17 €/100 km — teurer als ein sparsamer Diesel! Mit Monats-Abo (~40–50 ct/kWh) landest du bei fairen ~8–10 €/100 km.',
        symptom: 'Der Tarifdschungel ist aktuell das größte Alltags-Ärgernis für Mieter ohne eigene Wallbox.',
        checkTip: 'Immer vor langen Fahrten einen einzigen passenden Tarif/Abo statt teurem Ad-hoc-Preis nutzen!',
      },
      {
        code: 'PRO',
        title: 'Wo das E-Auto wirklich spart',
        shortNote: 'Steuer & Inspektion',
        detail:
          'Keine Kfz-Steuer bis Ende 2030 (für bis 2025 erstzugelassene Pkw, zeitlich begrenzte Befreiung), kein Ölwechsel, keine Zündkerzen, kein Zahnriemen, kein Auspuff/DPF/AGR/Injektor! THG-Quote bringt jährlich ein kleines Plus.',
        symptom: 'Manche Werkstätten verlangen trotzdem hohe Inspektionspreise — vorher immer Preise vergleichen!',
        checkTip: 'Verschleiß an Bremsen ist gering, an Reifen (durch hohes Gewicht & Drehmoment) teils etwas höher.',
      },
      {
        code: 'CON',
        title: 'Wo das E-Auto TEURER sein kann',
        shortNote: 'Wertverlust & Versicherung',
        detail:
          'Vollkasko-Einstufungen liegen teils über Verbrennern (teure Reparatur nach kleinem Unterboden-/Sensor-Crash!). Außerdem war der Wertverlust bei jungen E-Autos zuletzt kräftig — ideal für Gebrauchtkäufer, bitter für Neukäufer.',
        symptom: 'Neupreis-Vorteile kippen je nach Haltedauer, Fahrleistung und Stromtarif komplett.',
        checkTip: 'Weiter in Teil 3/6: Wie lange hält der teure Akku eigentlich wirklich?',
      },
    ],
    takeaway:
      'Heimstrom/PV = extrem günstig. Nur teurer Schnelllader ohne Abo = teurer als Diesel! Immer Gesamtkosten inkl. Versicherung & Wertverlust rechnen. Weiter: Teil 3/6!',
  },
  {
    id: 'ev-part3-battery-life',
    tabLabel: 'E-Auto 3/6: Akku-Leben',
    group: 'E-Auto Faktencheck (1–6)',
    kind: 'ev-facts',
    isNew: true,
    category: 'E-Auto Faktencheck · Teil 3 von 6',
    engine: 'Degradation, Garantie & Kosten',
    title: 'E-Auto Teil 3/6: Wie lange hält der Akku — und was kostet ein Defekt?',
    intro:
      'Die größte Angst vieler Käufer: „Nach 5 Jahren ist der Akku tot und ich kann das Auto wegwerfen!“ Die ehrliche Wahrheit liegt wie so oft genau in der Mitte zwischen Panikmache und Schönfärberei.',
    disclaimer:
      'Verknüpfte Serie (Teil 3/6) · Zurück: Teil 2/6 · Typische Erfahrungen aktueller flüssiggekühlter HV-Akkus (nicht alte ungekühlte Frühmodelle!).',
    steps: [
      {
        code: 'SoH',
        title: 'Normale Alterung (Degradation)',
        shortNote: 'Oft 85–92 % nach 150 tkm',
        detail:
          'Die meisten modernen E-Auto-Akkus verlieren anfangs ca. 5–8 % Kapazität, flachen dann ab und liegen nach 150.000–200.000 km häufig noch deutlich über 80–85 % Restgesundheit (SoH = State of Health).',
        symptom: 'Frühe Modelle ohne aktive Akkukühlung alterten deutlich schneller als heutige Plattformen.',
        checkTip: 'Beim Gebrauchtkauf IMMER ein unabhängiges Akku-Zertifikat (SoH-Test) vorlegen lassen!',
      },
      {
        code: '8 J.',
        title: 'Garantie: meist 8 Jahre / 160.000 km',
        shortNote: 'Ab ca. 70 % SoH',
        detail:
          'Fast alle Hersteller geben 8 Jahre oder 160.000 km Garantie auf den HV-Akku (meist mindestens 70 % Restkapazität). Danach wird es aber genau wie bei einem Motorschaden außerhalb der Garantie spannend.',
        symptom: 'Ein kompletter Tausch-Akku beim Vertragshändler kann 12.000–25.000 € kosten!',
        checkTip: 'Zum Glück lassen sich bei vielen modernen Akkus auch einzelne Zellmodule tauschen statt des ganzen Packs.',
        accent: true,
      },
      {
        code: '20–80',
        title: 'So bleibt dein Akku lange fit',
        shortNote: '3 simple Regeln',
        detail:
          '1. Im Alltag möglichst zwischen 20 % und 80 % pendeln. 2. Nicht tagelang randvoll auf 100 % in der Sommersonne stehen lassen (Ausnahme: LFP-Akkus ab und zu voll zum Kalibrieren!). 3. Vor der Langstrecke erst direkt vor Abfahrt auf 100 % laden.',
        symptom: 'Extreme Hitze + 100 % Ladestand über Tage lässt die Zellen am schnellsten altern.',
        checkTip: 'Moderates AC-Laden zu Hause schont den Akku zusätzlich — aber Schnellladen im Urlaub ist völlig okay.',
      },
      {
        code: '2nd',
        title: 'Was passiert mit alten Akkus?',
        shortNote: 'Kein Sondermüll!',
        detail:
          'Ein Akku mit 70 % Restleistung ist im Auto vielleicht knapper — als stationärer Haus- oder Netzspeicher läuft er noch 10+ Jahre weiter! Danach werden über 90 % der wertvollen Metalle recycelt.',
        symptom: 'Die größte reale Reparaturfalle sind oft nicht die Zellen, sondern einzelne Bordlader, Kühlventile oder Steuergeräte.',
        checkTip: 'Weiter in Teil 4/6: AC vs. DC, kW vs. kWh und warum das Laden ab 80 % so langsam wird!',
      },
    ],
    takeaway:
      'Gekühlte Akkus halten deutlich länger als ihr Ruf (oft 200.000+ km). Risiko ist nicht die normale Alterung, sondern ein seltener Defekt nach der Garantie! Weiter: Teil 4/6!',
  },
  {
    id: 'ev-part4-charging-ccs',
    tabLabel: 'E-Auto 4/6: Laden & CCS',
    group: 'E-Auto Faktencheck (1–6)',
    kind: 'cutaway',
    isNew: true,
    category: 'E-Auto Faktencheck · Teil 4 von 6',
    engine: 'AC vs. DC · CCS2 · Ladekurve',
    title: 'E-Auto Teil 4/6: Laden endlich einfach erklärt (kW, kWh, AC, DC & 80 %)',
    intro:
      '„Warum lädt mein Auto nicht immer mit 250 kW?“ Und was bedeuten die oberen und unteren Löcher im CCS2-Stecker überhaupt? In Teil 4 wird Laden glasklar — ohne Physik-Studium.',
    image: '/src/assets/images/diag_ev_ccs_plug_1798341704332.jpg',
    imageAlt:
      '3D-Makro-Schnittdarstellung eines CCS2-Ladeanschlusses mit kleineren silbernen AC-Pins oben und zwei dicken Kupfer-DC-Schnellladepins mit roten Isolierhülsen unten',
    disclaimer:
      'Schematische Funktionsdarstellung · Verknüpfte Serie (Teil 4/6) · Zurück: Teil 3/6 · Weiter: Teil 5/6 (Die größten E-Auto-Mythen).',
    hotspots: [
      {
        number: '1',
        label: 'AC Typ-2 oben (Wallbox: 11 / 22 kW)',
        x: 40,
        y: 27,
        role: 'Wechselstrom aus der Hausleitung. Das kleine eingebaute Ladegerät im Auto wandelt ihn in Gleichstrom um — perfekt fürs Laden über Nacht.',
        symptom: 'kWh = Tankgröße (Menge) · kW = Zapfpistolen-Dicke (Ladegeschwindigkeit)!',
        checkTip: 'Eine 11-kW-Wallbox lädt in ~7 Stunden problemlos von 0 auf 100 % über Nacht.',
      },
      {
        number: '2',
        label: 'DC-Pins unten (Schnelllader bis 300+ kW)',
        x: 38,
        y: 72,
        role: 'Die dicken Kupferkontakte jagen Gleichstrom direkt am Bordlader vorbei in den Akku — deshalb sind diese Kabel so dick und oft sogar flüssigkeitsgekühlt.',
        symptom: 'Je nach Auto (400V- vs. 800V-Technik!) dauert 10 → 80 % heute zwischen 18 und 35 Minuten.',
        checkTip: 'Spitzenwert ≠ Durchschnitt! Auf die Ladekurve (Ø kW von 10–80 %) achten, nicht auf den Werbe-Peak!',
      },
      {
        number: '3',
        label: 'Warum es ab 80 % drastisch langsamer wird',
        x: 54,
        y: 65,
        role: 'Stell dir ein Kino vor: Die ersten Gäste sitzen sofort — die letzten 20 % müssen ewig nach freien Plätzen suchen! Genauso schützt das Auto die Zellen beim Vollmachen.',
        symptom: 'Von 80 % auf 100 % dauert am Schnelllader oft fast genauso lange wie von 10 % auf 80 %!',
        checkTip: 'Goldene Langstreckenregel: Nur bis ~80 % laden, weiterfahren und lieber 1x kurz mehr stecken!',
      },
      {
        number: '4',
        label: 'Akku-Vorkonditionierung im Winter',
        x: 72,
        y: 34,
        role: 'Ein eiskalter Akku nimmt kaum Schnellladeleistung an. Deshalb immer den Schnelllader im Auto-Navi eingeben — dann wärmt das Auto den Akku rechtzeitig vor!',
        symptom: 'Ohne Vorwärmen stehst du bei 0 °C manchmal mit nur 40 kW an einer 300-kW-Säule und wartest ewig.',
        checkTip: 'Weiter in Teil 5/6: Die größten E-Auto-Mythen & Halbwahrheiten im Faktencheck!',
      },
    ],
    takeaway:
      'kWh = Tankgröße, kW = Tempo. Auf Langstrecke immer nur 10 → 80 % laden & Schnelllader im Navi ansteuern (Akku vorwärmen)! Weiter: Teil 5/6!',
  },
  {
    id: 'ev-part5-myths-vs-truth',
    tabLabel: 'E-Auto 5/6: Mythen-Check',
    group: 'E-Auto Faktencheck (1–6)',
    kind: 'ev-facts',
    isNew: true,
    category: 'E-Auto Faktencheck · Teil 5 von 6',
    engine: 'Fakten statt Stammtisch',
    title: 'E-Auto Teil 5/6: Die 4 größten Mythen & Lügen — sachlich zerlegt!',
    intro:
      'Im Internet gibt es bei E-Autos fast nur Schwarz oder Weiß. Wir schauen ganz nüchtern auf die vier lautesten Behauptungen: Was ist wirklich ein Problem — und was ist schlicht erfunden oder übertrieben?',
    disclaimer:
      'Verknüpfte Serie (Teil 5/6) · Zurück: Teil 4/6 · Weiter: Teil 6/6 (Die ehrliche Antriebs-Bilanz).',
    steps: [
      {
        code: 'FEUER',
        title: '„E-Autos brennen ständig ab!“',
        shortNote: 'Mythos (mit ehrlichem Haken)',
        detail:
          'Statistisch brennen E-Autos NICHT häufiger als Verbrenner — eher seltener! ABER der ehrliche Haken stimmt: Wenn ein Lithium-Akku wirklich mal in Brand gerät (Thermal Runaway), ist das Löschen extrem schwer, wasserintensiv und dauert deutlich länger.',
        symptom: 'Ein brennender Verbrenner ist oft schneller aus; beim E-Auto braucht die Feuerwehr teils Container oder viel Kühlzeit.',
        checkTip: 'Fazit: Geringeres Risiko, aber höherer Löschaufwand im Ernstfall.',
      },
      {
        code: 'STAU',
        title: '„Im Winter-Stau erfrierst du nach 1 Stunde!“',
        shortNote: 'Stark übertrieben',
        detail:
          'Die Innenraumheizung im Stand braucht bei Minusgraden meist nur rund 1–2 kW! Ein halbvoller 70-kWh-Akku hält dich locker 15–25+ Stunden angenehm warm (im Notfall noch länger mit Sitzheizung).',
        symptom: 'Nur mit fast leerem 5-%-Akku in einen Schneesturm zu fahren ist natürlich genauso riskant wie mit leerem Benzintank.',
        checkTip: 'Im Winter sicherheitshalber nicht auf den allerletzten Prozenten fahren.',
        accent: true,
      },
      {
        code: 'ÖKO',
        title: '„Ein E-Auto ist nie sauberer als ein Diesel!“',
        shortNote: 'Zu pauschal',
        detail:
          'Der „CO₂-Rucksack“ bei der Akku-Produktion ist real und groß — ein E-Auto startet also eindeutig schlechter als ein Verbrenner! Je nach Strommix & Akkugröße holt es diesen Rückstand aber meist nach ca. 30.000–70.000 km wieder ein (mit Ökostrom früher, mit Kohlestrom deutlich später).',
        symptom: 'Ein 3-Tonnen-Luxus-E-SUV mit 110-kWh-Akku als Zweitwagen ist ökologisch natürlich trotzdem Unsinn.',
        checkTip: 'Merke: Die ehrlichste Ökobilanz hängt immer an Akkugröße, Fahrleistung & Strommix!',
      },
      {
        code: 'NETZ',
        title: '„Unser Stromnetz bricht sofort zusammen!“',
        shortNote: 'Unvollständig',
        detail:
          'Nicht alle laden gleichzeitig um 18 Uhr mit Vollgas. Mit zeitgesteuertem Nachtladen (Wallbox-Lastmanagement) und stückweisem Netzausbau lässt sich ein großer Teil gut abfangen — ABER lokale Engpässe in älteren Wohngebieten und fehlender Ausbau sind echte Aufgaben!',
        symptom: 'Gerade in großen Tiefgaragen älterer Mietshäuser braucht es saubere Lastmanagement-Lösungen.',
        checkTip: 'Weiter in Teil 6/6: Unser ganz persönliches, ehrliches Schlussfazit!',
      },
    ],
    takeaway:
      'Weder Teufelszeug noch perfektes Wunder: Kein Dauerbrand, kein Erfrieren im Stau — aber echte Themen bei Löschaufwand, Akku-Rucksack & Ladeinfrastruktur!',
  },
  {
    id: 'ev-part6-drive-comparison',
    tabLabel: 'E-Auto 6/6: Fazit',
    group: 'E-Auto Faktencheck (1–6)',
    kind: 'ev-facts',
    isNew: true,
    category: 'E-Auto Faktencheck · Teil 6 von 6 (Finale)',
    engine: 'Diesel vs. Benziner vs. Hybrid vs. E',
    title: 'E-Auto Teil 6/6: Diesel, Benziner, Hybrid oder E-Auto — wer gewinnt für DICH?',
    intro:
      'Nach 11 Teilen Hybrid & E-Auto kommt die eine Frage, die jeder stellen sollte: „Was passt zu MEINEM Alltag?“ Es gibt keinen pauschalen Sieger — sondern für jedes Fahrprofil genau einen ehrlichen Gewinner.',
    disclaimer:
      'Abschluss der verknüpften Hybrid- & E-Auto-Reihe · Unabhängige Privat-Einschätzung von schrauber-turke.de.',
    steps: [
      {
        code: 'DIESEL',
        title: 'Diesel (z. B. OM642 / OM651)',
        shortNote: 'Langstrecke & Hänger',
        detail:
          'Unschlagbar bei schweren Anhängern (3,5 t!), langen Autobahnetappen über 800 km ohne Stopp und 25.000+ km/Jahr. ABER: Kurzstrecke killt DPF, AGR und Glühsystem — dort wird der Diesel zur Kostenfalle.',
        symptom: 'Unter 15 km Arbeitsweg täglich? Bitte keinen modernen Diesel kaufen!',
        checkTip: 'Auf echter Langstrecke weiter schwer zu schlagen.',
      },
      {
        code: 'BENZ',
        title: 'Benziner / Voll-Hybrid (HEV)',
        shortNote: 'Ohne Wallbox & wenig km',
        detail:
          'Günstig, flexibel, schnell getankt und verträgt Kurzstrecke deutlich besser als ein Diesel. Als Voll-Hybrid (HEV) im Stadtverkehr extrem sparsam und wartungsarm ohne jedes Ladekabel.',
        symptom: 'Achte bei modernen Direkteinspritzern auf pünktliche Ölwechsel (Verkokung/Kette).',
        checkTip: 'Solider Allrounder für Mieter ohne eigene Lademöglichkeit.',
      },
      {
        code: 'PHEV',
        title: 'Plug-in-Hybrid (PHEV)',
        shortNote: 'Nur mit Steckdose!',
        detail:
          'Macht Sinn, wenn du täglich elektrisch pendelst, zu Hause/im Büro lädst und mehrmals im Jahr weit in den Urlaub fährst. Ohne regelmäßiges Laden vereint er leider die Nachteile beider Welten.',
        symptom: 'Komplexeste Technik im Alter (doppeltes Risiko nach Garantie).',
        checkTip: 'Gebraucht nur mit sauberer Lade-Historie und Akku-Check kaufen.',
      },
      {
        code: 'E-AUTO',
        title: 'E-Auto (BEV)',
        shortNote: 'Champion mit Heimstrom!',
        detail:
          'Wer zu Hause oder mit PV-Anlage lädt, fährt im Alltag leiser, spritziger, wartungsärmer und spürbar günstiger als jeder Verbrenner. Wer nur teuer öffentlich lädt oder schwere Hänger zieht, hat es (noch!) deutlich schwerer.',
        symptom: 'Die Technik entwickelt sich rasant — beim Gebrauchtkauf aktuell sehr attraktive Preise!',
        checkTip: 'Erst dein Fahrprofil ehrlich prüfen, dann entscheiden — niemals nach Ideologie!',
        accent: true,
      },
    ],
    takeaway:
      'Kein Glaubenskrieg: Langstrecke/Hänger = Diesel · Kurzstrecke ohne Wallbox = Benziner/HEV · Pendeln mit Heimstrom = E-Auto (oder PHEV). So einfach ist das!',
  },
];
