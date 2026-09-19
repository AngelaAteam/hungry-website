/* ============================================================
   INHALTE — alle Texte an einem Ort
   Quelle: Notion „🔋 Hungry Program — die drei Pakete"

   >>> HIER AENDERST DU TEXTE <<<
   Kein Code noetig: Anfuehrungszeichen stehen lassen, nur den
   Text dazwischen austauschen.
   ============================================================ */

export const KONTAKT_MAIL = 'hungry@ateam.berlin'
export const LINKEDIN = 'https://www.linkedin.com/in/anbauer/'
export const CTA = 'Schreib mir'

export const nav = {
  links: [
    { href: '#programm', label: 'Programm' },
    { href: '#ueber-mich', label: 'Über mich' },
    { href: '#ablauf', label: 'Ablauf' },
    { href: '#pakete', label: 'Pakete' },
  ],
}

export const hero = {
  eyebrow: 'Hungry Program',
  headline: 'Stay hungry. Never go hungry.',
  subline:
    'Sport und Ernährung zusammen, für Frauen ab 30. Drei Pakete, ein Startpunkt, Begleitung so lange du willst.',
  secondary: 'Die drei Pakete ansehen',
  foto: 'Angela mitten in der Bewegung — Hantel wird abgelegt, Tageslicht, Ausschnitt Hände und Schulter',
}

export const signal = {
  heading: 'Erst checken, dann rechnen, dann gestalten',
  text:
    'Energielosigkeit hat selten eine einzige Ursache, und viele davon sind diffus. Im Programm konzentrieren wir uns auf die Faktoren, die du beeinflussen kannst. Damit wir wissen, wo wir anfangen, steht am Anfang eine Bestandsaufnahme: ein gemeinsames Gespräch und zwei Fragebögen zu deinen Sportgewohnheiten und deinem Energielevel.',
}

export const ueberMich = {
  eyebrow: 'Wer dahinter steht',
  heading: 'Ich bin Angela.',
  foto: 'Porträt Angela im Tageslicht am Fenster, Ausschnitt Nacken und Schulter, keine Pose',
  absaetze: [
    'Sport begleitet mich, seit ich zwölf bin. Als Räuber und Gendarm mit den anderen Kindern vorbei war, habe ich etwas gesucht, das ich draußen machen kann und das nicht doof aussieht — und es sollte im Wald sein. Mein Vater ging zum Radeln, Joggen und Wandern dorthin, also bin ich mitgegangen. Die Liebe hat seitdem geschwankt und ist trotzdem ein fester Anker in meinem Leben geblieben.',
    'Ab 16 kamen Kopfschmerzen, Bauchschmerzen und Depressionen dazu. Das war anstrengend. Ich habe mich in Ernährung und Schlaf eingearbeitet und eine Yoga-Ausbildung gemacht. Jeder Ansatz hat zeitweise geholfen, keiner davon dauerhaft allein. Später kamen Fehlgeburten dazu, bis ich mit 39 die Diagnose Endometriose bekam. Damit war einiges klar — und meine Ansätze waren trotzdem gut, sie haben zur Besserung beigetragen.',
    'Die Neugier auf meinen Körper und seine Funktionsweise trägt mich bis heute zu neuen Themen. Ich wünsche jedem Menschen, dass er ein Verständnis für seinen Körper entwickelt und die Lust daran nicht verliert. Das Hungry Program ist der Rahmen dafür: immer wieder in etwas Neues eintauchen.',
    'Zuletzt habe ich als Co-Gründerin Daylista gegründet, ein Unternehmen für Frauengesundheit. Ich trainiere sechsmal die Woche, koche viel selbst und bin vor allem hungrig auf Wissen.',
  ],
  grenze:
    'Ich bin keine Ärztin und keine Ernährungsberaterin. Symptome und Themen, die über das Hungry Program hinausgehen, gehören zu einer Fachstelle — dorthin verweise ich dich.',
  daten:
    'Zu deinen Daten: Ich arbeite mit Notion und AI. Ich teile deine Daten mit niemandem. In der Pilotphase ist die DSGVO-Dokumentation noch in Arbeit.',
}

export const fortschritt = {
  eyebrow: 'Messbar, aber nicht aufwendig',
  heading: 'Wie messen wir Fortschritt?',
  absaetze: [
    'Zuerst legen wir gemeinsam ein Ziel fest. Wenn es mehrere sind, priorisieren wir eines: Dranbleiben schlägt den perfekten Plan, und dranbleiben gelingt an einer Sache besser als an vielen.',
    'Tracker machen das Festhalten einfacher, nötig sind sie nicht. Aufwendige Messungen genauso wenig. Wir besprechen, was zu dir passt, und legen die Milestones zusammen fest — der Einstieg soll easy sein.',
  ],
  groessen: [
    { label: 'Kraftwerte', farbe: 'sky' as const },
    { label: 'Schlafstunden', farbe: 'mint' as const },
    { label: 'Geschaffte Einheiten', farbe: 'butter' as const },
    { label: 'Körperumfänge', farbe: 'neutral' as const },
  ],
  schluss:
    'Diese Größen reagieren direkt auf dein Handeln und bewegen sich in Wochen, nicht in Monaten.',
}

export const ablauf = {
  eyebrow: 'Der Ablauf',
  heading: 'Acht Schritte, sechs oder zwölf Wochen',
  intro: 'Je nach Paket läuft das Programm sechs oder zwölf Wochen.',
  schritte: [
    {
      titel: 'Erstgespräch',
      was: 'Dein Ziel, deine Vorgeschichte, und ob das Programm für dich passt.',
      format: '30 Minuten Call',
      wer: 'Du + Ich',
      paket: 'alle',
    },
    {
      titel: 'Fragebögen',
      was: 'Energie und Alltag, Sport und Training. Sie zeigen, wo dein Tag einbricht und wie hoch dein Bedarf wirklich ist. Vorhandene Blutbefunde bringst du mit, falls du welche hast.',
      format: '2 Formulare, ca. 30 Minuten zuhause',
      wer: 'Du',
      paket: 'alle',
    },
    {
      titel: 'Auswertung',
      was: 'Ich lese deine Antworten und entwerfe einen Plan für Ernährung und Sport.',
      format: 'Vorbereitung',
      wer: 'Ich',
      paket: 'alle',
    },
    {
      titel: 'Fahrplan',
      was: 'Deine Bedarfsrechnung in Zahlen, Makro-Bestimmung, Ernährung und Training. Danach als eigene Seite, auf die nur du Zugriff hast.',
      format: '60 Minuten Call + Seite',
      wer: 'Du + Ich',
      paket: 'alle',
    },
    {
      titel: 'Blutabnahme',
      was: 'Wenn wir tiefer gehen wollen, geht das über ein Blutbild. Du bekommst die fertige Markerliste, Abnahme im Labor oder bei deiner Hausärztin, morgens nüchtern.',
      format: 'Markerliste + Laborangebot',
      wer: 'Ich',
      paket: 'Paket 2 und 3',
    },
    {
      titel: 'Auswertung der Werte',
      was: 'Ich lese die Werte ein und ordne sie ein. Was offen bleibt, benenne ich als offen, statt es zu runden.',
      format: 'Zusammenfassung',
      wer: 'Ich',
      paket: 'Paket 2 und 3',
    },
    {
      titel: 'Die Begleitung',
      was: 'Check-in alle zwei Wochen. In Paket 3 zusätzlich Messung alle vier Wochen. Pro Zyklus ändern wir eine Sache, damit hinterher klar ist, was gewirkt hat.',
      format: 'Call',
      wer: 'Du + Ich',
      paket: 'alle',
    },
    {
      titel: 'Abschluss',
      was: 'Rückblick auf die Wochen, Nachbesprechung, wenn du willst neue Ziele.',
      format: 'Survey + Call',
      wer: 'Du + Ich',
      paket: 'Paket 2 und 3',
    },
  ],
}

export const pakete = {
  eyebrow: 'Die drei Pakete',
  heading: 'Ein Startpunkt, drei Tiefen',
  optional: 'Optional zu jedem Paket: Sport Coaching, 60 €.',
  laborHinweis:
    'Die Laborkosten zahlst du direkt an das Labor. Die Werte gelten für das IMD Berlin nach dessen aktuellem Anforderungsbogen und enthalten die Material- und Versandpauschale. Die Blutentnahmegebühr des Labors kommt noch obendrauf. Verbindlich ist erst der Kostenvoranschlag, den du dir vom Labor geben lässt.',
  karten: [
    {
      name: 'Get it started',
      untertitel: 'Fragebögen, Fahrplan, sechs Wochen Training',
      preis: '210 €',
      labor: 'Laborkosten entfallen',
      punkte: [
        'Zwei Fragebögen: Energie und Alltag, Sport und Training. Wenn du schon Blutbefunde hast, schauen wir die zusammen an.',
        'Fahrplan-Session, 60 Minuten, plus deine eigene Seite mit Bedarfsrechnung und drei Hebeln.',
        'Trainingsplan über sechs Wochen, auf dein Level und deine Woche gebaut.',
        'Drei Check-ins im Abstand von zwei Wochen.',
      ],
      hinweis:
        'Ohne Blutanalyse. Wenn deine Antworten auf etwas hindeuten, das sich nur über Blutwerte klären lässt, sage ich dir das. Du kannst dann auf Paket 2 wechseln.',
      fuerDich:
        'du einen klaren Start willst und danach allein weiterläufst.',
    },
    {
      name: 'Be good to yourself',
      untertitel: 'plus Blutanalyse Energie',
      preis: '420 €',
      labor: 'Laborkosten 226,91 € brutto',
      punkte: [
        'Blutanalyse Energie: großes Blutbild, Ferritin, löslicher Transferrin-Rezeptor, Hämoglobin der Retikulozyten, hs-CRP, Schilddrüse mit TSH und den freien Werten, Vitamin D, Holo-Transcobalamin, Folsäure.',
        'Warum diese Marker: Ferritin, Schilddrüse, Vitamin D und hs-CRP erklären die meisten Energieprobleme. hs-CRP gehört dazu, weil Ferritin ohne Entzündungswert nicht lesbar ist.',
        'Auswertung der Werte: was auffällig ist, was es bedeutet, und welche Marker für eine Aussage noch fehlen.',
        'Trainingsplan über sechs Wochen und drei Check-ins im Abstand von zwei Wochen. Der Plan wird unterwegs angepasst.',
        'Abschluss: Nachtest der Marker, die auffällig waren, plus Abschlussgespräch.',
      ],
      hinweis: 'Alles aus Get it started, dazu die Blutanalyse, die Anpassung des Trainings und der Abschluss.',
      fuerDich:
        'du wissen willst, ob hinter der Müdigkeit ein messbarer Mangel steckt.',
    },
    {
      name: 'Push your boundaries',
      untertitel: 'plus Stoffwechsel und volle Begleitung',
      preis: '600 €',
      labor: 'Laborkosten ca. 295 € brutto',
      punkte: [
        'Blutzucker und Insulin: Nüchternglukose, Insulin und der daraus gerechnete HOMA-Index, dazu HbA1c als Langzeitwert. Zeigt eine beginnende Insulinresistenz, bevor der Nüchternblutzucker auffällig wird.',
        'Blutfette: Cholesterin, Triglyceride, HDL, LDL.',
        'Leber und Niere: GOT, GPT, GGT, AP und Kreatinin. Sicherheitsnetz, bevor ein Trainings- und Ernährungsplan darauf aufbaut.',
        'Mineralstoffe: Magnesium und Zink.',
        'Sechs Check-ins alle zwei Wochen, Messung alle vier Wochen: vier Umfänge und Gewicht. Maximal eine Änderung pro Zyklus.',
        'Abschluss nach Woche 12: Nachtest der Marker, die auffällig waren, Vorher und Nachher nebeneinander.',
      ],
      hinweis: 'Alles aus Be good to yourself. Die Blutanalyse geht zusätzlich in die Tiefe.',
      fuerDich:
        'du die zwölf Wochen begleitet gehen willst, statt den Plan allein umzusetzen.',
    },
  ],
  vergleich: {
    spalten: ['Get it started', 'Be good to yourself', 'Push your boundaries'],
    zeilen: [
      { was: 'Blutanalyse Energie', werte: ['—', 'ja', 'ja'] },
      { was: 'Stoffwechsel, Leber, Niere, Blutfette', werte: ['—', '—', 'ja'] },
      { was: 'Zwei Fragebögen und Auswertung', werte: ['ja', 'ja', 'ja'] },
      { was: 'Fahrplan-Session und eigene Seite', werte: ['ja, ggf. in Person', 'ja, ggf. in Person', 'ja, ggf. in Person'] },
      { was: 'Anpassung Training', werte: ['—', 'ja', 'ja'] },
      { was: 'Trainingsplan', werte: ['6 Wochen', '6 Wochen', '12 Wochen'] },
      { was: 'Check-ins alle 2 Wochen', werte: ['3', '3', '6'] },
      { was: 'Messung alle 4 Wochen', werte: ['—', '—', 'ja'] },
      { was: 'Nachtest und Abschlussgespräch', werte: ['—', 'ja', 'ja'] },
      { was: 'Begleitung', werte: ['210 €', '420 €', '600 €'], stark: true },
      { was: 'Laborkosten der Marker', werte: ['entfällt', '226,91 € brutto', 'ca. 295 € brutto'] },
    ],
  },
}

export const nichtDabei = {
  heading: 'Was nicht dazugehört',
  punkte: [
    'Keine Diagnose, keine Therapie, keine Verordnung von Medikamenten oder Präparaten.',
    'Kein dauerhaftes Kalorienzählen. Zwei Wochen zum Start, um deine tatsächliche Zufuhr zu sehen, danach nicht mehr.',
  ],
}

export const kontakt = {
  eyebrow: 'Der nächste Schritt',
  heading: 'Schreib mir, welches Paket dich interessiert.',
  text: 'Wir telefonieren 30 Minuten, danach entscheidest du.',
  name: 'Dein Name',
  email: 'Deine E-Mail',
  paket: 'Welches Paket interessiert dich?',
  paketOptionen: ['Weiß ich noch nicht', 'Get it started', 'Be good to yourself', 'Push your boundaries'],
  nachricht: 'Worum geht es? Was ist dein Ziel?',
  senden: CTA,
  hinweis:
    'Der Button öffnet dein E-Mail-Programm mit der fertigen Nachricht. Du siehst sie vorher und schickst sie selbst ab.',
}

export const schluss = {
  zitat: 'Stay hungry. Never go hungry.',
  text:
    'Neugierig auf deinen Körper bleiben, ohne dir etwas wegzunehmen. Sport und Ernährung zusammen, für Frauen ab 30.',
}

export const footer = {
  tagline: 'Sport und Ernährung zusammen, für Frauen ab 30.',
  disclaimer:
    'Diese Seite ist kein medizinischer Rat, keine Diagnose und keine Therapie. Sie ersetzt keine ärztliche Abklärung. Preise und Laborangaben ohne Gewähr.',
}
