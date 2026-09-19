import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Datenschutzerklärung — Hungry Program',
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

      <Section title="5. Reichweitenmessung (Google Analytics)">
        <p>
          Google Analytics ist auf dieser Seite vorbereitet, aber standardmäßig nicht aktiv. Sollte es
          aktiviert werden, erscheint vorher ein Hinweisbanner. Es wird erst nach deiner ausdrücklichen
          Einwilligung geladen (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Deine Einwilligung
          kannst du jederzeit widerrufen, indem du die Website-Daten in deinem Browser löschst.
        </p>
      </Section>

      <Section title="6. Daten im Coaching">
        <p>
          Wenn du am Hungry Program teilnimmst, verarbeite ich darüber hinaus die Angaben, die du mir
          in Fragebögen, Gesprächen und gegebenenfalls Laborbefunden gibst. Dafür nutze ich Notion und
          KI-gestützte Werkzeuge. Ich gebe diese Daten an niemanden weiter. Die vollständige
          DSGVO-Dokumentation für das Programm befindet sich in der Pilotphase noch in Arbeit; die
          konkreten Abläufe bespreche ich im Erstgespräch mit dir.
        </p>
      </Section>

      <Section title="7. Deine Rechte">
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
