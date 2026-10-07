// Rahmen fuer Coach-Seiten: Logo und Name des Coaches, kein Stay Hungry.
// Farben und Schriften werden ueber die CSS-Variablen aus globals.css
// umgelegt — nur innerhalb dieses Rahmens. Server-Komponente.
import type { Branding } from '@/pilot/ausspielung'

export default function CoachRahmen({ branding, children }: { branding: Branding; children: React.ReactNode }) {
  const b = branding
  const css = `
    [data-coach] {
      --punch: ${b.akzent};
      --berry: ${b.akzent};
      --brand-soft: color-mix(in srgb, ${b.akzent} 9%, white);
      --paper: #FAFAF9;
      --font-headline: "${b.schriftUeberschrift}";
      --font-body: "${b.schriftText}";
      font-family: "${b.schriftText}", "Helvetica Neue", Arial, sans-serif;
    }
    [data-coach] h1, [data-coach] h2, [data-coach] .font-headline {
      font-family: "${b.schriftUeberschrift}", Georgia, serif;
    }
    /* Knoepfe in Akzentfarbe: Schrift hell oder dunkel, je nachdem was lesbar ist */
    [data-coach] .bg-punch { color: ${b.aufAkzent}; }
  `
  return (
    <div data-coach className="flex min-h-screen flex-col bg-paper">
      <link rel="stylesheet" href={b.schriftenCss} precedence="default" />
      <style>{css}</style>

      <header className="border-b border-ink/10 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-5 py-4">
          {/* eslint-disable-next-line @next/next/no-img-element -- beliebiges Coach-Logo, auch SVG */}
          <img src={b.logo} alt={b.name} className="h-9 w-auto max-w-[70vw] object-contain" />
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-ink/10 bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-6 text-xs text-muted">Fragebogen von {b.name}</div>
      </footer>
    </div>
  )
}
