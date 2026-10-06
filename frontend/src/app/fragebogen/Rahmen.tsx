// Gemeinsamer Rahmen fuer alle Fragebogen-Seiten: Kopfzeile mit Wortmarke,
// Fusszeile mit Impressum und Datenschutz. Server-Komponente.
import Link from 'next/link'
import { marke } from '../content'

export default function Rahmen({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="border-b border-ink/10 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-4">
          <Link href="/" className="inline-flex flex-col leading-none">
            <span className="font-headline text-[1.2rem] tracking-tight text-ink" style={{ fontWeight: 800 }}>
              {marke.name}
            </span>
            <span className="mt-1 font-headline text-[0.75rem] italic text-punch" style={{ fontWeight: 400 }}>
              {marke.tagline}
            </span>
          </Link>
          <Link href="/" className="text-sm font-medium text-muted transition hover:text-berry">
            ← Startseite
          </Link>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-ink/10 bg-paper">
        <div className="mx-auto flex max-w-3xl flex-wrap gap-x-5 gap-y-2 px-5 py-6 text-xs text-muted">
          <Link href="/impressum" className="transition hover:text-berry">Impressum</Link>
          <Link href="/datenschutz" className="transition hover:text-berry">Datenschutz</Link>
          <span>© 2026 Angela Bauer</span>
        </div>
      </footer>
    </div>
  )
}
