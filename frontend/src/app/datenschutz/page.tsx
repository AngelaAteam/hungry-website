import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Datenschutzerklärung — Stay Hungry',
  robots: { index: false },
}

/* Minimal-Datenschutzerklärung für eine kleine Angebots-Website.
   Deckt ab: Verantwortliche, Hosting, Kontaktformular, Server-Logs,
   Google Analytics (nur mit Einwilligung), Rechte der Betroffenen.
   Hinweis: keine Rechtsberatung — bitte vor dem Bewerben fachlich prüfen lassen. */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-headline text-2xl" style={{ fontWeight: 700 }}>
        {title}
      </h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted">{children}</div>
    </section>
  )
}

export default function Datenschutz() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20">
      <Link href="/" className="text-sm font-medium text-berry hover:underline">
        ← Zurück zur Startseite
      </Link>
      <h1 className="mt-6 font-headline text-4xl" style={{ fontWeight: 700 }}>
        Datenschutzerklärung
      </h1>
      <p className="mt-3 text-sm text-muted">Stand: 2026</p>

      <Section title="1. Verantwortliche">
        <p>
          Verantwortlich für die Datenverarbeitung auf dieser Website ist Angela Bauer,
          Sredzkistraße 59, 10405 Berlin. Die Kontaktdaten findest du im{' '}
          <Link href="/impressum" className="text-berry hover:underline">
            Impressum
          </Link>
          .
        </p>
      </Section>

      <Section title="2. Hosting und Server-Logdateien">
        <p>
          Diese Website läuft auf einem von mir angemieteten Server in Deutschland. Beim Aufruf
          werden automatisch technische Daten verarbeitet, die dein Browser übermittelt: IP-Adresse,
          Datum und Uhrzeit, aufgerufene Adresse, Browsertyp und Betriebssystem. Diese Daten sind
          technisch nötig, um die Seite auszuliefern und sie sicher zu betreiben (Art. 6 Abs. 1 lit. f
          DSGVO). Sie werden nicht mit anderen Daten zusammengeführt und nach kurzer Zeit gelöscht.
        </p>
      </Section>

      <Section title="3. Schriften">
        <p>
          Die Schriften Fraunces und Schibsted Grotesk werden direkt vom Server dieser Website
          ausgeliefert. Es entsteht keine Verbindung zu Google-Servern, und es werden dabei keine
          Daten an Dritte übermittelt.
        </p>
      </Section>

      <Section title="4. Kontaktformular">
        <p>
          Das Formular auf der Startseite sendet nichts an diese Website. Es öffnet dein eigenes
          E-Mail-Programm mit einer vorbereiteten Nachricht, die du vor dem Absenden siehst und
          selbst verschickst. Auf dem Server dieser Website werden dabei keine Eingaben gespeichert.
        </p>
        <p>
          Schreibst du mir, verarbeite ich deine Angaben zur Beantwortung deiner Anfrage (Art. 6 Abs. 1
          lit. b bzw. f DSGVO) und lösche sie, sobald sie nicht mehr gebraucht werden und keine
          Aufbewahrungspflicht entgegensteht.
        </p>
      </Section>

      <Section title="5. Stoffwechseltyp-Fragebogen">
        <p>
          Der Fragebogen unter <code>/fragebogen</code> wertet deine Antworten zunächst nur in deinem
          Browser aus. Dein Ergebnis siehst du sofort, ohne dass etwas gesendet wird. Zusätzlich
          werden deine Antworten lokal in deinem Browser zwischengespeichert, damit du die Seite
          schließen und später weitermachen kannst. Diese Zwischenspeicherung kannst du jederzeit
          über den Knopf „Alle Antworten löschen" beenden.
        </p>
        <p>
          Erst wenn du auf „Antworten an Angela schicken" klickst und das Einverständnis setzt,
          werden dein Name und deine 30 Antworten an den Server dieser Website und von dort an
          Notion übertragen, wo sie in einem privaten, nicht öffentlichen Bereich gespeichert werden.
          Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Die Angaben dienen
          ausschließlich der Erstellung deines Ernährungs- und Trainingsfahrplans und werden nicht an
          Dritte weitergegeben. Du kannst die Löschung jederzeit formlos verlangen.
        </p>
        <p>
          Anbieter ist Notion Labs, Inc., USA. Notion ist unter dem EU-US Data Privacy Framework
          zertifiziert; ergänzend bestehen Standardvertragsklauseln. Ohne Klick auf den Absende-Knopf
          verlässt keine deiner Antworten deinen Browser.
        </p>
      </Section>

      <Section title="6. Reichweitenmessung (Google Analytics)">
        <p>
          Google Analytics ist auf dieser Seite vorbereitet, aber standardmäßig nicht aktiv. Sollte es
          aktiviert werden, erscheint vorher ein Hinweisbanner. Es wird erst nach deiner ausdrücklichen
          Einwilligung geladen (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Deine Einwilligung
          kannst du jederzeit widerrufen, indem du die Website-Daten in deinem Browser löschst.
        </p>
      </Section>

      <Section title="7. Daten im Coaching">
        <p>
          Wenn du am Coaching teilnimmst, verarbeite ich darüber hinaus die Angaben, die du mir in den
          Fragebögen und in unseren Gesprächen gibst. Dafür nutze ich Notion und KI-gestützte Werkzeuge.
          Ich gebe diese Daten an niemanden weiter. Die konkreten Abläufe bespreche ich im
          Kennenlerngespräch mit dir.
        </p>
      </Section>

      <Section title="8. Deine Rechte">
        <p>
          Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
          Datenübertragbarkeit sowie Widerspruch gegen Verarbeitungen, die auf berechtigtem Interesse
          beruhen. Wende dich dafür an die im Impressum genannte Adresse.
        </p>
        <p>
          Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren — zuständig ist
          die Berliner Beauftragte für Datenschutz und Informationsfreiheit.
        </p>
      </Section>
    </main>
  )
}
