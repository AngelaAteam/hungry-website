/**
 * Nimmt die Antworten von /fragebogen/energie, /sport und /hautpflege entgegen
 * und schreibt sie in die bestehenden Notion-Datenbanken.
 *
 * Ablauf:
 *   1. Honigtopf pruefen (Bots verwerfen)
 *   2. Name, E-Mail, Einwilligung pruefen
 *   3. Antworten gegen die Konfiguration pruefen — Auswahlwerte muessen
 *      exakt einer Notion-Option entsprechen, sonst wird abgelehnt
 *   4. Kund*in im CRM per E-Mail suchen (wenn nicht gefunden: trotzdem
 *      speichern, ohne Verknuepfung, Hinweis in der Mail)
 *   5. Zeile in Notion anlegen
 *   6. Hinweis an Angela + Bestaetigung an die Kund*in
 *
 * GESUNDHEITSDATEN: Antworten erscheinen nie in Logs, Mails oder Fehlertexten.
 */

import { NextResponse } from 'next/server'
import { findeOderLegeAn, legeAn } from '@/lib/notion'
import { meldeEingang, bestaetige, meldeFehler } from '@/lib/mail'
import { uebernehmeInsCrm } from '@/lib/crm'
import { legeKalorienrechnerAn } from '@/lib/kalorienrechner'
import { istSichtbar, type NurFuer } from '../../../fragebogen/sichtbar'
import energie from '../../../fragebogen/config/energie.json'
import sport from '../../../fragebogen/config/sport.json'
import hautpflege from '../../../fragebogen/config/hautpflege.json'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Frage = {
  feld: string
  typ: 'select' | 'multi_select' | 'text' | 'number'
  optionen?: string[]
  nurFuer?: NurFuer
}
type Bogen = {
  id: string
  titel: string
  notionDatenbank: string
  einverstaendnisFeld: string
  fragen: Frage[]
  geschlechtFeld?: string
  naechster?: { titel: string }
  abschlussText?: string
}

const BOEGEN: Record<string, Bogen> = {
  energie: energie as unknown as Bogen,
  sport: sport as unknown as Bogen,
  hautpflege: hautpflege as unknown as Bogen,
}

const mailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
const text = (s: string) => ({ rich_text: [{ text: { content: s.slice(0, 2000) } }] })

export async function POST(req: Request, ctx: { params: Promise<{ bogen: string }> }) {
  const { bogen: id } = await ctx.params
  const bogen = BOEGEN[id]
  if (!bogen) return NextResponse.json({ ok: false, fehler: 'Unbekannter Fragebogen.' }, { status: 404 })

  const token = process.env.NOTION_TOKEN
  if (!token) {
    console.error('[fragebogen] NOTION_TOKEN fehlt')
    return NextResponse.json(
      { ok: false, fehler: 'Der Versand ist gerade nicht eingerichtet. Bitte schreib Angela direkt.' },
      { status: 503 },
    )
  }

  let body: {
    vorname?: string; nachname?: string; email?: string
    einverstaendnis?: boolean; antworten?: Record<string, unknown>; falle?: string
  }
  try { body = await req.json() } catch {
    return NextResponse.json({ ok: false, fehler: 'Anfrage nicht lesbar.' }, { status: 400 })
  }

  // 1. Honigtopf — Menschen sehen das Feld nicht, Bots fuellen es aus
  if (body.falle) return NextResponse.json({ ok: true })

  // 2. Pflichtangaben
  const vorname = (body.vorname ?? '').trim().slice(0, 80)
  const nachname = (body.nachname ?? '').trim().slice(0, 80)
  const email = (body.email ?? '').trim().slice(0, 160).toLowerCase()
  if (!vorname || !nachname) return NextResponse.json({ ok: false, fehler: 'Bitte trag Vor- und Nachnamen ein.' }, { status: 400 })
  if (!mailOk(email)) return NextResponse.json({ ok: false, fehler: 'Bitte prüf deine E-Mail-Adresse.' }, { status: 400 })
  if (!body.einverstaendnis) {
    return NextResponse.json({ ok: false, fehler: 'Ohne dein Einverständnis darf ich die Antworten nicht speichern.' }, { status: 400 })
  }

  // 3. Antworten pruefen und in Notion-Form bringen
  const antworten = body.antworten ?? {}
  const properties: Record<string, unknown> = {
    'Dein Vorname': { title: [{ text: { content: vorname } }] },
    Nachname: text(nachname),
    'E-Mail': { email },
    [bogen.einverstaendnisFeld]: { checkbox: true },
  }

  for (const f of bogen.fragen) {
    const w = antworten[f.feld]
    if (w === undefined || w === null || w === '') continue // keine Pflichtfragen
    if (!istSichtbar(f, antworten, bogen.geschlechtFeld)) continue // Frage der anderen Strecke

    if (f.typ === 'select') {
      if (typeof w !== 'string' || !f.optionen?.includes(w)) {
        return NextResponse.json({ ok: false, fehler: `Bei einer Frage ist eine unbekannte Antwort angekommen. Bitte lad die Seite neu.` }, { status: 400 })
      }
      properties[f.feld] = { select: { name: w } }
    } else if (f.typ === 'multi_select') {
      if (!Array.isArray(w) || w.some((x) => typeof x !== 'string' || !f.optionen?.includes(x))) {
        return NextResponse.json({ ok: false, fehler: `Bei einer Frage ist eine unbekannte Antwort angekommen. Bitte lad die Seite neu.` }, { status: 400 })
      }
      if (w.length) properties[f.feld] = { multi_select: w.map((n) => ({ name: n })) }
    } else if (f.typ === 'text') {
      if (typeof w !== 'string') continue
      properties[f.feld] = text(w)
    } else if (f.typ === 'number') {
      const n = typeof w === 'number' ? w : Number(w)
      if (Number.isFinite(n)) properties[f.feld] = { number: n }
    }
  }

  // 4. Kund*in im CRM suchen — und anlegen, wenn es sie noch nicht gibt
  //    (Entscheidung Angela 06.10., abends: Antworten sollen IMMER an einer
  //     Kund*in haengen, damit nichts unverknuepft liegen bleibt)
  const name = `${vorname} ${nachname}`
  let kundin: string | null = null
  let kundinNeu = false
  try {
    const k = await findeOderLegeAn(token, { name, email, bogen: bogen.titel })
    kundin = k.id
    kundinNeu = k.neu
  } catch { /* nicht kritisch — der Eintrag wird trotzdem gespeichert */ }
  if (kundin) properties.Kundin = { relation: [{ id: kundin }] }

  // 5. Anlegen
  const res = await legeAn(token, bogen.notionDatenbank, properties)
  if (!res.ok) {
    await meldeFehler({ name, bogen: bogen.titel, grund: `Notion antwortete mit Status ${res.status}` })
    return NextResponse.json(
      { ok: false, fehler: 'Das Speichern hat nicht geklappt. Dein Zwischenstand bleibt erhalten — bitte versuch es gleich noch einmal.' },
      { status: 502 },
    )
  }

  // 5b. Grunddaten ins CRM und Kalorienrechner anlegen.
  //     Beides darf den Erfolg nicht gefaehrden: der Fragebogen ist schon
  //     gespeichert, hier geht es nur noch um Komfort fuer Angela.
  const nachrichten: string[] = []
  if (kundin) {
    try {
      // Der Hautbogen fragt Alter und Geschlecht unter eigenen Feldnamen ab
      const crmAntworten = id === 'hautpflege'
        ? {
            '23a Alter': antworten['02 Alter'],
            '23d Geschlecht': antworten['01 Geschlecht'] === 'divers / keine Angabe' ? 'keine Angabe' : antworten['01 Geschlecht'],
          }
        : antworten
      const u = await uebernehmeInsCrm(token, kundin, crmAntworten, true)
      if (u.offen.length) nachrichten.push(`Nicht ins CRM übernommen: ${u.offen.join(', ')} — bitte selbst setzen.`)
    } catch { nachrichten.push('Übernahme ins CRM fehlgeschlagen — bitte Grunddaten selbst eintragen.') }

    if (id === 'energie') {
      try {
        const k = await legeKalorienrechnerAn(token, { kundinId: kundin, name, antworten })
        if (k.status === 'kein-geschlecht') nachrichten.push('Kalorienrechner nicht angelegt, Geschlecht fehlt.')
        else if (k.status === 'fehler') nachrichten.push('Kalorienrechner konnte nicht angelegt werden.')
        else if (k.status === 'angelegt') nachrichten.push(`Kalorienrechner angelegt: ${k.url}`)
      } catch { nachrichten.push('Kalorienrechner konnte nicht angelegt werden.') }
    }
  }

  // 6. Mails — duerfen den Erfolg nicht gefaehrden
  await Promise.allSettled([
    meldeEingang({ name, bogen: bogen.titel, notionUrl: res.url, kundin: kundin ? (kundinNeu ? 'neu' : 'vorhanden') : 'fehlt', nachrichten }),
    bestaetige({ an: email, vorname, bogen: bogen.titel, weiterer: bogen.naechster?.titel, abschluss: bogen.abschlussText }),
  ])

  return NextResponse.json({ ok: true })
}
