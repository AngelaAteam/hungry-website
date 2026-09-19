'use client'

import { useState } from 'react'
import CookieConsent from './CookieConsent'
import {
  KONTAKT_MAIL,
  LINKEDIN,
  CTA,
  nav,
  hero,
  signal,
  ueberMich,
  fortschritt,
  ablauf,
  pakete,
  nichtDabei,
  kontakt,
  schluss,
  footer,
} from './content'

/* ============================================================
   STAY HUNGRY — Hungry Program (hungry.ateam.berlin)
   Angela Bauer · Sport und Ernaehrung zusammen, fuer Frauen ab 30

   Aufbau folgt den fuenf Regeln aus dem Brand Guide:
   1. Ink traegt, Punch zeigt  -> dunkle Flaechen, EIN pinker Block
   2. Berry, sobald Pink Text ist
   3. Fraunces sagt, Schibsted erklaert
   4. Max. drei Farben pro Grafik
   5. Echte Bilder — bis dahin beschriftete Platzhalter

   Texte: ./content.ts    Farben: ./globals.css
   ============================================================ */

/* --- Wortmarke ------------------------------------------------ */
function Wortmarke({ hell = false }: { hell?: boolean }) {
  return (
    <a href="#top" className="group inline-flex flex-col leading-none">
      <span
        className={`font-headline text-[1.35rem] font-800 tracking-tight ${
          hell ? 'text-paper' : 'text-ink'
        }`}
        style={{ fontWeight: 800 }}
      >
        STAY HUNGRY
      </span>
      <span className="label mt-1 text-punch">Hungry Program</span>
    </a>
  )
}

/* --- Foto-Platzhalter ----------------------------------------
   Steht da, wo spaeter ein echtes Foto hinkommt. Zeigt das
   gewuenschte Motiv als Text, damit beim Fotografieren klar ist,
   was gebraucht wird. Austauschen = <Image src="..."> einsetzen. */
function FotoPlatzhalter({
  motiv,
  ratio = 'aspect-[4/5]',
  hell = false,
}: {
  motiv: string
  ratio?: string
  hell?: boolean
}) {
  return (
    <div
      className={`relative ${ratio} w-full overflow-hidden rounded-[1.75rem] border-2 border-dashed ${
        hell ? 'border-punch/50 bg-ink' : 'border-punch/40 bg-brand-soft'
      }`}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
        <span className="label text-punch">Foto folgt</span>
        <p
          className={`max-w-[26ch] text-sm leading-relaxed ${
            hell ? 'text-muted-ink' : 'text-muted'
          }`}
        >
          {motiv}
        </p>
      </div>
    </div>
  )
}

/* --- Kontaktformular ------------------------------------------
   Oeffnet das E-Mail-Programm der Besucherin mit fertiger Nachricht.
   Die Adresse steht nirgends sichtbar auf der Seite — so finden
   Spam-Roboter sie deutlich schwerer. */
function Kontaktformular() {
  const [name, setName] = useState('')
  const [from, setFrom] = useState('')
  const [paket, setPaket] = useState(kontakt.paketOptionen[0])
  const [msg, setMsg] = useState('')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const subject = encodeURIComponent(`Hungry Program — Anfrage: ${paket}`)
    const body = encodeURIComponent(
      `${msg}\n\nInteresse an: ${paket}\n\n— ${name}\n${from}`,
    )
    window.location.href = `mailto:${KONTAKT_MAIL}?subject=${subject}&body=${body}`
  }

  const feld =
    'w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-[0.95rem] text-ink outline-none transition focus:border-punch'

  return (
    <form onSubmit={submit} className="grid gap-4 text-left">
      <input
        className={feld}
        placeholder={kontakt.name}
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        className={feld}
        type="email"
        placeholder={kontakt.email}
        value={from}
        onChange={(e) => setFrom(e.target.value)}
        required
      />
      <label className="grid gap-2">
        <span className="label text-muted">{kontakt.paket}</span>
        <select
          className={feld}
          value={paket}
          onChange={(e) => setPaket(e.target.value)}
        >
          {kontakt.paketOptionen.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </label>
      <textarea
        className={`${feld} min-h-32 resize-y`}
        placeholder={kontakt.nachricht}
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        required
      />
      <button
        type="submit"
        className="justify-self-start rounded-full bg-punch px-8 py-3.5 text-sm font-semibold text-ink transition hover:brightness-105"
      >
        {kontakt.senden}
      </button>
      <p className="text-xs leading-relaxed text-muted">{kontakt.hinweis}</p>
    </form>
  )
}

/* --- Kleine Bausteine ----------------------------------------- */
function Eyebrow({ children, hell = false }: { children: React.ReactNode; hell?: boolean }) {
  return <p className={`label ${hell ? 'text-punch' : 'text-berry'}`}>{children}</p>
}

const AKZENT = {
  sky: 'bg-sky',
  mint: 'bg-mint',
  butter: 'bg-butter',
  neutral: 'bg-paper/20',
} as const

export default function Home() {
  const [navOffen, setNavOffen] = useState(false)

  return (
    <div id="top" className="min-h-screen bg-paper">
      {/* ===================== NAVIGATION ===================== */}
      <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Wortmarke />
          <ul className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-berry">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <a
              href="#kontakt"
              className="hidden rounded-full bg-punch px-5 py-2.5 text-sm font-semibold text-ink transition hover:brightness-105 sm:inline-block"
            >
              {CTA}
            </a>
            <button
              onClick={() => setNavOffen((v) => !v)}
              className="rounded-full border border-ink/15 px-3 py-2 text-sm md:hidden"
              aria-expanded={navOffen}
              aria-label="Menü"
            >
              {navOffen ? '✕' : '☰'}
            </button>
          </div>
        </nav>
        {navOffen && (
          <ul className="grid gap-1 border-t border-ink/10 px-6 py-4 text-sm md:hidden">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setNavOffen(false)}
                  className="block py-2 text-muted transition hover:text-berry"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <main>
        {/* ===================== HERO (Ink traegt) ===================== */}
        <section className="bg-ink text-paper">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:grid-cols-[1.15fr_0.85fr] md:py-28">
            <div>
              <Eyebrow hell>{hero.eyebrow}</Eyebrow>
              <h1 className="mt-5 font-headline text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-7xl" style={{ fontWeight: 700 }}>
                {hero.headline}
              </h1>
              <p className="measure mt-7 text-lg leading-relaxed text-muted-ink">
                {hero.subline}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href="#kontakt"
                  className="rounded-full bg-punch px-8 py-4 text-sm font-semibold text-ink transition hover:brightness-105"
                >
                  {CTA}
                </a>
                <a
                  href="#pakete"
                  className="text-sm font-medium text-paper/70 underline underline-offset-4 transition hover:text-paper"
                >
                  {hero.secondary}
                </a>
              </div>
            </div>
            <FotoPlatzhalter motiv={hero.foto} hell />
          </div>
        </section>

        {/* ========== SIGNALFLAECHE — der EINE Punch-Block ========== */}
        <section id="programm" className="bg-punch text-ink">
          <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
            <h2 className="font-headline text-3xl leading-tight md:text-[2.6rem]" style={{ fontWeight: 700 }}>
              {signal.heading}
            </h2>
            <p className="measure mt-6 text-[1.05rem] leading-relaxed text-ink/85">
              {signal.text}
            </p>
          </div>
        </section>

        {/* ===================== UEBER MICH (Paper) ===================== */}
        <section id="ueber-mich" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid gap-14 md:grid-cols-[0.8fr_1.2fr]">
            <div className="md:sticky md:top-28 md:self-start">
              <FotoPlatzhalter motiv={ueberMich.foto} />
            </div>
            <div>
              <Eyebrow>{ueberMich.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-headline text-4xl md:text-5xl" style={{ fontWeight: 700 }}>
                {ueberMich.heading}
              </h2>
              <div className="measure mt-6 space-y-5 text-muted">
                {ueberMich.absaetze.map((p, i) => (
                  <p key={i} className="leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              <div className="measure mt-10 space-y-4">
                <div className="rounded-2xl border-l-4 border-berry bg-brand-soft p-5">
                  <p className="text-sm leading-relaxed text-ink">{ueberMich.grenze}</p>
                </div>
                <div className="rounded-2xl border border-ink/10 p-5">
                  <p className="text-sm leading-relaxed text-muted">{ueberMich.daten}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ FORTSCHRITT (Ink + drei Akzente) ============ */}
        <section className="bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <Eyebrow hell>{fortschritt.eyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-headline text-4xl md:text-5xl" style={{ fontWeight: 700 }}>
              {fortschritt.heading}
            </h2>
            <div className="measure mt-7 space-y-5 text-muted-ink">
              {fortschritt.absaetze.map((p, i) => (
                <p key={i} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {fortschritt.groessen.map((g) => (
                <div
                  key={g.label}
                  className="rounded-2xl border border-paper/15 p-5"
                >
                  <span className={`block h-1.5 w-10 rounded-full ${AKZENT[g.farbe]}`} />
                  <p className="mt-4 text-base font-semibold text-paper">{g.label}</p>
                </div>
              ))}
            </div>
            <p className="measure mt-8 text-sm leading-relaxed text-muted-ink">
              {fortschritt.schluss}
            </p>
          </div>
        </section>

        {/* ===================== ABLAUF (Paper) ===================== */}
        <section id="ablauf" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Eyebrow>{ablauf.eyebrow}</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-headline text-4xl md:text-5xl" style={{ fontWeight: 700 }}>
            {ablauf.heading}
          </h2>
          <p className="measure mt-5 leading-relaxed text-muted">{ablauf.intro}</p>

          <ol className="mt-12 grid gap-4 md:grid-cols-2">
            {ablauf.schritte.map((s, i) => (
              <li
                key={s.titel}
                className="flex gap-5 rounded-[1.5rem] border border-ink/10 bg-white/60 p-6"
              >
                <span
                  className="tabular shrink-0 font-headline text-4xl leading-none text-punch"
                  style={{ fontWeight: 800 }}
                  aria-hidden
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-ink">{s.titel}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.was}</p>
                  <div className="mt-4 flex flex-wrap gap-2 text-[0.7rem]">
                    <span className="rounded-full bg-ink/5 px-3 py-1 text-muted">
                      {s.format}
                    </span>
                    <span className="rounded-full bg-ink/5 px-3 py-1 text-muted">
                      {s.wer}
                    </span>
                    <span className="rounded-full bg-brand-soft px-3 py-1 font-semibold text-berry">
                      {s.paket}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ===================== PAKETE (Paper) ===================== */}
        <section id="pakete" className="border-y border-ink/10 bg-white/50">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <Eyebrow>{pakete.eyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-headline text-4xl md:text-5xl" style={{ fontWeight: 700 }}>
              {pakete.heading}
            </h2>

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {pakete.karten.map((k) => (
                <div
                  key={k.name}
                  className="flex flex-col rounded-[1.75rem] border border-ink/10 bg-paper p-7"
                >
                  <h3 className="font-headline text-2xl text-ink" style={{ fontWeight: 700 }}>
                    {k.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{k.untertitel}</p>

                  <div className="mt-6 border-y border-ink/10 py-5">
                    <div
                      className="tabular text-4xl font-bold text-ink"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {k.preis}
                    </div>
                    <p className="mt-1 text-xs text-muted">Begleitung · {k.labor}</p>
                  </div>

                  <p className="mt-5 text-sm font-semibold leading-relaxed text-berry">
                    {k.hinweis}
                  </p>

                  <ul className="mt-5 flex-1 space-y-3">
                    {k.punkte.map((p, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-punch" />
                        <span className="text-sm leading-relaxed text-muted">{p}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-7 rounded-2xl bg-ink/5 p-4 text-sm leading-relaxed text-ink">
                    <strong className="font-semibold">Für dich, wenn</strong> {k.fuerDich}
                  </p>

                  <a
                    href="#kontakt"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-berry underline underline-offset-4 transition hover:opacity-70"
                  >
                    {CTA} <span aria-hidden>→</span>
                  </a>
                </div>
              ))}
            </div>

            <p className="mt-10 text-sm font-semibold text-ink">{pakete.optional}</p>

            {/* Vergleichstabelle */}
            <div className="mt-10 overflow-x-auto rounded-[1.5rem] border border-ink/10 bg-paper">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-ink/10">
                    <th className="p-4" />
                    {pakete.vergleich.spalten.map((s) => (
                      <th key={s} className="p-4 align-bottom font-semibold text-ink">
                        {s}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pakete.vergleich.zeilen.map((z) => (
                    <tr key={z.was} className="border-b border-ink/5 last:border-0">
                      <th
                        scope="row"
                        className={`p-4 text-left font-normal ${
                          z.stark ? 'font-semibold text-ink' : 'text-muted'
                        }`}
                      >
                        {z.was}
                      </th>
                      {z.werte.map((w, i) => (
                        <td
                          key={i}
                          className={`tabular p-4 ${
                            z.stark ? 'font-bold text-ink' : 'text-muted'
                          }`}
                        >
                          {w}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="measure mt-6 text-xs leading-relaxed text-muted">
              {pakete.laborHinweis}
            </p>
          </div>
        </section>

        {/* =============== WAS NICHT DAZUGEHOERT (Ink) =============== */}
        <section className="bg-ink text-paper">
          <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
            <h2 className="font-headline text-3xl md:text-4xl" style={{ fontWeight: 700 }}>
              {nichtDabei.heading}
            </h2>
            <ul className="mt-7 space-y-4">
              {nichtDabei.punkte.map((p, i) => (
                <li key={i} className="flex gap-4">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-punch" />
                  <span className="leading-relaxed text-muted-ink">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===================== KONTAKT ===================== */}
        <section id="kontakt" className="border-t border-ink/10 bg-white/50">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
            <div>
              <Eyebrow>{kontakt.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-headline text-4xl leading-tight md:text-5xl" style={{ fontWeight: 700 }}>
                {kontakt.heading}
              </h2>
              <p className="measure mt-5 text-lg leading-relaxed text-muted">{kontakt.text}</p>
              <blockquote
                className="mt-12 border-l-2 border-punch pl-6 font-headline text-[1.75rem] italic leading-snug text-ink"
                style={{ fontWeight: 400 }}
              >
                {schluss.zitat}
              </blockquote>
              <p className="measure mt-4 pl-6 text-sm leading-relaxed text-muted">
                {schluss.text}
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-ink/10 bg-paper p-6 sm:p-8">
              <Kontaktformular />
            </div>
          </div>
        </section>
      </main>

      {/* ===================== FOOTER (Ink) ===================== */}
      <footer className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-14 md:flex-row md:justify-between">
          <div>
            <Wortmarke hell />
            <p className="mt-4 max-w-sm text-sm text-muted-ink">{footer.tagline}</p>
          </div>
          <div className="flex flex-col gap-3 text-sm text-muted-ink md:items-end">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-punch"
              >
                LinkedIn
              </a>
              <a href="/impressum" className="transition hover:text-punch">
                Impressum
              </a>
              <a href="/datenschutz" className="transition hover:text-punch">
                Datenschutz
              </a>
            </div>
            <span className="text-xs">© 2026 Angela Bauer</span>
          </div>
        </div>
        <div className="border-t border-paper/10">
          <p className="measure mx-auto max-w-6xl px-6 py-6 text-xs leading-relaxed text-muted-ink">
            {footer.disclaimer}
          </p>
        </div>
      </footer>

      <CookieConsent />
    </div>
  )
}
