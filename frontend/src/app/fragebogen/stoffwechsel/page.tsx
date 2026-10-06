import type { Metadata } from 'next'
import Link from 'next/link'
import Fragebogen from './Fragebogen'
import { marke, CTA } from '../../content'

/* Unterseite /fragebogen — Stoffwechseltyp-Fragebogen.
   Bewusst NICHT in der Navigation und NICHT bei Google: die Seite wird
   nur per Link an Kundinnen verschickt (Angelas Vorgabe). */

export const metadata: Metadata = {
  title: 'Stoffwechseltyp-Fragebogen — Stay Hungry',
  description:
    '30 Fragen dazu, wie du auf Essen reagierst. Dauer etwa 8 Minuten. Läuft komplett im Browser, es werden keine Antworten gesendet.',
  robots: { index: false, follow: false },
}

export default function FragebogenSeite() {
  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-ink/10 bg-paper/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="inline-flex flex-col leading-none">
            <span className="font-headline text-[1.35rem] tracking-tight text-ink" style={{ fontWeight: 800 }}>
              {marke.name}
            </span>
            <span className="mt-1 font-headline text-[0.82rem] italic text-punch" style={{ fontWeight: 400 }}>
              {marke.tagline}
            </span>
          </Link>
          <div className="flex items-center gap-5">
            <Link href="/" className="hidden text-sm font-medium text-muted transition hover:text-berry sm:inline">
              ← Zur Startseite
            </Link>
            <Link
              href="/#kontakt"
              className="rounded-full bg-punch px-5 py-2.5 text-sm font-semibold text-ink transition hover:brightness-105"
            >
              {CTA}
            </Link>
          </div>
        </nav>
      </header>

      <main>
        <Fragebogen />
      </main>

      <footer className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="text-sm font-medium text-paper transition hover:text-punch">
            ← Zurück zu Stay Hungry
          </Link>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-ink">
            <Link href="/impressum" className="transition hover:text-punch">
              Impressum
            </Link>
            <Link href="/datenschutz" className="transition hover:text-punch">
              Datenschutz
            </Link>
            <span className="text-xs">© 2026 Angela Bauer</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
