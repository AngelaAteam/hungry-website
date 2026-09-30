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
/* Calendly — hier aenderst du den Buchungslink */
export const BUCHUNG = 'https://calendly.com/angela_bauer/30min'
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
    { href: '/kalorienrechner', label: 'Kalorienrechner' },
    { href: '/vitamin-d-rechner', label: 'Vitamin-D-Rechner' },
  ],
}

export const hero = {
  eyebrow: 'Coaching für deine Balance',
  headline: 'Stay hungry. Never go hungry.',
  subline:
    'Sport und Ernährung zusammen gedacht. Ein Startpunkt, ein Plan und die Begleitung zum dranbleiben.',
  secondary: 'Wie läuft das Programm',
  fotoCredit: 'Foto: Sportograf',
}

export const signal = {
  heading: 'Wo stehst du? Von da starten wir!',
  text:
    'Du hast das Gefühl in deinem Körper gibt es mehr zu entdecken? Im Programm konzentrieren wir uns auf die Faktoren, die du beeinflussen kannst um dein Wohlbefinden zu steigern. Damit wir wissen, wo wir anfangen, steht am Anfang eine Bestandsaufnahme: ein gemeinsames Gespräch und zwei Fragebögen zu deinen Sportgewohnheiten und deinem Energielevel. Nachdem wir ein passendes Ziel festgelegt haben baue ich dir einen Sport- und Ernährungsplan ',
}

export const pakete = {
  eyebrow: 'Die drei Pakete',
  heading: 'Ein Startpunkt - die Dauer wählst du',
  optional: 'Optional zu jedem Paket: Sport Coaching per Video oder in Person, 70 €.',
  mwstHinweis: 'Alle Preise sind Endpreise inklusive 19 % Mehrwertsteuer.',
  preisHinweis:
    'Was genau in deinem Paket steckt, besprechen wir im Kennenlerngespräch.',
  karten: [
    {
      name: 'Get it started',
      untertitel: 'Der klare Start',
      dauer: '6 Wochen',
      preis: '250 €',
      punkte: [
        'Anamnese: zwei Fragebögen zu Energie, Alltag, Sport und Training',
        'Dein Fahrplan: Ernährung und Training, auf dein Level und deine Woche gebaut',
        'Check-ins alle zwei Wochen',
      ],
      fuerDich: 'du einen klaren Start willst und danach allein weiterläufst.',
    },
    {
      name: 'Be good to yourself',
      untertitel: 'Mehr Tiefe bei der Ernährung',
      dauer: '6 Wochen',
      preis: '500 €',
      punkte: [
        'Alles aus Get it started',
        'Tiefere Analyse deiner Ernährung',
        'Mehr Check-ins — der Plan wird unterwegs angepasst',
      ],
      fuerDich: 'du beim Essen genauer hinschauen und unterwegs nachsteuern willst.',
    },
    {
      name: 'Push your boundaries',
      untertitel: 'Tief eintauchen',
      dauer: '12 Wochen',
      preis: '715 €',
      punkte: [
        'Alles aus Be good to yourself',
        '12 Wochen für eine tiefe Verankerung',
        'Regelmäßige Messung — maximal eine Änderung pro Zyklus',
      ],
      fuerDich: 'du die Transformation langfristig in deinem Leben implementieren willst.',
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
      format: '15 Minuten Kennenlernen · 60 Minuten Plan-Session',
    },
    {
      titel: 'Dein Logbuch',
      was: 'Du erhälst einen Plan als PDF der dich durch die Wochen traägt und alle wichtigen Informationen enthält.',
      format: 'Vorbereitung durch mich',
    },
    {
      titel: 'Loslegen',
      was: 'Du setzt um. Der Einstieg soll easy sein — Tracker machen das Festhalten leichter. Jede Woche gibt es einen neuen Fokus.',
      format: 'Execution',
    },
    {
      titel: 'Check-in',
      was: 'Am Anfang nach zwei Wochen. Pro Zyklus ändern wir eine Sache, damit hinterher klar ist, was gewirkt hat.',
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
    'Zuletzt habe ich als Co-Gründerin Daylista gegründet, ein Unternehmen für Frauengesundheit. Ich trainiere verschiedene Sportarten und wechsele immer mal wieder, koche viel selbst und bin vor allem hungrig darauf, meinen Körper zu verstehen, ihn gut zu versorgen und Wissen rund um Gesundheit zu sammeln.',
  ]
}

export const fortschritt = {
  eyebrow: 'Messbar, aber nicht aufwendig',
  heading: 'Wie messen wir Fortschritt?',
  absaetze: [
    'Zuerst legen wir gemeinsam ein Ziel fest. Wenn es mehrere sind, priorisieren wir eines: Dranbleiben schlägt den perfekten Plan, und dranbleiben gelingt an einer Sache besser als an vielen.',
    'Tracker machen das Festhalten einfacher, nötig sind sie nicht. Aufwendige Messungen genauso wenig. Wir besprechen, was zu dir passt, und legen die Milestones zusammen fest — der Einstieg und die Durchführung soll in dein Leben passen.',
  ],
  groessen: [
    { label: 'Kraftwerte', farbe: 'sky' as const },
    { label: 'Schlaferholung', farbe: 'mint' as const },
    { label: 'Sport-Einheiten', farbe: 'butter' as const },
    { label: 'Körpermaße', farbe: 'neutral' as const },
  ],
  schluss:
    'Diese Größen reagieren direkt auf dein Handeln und bewegen sich in Monaten, nicht Tagen.',
}

/* ENTWURF von Claude — bitte in deinen eigenen Worten schaerfen.
   Ersetzt den frueheren Abschnitt „Was nicht dazugehoert". */
export const name = {
  eyebrow: 'Das Motto',
  heading: 'Was „Stay hungry. Never go hungry." für mich heißt',
  intro: 'Der Satz ist keine Werbezeile. Er ist die kürzeste Fassung meiner Haltung.',
  haelften: [
    {
      titel: 'Stay hungry',
      text: 'Neugierig bleiben. Auf den eigenen Körper, auf das, was noch nicht verstanden ist. Diese Neugier trägt mich, seit ich zwölf bin, und sie hat mich durch jede Phase getragen, in der mein Körper nicht mitgespielt hat, aber auch in der er Wudner vollbracht hat. Sie ist der Grund, warum ich immer wieder in etwas Neues eintauche — und warum ich dir dasselbe wünsche.',
    },
    {
      titel: 'Never go hungry',
      text: 'Dir nichts wegnehmen. Kein dauerhaftes Kalorienzählen, kein Verzicht als Prinzip, keine Regel, die im Alltag scheitert. Wer sich etwas verbietet, hält es eine Weile durch und hört dann auf. Dranbleiben schlägt alles Wissen und jeden Plan.',
    },
  ],
}

export const kontakt = {
  eyebrow: 'Der nächste Schritt',
  heading: 'Schreib mir, wenn du loslegen möchtest.',
  text: 'Du kannst auch gerne ein Kennenlerntelefonat buchen für 15 Minuten. ',
  name: 'Dein Name',
  email: 'Deine E-Mail',
  paket: 'Welches Paket interessiert dich?',
  paketOptionen: ['Weiß ich noch nicht', 'Get it started', 'Be good to yourself', 'Push your boundaries'],
  nachricht: 'Worum geht es? Was ist dein Ziel?',
  senden: CTA,
  hinweis:
    'Der Button öffnet dein E-Mail-Programm mit der fertigen Nachricht. Du siehst sie vorher und schickst sie selbst ab.',
  buchen: 'Termin buchen',
  buchenHinweis: 'Direkt einen freien Slot im Kalender aussuchen — oder schreib mir über das Formular.',
}

export const schluss = {
  zitat: 'Stay hungry. Never go hungry.',
  text: 'Neugierig auf deinen Körper bleiben, ohne dir etwas wegzunehmen.',
}

export const footer = {
  tagline: 'Sport und Ernährung zusammen gedacht.',
}
