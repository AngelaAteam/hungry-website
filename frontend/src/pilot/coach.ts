/**
 * Schritt 1 — Coach-Konfiguration.
 *
 * Eingabe:  eine Datei coaches/<slug>.json
 * Ausgabe:  ein geprueftes Coach-Objekt — oder eine Liste verstaendlicher Fehler
 *
 * Ein neuer Coach = eine neue Datei in coaches/. Am Code aendert sich nichts.
 * pruefeCoach() ist eine reine Funktion (kein Dateizugriff) und damit ohne
 * Server testbar; ladeCoach() liest die Datei und ruft pruefeCoach() auf.
 */

import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'

export type Coach = {
  slug: string
  name: string
  logo: string // Pfad unter public/, z. B. /coaches/pilot/logo.svg
  schrift: { ueberschrift: string; text: string } // Namen aus Google Fonts
  akzentfarbe: string // #RRGGBB
  boegen: string[] // gebuchte Fragebögen, z. B. ["energie"]
  paket: string // landet im Metadaten-Log
  ablage: { adapter: string }
  einwilligungstext: string // im Namen des Coaches
}

export type Pruefung =
  | { ok: true; coach: Coach; warnungen: string[] }
  | { ok: false; fehler: string[] }

/* Was es heute gibt. Ein neuer Bogen oder ein echter Ablageort wird hier
   ergaenzt, sobald er gebaut ist — vorher lehnt die Pruefung ihn ab. */
export const BEKANNTE_BOEGEN = ['energie', 'sport']
export const BEKANNTE_ADAPTER = ['test']
/* Offen, bis Angela entschieden hat (Notion: „Auslieferweg mit dem Coach klären") */
const OFFENE_ADAPTER = ['google-drive', 'notion', 'einmal-link']

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const FARBE = /^#[0-9a-fA-F]{6}$/
const SCHRIFTNAME = /^[A-Za-z0-9 ]{2,60}$/

const istText = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0

export function pruefeCoach(roh: unknown, erwarteterSlug?: string): Pruefung {
  const fehler: string[] = []
  const warnungen: string[] = []
  if (!roh || typeof roh !== 'object' || Array.isArray(roh)) {
    return { ok: false, fehler: ['Die Datei enthält kein JSON-Objekt.'] }
  }
  const c = roh as Record<string, unknown>

  if (!istText(c.slug) || !SLUG.test(c.slug)) {
    fehler.push('slug: nur Kleinbuchstaben, Ziffern und Bindestriche, z. B. "lea-mueller".')
  } else if (erwarteterSlug && c.slug !== erwarteterSlug) {
    fehler.push(`slug: "${c.slug}" passt nicht zum Dateinamen "${erwarteterSlug}.json".`)
  }

  if (!istText(c.name)) fehler.push('name: fehlt.')

  if (!istText(c.logo) || !c.logo.startsWith('/')) {
    fehler.push('logo: Pfad unter public/ angeben, beginnend mit "/", z. B. "/coaches/pilot/logo.svg".')
  }

  const s = c.schrift as Record<string, unknown> | undefined
  for (const rolle of ['ueberschrift', 'text'] as const) {
    const n = s?.[rolle]
    if (!istText(n) || !SCHRIFTNAME.test(n)) {
      fehler.push(`schrift.${rolle}: Name einer Google-Fonts-Schrift angeben, z. B. "Inter".`)
    }
  }

  if (!istText(c.akzentfarbe) || !FARBE.test(c.akzentfarbe)) {
    fehler.push('akzentfarbe: als Hex-Wert angeben, z. B. "#2F6F62".')
  } else if (kontrast(c.akzentfarbe, '#FFFFFF') < 3) {
    warnungen.push(
      `akzentfarbe ${c.akzentfarbe} ist auf Weiß schwer lesbar (Kontrast ${kontrast(c.akzentfarbe, '#FFFFFF').toFixed(1)}:1, mindestens 3:1 empfohlen).`,
    )
  }

  if (!Array.isArray(c.boegen) || c.boegen.length === 0) {
    fehler.push('boegen: mindestens einen gebuchten Bogen angeben, z. B. ["energie"].')
  } else {
    for (const b of c.boegen) {
      if (!BEKANNTE_BOEGEN.includes(b as string)) {
        fehler.push(`boegen: "${b}" gibt es nicht. Möglich: ${BEKANNTE_BOEGEN.join(', ')}.`)
      }
    }
  }

  if (!istText(c.paket)) fehler.push('paket: fehlt (z. B. "Pilot").')

  const adapter = (c.ablage as Record<string, unknown> | undefined)?.adapter
  if (!istText(adapter)) {
    fehler.push('ablage.adapter: fehlt.')
  } else if (OFFENE_ADAPTER.includes(adapter)) {
    fehler.push(`ablage.adapter: "${adapter}" ist noch nicht gebaut — der Ablageort ist noch nicht entschieden.`)
  } else if (!BEKANNTE_ADAPTER.includes(adapter)) {
    fehler.push(`ablage.adapter: "${adapter}" gibt es nicht. Möglich: ${BEKANNTE_ADAPTER.join(', ')}.`)
  }

  if (!istText(c.einwilligungstext)) {
    fehler.push('einwilligungstext: fehlt.')
  } else if (c.einwilligungstext.includes('PLATZHALTER')) {
    warnungen.push('einwilligungstext ist noch ein PLATZHALTER — vor echten Kund*innen ersetzen.')
  }

  if (fehler.length) return { ok: false, fehler }

  const coach: Coach = {
    slug: c.slug as string,
    name: (c.name as string).trim(),
    logo: c.logo as string,
    schrift: { ueberschrift: s!.ueberschrift as string, text: s!.text as string },
    akzentfarbe: (c.akzentfarbe as string).toUpperCase(),
    boegen: c.boegen as string[],
    paket: (c.paket as string).trim(),
    ablage: { adapter: adapter as string },
    einwilligungstext: (c.einwilligungstext as string).trim(),
  }
  return { ok: true, coach, warnungen }
}

/* ------------------------------------------------------------------ */
/* Dateizugriff                                                        */
/* ------------------------------------------------------------------ */

const STANDARD_ORDNER = path.join(process.cwd(), 'coaches')
const PUBLIC_ORDNER = path.join(process.cwd(), 'public')

export function ladeCoach(slug: string, ordner = STANDARD_ORDNER, publicOrdner = PUBLIC_ORDNER): Pruefung {
  // Schutz: der Slug kommt spaeter aus der URL. Ohne diese Pruefung koennte
  // jemand mit "../" fremde Dateien ansprechen.
  if (!SLUG.test(slug)) return { ok: false, fehler: [`Ungültiger Coach-Name "${slug}".`] }

  const datei = path.join(ordner, `${slug}.json`)
  if (!existsSync(datei)) return { ok: false, fehler: [`Kein Coach "${slug}" — Datei coaches/${slug}.json fehlt.`] }

  let roh: unknown
  try {
    roh = JSON.parse(readFileSync(datei, 'utf8'))
  } catch (e) {
    return { ok: false, fehler: [`coaches/${slug}.json ist kein gültiges JSON: ${(e as Error).message}`] }
  }

  const ergebnis = pruefeCoach(roh, slug)
  if (ergebnis.ok && !existsSync(path.join(publicOrdner, ergebnis.coach.logo))) {
    return { ok: false, fehler: [`logo: Datei public${ergebnis.coach.logo} gibt es nicht.`] }
  }
  return ergebnis
}

export function listeCoaches(ordner = STANDARD_ORDNER): string[] {
  if (!existsSync(ordner)) return []
  return readdirSync(ordner)
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.slice(0, -5))
    .sort()
}

/* ------------------------------------------------------------------ */
/* Kontrast nach WCAG — damit eine zu helle Akzentfarbe auffaellt      */
/* ------------------------------------------------------------------ */

function leuchtdichte(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function kontrast(a: string, b: string): number {
  const [x, y] = [leuchtdichte(a), leuchtdichte(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}
