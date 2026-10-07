/**
 * Uebernimmt Grunddaten aus dem Fragebogen in den CRM-Eintrag der Kund*in.
 *
 * REGEL (Angela 07.10.): Das Neueste gewinnt. Der Bogen ist die aktuellere
 * Angabe der Kund*in, bestehende CRM-Werte werden ueberschrieben.
 *
 * Nur diese Felder, nichts anderes. "Notizen" wird nie angefasst.
 * Werte erscheinen nicht in Logs oder Mails — es sind Gesundheitsdaten.
 */

/* Zyklusstatus: die Antworten im Bogen sind feiner als die CRM-Optionen.
   Was sich nicht sauber zuordnen laesst, bleibt leer und wird in der
   Hinweis-Mail als Feldname gemeldet — ohne den Wert. */
const ZYKLUS: Record<string, string | null> = {
  'Regelmäßig': 'regelmäßig',
  'Unregelmäßig': 'unregelmäßig',
  'Hormonelle Verhütung - schwer zu sagen': 'Pille',
  'Perimenopause oder Wechseljahre': 'Perimenopause',
  'Nach den Wechseljahren': 'Postmenopause',
  // Bewusst NICHT zugeordnet — beides ist klinisch bedeutsam und soll
  // Angela auffallen, statt in einer unpassenden CRM-Option zu verschwinden:
  'Seit mehreren Monaten ausgeblieben': null, // Amenorrhoe
  'Schwanger oder stillend': null,
}

const ZAHL = (w: unknown) => {
  const n = typeof w === 'number' ? w : Number(w)
  return Number.isFinite(n) && n > 0 ? n : null
}

export type Uebernahme = { gesetzt: string[]; offen: string[] }

export async function uebernehmeInsCrm(
  token: string,
  kundinId: string,
  antworten: Record<string, unknown>,
  einverstaendnis: boolean,
): Promise<Uebernahme> {
  const props: Record<string, unknown> = {}
  const gesetzt: string[] = []
  const offen: string[] = []

  const zahlFeld = (quelle: string, ziel: string) => {
    const n = ZAHL(antworten[quelle])
    if (n !== null) { props[ziel] = { number: n }; gesetzt.push(ziel) }
  }
  zahlFeld('23a Alter', 'Alter')
  zahlFeld('23b Größe cm', 'Größe cm')
  zahlFeld('23c Gewicht kg', 'Startgewicht kg')

  const g = antworten['23d Geschlecht']
  if (typeof g === 'string' && ['weiblich', 'männlich', 'keine Angabe'].includes(g)) {
    props.Geschlecht = { select: { name: g } }
    gesetzt.push('Geschlecht')
  }

  const z = antworten['27 Zyklusstatus']
  if (typeof z === 'string' && z in ZYKLUS) {
    const ziel = ZYKLUS[z]
    if (ziel) { props.Zyklusstatus = { select: { name: ziel } }; gesetzt.push('Zyklusstatus') }
    else offen.push('Zyklusstatus')
  }

  if (einverstaendnis) { props.Einwilligung = { checkbox: true }; gesetzt.push('Einwilligung') }

  if (!Object.keys(props).length) return { gesetzt, offen }

  const res = await fetch(`https://api.notion.com/v1/pages/${kundinId}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Notion-Version': '2022-06-28',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ properties: props }),
  })
  if (!res.ok) {
    let code = ''
    try { code = (await res.json())?.code ?? '' } catch { /* egal */ }
    console.error('[crm] Übernahme fehlgeschlagen:', res.status, code)
    return { gesetzt: [], offen: [...offen, 'Übernahme ins CRM fehlgeschlagen'] }
  }
  return { gesetzt, offen }
}
