/* ============================================================
   INHALTE — alle Texte an einem Ort
   Marke: STAY HUNGRY · „Stay hungry. Never go hungry."

   >>> HIER AENDERST DU TEXTE <<<
   Kein Code noetig: Anfuehrungszeichen stehen lassen, nur den
   Text dazwischen austauschen.

   Stand 2026-09-19 nach Angelas Korrekturen:
   - keine Zielgruppen-Eingrenzung mehr ("Frauen ab 30" raus)
   - KEINE Blutanalysen/Labormarker auf der Seite
   - keine Preise (auf Anfrage), keine medizinischen Disclaimer
   - Ablauf auf 4 Schritte zusammengefasst
   ============================================================ */

export const KONTAKT_MAIL = 'hungry@ateam.berlin'
export const LINKEDIN = 'https://www.linkedin.com/in/anbauer/'
export const CTA = 'Schreib mir'

/* Wortmarke — Name + Tagline gehoeren zusammen */
export const marke = {
  name: 'STAY HUNGRY',
  tagline: 'Never go hungry.',
}

export const nav = {
  links: [
    { href: '#pakete', label: 'Pakete' },
    { href: '#ablauf', label: 'Ablauf' },
    { href: '#ueber-mich', label: 'Über mich' },
    { href: '#name', label: 'Der Name' },
  ],
}

export const hero = {
  eyebrow: 'Coaching für Sport und Ernährung',
  headline: 'Stay hungry. Never go hungry.',
  subline:
    'Sport und Ernährung zusammen gedacht. Drei Pakete, ein Startpunkt, Begleitung so lange du willst.',
  secondary: 'Die drei Pakete ansehen',
  foto: 'Angela mitten in der Bewegung — Hantel wird abgelegt, Tageslicht, Ausschnitt Hände und Schulter',
}

export const signal = {
  heading: 'Erst checken, dann rechnen, dann gestalten',
  text:
    'Energielosigkeit hat selten eine einzige Ursache, und viele davon sind diffus. Im Programm konzentrieren wir uns auf die Faktoren, die du beeinflussen kannst. Damit wir wissen, wo wir anfangen, steht am Anfang eine Bestandsaufnahme: ein gemeinsames Gespräch und zwei Fragebögen zu deinen Sportgewohnheiten und deinem Energielevel.',
}

export const pakete = {
  eyebrow: 'Die drei Pakete',
  heading: 'Ein Startpunkt, drei Tiefen',
  optional: 'Optional zu jedem Paket: Sport Coaching.',
  preisHinweis:
    'Die Preise schicke ich dir nach dem Kennenlerngespräch — zusammen mit der Übersicht, was in deinem Paket steckt.',
  karten: [
    {
      name: 'Get it started',
      untertitel: 'Der klare Start',
      dauer: '6 Wochen',
      preis: 'auf Anfrage',
      punkte: [
        'Anamnese: zwei Fragebögen zu Energie, Alltag, Sport und Training',
        'Dein Fahrplan: Ernährung und Training, auf dein Level und deine Woche gebaut',
        'Check-ins alle zwei Wochen',
      ],
      fuerDich: 'du einen klaren Start willst und danach allein weiterläufst.',
    },
    {
      name: 'Be good to yourself',
      untertitel: 'Mehr Tiefe beim Essen',
      dauer: '6 Wochen',
      preis: 'auf Anfrage',
      punkte: [
        'Alles aus Get it started',
        'Tiefere Analyse deiner Ernährung',
        'Mehr Check-ins — der Plan wird unterwegs angepasst',
      ],
      fuerDich: 'du beim Essen genauer hinschauen und unterwegs nachsteuern willst.',
    },
    {
      name: 'Push your boundaries',
      untertitel: 'Die lange Begleitung',
      dauer: '12 Wochen',
      preis: 'auf Anfrage',
      punkte: [
        'Alles aus Be good to yourself',
        'Doppelt so lange Begleitung',
        'Regelmäßige Messung — maximal eine Änderung pro Zyklus',
      ],
      fuerDich: 'du die Strecke begleitet gehen willst, statt den Plan allein umzusetzen.',
    },
  ],
}

export const ablauf = {
  eyebrow: 'Der Ablauf',
  heading: 'Vier Schritte',
  intro: 'Je nach Paket läuft das Programm sechs oder zwölf Wochen.',
  schritte: [
    {
      titel: 'Kick-off',
      was: 'Kennenlerngespräch, zwei Fragebögen zu Energie, Alltag, Sport und Training, meine Auswertung und danach die Fahrplan-Session.',
      format: '15 Minuten Kennenlernen · 60 Minuten Fahrplan',
    },
    {
      titel: 'Zusammenstellung',
      was: 'Ich baue deinen Plan: Ernährung und Training, auf dein Level und deine Woche zugeschnitten. Du bekommst ihn als eigene Seite, auf die nur du Zugriff hast.',
      format: 'Vorbereitung durch mich',
    },
    {
      titel: 'Loslegen',
      was: 'Du setzt um. Der Einstieg soll easy sein — Tracker machen das Festhalten leichter, nötig sind sie nicht.',
      format: 'Dein Alltag',
    },
    {
      titel: 'Check-in',
      was: 'Je nach Vereinbarung. Pro Zyklus ändern wir eine Sache, damit hinterher klar ist, was gewirkt hat.',
      format: 'Call',
    },
  ],
}

export const ueberMich = {
  eyebrow: 'Wer dahinter steht',
  heading: 'Ich bin Angela.',
  foto: 'Porträt Angela im Tageslicht am Fenster, Ausschnitt Nacken und Schulter, keine Pose',
  absaetze: [
    'Sport begleitet mich, seit ich zwölf bin. Als Räuber und Gendarm mit den anderen Kindern vorbei war, habe ich etwas gesucht, das ich draußen machen kann und das nicht doof aussieht — und es sollte im Wald sein. Mein Vater ging zum Radeln, Joggen und Wandern dorthin, also bin ich mitgegangen. Die Liebe hat seitdem geschwankt und ist trotzdem ein fester Anker in meinem Leben geblieben.',
    'Ab 16 kamen Kopfschmerzen, Bauchschmerzen und Depressionen dazu. Das war anstrengend. Ich habe mich in Ernährung und Schlaf eingearbeitet und eine Yoga-Ausbildung gemacht. Jeder Ansatz hat zeitweise geholfen, keiner davon dauerhaft allein. Später kamen Fehlgeburten dazu, bis ich mit 39 die Diagnose Endometriose bekam. Damit war einiges klar — und meine Ansätze waren trotzdem gut, sie haben zur Besserung beigetragen.',
    'Die Neugier auf meinen Körper und seine Funktionsweise trägt mich bis heute zu neuen Themen. Ich wünsche jedem Menschen, dass er ein Verständnis für seinen Körper entwickelt und die Lust daran nicht verliert. Dieses Coaching ist der Rahmen dafür: immer wieder in etwas Neues eintauchen.',
    'Zuletzt habe ich als Co-Gründerin Daylista gegründet, ein Unternehmen für Frauengesundheit. Ich trainiere sechsmal die Woche, koche viel selbst und bin vor allem hungrig auf Wissen.',
  ],
  daten:
    'Zu deinen Daten: Ich arbeite mit Notion und AI. Ich teile deine Daten mit niemandem.',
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

/* ENTWURF von Claude — bitte in deinen eigenen Worten schaerfen.
   Ersetzt den frueheren Abschnitt „Was nicht dazugehoert". */
export const name = {
  eyebrow: 'Der Name',
  heading: 'Was „Stay hungry. Never go hungry." für mich heißt',
  intro: 'Der Satz ist keine Werbezeile. Er ist die kürzeste Fassung meiner Haltung.',
  haelften: [
    {
      titel: 'Stay hungry',
      text: 'Neugierig bleiben. Auf den eigenen Körper, auf das, was noch nicht verstanden ist. Diese Neugier trägt mich, seit ich zwölf bin, und sie hat mich durch jede Phase getragen, in der mein Körper nicht mitgespielt hat. Sie ist der Grund, warum ich immer wieder in etwas Neues eintauche — und warum ich dir dasselbe wünsche.',
    },
    {
      titel: 'Never go hungry',
      text: 'Dir nichts wegnehmen. Kein dauerhaftes Kalorienzählen, kein Verzicht als Prinzip, keine Regel, an der ein normaler Dienstagabend scheitert. Wer sich etwas verbietet, hält es eine Weile durch und hört dann auf. Dranbleiben schlägt den perfekten Plan.',
    },
  ],
}

export const kontakt = {
  eyebrow: 'Der nächste Schritt',
  heading: 'Schreib mir, welches Paket dich interessiert.',
  text: 'Wir telefonieren 15 Minuten, danach entscheidest du.',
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
  text: 'Neugierig auf deinen Körper bleiben, ohne dir etwas wegzunehmen.',
}

export const footer = {
  tagline: 'Sport und Ernährung zusammen gedacht.',
}
