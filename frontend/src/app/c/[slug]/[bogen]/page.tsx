import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Flow from '../../../fragebogen/Flow'
import CoachRahmen from '../CoachRahmen'
import { ladeCoach } from '@/pilot/coach'
import { spieleAus } from '@/pilot/ausspielung'

// Coaches werden bei jedem Aufruf aus coaches/<slug>.json gelesen.
// Ein neuer Coach braucht deshalb keinen neuen Build.
export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ slug: string; bogen: string }> }

async function lade({ params }: Params) {
  const { slug, bogen } = await params
  const c = ladeCoach(slug)
  if (!c.ok) return null
  const a = spieleAus(c.coach, bogen)
  return a.ok ? a : null
}

export async function generateMetadata(p: Params): Promise<Metadata> {
  const a = await lade(p)
  if (!a) return { title: 'Nicht gefunden', robots: { index: false, follow: false } }
  const titel = `${a.bogen.titel} — ${a.branding.name}`
  return {
    title: titel,
    description: a.bogen.untertitel,
    robots: { index: false, follow: false },
    openGraph: { title: titel, description: a.bogen.untertitel },
    icons: { icon: a.branding.logo },
  }
}

export default async function Seite(p: Params) {
  const a = await lade(p)
  if (!a) notFound()
  return (
    <CoachRahmen branding={a.branding}>
      <Flow bogen={a.bogen} api={a.api} basisPfad={a.basisPfad} speicherPraefix={a.speicherPraefix} startseite={null} />
    </CoachRahmen>
  )
}
