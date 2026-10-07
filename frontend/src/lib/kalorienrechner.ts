/**
 * Legt nach dem Energie-Bogen einen Eintrag im Kalorienrechner an und
 * verknuepft ihn ueber "Kundin" mit dem CRM.
 *
 * Damit steht der Grundumsatz sofort. Aktivitaet, Ziel, Tempo und Makro-Profil
 * bleiben bewusst leer — die entscheidet Angela im Fahrplan.
 *
 * REGELN (Aufgabe #56):
 *  - Geschlecht fehlt oder "keine Angabe": kein Eintrag, Hinweis in der Mail.
 *    Ohne Geschlecht rechnet Mifflin-St. Jeor nicht sinnvoll.
 *  - Hat die Kund*in schon einen Eintrag: keinen zweiten anlegen.
 */

const DB = 'c7f5aa18-b8bd-4c2c-82ee-30377ff40acc'

const kopf = (token: string) => ({
  Authorization: `Bearer ${token}`,
  'Notion-Version': '2022-06-28',
  'Content-Type': 'application/json',
})

const ZAHL = (w: unknown) => {
  const n = typeof w === 'number' ? w : Number(w)
  return Number.isFinite(n) && n > 0 ? n : null
}

/* Der Bogen schreibt klein, der Kalorienrechner gross. */
const GESCHLECHT: Record<string, string> = { weiblich: 'Weiblich', männlich: 'Männlich' }

export type Ergebnis =
  | { status: 'angelegt'; url: string }
  | { status: 'vorhanden' }
  | { status: 'kein-geschlecht' }
  | { status: 'fehler' }

export async function legeKalorienrechnerAn(
  token: string,
  opts: { kundinId: string; name: string; antworten: Record<string, unknown> },
): Promise<Ergebnis> {
  const g = opts.antworten['23d Geschlecht']
  const geschlecht = typeof g === 'string' ? GESCHLECHT[g] : undefined
  if (!geschlecht) return { status: 'kein-geschlecht' }

  // Schon ein Eintrag fuer diese Kund*in? Dann keinen zweiten.
  try {
    const q = await fetch(`https://api.notion.com/v1/databases/${DB}/query`, {
      method: 'POST',
      headers: kopf(token),
      body: JSON.stringify({
        filter: { property: 'Kundin', relation: { contains: opts.kundinId } },
        page_size: 1,
      }),
    })
    if (q.ok && (await q.json()).results?.length) return { status: 'vorhanden' }
  } catch { /* im Zweifel anlegen */ }

  const props: Record<string, unknown> = {
    Name: { title: [{ text: { content: opts.name } }] },
    Datum: { date: { start: new Date().toISOString().slice(0, 10) } },
    Geschlecht: { select: { name: geschlecht } },
    Kundin: { relation: [{ id: opts.kundinId }] },
  }
  const zahl = (quelle: string, ziel: string) => {
    const n = ZAHL(opts.antworten[quelle])
    if (n !== null) props[ziel] = { number: n }
  }
  zahl('23a Alter', 'Alter')
  zahl('23b Größe cm', 'Größe cm')
  zahl('23c Gewicht kg', 'Gewicht kg')

  try {
    const res = await fetch('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers: kopf(token),
      body: JSON.stringify({ parent: { database_id: DB }, properties: props }),
    })
    if (!res.ok) {
      let code = ''
      try { code = (await res.json())?.code ?? '' } catch { /* egal */ }
      console.error('[kalorienrechner] Anlegen fehlgeschlagen:', res.status, code)
      return { status: 'fehler' }
    }
    return { status: 'angelegt', url: (await res.json()).url as string }
  } catch (e) {
    console.error('[kalorienrechner] Netzwerkfehler:', (e as Error).message)
    return { status: 'fehler' }
  }
}
