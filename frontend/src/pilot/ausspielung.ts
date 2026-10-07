/**
 * Schritt 2 — Ausspielung.
 *
 * Eingabe:  ein geprüfter Coach (Schritt 1) und die Bogen-ID aus der URL
 * Ausgabe:  alles, was die Seite /c/<slug>/<bogen> zum Anzeigen braucht:
 *           der Bogen mit den Texten des Coaches und das Branding
 *
 * Die Fragen selbst kommen unverändert aus fragebogen/config/*.json —
 * es gibt sie nur einmal. Ersetzt wird nur, was im Namen von Angela bzw.
 * Stay Hungry formuliert ist.
 */

import type { Bogen } from '../app/fragebogen/Flow.tsx'
import energie from '../app/fragebogen/config/energie.json' with { type: 'json' }
import sport from '../app/fragebogen/config/sport.json' with { type: 'json' }
import { kontrast, type Coach } from './coach.ts'

export const BOEGEN: Record<string, Bogen> = {
  energie: energie as unknown as Bogen,
  sport: sport as unknown as Bogen,
}

/* Texte, die in der Stay-Hungry-Fassung in Angelas Ich-Form stehen.
   Für Coach-Seiten neutral, weil wir nicht wissen, wer der Coach ist. */
const NEUTRALE_HINWEISE: Record<string, string> = {
  Gesundheit:
    'Diese Angaben sind keine Grundlage für eine Diagnose. Sie helfen nur einzuschätzen, was im Plan Rücksicht braucht und wann eine ärztliche Abklärung sinnvoll ist.',
}

export type Branding = {
  name: string
  logo: string
  schriftUeberschrift: string
  schriftText: string
  schriftenCss: string // lokal abgelegte Schriften, siehe npm run coach:schriften
  akzent: string
  aufAkzent: string // Textfarbe auf Knöpfen in Akzentfarbe — hell oder dunkel, je nach Kontrast
}

export type Ausspielung =
  | { ok: true; bogen: Bogen; branding: Branding; api: string; basisPfad: string; speicherPraefix: string }
  | { ok: false; grund: string }

export function spieleAus(coach: Coach, bogenId: string): Ausspielung {
  if (!coach.boegen.includes(bogenId)) {
    return { ok: false, grund: `Coach "${coach.slug}" hat den Bogen "${bogenId}" nicht gebucht.` }
  }
  const vorlage = BOEGEN[bogenId]
  if (!vorlage) return { ok: false, grund: `Bogen "${bogenId}" gibt es nicht.` }

  // Kette nur, wenn der Coach den Folgebogen auch gebucht hat
  const naechster =
    vorlage.naechster && coach.boegen.includes(vorlage.naechster.id) ? vorlage.naechster : undefined

  const bogen: Bogen = {
    ...vorlage,
    einverstaendnisText: coach.einwilligungstext,
    abschnittHinweise: { ...vorlage.abschnittHinweise, ...NEUTRALE_HINWEISE },
    naechster,
    abschlussText: `Danke für deine Antworten. ${coach.name} bereitet damit euer nächstes Gespräch vor.`,
  }

  const DUNKEL = '#14121A'
  const HELL = '#FFFFFF'
  const branding: Branding = {
    name: coach.name,
    logo: coach.logo,
    schriftUeberschrift: coach.schrift.ueberschrift,
    schriftText: coach.schrift.text,
    schriftenCss: `/coaches/${coach.slug}/schriften.css`,
    akzent: coach.akzentfarbe,
    aufAkzent: kontrast(coach.akzentfarbe, HELL) >= kontrast(coach.akzentfarbe, DUNKEL) ? HELL : DUNKEL,
  }

  return {
    ok: true,
    bogen,
    branding,
    api: `/api/c/${coach.slug}/${bogenId}`,
    basisPfad: `/c/${coach.slug}`,
    speicherPraefix: `coach-${coach.slug}`, // getrennt vom Stay-Hungry-Zwischenstand
  }
}
