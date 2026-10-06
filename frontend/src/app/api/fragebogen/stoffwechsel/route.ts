// Der "Briefkasten": nimmt die Fragebogen-Antworten von /fragebogen entgegen
// und legt sie als neue Zeile in Angelas Notion-Datenbank ab.
//
// Laeuft NUR auf dem Server. Der Notion-Schluessel steht in .env.local und
// kommt nie im Browser an.
//
// Einrichtung (einmalig):
//   1. notion.so/profile/integrations -> "Neue Integration" -> Name z.B.
//      "Stay Hungry Website", Typ "Intern", Workspace waehlen.
//   2. Den Token kopieren (beginnt mit ntn_ oder secret_).
//   3. In der Datenbank "Fragebogen Stoffwechseltyp": ... -> Verbindungen ->
//      die Integration hinzufuegen. OHNE diesen Schritt darf sie nicht schreiben.
//   4. Auf dem Server in /var/www/hungry-website/frontend/.env.local:
//      NOTION_TOKEN=...
//      dann: pm2 restart hungry-website

import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const DATENBANK = 'b9b96211-31fe-46d7-9599-b0025cf0a6f4'
const NOTION_VERSION = '2022-06-28'

/* Die 30 Fragen: Notion-Feldname + die drei Antwortmoeglichkeiten in der
   Reihenfolge a, b, c — exakt so geschrieben wie in Notion hinterlegt.
   Eine einzige falsche Stelle wuerde dort eine neue Option anlegen. */
const FELDER: [string, [string, string, string]][] = [
  ['01 Hunger morgens', ['Groß: ich brauche ein richtiges Frühstück', 'Mittel', 'Kaum: ein Kaffee reicht mir lange']],
  ['02 Ohne Essen', ['2 bis 3 Stunden: dann werde ich unruhig', '4 bis 5 Stunden', '6 Stunden und mehr ohne Probleme']],
  ['03 Mahlzeit auslassen', ['Ich werde gereizt und unkonzentriert', 'Ich habe Hunger und komme klar', 'Das fällt mir kaum auf']],
  ['04 Portionen', ['Große', 'Normale', 'Kleine']],
  ['05 Mahlzeiten pro Tag', ['4 bis 6 Mal mit Snacks', '3 Mahlzeiten', '2 bis 3 Mahlzeiten und selten Snacks']],
  ['06 Hunger spätabends', ['Oft', 'Manchmal', 'Selten']],
  ['07 Nach Müsli und Obst', ['Bald wieder hungrig und schlapp', 'Normal', 'Fit und satt bis mittags']],
  ['08 Nach Eiern und Käse', ['Lange satt und fit', 'Normal', 'Schwer und träge']],
  ['09 Nach Nudeln', ['Müde und bald wieder hungrig', 'Normal', 'Gute Energie']],
  ['10 Nach Fleisch mit Gemüse', ['Satt und voller Energie', 'Normal', 'Schwer und müde']],
  ['11 Nach Kuchen', ['Ein Tief und Lust auf mehr Süßes', 'Ein kurzes Hoch', 'Mir geht es gut']],
  ['12 Salat als Mittag', ['Keine Stunde', 'Knapp bis zur nächsten Mahlzeit', 'Gut bis zur nächsten Mahlzeit']],
  ['13 Worauf Lust', ['Herzhaftes wie Käse oder Nüsse', 'Mal so und mal so', 'Süßes oder Brot']],
  ['14 Fettes Essen', ['Mag ich und vertrage ich gut', 'Esse ich ab und zu', 'Liegt mir schwer im Magen']],
  ['15 Rotes Fleisch', ['Gern und oft', 'Gelegentlich', 'Brauche ich kaum']],
  ['16 Obst', ['Macht mich nicht satt', 'Ist in Ordnung', 'Esse ich gern und viel']],
  ['17 Heißhunger auf', ['Salziges oder Fettiges', 'Unterschiedliches', 'Süßes oder Brot']],
  ['18 Beilage', ['Brauche ich nicht', 'Mal ja und mal nein', 'Fehlt mir ohne']],
  ['19 Kaffee', ['Ich werde schnell nervös oder zittrig', 'Normal', 'Gut: auch mehrere Tassen']],
  ['20 Energie Nachmittag', ['Tief bis ich etwas Herzhaftes esse', 'Ein leichtes Tief', 'Stabil']],
  ['21 Training nüchtern', ['Kaum', 'Wenn es locker ist', 'Gut']],
  ['22 Konzentration nach Mittag', ['Deutlich schlechter', 'Etwas schlechter', 'Unverändert']],
  ['23 Nudeln am Vorabend', ['Schwer', 'Kein Unterschied', 'Mehr Kraft']],
  ['24 Saft nüchtern', ['Zittrig und hungrig', 'Ist in Ordnung', 'Erfrischt mich']],
  ['25 Einschlafen', ['Etwas Herzhaftes wie Käse oder Nüsse', 'Macht keinen Unterschied', 'Nichts oder etwas Leichtes wie Obst']],
  ['26 Nachts Hunger', ['Kommt vor', 'Selten', 'Nie']],
  ['27 Schlaf nach Stärke', ['Unruhiger', 'Wie immer', 'Besser']],
  ['28 Teller', ['Viel Fleisch oder Fisch und wenig Beilage', 'Von allem etwas', 'Viel Beilage und Gemüse und wenig Fleisch']],
  ['29 Salz', ['Kräftig: ich salze oft nach', 'Normal', 'Wenig']],
  ['30 Am wohlsten', ['Eiweiß- und fettreich', 'Gemischt', 'Leicht mit Getreide und Obst und Gemüse']],
]

const INDEX: Record<string, number> = { a: 0, b: 1, c: 2 }

export async function POST(req: Request) {
  const token = process.env.NOTION_TOKEN
  if (!token) {
    console.error('[fragebogen] NOTION_TOKEN fehlt in .env.local')
    return NextResponse.json(
      { ok: false, fehler: 'Der Versand ist noch nicht eingerichtet. Bitte schreib Angela direkt.' },
      { status: 503 },
    )
  }

  let body: { name?: string; einverstaendnis?: boolean; antworten?: Record<string, string> }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, fehler: 'Anfrage nicht lesbar.' }, { status: 400 })
  }

  const name = (body.name || '').trim().slice(0, 100)
  const antworten = body.antworten || {}

  if (!name) {
    return NextResponse.json({ ok: false, fehler: 'Bitte trag deinen Namen ein.' }, { status: 400 })
  }
  if (!body.einverstaendnis) {
    return NextResponse.json(
      { ok: false, fehler: 'Ohne dein Einverständnis darf ich die Antworten nicht speichern.' },
      { status: 400 },
    )
  }

  // Alle 30 Antworten muessen da und gueltig sein
  const properties: Record<string, unknown> = {
    'Dein Vorname': { title: [{ text: { content: name } }] },
    Einverständnis: { checkbox: true },
  }
  for (let i = 0; i < FELDER.length; i++) {
    const wahl = antworten[String(i)]
    const pos = INDEX[wahl]
    if (pos === undefined) {
      return NextResponse.json(
        { ok: false, fehler: `Frage ${i + 1} ist noch nicht beantwortet.` },
        { status: 400 },
      )
    }
    const [feld, optionen] = FELDER[i]
    properties[feld] = { select: { name: optionen[pos] } }
  }

  try {
    const res = await fetch('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Notion-Version': NOTION_VERSION,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ parent: { database_id: DATENBANK }, properties }),
    })

    if (!res.ok) {
      const text = await res.text()
      // Den Notion-Fehler nur ins Server-Log, nicht an die Besucherin
      console.error('[fragebogen] Notion antwortete', res.status, text.slice(0, 500))
      return NextResponse.json(
        { ok: false, fehler: 'Das Speichern hat nicht geklappt. Bitte versuch es gleich noch einmal.' },
        { status: 502 },
      )
    }

    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('[fragebogen] Netzwerkfehler', e)
    return NextResponse.json(
      { ok: false, fehler: 'Verbindung zu Notion nicht möglich. Bitte versuch es gleich noch einmal.' },
      { status: 502 },
    )
  }
}
