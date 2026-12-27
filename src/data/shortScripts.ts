import { SHORT_SCRIPTS_BATCH_100 } from './shortScriptsBatch100';
import { SHORT_SCRIPTS_FUTURE } from './shortScriptsFuture';
import { SHORT_SCRIPTS_USED_OEM } from './shortScriptsUsedOem';
import { SHORT_SCRIPTS_MERCEDES_HISTORY } from './shortScriptsMercedesHistory';

export interface ShortScript {
  title: string;
  durationHint: string;
  description: string;
  voiceover: string;
  hashtags: string;
}

export const SHORT_SCRIPTS: Record<string, ShortScript> = {
  'om642-oilcooler': {
    title: 'OM642 verliert Öl? Nicht sofort den Ölkühler tauschen!',
    durationHint: 'ca. 40 Sek.',
    description:
      'Ölverlust beim Mercedes OM642 / OM642LS richtig einordnen: Warum nicht jeder Öltropfen sofort vom Ölkühler im V-Raum kommt.',
    voiceover: `Ölfleck unterm Mercedes V6-Diesel? Fast alle tippen sofort auf den Ölkühler im V-Raum — aber schau erst genau hin.

Beim OM642 sitzt der Wärmetauscher zwischen den Zylinderbänken. Werden die Dichtungen darunter hart, läuft das Öl hinten an der Getriebeglocke ab.

Bevor du den V-Raum zerlegst:
Erstens: Ansaugbereich und Entlüftung oben prüfen.
Zweitens: Ölfiltergehäuse vorne checken.
Drittens: Vordere Unterdruckpumpe am Keilriemen ausschließen.
Erst wenn vorne alles trocken ist, ist der V-Raum der Hauptverdächtige.

Mehr auf schrauber-turke.de!`,
    hashtags:
      '#OM642 #OM642LS #MercedesBenz #SchrauberTurke #DSTPerformance #Ölkühler #V6Diesel #KFZTechnik',
  },
  'om642-vtg': {
    title: 'OM642 Notlauf? Oft ist es gar nicht der Turbolader!',
    durationHint: 'ca. 40 Sek.',
    description:
      'So spielen rote Ansaugdichtung, VTG-Leitschaufeln und elektronischer Ladedrucksteller beim OM642 / OM642LS zusammen.',
    voiceover: `Dein OM642 geht in den Notlauf und dir wird direkt ein neuer Turbo angeboten? Warte kurz ab.

Vier Punkte beim VTG-Turbolader:
Erstens: Die rote Ansaugdichtung — wird sie spröde, tropft Öl direkt auf den Stellmotor.
Zweitens: Verdichterrad kurz auf Spiel prüfen.
Drittens: VTG-Leitschaufeln auf Leichtgängigkeit testen.
Viertens: Den elektronischen Ladedrucksteller niemals blind tauschen, wenn die Mechanik klemmt.

Alle Details auf schrauber-turke.de!`,
    hashtags:
      '#OM642 #OM642LS #Turbolader #Ladedrucksteller #VTG #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'cr-hdp': {
    title: 'Wie eine Diesel-Hochdruckpumpe über 1.600 bar erzeugt',
    durationHint: 'ca. 40 Sek.',
    description:
      'Einfach erklärt: Wie die Common-Rail-Hochdruckpumpe arbeitet und warum der Kraftstofffilter die günstigste Lebensversicherung ist.',
    voiceover: `Wie kriegt ein Diesel über 1.600 bar Druck ins System? Das macht die Hochdruckpumpe.

Drinnen treibt ein Exzenter drei kleine Kolben an, die den Diesel unter extrem feinem Spaltmaß verdichten.
Das Druckregelventil steuert exakt den Raildruck — und der Kraftstoff schmiert die Pumpe dabei gleichzeitig!

Deshalb wichtig: Kraftstofffilter regelmäßig wechseln und nach dem Tausch sauber entlüften. Trocken orgeln macht in Sekunden Späne im System.

Mehr Praxiswissen auf schrauber-turke.de.`,
    hashtags:
      '#Hochdruckpumpe #CommonRail #OM642 #DieselTechnik #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'injector-return': {
    title: 'Dieselgeruch & schlechter Start? Injektor & Rücklauf erklärt',
    durationHint: 'ca. 40 Sek.',
    description:
      'Wie ein Common-Rail-Injektor samt Lecköl-Rücklauf arbeitet und warum poröse O-Ringe oft große Wirkung haben.',
    voiceover: `Es riecht nach Diesel oder der Motor orgelt morgens ewig? Schau dir den Injektor und den Rücklauf an.

Ein Injektor spritzt mehrmals pro Takt extrem fein ein. Überschüssiger Steuer-Diesel läuft oben über die Rücklaufleitung zurück zum Tank.
Sind dort O-Ringe porös, kommt Luft ins System und Diesel tropft in den Schacht.
Und ist ein Injektor innerlich verschlissen, verrät eine einfache Rücklaufmengen-Messung genau welchen.

Mehr auf schrauber-turke.de.`,
    hashtags:
      '#Injektor #Rücklaufleitung #OM642 #Diesel #MercedesBenz #SchrauberTurke #DSTPerformance #KFZTipps',
  },
  'oil-leak-flow': {
    title: 'OM642 Ölverlust in 4 Schritten richtig prüfen',
    durationHint: 'ca. 35 Sek.',
    description:
      'Die sinnvolle Reihenfolge bei Ölverlust am OM642: von günstig vorne am Motor bis tief ins V-Tal.',
    voiceover: `Ölverlust am OM642? Prüfe immer von günstig nach teuer.

Eins: Vordere Unterdruckpumpe und Keilriemen.
Zwei: Dichtungen am Ölfiltergehäuse.
Drei: Kurbelgehäuseentlüftung und rote Turbodichtung.
Vier: Erst wenn eins bis drei trocken sind und hinten am Getriebe Öl läuft, ist der Ölkühler im V-Raum dran.

Speicher dir diese Reihenfolge — komplett auf schrauber-turke.de.`,
    hashtags:
      '#OM642 #OM642LS #Ölverlust #Diagnose #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'dpf-regeneration': {
    title: 'Warum Kurzstrecke den DPF & dein Motoröl belastet',
    durationHint: 'ca. 40 Sek.',
    description:
      'So funktioniert die DPF-Regeneration — und warum abgebrochene Regenerationen zu Ölverdünnung führen.',
    voiceover: `Viel Stadtverkehr mit dem Diesel? Das passiert dabei wirklich im Partikelfilter.

Der DPF sammelt Ruß, bis der Differenzdrucksensor eine Regeneration meldet. Dann steigt die Temperatur auf rund 600 Grad und der Ruß brennt sauber frei.
Stellst du den Motor auf Kurzstrecke ständig vorher ab, startet der Vorgang immer neu — und Kraftstoff kann ins Motoröl gelangen.

Tipp: Wenn er freibrennt, kurz weiterfahren und Ölwechsel konsequent einhalten.`,
    hashtags:
      '#DPF #Partikelfilter #OM642 #Kurzstrecke #Diesel #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'ignition-vs-glow': {
    title: 'Zündkerze vs. Glühkerze: Einfach erklärt in 35 Sekunden!',
    durationHint: 'ca. 35 Sek.',
    description:
      'Der klare Unterschied zwischen Zündkerze (Benziner) und Glühkerze (Diesel) — kurz und verständlich.',
    voiceover: `Sehen ähnlich aus, machen aber was völlig anderes: Zündkerze und Glühkerze.

Beim Benziner zündet die Zündkerze jede einzelne Verbrennung mit einem elektrischen Funken — ohne Funken läuft nichts.
Beim Diesel entzündet hoher Druck den Kraftstoff ganz von selbst. Die Glühkerze heizt vor allem beim Kaltstart blitzschnell vor, damit der Motor morgens sauber anspringt.

Kurz gemerkt: Benziner funkt, Diesel glüht vor! Mehr auf schrauber-turke.de.`,
    hashtags:
      '#Zündkerze #Glühkerze #Benziner #Diesel #AutoWissen #KFZTechnik #SchrauberTurke #DSTPerformance',
  },
  'air-filter': {
    title: 'Warum ein alter Luftfilter deinen Turbo & Verbrauch belastet',
    durationHint: 'ca. 35 Sek.',
    description:
      'Wie der Luftfilter Motor und Turbolader schützt und warum man ihn nicht mit Druckluft ausblasen sollte.',
    voiceover: `Auf einen Liter Kraftstoff saugt dein Motor rund 10.000 Liter Luft an — inklusive Staub und Insekten.

Der Luftfilter schützt genau davor. Ist er dicht, sinkt die Leistung und der Verbrauch steigt.
Und bitte nicht mit Druckluft ausblasen: Das reißt feine Poren ins Papier, und Staub schleift an Turbolader und Luftmassenmesser.

Ein neuer Filter kostet wenig und rettet teure Technik. Mehr auf schrauber-turke.de.`,
    hashtags:
      '#Luftfilter #Turbolader #LMM #Wartung #AutoTipps #SchrauberTurke #DSTPerformance',
  },
  'tuning-stages': {
    title: 'Stage 1, Stage 2, Stage 3: Was steckt wirklich dahinter?',
    durationHint: 'ca. 45 Sek.',
    description:
      'Der ehrliche Vergleich von Tuning Stage 1, Stage 2 und Stage 3 — Hardware, Kühlung und worauf du vorher achten musst.',
    voiceover: `Alle reden von Stage 1, Stage 2 und Stage 3 — aber was bedeutet das eigentlich?

Stage 1 heißt: reine Software-Anpassung an einem komplett serienmäßigen, gesunden Auto.
Stage 2 legt bei der Hardware nach: größerer Ladeluftkühler, bessere Ansaugung und legale Abgasführung, damit die Hitze runterkommt.
Stage 3 ist der große Umbau: Upgrade-Turbolader, Einspritzung und oft verstärkte Kolben oder Getriebe.

Und ganz wichtig: Ohne saubere Basis und passende Kühlung macht keine Stage langfristig Spaß. Mehr auf schrauber-turke.de.`,
    hashtags:
      '#Stage1 #Stage2 #Stage3 #Chiptuning #Tuning #AutoWissen #DSTPerformance #SchrauberTurke',
  },
  'tuev-tuning': {
    title: 'Tuning & TÜV: ABE, Teilegutachten & §21 einfach erklärt',
    durationHint: 'ca. 45 Sek.',
    description:
      'Wann ein Tuning-Teil eintragungsfrei ist, wann du zur Abnahme musst und was für Leistungssteigerungen gilt.',
    voiceover: `Darfst du das einfach ans Auto schrauben? Kurz erklärt für alle:

Eins: ABE oder ECE — meist eintragungsfrei, Papiere aber mitführen. Achtung bei Kombinationen!
Zwei: Teilegutachten — einbauen und sofort zur Abnahme nach §19.
Drei: Einzelabnahme nach §21 — für Umbauten ohne Gutachten oder mehrere Kombinationen. Bei Leistungssteigerung sind oft Abgas-, Geräusch- und Bremsnachweise Pflicht.
Vier: Versicherung informieren! Ohne gültige BE drohen Stilllegung und Ärger im Schadensfall.

Erst prüfen, dann schrauben — alle Infos auf schrauber-turke.de.`,
    hashtags:
      '#TÜV #Eintragung #ABE #Teilegutachten #Einzelabnahme #Tuning #DSTPerformance #SchrauberTurke',
  },
  'brake-fluid': {
    title: 'Warum Bremsflüssigkeit alle 2 Jahre gewechselt werden muss!',
    durationHint: 'ca. 40 Sek.',
    description:
      'Selbst wenn das Auto kaum bewegt wird: Warum Wasser in der Bremsflüssigkeit zu Dampfblasen und Pedalverlust führt.',
    voiceover: `„Ich bin doch kaum gefahren — warum Bremsflüssigkeit tauschen?“ Weil sie selbst im Stand Wasser zieht!

Bremsflüssigkeit ist hygroskopisch. Über die Jahre sammelt sich Feuchtigkeit im System.
Wird die Bremse bergab oder bei einer Vollbremsung richtig heiß, kocht dieses Wasser und bildet Dampfblasen.
Und Gas lässt sich zusammendrücken — im Ernstfall fällt dein Bremspedal einfach durch.

Alle zwei Jahre wechseln kostet wenig und schützt dein Leben.`,
    hashtags:
      '#Bremsflüssigkeit #Sicherheit #Bremse #Wartung #AutoTipps #SchrauberTurke #DSTPerformance',
  },
  'abs-esp': {
    title: 'ABS & ESP einfach in 40 Sekunden erklärt',
    durationHint: 'ca. 40 Sek.',
    description:
      'Wie Raddrehzahlsensor und Hydraulikblock verhindern, dass dein Auto blockiert oder ausbricht.',
    voiceover: `Was machen ABS und ESP eigentlich genau, wenn es brenzlig wird?

An jedem Rad misst ein Sensor die Drehzahl.
Blockiert ein Rad beim Vollbremsen, öffnet und schließt der ABS-Block den Bremsdruck blitzschnell — das Auto bleibt lenkbar. Das Pulsieren im Pedal ist völlig normal!
ESP geht noch weiter: Bricht Heck oder Front aus, bremst es gezielt ein einzelnes Rad ab und zieht dich zurück in die Spur.

Und merk dir: Die Physik bleibt Grenze — gute Reifen ersetzt keine Elektronik.`,
    hashtags:
      '#ABS #ESP #Fahrsicherheit #AutoWissen #KFZTechnik #SchrauberTurke #DSTPerformance',
  },
  'airbag-logic': {
    title: 'Warum der Airbag manchmal auslöst — und manchmal bewusst nicht',
    durationHint: 'ca. 40 Sek.',
    description:
      'Warum ein starker Blechschaden nicht automatisch den Airbag auslöst und wie Sensoren im Steuergerät entscheiden.',
    voiceover: `Auto vorne eingedrückt — aber kein Airbag ging auf? Oft ist das kein Fehler, sondern genau so gewollt.

Das Steuergerät schaut nicht auf die Reparaturrechnung, sondern misst die plötzliche Verzögerung und den Aufprallwinkel.
Bei einem Parkrempler oder seitlichen Streifer wäre ein zündender Airbag sogar selbst gefährlich.
Erst wenn harte Crashsensoren eine wirklich starke Verzögerung bestätigen, füllt der Gasgenerator den Luftsack in 30 Millisekunden.

Und wichtig: Er hilft nur zusammen mit angelegtem Gurt!`,
    hashtags:
      '#Airbag #Sicherheit #Unfall #AutoWissen #KFZTechnik #SchrauberTurke #DSTPerformance',
  },
  'crumple-belt': {
    title: 'Knautschzone & Gurtstraffer: Warum „weiches“ Blech sicherer ist',
    durationHint: 'ca. 40 Sek.',
    description:
      'Wie moderne Knautschzone, Fahrgastzelle und pyrotechnischer Gurtstraffer bei einem Aufprall zusammenarbeiten.',
    voiceover: `„Früher war das Blech viel dicker und sicherer!“ Stimmt das? Tatsächlich genau andersrum.

Ein komplett steifes Auto gibt den ganzen Schlag direkt an deinen Körper weiter.
Moderne Autos falten die Knautschzone vorne wie eine Ziehharmonika zusammen und bauen so Energie ab.
Die Fahrgastzelle selbst bleibt dabei hart — und der Gurtstraffer zieht dich in Millisekunden fest an den Sitz, bevor der Airbag überhaupt kommt.

Tipp: Dicke Winterjacken besser öffnen, damit der Gurt eng anliegt.`,
    hashtags:
      '#Knautschzone #Gurtstraffer #Sicherheit #AutoWissen #SchrauberTurke #DSTPerformance',
  },
  'distronic-radar': {
    title: 'Wie Distronic (Abstandstempomat) den Verkehr erkennt',
    durationHint: 'ca. 40 Sek.',
    description:
      'So misst der Radarsensor hinter dem Kühlergrill Abstand und Geschwindigkeit — und worauf du achten solltest.',
    voiceover: `Wie weiß dein Auto mit Distronic, wie weit der Vordermann weg ist?

Hinter dem Kühlergrill sitzt ein Radarsensor. Der sendet Wellen nach vorne, misst das Echo und berechnet daraus Abstand und Tempo — sogar bei Dunkelheit und Regen.
Wird der Vordermann langsamer, bremst das Auto selbst mit ab und beschleunigt danach wieder hoch.

Aber Achtung: Schnee auf dem Emblem legt das Radar oft lahm — und es bleibt ein Assistent, kein Autopilot.`,
    hashtags:
      '#Distronic #Abstandstempomat #MercedesBenz #Assistenzsysteme #SchrauberTurke #DSTPerformance',
  },
  'lane-assist': {
    title: 'So erkennt der Spurhalte-Assistent deine Spur',
    durationHint: 'ca. 35 Sek.',
    description:
      'Frontkamera am Innenspiegel, Sichtkegel und warum nach einem Scheibenwechsel kalibriert werden muss.',
    voiceover: `Wie merkt dein Auto eigentlich, wenn du ohne Blinker aus der Spur driftst?

Oben hinter der Windschutzscheibe sitzt eine kleine Kamera. Die sucht ständig nach dem Kontrast zwischen Asphalt und Fahrbahnmarkierungen.
Kommst du der Linie ohne Blinker zu nahe, vibriert das Lenkrad oder das System lenkt sanft zurück.

Wichtig: Nach jedem Scheibenwechsel muss die Kamera neu kalibriert werden — und in Baustellen mit gelben Linien immer selbst wach bleiben.`,
    hashtags:
      '#Spurhalteassistent #MercedesBenz #Frontkamera #Sicherheit #SchrauberTurke #DSTPerformance',
  },
  'tire-braking': {
    title: 'Profiltiefe & Luftdruck: Was deinen Bremsweg wirklich entscheidet',
    durationHint: 'ca. 40 Sek.',
    description:
      'Warum 1,6 mm Profil bei Regen knapp sind, was Unterdruck vs. Überdruck anrichten und warum das Reifenalter zählt.',
    voiceover: `Du kannst die beste Bremse der Welt haben — am Ende zählen nur vier kleine Gummiflächen.

Erstens: 1,6 mm sind gesetzliches Minimum, bei Regen empfehle ich aber klar 3 mm im Sommer und 4 mm im Winter.
Zweitens: Zu wenig Luftdruck lässt die Außenkanten ablaufen und macht das Auto schwammig — zu viel Luftdruck klaut dir in der Mitte Haftung.
Drittens: Reifenalter prüfen! Hartes Alt-Gummi rutscht bei Nässe auch mit vollem Profil.`,
    hashtags:
      '#Reifen #Profiltiefe #Luftdruck #Bremsweg #Sicherheit #SchrauberTurke #DSTPerformance',
  },
  'airmatic-basics': {
    title: 'Mercedes Airmatic hängt über Nacht? So grenzt du es ein',
    durationHint: 'ca. 40 Sek.',
    description:
      'Einfache Faustregel für ML, GL und S211 mit Luftfederung: einzelner Balg vs. Ventilblock und Leitungen.',
    voiceover: `Dein Mercedes steht morgens schief? Gerade bei ML, GL oder S211 mit Airmatic hilft eine simple Regel.

Hängt nur eine einzelne Ecke tief, schau zuerst am Gummibalg — dort entstehen im Faltenbereich feine Risse.
Sackt dagegen eine komplette Achse oder das ganze Auto ab, ist oft der Ventilblock oder eine Leitung verdächtig.
Und läuft dein Kompressor ständig nach, ist fast immer irgendwo ein Leck im System.

Alle Details auf schrauber-turke.de.`,
    hashtags:
      '#Airmatic #MercedesBenz #MLW164 #GLX164 #S211 #Luftfederung #SchrauberTurke #DSTPerformance',
  },
  'gearbox-7229': {
    title: '7G-Tronic 722.9 ruckelt? Deshalb ist der Ölwechsel so wichtig',
    durationHint: 'ca. 40 Sek.',
    description:
      'Wandler, Planetenradsätze, Mechatronik und Ölwanne einfach erklärt — warum Öltemperatur beim Befüllen zählt.',
    voiceover: `Deine Mercedes 7G-Tronic 722.9 schaltet kalt ruppig? Meist liegt es am gealterten Öl.

Wandler, Lamellenkupplungen und Mechatronik arbeiten über feine Ölkanäle — Schmutz und Abrieb stören das sofort.
Beim Wechsel immer das exakt freigegebene ATF, neuen Filter und neue Dehnschrauben nutzen — und den Stand exakt bei vorgeschriebener Temperatur einpegeln.

Gerade bei SUV und Anhängerbetrieb lohnt sich der Service. Mehr auf schrauber-turke.de.`,
    hashtags:
      '#7GTronic #7229 #MercedesBenz #Getriebeölwechsel #OM642 #SchrauberTurke #DSTPerformance',
  },
  'wheel-offset': {
    title: 'Einpresstiefe (ET) an der Felge endlich einfach erklärt!',
    durationHint: 'ca. 35 Sek.',
    description:
      'Größere ET = weiter innen, kleinere ET = weiter außen — was ET 0, ET 25 und ET 45 praktisch bedeuten.',
    voiceover: `Was bedeutet eigentlich „ET 35“ oder „ET 45“ auf deiner Felge?

ET steht für Einpresstiefe in Millimetern: der Abstand zwischen der Felgenmitte und der Anlagefläche an der Radnabe.
Ganz einfache Regel:
Je GRÖSSER die ET, desto weiter sitzt das Rad INNEN.
Je KLEINER die ET, desto weiter wandert das Rad nach AUSSEN.

Aber immer auch Felgenbreite, Bremssattel-Freigang und Kotflügelkante mit prüfen! Mehr auf schrauber-turke.de.`,
    hashtags:
      '#Einpresstiefe #ET #Felgen #Tuning #AutoWissen #SchrauberTurke #DSTPerformance',
  },
  'cruise-control': {
    title: 'Wie dein Tempomat das Tempo hält — und sofort abbricht',
    durationHint: 'ca. 35 Sek.',
    description:
      'Der Regelkreis hinter dem klassischen Tempomat und warum ein müder Bremslichtschalter ihn lahmlegt.',
    voiceover: `Wie hält ein einfacher Tempomat eigentlich dein Tempo konstant?

Er speichert dein Wunschtempo, vergleicht es über die ABS-Raddrehzahlsensoren laufend mit dem echten Tempo und gibt bergauf einfach etwas mehr Gas.
Sobald du Bremse oder Kupplung antippst, ist er sofort raus — du hast immer Vorrang.

Kleiner Praxis-Tipp: Geht der Tempomat plötzlich gar nicht mehr, ist oft nur ein ABS-Sensor oder Bremslichtschalter schuld.`,
    hashtags:
      '#Tempomat #MercedesBenz #AutoWissen #KFZTechnik #SchrauberTurke #DSTPerformance',
  },
  'ride-height': {
    title: 'Warum ein Auto nicht unendlich tief fahren darf!',
    durationHint: 'ca. 40 Sek.',
    description:
      'Bodenfreiheit, Restfederweg, Gelenkwellen-Winkel und Lichthöhe einfach erklärt.',
    voiceover: `Warum darf ein Auto eigentlich nicht beliebig tief gelegt werden? Vier klare Gründe:

Erstens: Ölwanne, Auspuff und Schweller brauchen Bodenfreiheit — ein Aufsetzer reicht für Motorschaden.
Zweitens: Ohne Restfederweg springt das Auto auf Bodenwellen und der Bremsweg wird länger.
Drittens: Stehen Querlenker und Antriebswellen zu schräg, leiden Reifen und Gelenke extrem.
Viertens: Scheinwerfer und Kennzeichen brauchen eine Mindesthöhe für deine Sichtbarkeit.

Satt stehen ja — aber sicher und mit Federweg! Mehr auf schrauber-turke.de.`,
    hashtags:
      '#Tieferlegung #Fahrwerk #Bodenfreiheit #Tuning #TÜV #DSTPerformance #SchrauberTurke',
  },
  'belt-detail': {
    title: 'Gurtstraffer im Detail: Was in 15 Millisekunden passiert!',
    durationHint: 'ca. 40 Sek.',
    description:
      'Wie Gurtrolle, Sperrklinke, pyrotechnischer Gurtstraffer und Gurtkraftbegrenzer beim Aufprall exakt zusammenspielen.',
    voiceover: `Was macht dein Sicherheitsgurt eigentlich in den ersten 15 Millisekunden eines Unfalls?

Erst mal blockiert die mechanische Sperrklinke, sobald es stark ruckt.
Reicht das nicht, zündet der pyrotechnische Gurtstraffer: Eine winzige Treibladung dreht die Rolle blitzschnell zurück und zieht die lose Luft aus dem Gurt — noch bevor der Airbag kommt!
Und danach gibt der Gurtkraftbegrenzer kontrolliert ein paar Zentimeter nach, damit der Gurt selbst dir nicht den Brustkorb verletzt.

Kleiner Alltagstipp: Dicke Winterjacke öffnen, damit der Gurt direkt eng anliegt.`,
    hashtags:
      '#Gurtstraffer #Sicherheit #Airbag #AutoWissen #KFZTechnik #SchrauberTurke #DSTPerformance',
  },
  'steering-param': {
    title: 'Normal, Servolenkung & Parameterlenkung einfach erklärt!',
    durationHint: 'ca. 40 Sek.',
    description:
      'Der Unterschied zwischen mechanischer Lenkung, Servolenkung und geschwindigkeitsabhängiger Mercedes-Parameterlenkung.',
    voiceover: `Warum lenkt sich ein Mercedes beim Einparken butterweich — und bei 160 auf der Autobahn richtig satt und ruhig?

Dafür gibt es drei Stufen:
Erstens: Normale Lenkung — rein mechanisch über Ritzel und Zahnstange. Ehrlich, aber beim Rangieren echt schwer.
Zweitens: Servolenkung — hilft hydraulisch oder elektrisch konstant mit, egal ob Stadt oder Autobahn.
Drittens: Parameterlenkung — ein Magnetventil regelt die Unterstützung nach Tempo. Langsam = federleicht. Schnell = schön straff und stabil.

Mehr Technik verständlich auf schrauber-turke.de!`,
    hashtags:
      '#Parameterlenkung #Servolenkung #Lenkung #MercedesBenz #AutoWissen #SchrauberTurke #DSTPerformance',
  },
  'shock-ads': {
    title: 'Stoßdämpfer vs. Mercedes ADS: Was ist wirklich der Unterschied?',
    durationHint: 'ca. 40 Sek.',
    description:
      'Wie klassische Öldruckdämpfer arbeiten und wie das Adaptive Dämpfungssystem (ADS) per Ventil zwischen weich und straff umschaltet.',
    voiceover: `Die Feder trägt dein Auto — aber was macht eigentlich der Stoßdämpfer? Er sorgt dafür, dass der Reifen nach jeder Bodenwelle sofort wieder am Asphalt klebt!

Ein normaler Stoßdämpfer presst Öl durch feste Bohrungen — immer derselbe Kompromiss aus Komfort und Härte.
Ein adaptiver ADS-Dämpfer bei Mercedes hat zusätzlich ein elektronisches Magnetventil.
Geradeaus auf der Autobahn öffnet es weich zum Gleiten — in schnellen Kurven oder beim Bremsen macht es in Millisekunden straff!

Kleiner Tipp: Wenn ADS plötzlich bretthart ist, zuerst Stecker und Kabel im Radhaus prüfen.`,
    hashtags:
      '#Stoßdämpfer #ADS #Airmatic #MercedesBenz #Fahrwerk #SchrauberTurke #DSTPerformance',
  },
  'drive-modes': {
    title: 'Mercedes-Fahrmodi C / S / M / A endlich einfach erklärt!',
    durationHint: 'ca. 40 Sek.',
    description:
      'Was sich hinter Comfort, Sport, Manuell, Agility, Individual und Offroad bei Mercedes-Automatikgetrieben wirklich ändert.',
    voiceover: `Was machen eigentlich die Tasten C, S, M oder A neben deinem Mercedes-Wählhebel? Spoiler: Sie geben dem Motor nicht mehr PS!

C steht für Comfort: Schaltet früh hoch, fährt oft sogar im zweiten Gang an — perfekt für Stadt, Regen und Schnee.
S steht für Sport: Erster Gang, längeres Ausdrehen, direkteres Gas und bei ADS/Airmatic straffere Abstimmung.
M heißt Manuell: Du schaltest selbst per Wippen — super bergab als Motorbremse oder mit Anhänger!
Und A oder I steht je nach Modell für Agility oder deine eigene Kombination.

Mehr Praxiswissen auf schrauber-turke.de!`,
    hashtags:
      '#MercedesBenz #Fahrmodi #7GTronic #Comfort #Sport #AutoWissen #SchrauberTurke #DSTPerformance',
  },
  'wide-tires': {
    title: 'Breitreifen: Echte Vorteile vs. ehrliche Nachteile!',
    durationHint: 'ca. 40 Sek.',
    description:
      'Wann breite Reifen wirklich besser greifen — und warum sie bei Regen, Verbrauch und Spurrillen im Nachteil sein können.',
    voiceover: `Sehen breit und satt aus — aber sind Breitreifen immer besser? Die ehrliche Antwort: Kommt drauf an!

Die Vorteile: Auf trockenem Asphalt mehr Gummi auf der Straße, direkteres Einlenken und kürzerer Bremsweg.
Die Nachteile: Bei starkem Regen steigt die Gefahr von Aquaplaning deutlich früher, das Auto zieht eher in Spurrillen, der Verbrauch geht leicht hoch und es wird durch die flachere Flanke etwas härter.

Schmalere Reifen schneiden Wasser und Schneematsch einfach besser weg. Alles hat zwei Seiten!`,
    hashtags:
      '#Breitreifen #Reifen #Felgen #Aquaplaning #AutoWissen #DSTPerformance #SchrauberTurke',
  },
  'tire-seasons': {
    title: 'Sommer, Winter & Allwetter: Dieses Symbol ist jetzt Pflicht!',
    durationHint: 'ca. 40 Sek.',
    description:
      'Der Unterschied der drei Reifentypen — und warum in Deutschland seit Oktober 2024 nur noch das Alpine-Symbol (3PMSF) zählt.',
    voiceover: `Sommerreifen, Allwetter oder Winterreifen — und was sagt das Gesetz dazu?

Sommerreifen: Harte Mischung für Hitze, aber bei Frost und Schnee gefährlich hart und in Deutschland bei Winterwetter verboten.
Winterreifen: Weiche Mischung plus feine Zickzack-Lamellen — ideal für Schnee, Eis, schwere SUVs und Vielfahrer.
Allwetterreifen: Der praktische Kompromiss für Wenigfahrer — aber nur legal, wenn das richtige Symbol drauf ist!

Ganz wichtig seit Oktober 2024: In Deutschland zählt bei Winterwetter NUR noch das Alpine-Symbol — der Berg mit Schneeflocke! Reine M+S-Reifen reichen nicht mehr.`,
    hashtags:
      '#Winterreifen #Allwetterreifen #Sommerreifen #AlpineSymbol #3PMSF #AutoRecht #SchrauberTurke #DSTPerformance',
  },
  'trailer-rules': {
    title: 'Anhänger fahren: Wer darf was mit B, B96 und BE?',
    durationHint: 'ca. 45 Sek.',
    description:
      'Kurz & verständlich: Unterschied zwischen Klasse B, B96, BE, Stützlast und den Bedingungen für Tempo 100.',
    voiceover: `Welchen Anhänger darfst du mit deinem Führerschein überhaupt ziehen? Entscheidend ist fast immer die zulässige Gesamtmasse in den Papieren!

Klasse B: Anhänger bis 750 kg geht IMMER. Schwerere Anhänger nur, solange Auto + Anhänger zusammen maximal 3.500 kg bleiben.
B96: Bis 4.250 kg Gesamtmasse — geht sogar mit nur einem Tag Schulung ohne Prüfung.
Klasse BE: Zugfahrzeug bis 3.500 kg plus Anhänger bis 3.500 kg — also bis 7 Tonnen Gespann!

Und denk dran: Anhängelast am Auto beachten, Stützlast sauber austarieren — und für Tempo 100 dürfen die Anhängerreifen maximal 6 Jahre alt sein!`,
    hashtags:
      '#Anhänger #FührerscheinB #B96 #BE #Stützlast #100kmh #AutoWissen #SchrauberTurke #DSTPerformance',
  },
  'tcu-reset': {
    title: 'Mercedes Getriebe-Reset ohne OBD! (Gaspedal-Trick)',
    durationHint: 'ca. 40 Sek.',
    description:
      'So setzt du die Fahrstil-Adaption bei vielen 5G-/7G-Tronic Automatikgetrieben ganz ohne Diagnosegerät zurück.',
    voiceover: `Deine Mercedes-Automatik schaltet träge nach viel Stau oder vom Vorbesitzer? Probier erst diesen Getriebe-Reset — komplett ohne OBD!

Schritt 1: Zündung auf Stufe 2 — Motor AUS lassen!
Schritt 2: Gaspedal voll bis über den Kickdown-Punkt drücken und 10 bis 15 Sekunden halten.
Schritt 3: Zündung ausschalten, während der Fuß noch auf dem Gas bleibt — dann erst loslassen.
Schritt 4: Zwei Minuten still warten, keine Tür öffnen. Danach lernt das Getriebe auf den nächsten Kilometern deinen Fahrstil neu.

Ehrlich gesagt: Löst kein mechanisches Problem und ersetzt keinen Ölwechsel — aber für das Schaltgefühl ist der Trick Gold wert!`,
    hashtags:
      '#GetriebeReset #7GTronic #5GTronic #MercedesBenz #OhneOBD #AutoTipps #SchrauberTurke #DSTPerformance',
  },
  'window-sunroof-init': {
    title: 'Fensterheber-Automatik tot? Reset in 30 Sekunden ohne OBD!',
    durationHint: 'ca. 35 Sek.',
    description:
      'Nach leerer oder neuer Batterie Fensterheber und Schiebedach einfach selbst neu anlernen.',
    voiceover: `Nach dem Batteriewechsel fahren die Fenster nicht mehr automatisch hoch und runter? Dafür brauchst du keine Werkstatt!

Zündung an, alle Türen zu.
Dann das Fenster ganz nach unten fahren und den Schalter unten noch 4 Sekunden weiter gedrückt halten.
Danach ganz nach oben fahren und oben wieder 4 Sekunden gezogen halten — genau so beim Schiebedach.

Schon sind die Endanschläge wieder gespeichert und die One-Touch-Automatik plus Komfortschließen klappen wieder!`,
    hashtags:
      '#Fensterheber #Schiebedach #AutoTricks #OhneOBD #MercedesBenz #Batteriewechsel #SchrauberTurke #DSTPerformance',
  },
  'steering-esp-sync': {
    title: 'ESP leuchtet nach leerer Batterie? Dieser Lenk-Trick hilft!',
    durationHint: 'ca. 35 Sek.',
    description:
      'Wie du den Lenkwinkelsensor nach Stromverlust ganz ohne Tester selbst wieder einlernst — und wann es ernst ist.',
    voiceover: `Batterie leer gewesen — und plötzlich meckert „ESP / ABS ohne Funktion“? Meist ist gar nichts kaputt!

Der Lenkwinkelsensor hat nach dem Stromverlust nur kurz vergessen, wo geradeaus ist.
So geht es ohne OBD:
Sicher hinstellen, Motor starten.
Lenkrad langsam ganz nach LINKS drehen, kurz halten.
Dann ganz nach RECHTS drehen, kurz halten.
Wieder genau in die MITTE und ein paar Meter rollen — oft ist die Lampe sofort aus!

Ganz wichtig: Bleibt sie danach an, steckt ein echter Fehler dahinter. Dann bitte auslesen lassen.`,
    hashtags:
      '#ESP #Lenkwinkelsensor #Batterie #MercedesBenz #OhneOBD #AutoTipps #SchrauberTurke #DSTPerformance',
  },
  'comfort-hidden-tricks': {
    title: '4 versteckte Mercedes-Tricks ohne Codierung & OBD!',
    durationHint: 'ca. 45 Sek.',
    description:
      'HOLD an der Ampel, Tunnel-Umluft, Sommeröffnung und Restwärme / Wischer-Servicestellung — einfach erklärt.',
    voiceover: `Vier versteckte Tricks, die in vielen Mercedes-Modellen schon ab Werk stecken — ganz ohne OBD!

Eins: HOLD an der Ampel. Im Stand die Bremse einfach kurz tiefer nachtreten — Fuß runter, das Auto hält dich fest!
Zwei: Tunnel-Umluft. Umluft-Taste 2 Sekunden halten — alle Fenster und Dach fahren automatisch zu. Nochmal lang drücken: alles fährt wieder zurück!
Drei: Sommeröffnung. Öffnen-Taste am Schlüssel halten (bei Infrarot Richtung Türgriff) — alle Scheiben lüften schon vor dem Einsteigen.
Vier: Wischer-Servicestellung und REST-Wärme im Winter!

Kanntest du schon alle vier?`,
    hashtags:
      '#MercedesBenz #MercedesTricks #HOLD #Umluft #AutoTricks #SchrauberTurke #DSTPerformance',
  },
  'no-obd-checks': {
    title: '4 Auto-Checks ohne Werkzeug, die dir richtig Geld sparen!',
    durationHint: 'ca. 40 Sek.',
    description:
      'Münz-Test am Reifen, Klima trocknen, Wasserabläufe von Laub befreien und Batterie rechtzeitig checken.',
    voiceover: `Kein Werkzeug, kein OBD — aber vier Checks in fünf Minuten, die dir hunderte Euro sparen können!

Eins: Der Münz-Test! Goldrand einer 1-Euro-Münze ist exakt 3 Millimeter — ideal als Schnellcheck fürs Sommerprofil.
Zwei: Klima 5 Minuten vor Fahrtende ausschalten, Lüftung weiterlaufen lassen. Verdampfer trocknet, kein Muffgeruch!
Drei: Laub aus den Wasserabläufen unter der Scheibe holen! Verstopfte Abläufe fluten bei Mercedes oft teure Steuergeräte im Fußraum.
Vier: Vor dem Winter auf müdes Starten achten und die Batterie rechtzeitig testen.

Speicher dir das ab!`,
    hashtags:
      '#AutoTipps #Wartung #Wasserablauf #Klimaanlage #Reifencheck #OhneWerkzeug #SchrauberTurke #DSTPerformance',
  },
  'turbo-warmup-cooldown': {
    title: '4 kostenlose Fahrregeln, die Motor, Turbo & Automatik retten!',
    durationHint: 'ca. 45 Sek.',
    description:
      'Warmfahren nach Öltemperatur, Turbo kaltfahren, Hang-Regel für „P“ und Diesel-Tanktipp.',
    voiceover: `Das beste Tuning für ein langes Motorleben kostet genau null Euro! Vier einfache Regeln:

Eins: Nicht aufs Wasser bei 90 Grad vertrauen — das Öl braucht deutlich länger. Die ersten 10 Kilometer entspannt warmfahren!
Zwei: Nach schneller Autobahnfahrt den Turbo nicht glühend abstellen — die letzten Minuten ruhig ausrollen oder kurz nachlaufen lassen.
Drei: Am Berg erst die Feststellbremse ziehen, kurz auf N lösen und dann erst auf P! Schont die kleine Parksperre im Getriebe.
Vier: Diesel nicht regelmäßig trocken fahren — der Kraftstoff schmiert deine Hochdruckpumpe.

Mehr Praxiswissen auf schrauber-turke.de!`,
    hashtags:
      '#Turbolader #Warmfahren #Kaltfahren #Automatik #Diesel #AutoTipps #SchrauberTurke #DSTPerformance',
  },
  'ff-dds-sensor': {
    title: 'Ruckeln & falsches Schalten? Oft nur der Differenzdrucksensor!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Wie falsche Werte vom Differenzdrucksensor (DDS) zu Ruckeln, komischem Schaltverhalten, Ölverdünnung und DPF-Alarm führen.',
    voiceover: '',
    hashtags:
      '#Differenzdrucksensor #DPF #Ruckeln #OM642 #MercedesBenz #Folgefehler #SchrauberTurke #DSTPerformance',
  },
  'ff-gearbox-oil': {
    title: 'Zu wenig Getriebeöl? So entsteht Ruckeln & teurer Verschleiß!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Warum fehlendes oder altes Automatikgetriebeöl (z. B. 7G-Tronic 722.9) zu Schlupf, Schaltrucken und Mechatronik-Schäden führt.',
    voiceover: '',
    hashtags:
      '#Getriebeöl #7GTronic #Ruckeln #Automatik #MercedesBenz #Folgefehler #SchrauberTurke #DSTPerformance',
  },
  'ff-thermostat': {
    title: 'Mercedes wird nicht über 60 °C warm? Defektes Thermostat & DPF-Falle!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Warum ein offen klemmendes Thermostat den Motor schützt — aber gleichzeitig DPF-Regeneration, Verbrauch und Heizung massiv stört.',
    voiceover: '',
    hashtags:
      '#Thermostat #Kühlmittel #60Grad #DPF #MercedesBenz #Folgefehler #SchrauberTurke #DSTPerformance',
  },
  'ff-maf-sensor': {
    title: 'Automatik schaltet hart? Warum oft der Luftmassenmesser schuld ist!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Wie falsche Luftmassenwerte das Drehmoment-Signal ans Getriebe verfälschen und harte Schaltvorgänge auslösen.',
    voiceover: '',
    hashtags:
      '#Luftmassenmesser #LMM #Automatik #Schaltrucken #MercedesBenz #Folgefehler #SchrauberTurke #DSTPerformance',
  },
  'ff-glow-dpf': {
    title: 'Glühkerze ignoriert? So läuft heimlich dein DPF voll!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Warum ein offener Glühkerzen- oder Vorglühsteuergeräte-Fehler bei vielen Dieseln die DPF-Regeneration sperrt.',
    voiceover: '',
    hashtags:
      '#Glühkerzen #Vorglühsteuergerät #DPF #OM642 #Diesel #Folgefehler #SchrauberTurke #DSTPerformance',
  },
  'ff-pcv-ekas': {
    title: 'Die klassische OM642-Kettenreaktion: Entlüftung → Öl → Stellmotor!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Warum eine alte Kurbelgehäuseentlüftung und rote Turbo-Dichtung beim OM642 den Einlasskanal-Stellmotor zerstören.',
    voiceover: '',
    hashtags:
      '#OM642 #EKAS #Stellmotor #Kurbelgehäuseentlüftung #MercedesBenz #Folgefehler #SchrauberTurke #DSTPerformance',
  },
  'pro-temp-check': {
    title: 'Profi-Check: Temperatursensoren kalt abgleichen (max. ±3–5 °C!)',
    durationHint: 'ca. 55 Sek.',
    description:
      'Wie du morgens vor dem Start mit Zündung EIN sofort erkennst, welcher Temperatur-Sensor falsche Werte liefert.',
    voiceover: '',
    hashtags:
      '#LiveDaten #SensorCheck #Diagnose #Thermostat #MercedesBenz #SchrauberTurke #DSTPerformance #KFZTipps',
  },
  'pro-pressure-check': {
    title: 'Drucksensoren im Stand prüfen: Baro, Ladedruck & DDS-Toleranzen!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Motor AUS = gleicher Druck überall: Welche Differenzen bei Umgebungsdruck, MAP-Sensor und DPF-Differenzdrucksensor normal sind.',
    voiceover: '',
    hashtags:
      '#Differenzdrucksensor #Ladedruck #LiveDaten #DPF #OM642 #Diagnose #SchrauberTurke #DSTPerformance',
  },
  'pro-rail-injectors': {
    title: 'Raildruck & Injektor-Korrekturwerte einfach lesen (OM642 / CDI)',
    durationHint: 'ca. 55 Sek.',
    description:
      'Start-Raildruck, Soll-vs.-Ist im Leerlauf und ab welcher Korrekturmenge (±mm³/Hub) ein Injektor auffällig wird.',
    voiceover: '',
    hashtags:
      '#Injektor #Raildruck #CommonRail #OM642 #LiveDaten #Diagnose #SchrauberTurke #DSTPerformance',
  },
  'pro-wheel-steering': {
    title: 'Welcher ABS-Sensor spinnt? Raddrehzahl & Lenkwinkel live prüfen!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Erlaubte Differenzen der vier Raddrehzahlsensoren, Lenkwinkel-Nullpunkt (±2–5°) und Gierrate im Stand.',
    voiceover: '',
    hashtags:
      '#ABSSensor #ESP #Lenkwinkelsensor #LiveDaten #Diagnose #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'pro-battery-lambda': {
    title: 'Phantomfehler durch Unterspannung? Batterie, Lima & Lambda prüfen!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Ruhespannung (~12,6 V), Start-Einbruch (>9,6 V), Ladespannung und woran du eine träge Lambda-Sprungsonde erkennst.',
    voiceover: '',
    hashtags:
      '#Batterie #Lichtmaschine #Lambda #Spannung #Diagnose #AutoTipps #SchrauberTurke #DSTPerformance',
  },
  'pro-maf-boost': {
    title: 'Profi-Logfahrt: Ladedruck & Luftmasse Soll vs. Ist abgleichen!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Welche Soll/Ist-Differenz bei Ladedruck normal ist und wie Luftmasse + AGR-Quote Lecks und defekte LMM entlarven.',
    voiceover: '',
    hashtags:
      '#Ladedruck #Luftmassenmesser #AGR #LiveDaten #Diagnose #OM642 #SchrauberTurke #DSTPerformance',
  },
  'om651-chain': {
    title: 'OM651 Steuerkette hinten: Wann Rasseln beim Start gefährlich wird!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Warum die Steuerkette beim Mercedes OM651 an der Getriebeseite sitzt, was der Kettenspanner macht und wann sofort Handlungsbedarf besteht.',
    voiceover: '',
    hashtags:
      '#OM651 #Steuerkette #Kettenspanner #MercedesBenz #W204 #W212 #SchrauberTurke #DSTPerformance',
  },
  'om651-waterpump-coolant': {
    title: 'OM651 Kühlwasser weg? Diese 4 Stellen zuerst checken!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Wasserpumpe, Kunststoff-Ölfiltergehäuse, Thermostat und der spröde Kühlmittelstutzen beim Mercedes OM651 einfach erklärt.',
    voiceover: '',
    hashtags:
      '#OM651 #Wasserpumpe #Kühlmittel #Ölfiltergehäuse #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'om651-biturbo': {
    title: 'OM651 Biturbo erklärt: Warum oft nur Unterdruck den Notlauf auslöst!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Hochdrucklader, Niederdrucklader, Bypassklappe und Unterdruckdose beim Mercedes OM651 (220/250 CDI) verständlich erklärt.',
    voiceover: '',
    hashtags:
      '#OM651 #Biturbo #Turbolader #Notlauf #Unterdruck #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'om651-injectors-piezo': {
    title: 'OM651 Injektoren: Delphi Piezo vs. Magnet + Kupferring-Falle!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Was du über frühe Piezo- und spätere Magnet-Injektoren am OM651 wissen musst — inkl. Verkokung und Codierung.',
    voiceover: '',
    hashtags:
      '#OM651 #Injektoren #Delphi #Piezo #Diesel #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'om651-intake-swirl': {
    title: 'OM651 zischt beim Gasgeben? Kunststoff-Ansaugbrücke & Verkokung!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Warum die Ansaugbrücke am OM651 reißt oder verkokt und wie ein Rauchtest Ladedrucklecks sofort findet.',
    voiceover: '',
    hashtags:
      '#OM651 #Ansaugbrücke #Ladedruck #Verkokung #AGR #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'om651-oil-leak-check': {
    title: 'OM651 verliert Öl oder Wasser? Die richtige 4-Schritt-Routine!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Vom Kühlmittelstutzen über Ölfiltergehäuse bis zur Ölwanne: in welcher Reihenfolge man am OM651 sucht.',
    voiceover: '',
    hashtags:
      '#OM651 #Ölverlust #Kühlwasser #Diagnose #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'sr-om642-limp': {
    title: 'OM642 im Notlauf? Diese 4-Schritt-Suchroutine spart richtig Geld!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Systematische Fehlersuche bei Leistungsverlust am OM642: Live-Werte, rote Dichtung/Ladeluft, VTG und EKAS.',
    voiceover: '',
    hashtags:
      '#OM642 #Notlauf #Suchroutine #Diagnose #VTG #EKAS #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'sr-om642-nostart': {
    title: 'OM642 orgelt, springt nicht an? 4 Checks in der richtigen Reihenfolge!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Batteriespannung, Start-Raildruck >200–300 bar, Glühsystem/Rücklauf und Drehzahlsensor beim OM642.',
    voiceover: '',
    hashtags:
      '#OM642 #SpringtNichtAn #Raildruck #Diagnose #Diesel #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'sr-om651-limp': {
    title: 'OM651 im Notlauf? Erst diese 4 Punkte prüfen!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Unterdruckleitungen, Ladeluft/Ansaugbrücke, DDS/Thermostat und Bypassklappe beim OM651 systematisch prüfen.',
    voiceover: '',
    hashtags:
      '#OM651 #Notlauf #Suchroutine #Unterdruck #Diagnose #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'sr-om651-rattle': {
    title: 'OM651 rasselt beim Kaltstart? So unterscheidest du Kette vs. Riemen!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Dauer, Richtung und schnelle Gegenprobe bei Geräuschen an Steuerkette, Riementrieb, Wasserpumpe und ZMS.',
    voiceover: '',
    hashtags:
      '#OM651 #Rasseln #Steuerkette #Kaltstart #Diagnose #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'sr-diesel-smoke': {
    title: 'Schwarzer, weißer oder blauer Rauch? Diesel-Schnelldiagnose!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Was die Abgasfarbe beim OM642 / OM651 wirklich bedeutet — von Ladeluftleck über AGR-Kühler bis Ölverbrauch.',
    voiceover: '',
    hashtags:
      '#Diesel #Rauch #Abgas #OM642 #OM651 #Diagnose #SchrauberTurke #DSTPerformance',
  },
  'sr-coolant-loss': {
    title: 'Kühlwasser weg, aber keine Pfütze? Diese 4 Schritte finden es!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Behälterdeckel, AGR-Kühler, Öl-Wasser-Wärmetauscher und CO₂-Test vor jeder vorschnellen Kopfdichtungs-Diagnose.',
    voiceover: '',
    hashtags:
      '#Kühlwasser #AGRKühler #Kopfdichtung #Diagnose #OM642 #OM651 #SchrauberTurke #DSTPerformance',
  },
  'spark-plug-faces': {
    title: 'Zündkerzen-Bilder lesen: Rehbraun, verrußt, verölt oder weiß?',
    durationHint: 'ca. 55 Sek.',
    description:
      'So liest du an deiner Zündkerze sofort ab, ob der Benziner gesund verbrennt, zu fett läuft, Öl zieht oder überhitzt.',
    voiceover: '',
    hashtags:
      '#Zündkerze #Zündkerzenbild #Benziner #Motordiagnose #KFZWissen #SchrauberTurke #DSTPerformance',
  },
  'm272-m273-basics': {
    title: 'Mercedes M272 & M273: Diese 4 Schwachstellen musst du kennen!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Ausgleichswelle/Kettenrad, Saugrohrhebel, Nockenwellenmagneten und Ölabscheider beim V6/V8-Klassiker kompakt erklärt.',
    voiceover: '',
    hashtags:
      '#M272 #M273 #MercedesBenz #V6 #V8 #Benziner #Kaufberatung #SchrauberTurke #DSTPerformance',
  },
  'm271-kompressor-turbo': {
    title: 'Mercedes M271: Kette, Ölstoppkabel & die echten Klassiker!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Einreihige Steuerkette, Öl im Kabelbaum, Entlüftungsschlauch und Kompressor-Pflege beim M271 einfach erklärt.',
    voiceover: '',
    hashtags:
      '#M271 #Kompressor #CGI #Steuerkette #Ölstoppkabel #MercedesBenz #SchrauberTurke #DSTPerformance',
  },
  'm274-m276-direct': {
    title: 'M274 & M276 Direkteinspritzer: Das zählt für langes Motorleben!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Kettenspanner-Rückschlagventil, Einlassventil-Verkokung, Zündspulen/Kerzen und LSPI-Schutz durch gute Ölintervalle.',
    voiceover: '',
    hashtags:
      '#M274 #M276 #Direkteinspritzer #MercedesBenz #Benziner #Wartung #SchrauberTurke #DSTPerformance',
  },
  'petrol-misfire-check': {
    title: 'Benziner ruckelt / Zündaussetzer? Der 0-Euro-Quertausch-Trick!',
    durationHint: 'ca. 55 Sek.',
    description:
      'P0300–P030x auslesen, Spule & Kerze einzeln quertauschen, Falschluft prüfen und dann erst Injektor oder Kompression.',
    voiceover: '',
    hashtags:
      '#Zündaussetzer #P0300 #Benziner #Ruckeln #Diagnose #KFZTipps #SchrauberTurke #DSTPerformance',
  },
  'serpentine-belt': {
    title: 'Keilrippenriemen einfach erklärt: Was passiert, wenn er reißt?',
    durationHint: 'ca. 55 Sek.',
    description:
      'Kurbelwellen-Riemenscheibe, Lichtmaschine, Spanner/Rollen und Klima/Wasserpumpe kompakt im Überblick.',
    voiceover: '',
    hashtags:
      '#Keilrippenriemen #Keilriemen #Riementrieb #KFZWissen #Wartung #SchrauberTurke #DSTPerformance',
  },
  'alternator-freewheel': {
    title: 'Lichtmaschine & Freilauf: Warum dein Riemen plötzlich flattert!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Stator, Rotor, Laderegler (13,8–14,5 V) und der oft übersehene Generatorfreilauf (OAP) einfach von innen erklärt.',
    voiceover: '',
    hashtags:
      '#Lichtmaschine #Generator #Freilauf #OAP #Keilriemen #KFZWissen #SchrauberTurke #DSTPerformance',
  },
  'belt-tensioner-idlers': {
    title: 'Spanner & Umlenkrollen: Warum nur der Riemen nicht reicht!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Federspanner, glatte Umlenkrolle mit Kugellager, gerippte Führungsrolle und exakte Riemenflucht erklärt.',
    voiceover: '',
    hashtags:
      '#Riemenspanner #Umlenkrolle #Keilrippenriemen #Kugellager #Wartung #SchrauberTurke #DSTPerformance',
  },
  'timing-chain-basics': {
    title: 'Steuerkette einzeln erklärt: Hält sie wirklich ein Autoleben?',
    durationHint: 'ca. 55 Sek.',
    description:
      'Simplex/Duplex/Zahnkette, hydraulischer Spanner, Gleitschienen und warum gute Ölwechsel alles entscheiden.',
    voiceover: '',
    hashtags:
      '#Steuerkette #Kettenspanner #Kaltstart #Motorschutz #Ölwechsel #SchrauberTurke #DSTPerformance',
  },
  'timing-belt-basics': {
    title: 'Zahnriemen einzeln erklärt: Darum zählen km UND Jahre!',
    durationHint: 'ca. 55 Sek.',
    description:
      'Verzahnung, trocken vs. Ölbad (Wet Belt), Wasserpumpe und Spannrolle — warum Überziehen sofort teuer wird.',
    voiceover: '',
    hashtags:
      '#Zahnriemen #Wasserpumpe #Spannrolle #WetBelt #Wartung #KFZWissen #SchrauberTurke #DSTPerformance',
  },
  ...SHORT_SCRIPTS_BATCH_100,
  ...SHORT_SCRIPTS_FUTURE,
  ...SHORT_SCRIPTS_USED_OEM,
  ...SHORT_SCRIPTS_MERCEDES_HISTORY,
};
