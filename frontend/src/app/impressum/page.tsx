import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Impressum — Hungry Program',
  robots: { index: false },
}

export default function Impressum() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20">
      <Link href="/" className="text-sm font-medium text-berry hover:underline">
        ← Zurück zur Startseite
      </Link>
      <h1 className="mt-6 font-headline text-4xl" style={{ fontWeight: 700 }}>
        Impressum
      </h1>
      <p className="mt-3 text-sm text-muted">Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz).</p>

      {/* Adresse bewusst als Bild — schützt vor automatischem Auslesen durch Spam-Bots */}
      <img
        src="/impressum-adresse.svg"
        alt="Angela Bauer, Sredzkistraße 59, 10405 Berlin. E-Mail: hungry [at] ateam.berlin"
        className="mt-8 w-full max-w-lg"
      />

      <h2 className="mt-12 font-headline text-2xl" style={{ fontWeight: 700 }}>
        Verantwortlich für den Inhalt
      </h2>
      <p className="mt-3 leading-relaxed text-muted">
        Angela Bauer, Anschrift wie oben.
      </p>

      <h2 className="mt-10 font-headline text-2xl" style={{ fontWeight: 700 }}>
        Haftungshinweis
      </h2>
      <p className="mt-3 leading-relaxed text-muted">
        Die Inhalte dieser Seite sind kein medizinischer Rat, keine Diagnose und keine Therapie. Sie
        ersetzen keine ärztliche Abklärung. Preise und Laborangaben sind ohne Gewähr; verbindlich ist
        allein der Kostenvoranschlag des Labors.
      </p>

      <p className="mt-10 text-xs leading-relaxed text-muted">
        Die Kontaktangaben werden bewusst als Bild dargestellt, um automatisiertes Auslesen zu
        erschweren. Für Anfragen nutze bitte das Kontaktformular auf der Startseite.
      </p>
    </main>
  )
}
