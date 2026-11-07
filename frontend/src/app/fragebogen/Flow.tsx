'use client'

/**
 * Schritt-fuer-Schritt-Fragebogen.
 *
 * Bekommt die Konfiguration (energie.json / sport.json) als Eigenschaft und
 * baut daraus den Flow: Start-Schritt, ein Bildschirm je Abschnitt, Abschluss.
 * Wer die Fragen aendern will, aendert die JSON-Datei — hier nichts.
 *
 * Gesundheitsdaten: Der Zwischenstand liegt im localStorage und wird nach
 * erfolgreichem Absenden geloescht.
 */

import { useEffect, useMemo, useState } from 'react'
import { istSichtbar, type NurFuer } from './sichtbar'

export type Frage = {
  feld: string
  nr: string
  frage: string
  typ: 'select' | 'multi_select' | 'text' | 'number'
  pflicht: boolean
  abschnitt: string
  optionen?: string[]
  /* Nur fuer ein Geschlecht — siehe sichtbar.ts */
  nurFuer?: NurFuer
}

export type Bogen = {
  id: string
  titel: string
  untertitel: string
  notionDatenbank: string
  einverstaendnisFeld: string
  einverstaendnisText: string
  abschnitte: string[]
  /* Optionaler Vorspann je Abschnitt — fuer heikle Themen wie das
     Essstoerungs-Screening, damit klar ist, warum gefragt wird. */
  abschnittHinweise?: Record<string, string>
  fragen: Frage[]
  /* Feld mit der Geschlechts-Frage. Gesetzt = Fragen mit nurFuer werden je
     nach Antwort ein- oder ausgeblendet. */
  geschlechtFeld?: string
  /* Optional: direkt im Anschluss auszufuellender zweiter Bogen.
     Damit reicht EIN Link an die Kundin statt zwei. */
  naechster?: { id: string; titel: string; hinweis: string }
  /* Abschluss-Text von Angela. Erscheint, wenn kein weiterer Bogen folgt. */
  abschlussText?: string
}

type Antwort = string | string[] | number
type Stand = {
  vorname: string
  nachname: string
  email: string
  einverstanden: boolean
  antworten: Record<string, Antwort>
  schritt: number // damit man beim Wiederkommen weitermacht, wo man war
}

const LEER: Stand = { vorname: '', nachname: '', email: '', einverstanden: false, antworten: {}, schritt: 0 }

/* Wer gerade ausfuellt — bogenuebergreifend. Damit fragt der zweite Bogen der
   Kette nicht noch einmal nach Name und E-Mail. Wird am Ende der Kette
   geloescht. */
const PERSON = 'sh-fragebogen-person'
type Person = { vorname: string; nachname: string; email: string; einverstanden: boolean }

function lesePerson(): Person | null {
  try {
    const p = JSON.parse(localStorage.getItem(PERSON) || 'null')
    return p?.vorname && p?.email && p?.einverstanden ? p : null
  } catch { return null }
}
function merkePerson(p: Person) {
  try { localStorage.setItem(PERSON, JSON.stringify(p)) } catch { /* egal */ }
}

/* Die Notion-Feldbeschreibung enthaelt oft Frage + Hinweis in einem.
   Alles bis zum ersten Fragezeichen ist die Frage, der Rest der Hilfstext. */
function teile(text: string): [string, string] {
  const i = text.indexOf('?')
  if (i === -1 || i === text.length - 1) return [text, '']
  return [text.slice(0, i + 1), text.slice(i + 1).trim()]
}

/* Skala 1 bis 10: lauter Zahlen, mindestens fuenf Stufen -> als Knopfreihe */
const istSkala = (o?: string[]) => !!o && o.length >= 5 && o.every((x) => /^\d+$/.test(x))

const mailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

export default function Flow({ bogen }: { bogen: Bogen }) {
  const SPEICHER = `sh-fragebogen-${bogen.id}`
  const [stand, setStand] = useState<Stand>(LEER)
  const [schritt, setSchritt] = useState(0) // 0 = Start, 1..n = Abschnitte, n+1 = Abschluss
  const [geladen, setGeladen] = useState(false)
  const [hinweis, setHinweis] = useState('')
  const [sendet, setSendet] = useState(false)
  const [fehler, setFehler] = useState('')
  const [falle, setFalle] = useState('') // Honigtopf gegen Bots

  const abschnitte = bogen.abschnitte
  const letzterAbschnitt = abschnitte.length
  const fertig = schritt > letzterAbschnitt

  // Zwischenstand laden — erst im Browser, sonst weicht der Server ab
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(SPEICHER) || 'null')
      const person = lesePerson()
      if (s) {
        // Eigener Zwischenstand hat Vorrang, fehlt der Name, kommt er aus dem
        // gemeinsamen Speicher
        const zusammen = { ...LEER, ...s }
        if (!zusammen.vorname && person) Object.assign(zusammen, person)
        setStand(zusammen)
        if (typeof s.schritt === 'number') setSchritt(Math.min(s.schritt, bogen.abschnitte.length))
        else if (person) setSchritt(1)
      } else if (person) {
        // Zweiter Bogen der Kette: Person ist bekannt, Start-Schritt entfaellt
        setStand({ ...LEER, ...person })
        setSchritt(1)
      }
    } catch { /* privates Fenster */ }
    setGeladen(true)
  }, [SPEICHER])

  function merke(neu: Stand) {
    setStand(neu)
    try { localStorage.setItem(SPEICHER, JSON.stringify(neu)) } catch { /* egal */ }
  }

  const setzeAntwort = (feld: string, wert: Antwort) =>
    merke({ ...stand, antworten: { ...stand.antworten, [feld]: wert } })

  const fragenIm = useMemo(
    () => (a: string) =>
      bogen.fragen.filter((f) => f.abschnitt === a && istSichtbar(f, stand.antworten, bogen.geschlechtFeld)),
    [bogen.fragen, bogen.geschlechtFeld, stand.antworten],
  )

  const sichtbare = useMemo(
    () => bogen.fragen.filter((f) => istSichtbar(f, stand.antworten, bogen.geschlechtFeld)),
    [bogen.fragen, bogen.geschlechtFeld, stand.antworten],
  )

  const beantwortet = useMemo(() => {
    const a = stand.antworten
    return sichtbare.filter((f) => {
      const v = a[f.feld]
      return Array.isArray(v) ? v.length > 0 : v !== undefined && v !== ''
    }).length
  }, [stand.antworten, sichtbare])

  function weiter() {
    setHinweis('')
    if (schritt === 0) {
      if (!stand.vorname.trim() || !stand.nachname.trim()) return setHinweis('Bitte trag Vor- und Nachnamen ein.')
      if (!mailOk(stand.email)) return setHinweis('Bitte prüf deine E-Mail-Adresse.')
      if (!stand.einverstanden) return setHinweis('Ohne dein Einverständnis darf ich die Antworten nicht speichern.')
      merkePerson({
        vorname: stand.vorname.trim(),
        nachname: stand.nachname.trim(),
        email: stand.email.trim(),
        einverstanden: true,
      })
    }
    gehZu(schritt + 1)
  }

  function zurueck() {
    setHinweis('')
    gehZu(Math.max(0, schritt - 1))
  }

  function gehZu(ziel: number) {
    setSchritt(ziel)
    merke({ ...stand, schritt: ziel })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  async function absenden() {
    setFehler('')
    setSendet(true)
    try {
      const res = await fetch(`/api/fragebogen/${bogen.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vorname: stand.vorname.trim(),
          nachname: stand.nachname.trim(),
          email: stand.email.trim(),
          einverstaendnis: true,
          // Nur sichtbare Fragen — wer das Geschlecht nachtraeglich aendert,
          // schickt keine Antworten aus der anderen Strecke mit
          antworten: Object.fromEntries(sichtbare.filter((f) => f.feld in stand.antworten)
            .map((f) => [f.feld, stand.antworten[f.feld]])),
          falle, // Honigtopf — Bots fuellen ihn, Menschen sehen ihn nicht
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.ok) {
        try {
          localStorage.removeItem(SPEICHER)
          // Am Ende der Kette auch Name und E-Mail vergessen
          if (!bogen.naechster) localStorage.removeItem(PERSON)
        } catch { /* egal */ }
        setSchritt(letzterAbschnitt + 1)
        window.scrollTo({ top: 0, behavior: 'instant' })
      } else {
        setFehler(data.fehler || 'Das hat leider nicht geklappt. Dein Zwischenstand ist gespeichert.')
      }
    } catch {
      setFehler('Keine Verbindung. Dein Zwischenstand bleibt gespeichert — versuch es gleich noch einmal.')
    } finally {
      setSendet(false)
    }
  }

  if (!geladen) return <div className="mx-auto max-w-3xl px-5 py-16 text-muted">Einen Moment …</div>

  /* ---------------- Abschluss ---------------- */
  if (fertig) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-14">
        <div className="rounded-[1.5rem] border border-ink/10 bg-white/70 p-7">
          <p className="label text-berry">{bogen.naechster ? 'Halbzeit' : 'Geschafft'}</p>
          <h1 className="mt-4 font-headline text-4xl leading-tight text-ink" style={{ fontWeight: 700 }}>
            {bogen.naechster ? `Erster Teil geschafft, ${stand.vorname}.` : `Danke, ${stand.vorname}.`}
          </h1>
          <p className="measure mt-5 leading-relaxed text-muted">
            {bogen.naechster ? 'Deine Antworten sind bei mir angekommen.' : bogen.abschlussText}
          </p>

          {bogen.naechster ? (
            <>
              <p className="measure mt-5 leading-relaxed text-ink">{bogen.naechster.hinweis}</p>
              <a
                href={`/fragebogen/${bogen.naechster.id}`}
                className="mt-7 inline-block rounded-full bg-punch px-7 py-3.5 text-sm font-semibold text-ink transition hover:brightness-105"
              >
                Weiter zu {bogen.naechster.titel} →
              </a>
              <p className="measure mt-4 text-sm leading-relaxed text-muted">
                Du kannst auch später weitermachen — der Link funktioniert weiterhin.
              </p>
            </>
          ) : (
            <a
              href="/"
              className="mt-8 inline-block rounded-full bg-punch px-7 py-3.5 text-sm font-semibold text-ink transition hover:brightness-105"
            >
              Zur Startseite
            </a>
          )}

          <p className="measure mt-6 text-sm leading-relaxed text-muted">
            Dein Zwischenstand auf diesem Gerät wurde gelöscht.
          </p>
        </div>
      </div>
    )
  }

  /* ---------------- Start-Schritt ---------------- */
  const feld =
    'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[1rem] text-ink outline-none transition focus:border-punch'

  if (schritt === 0) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-10 sm:py-14">
        <p className="label text-berry">Fragebogen</p>
        <h1 className="mt-4 font-headline text-4xl leading-tight text-ink sm:text-5xl" style={{ fontWeight: 700 }}>
          {bogen.titel}
        </h1>
        <p className="measure mt-5 leading-relaxed text-muted">{bogen.untertitel}</p>
        <p className="measure mt-3 text-sm leading-relaxed text-muted">
          {sichtbare.length} Fragen in {abschnitte.length} Abschnitten. Keine davon ist Pflicht —
          lass weg, was nicht passt. Du kannst jederzeit aufhören und später weitermachen, dein
          Zwischenstand bleibt auf diesem Gerät.
        </p>

        <div className="mt-10 grid gap-4">
          <label className="grid gap-2">
            <span className="label text-ink">Vorname</span>
            <input className={feld} value={stand.vorname} autoComplete="given-name"
              onChange={(e) => merke({ ...stand, vorname: e.target.value })} />
          </label>
          <label className="grid gap-2">
            <span className="label text-ink">Nachname</span>
            <input className={feld} value={stand.nachname} autoComplete="family-name"
              onChange={(e) => merke({ ...stand, nachname: e.target.value })} />
          </label>
          <label className="grid gap-2">
            <span className="label text-ink">E-Mail</span>
            <input className={feld} type="email" inputMode="email" autoComplete="email" value={stand.email}
              onChange={(e) => merke({ ...stand, email: e.target.value })} />
            <span className="text-xs text-muted">Damit ich deine Antworten dir zuordnen kann.</span>
          </label>

          {/* Honigtopf: fuer Menschen unsichtbar, Bots fuellen ihn aus */}
          <input
            type="text" tabIndex={-1} autoComplete="off" aria-hidden="true"
            value={falle} onChange={(e) => setFalle(e.target.value)}
            style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
          />

          <label className="mt-2 flex cursor-pointer items-start gap-3 rounded-2xl border border-ink/10 bg-white/60 p-4">
            <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-punch"
              checked={stand.einverstanden}
              onChange={(e) => merke({ ...stand, einverstanden: e.target.checked })} />
            <span className="text-sm leading-relaxed text-ink">{bogen.einverstaendnisText}</span>
          </label>
        </div>

        {hinweis && <p className="mt-5 text-sm font-semibold text-berry">{hinweis}</p>}

        <button onClick={weiter}
          className="mt-8 w-full rounded-full bg-punch px-8 py-4 text-sm font-semibold text-ink transition hover:brightness-105 sm:w-auto">
          Los geht&apos;s
        </button>
      </div>
    )
  }

  /* ---------------- Abschnitts-Schritte ---------------- */
  const abschnitt = abschnitte[schritt - 1]
  const fragen = fragenIm(abschnitt)
  const anteil = Math.round((schritt / (letzterAbschnitt + 1)) * 100)
  const letzter = schritt === letzterAbschnitt

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 sm:py-12">
      {/* Fortschritt */}
      <div className="sticky top-0 -mx-5 bg-paper/95 px-5 pb-4 pt-2 backdrop-blur">
        <div className="flex items-baseline justify-between gap-3">
          <p className="label text-berry">{abschnitt}</p>
          <span className="tabular text-xs text-muted">Schritt {schritt} von {letzterAbschnitt}</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
          <div className="h-full rounded-full bg-punch transition-all" style={{ width: `${anteil}%` }} />
        </div>
        <p className="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-muted">
          <span>{beantwortet} von {sichtbare.length} Fragen beantwortet</span>
          <span aria-hidden>·</span>
          <span>{stand.vorname} {stand.nachname}</span>
          <button type="button" onClick={() => gehZu(0)} className="underline underline-offset-2 transition hover:text-berry">
            ändern
          </button>
        </p>
      </div>

      {bogen.abschnittHinweise?.[abschnitt] && (
        <p className="measure mt-6 rounded-2xl border-l-4 border-punch bg-brand-soft p-4 text-sm leading-relaxed text-ink">
          {bogen.abschnittHinweise[abschnitt]}
        </p>
      )}

      <div className="mt-6 grid gap-8">
        {fragen.map((f) => {
          const [frage, hilfe] = teile(f.frage)
          const wert = stand.antworten[f.feld]
          return (
            <fieldset key={f.feld} className="border-0 p-0">
              <legend className="p-0">
                <span className="tabular mr-2 font-headline text-sm text-punch" style={{ fontWeight: 700 }}>{f.nr}</span>
                <span className="text-[1.05rem] font-semibold leading-snug text-ink">{frage}</span>
              </legend>
              {hilfe && <p className="measure mt-2 text-sm leading-relaxed text-muted">{hilfe}</p>}

              {/* Einfachauswahl */}
              {f.typ === 'select' && f.optionen && (
                istSkala(f.optionen) ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {f.optionen.map((o) => (
                      <button key={o} type="button" onClick={() => setzeAntwort(f.feld, o)}
                        aria-pressed={wert === o}
                        className={`tabular h-11 w-11 rounded-xl border text-sm font-semibold transition ${
                          wert === o ? 'border-punch bg-punch text-ink' : 'border-ink/15 bg-white text-muted hover:border-punch'
                        }`}>{o}</button>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 grid gap-2">
                    {f.optionen.map((o) => (
                      <button key={o} type="button" onClick={() => setzeAntwort(f.feld, o)}
                        aria-pressed={wert === o}
                        className={`rounded-xl border px-4 py-3 text-left text-[0.95rem] leading-snug transition ${
                          wert === o ? 'border-2 border-punch bg-brand-soft font-semibold text-ink' : 'border-ink/15 bg-white text-ink hover:border-punch'
                        }`}>{o}</button>
                    ))}
                  </div>
                )
              )}

              {/* Mehrfachauswahl */}
              {f.typ === 'multi_select' && f.optionen && (
                <div className="mt-4 grid gap-2">
                  {f.optionen.map((o) => {
                    const liste = Array.isArray(wert) ? wert : []
                    const an = liste.includes(o)
                    return (
                      <label key={o}
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-[0.95rem] leading-snug transition ${
                          an ? 'border-2 border-punch bg-brand-soft font-semibold text-ink' : 'border-ink/15 bg-white text-ink hover:border-punch'
                        }`}>
                        <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-punch" checked={an}
                          onChange={() => setzeAntwort(f.feld, an ? liste.filter((x) => x !== o) : [...liste, o])} />
                        <span>{o}</span>
                      </label>
                    )
                  })}
                </div>
              )}

              {/* Freitext */}
              {f.typ === 'text' && (
                <textarea className={`${feld} mt-4 min-h-28 resize-y`} value={(wert as string) ?? ''}
                  onChange={(e) => setzeAntwort(f.feld, e.target.value)} />
              )}

              {/* Zahl */}
              {f.typ === 'number' && (
                <input type="number" inputMode="decimal" className={`${feld} mt-4 max-w-40`}
                  value={(wert as number | undefined) ?? ''}
                  onChange={(e) => setzeAntwort(f.feld, e.target.value === '' ? '' : Number(e.target.value))} />
              )}
            </fieldset>
          )
        })}
      </div>

      {fehler && (
        <p className="mt-8 rounded-xl border-l-4 border-punch bg-brand-soft p-4 text-sm leading-relaxed text-ink">{fehler}</p>
      )}

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <button onClick={zurueck}
          className="rounded-full border border-ink/20 px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-berry hover:text-berry">
          Zurück
        </button>
        {letzter ? (
          <button onClick={absenden} disabled={sendet}
            className="rounded-full bg-punch px-8 py-3.5 text-sm font-semibold text-ink transition hover:brightness-105 disabled:opacity-60">
            {sendet ? 'Wird gesendet …' : 'Antworten abschicken'}
          </button>
        ) : (
          <button onClick={weiter}
            className="rounded-full bg-punch px-8 py-3.5 text-sm font-semibold text-ink transition hover:brightness-105">
            Weiter
          </button>
        )}
      </div>
    </div>
  )
}
