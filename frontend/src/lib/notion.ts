/**
 * Schreibzugriff auf Notion fuer die Fragebogen-Funktion.
 * Laeuft nur auf dem Server. Der Token kommt aus .env.local.
 *
 * Grundsatz: Antworten tauchen NIE in Logs oder Fehlermeldungen auf,
 * sie enthalten Gesundheitsdaten.
 */

const VERSION = '2022-06-28'
const CRM = 'f709c29d-a401-46e1-90b7-2332e755f0a9'

function kopf(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    'Notion-Version': VERSION,
    'Content-Type': 'application/json',
  }
}

/** Sucht die Kund*in im CRM anhand der E-Mail. Gibt die Seiten-ID zurueck oder null. */
export async function findeKundin(token: string, email: string): Promise<string | null> {
  const res = await fetch(`https://api.notion.com/v1/databases/${CRM}/query`, {
    method: 'POST',
    headers: kopf(token),
    body: JSON.stringify({
      filter: { property: 'Email', email: { equals: email } },
      page_size: 1,
    }),
  })
  if (!res.ok) {
    console.error('[notion] CRM-Suche fehlgeschlagen:', res.status)
    return null
  }
  const daten = await res.json()
  return daten.results?.[0]?.id ?? null
}

/** Legt eine neue Zeile in der Fragebogen-Datenbank an. Gibt die Seiten-URL zurueck. */
export async function legeAn(
  token: string,
  datenbank: string,
  properties: Record<string, unknown>,
): Promise<{ ok: true; url: string } | { ok: false; status: number }> {
  const res = await fetch('https://api.notion.com/v1/pages', {
    method: 'POST',
    headers: kopf(token),
    body: JSON.stringify({ parent: { database_id: datenbank }, properties }),
  })
  if (!res.ok) {
    // Nur Status und Notion-Fehlercode ins Log, niemals den Rumpf mit Antworten
    let code = ''
    try { code = (await res.json())?.code ?? '' } catch { /* egal */ }
    console.error('[notion] Anlegen fehlgeschlagen:', res.status, code)
    return { ok: false, status: res.status }
  }
  const seite = await res.json()
  return { ok: true, url: seite.url as string }
}


/**
 * Legt eine neue Kund*in im CRM an.
 * Status "Anfrage" und eine Notiz, damit automatisch entstandene Eintraege
 * sofort als solche erkennbar sind. Paketbuchung bleibt leer — die setzt
 * Angela, wenn jemand wirklich bucht.
 */
export async function legeKundinAn(
  token: string,
  opts: { name: string; email: string; bogen: string },
): Promise<string | null> {
  const heute = new Date().toLocaleDateString('de-DE', { timeZone: 'Europe/Berlin' })
  const res = await fetch('https://api.notion.com/v1/pages', {
    method: 'POST',
    headers: kopf(token),
    body: JSON.stringify({
      parent: { database_id: CRM },
      properties: {
        Name: { title: [{ text: { content: opts.name } }] },
        Email: { email: opts.email },
        Status: { select: { name: 'Anfrage' } },
        Notizen: {
          rich_text: [{
            text: {
              content:
                `Automatisch angelegt am ${heute} über den Online-Fragebogen „${opts.bogen}". ` +
                `Bitte prüfen und Paketbuchung ergänzen.`,
            },
          }],
        },
      },
    }),
  })
  if (!res.ok) {
    let code = ''
    try { code = (await res.json())?.code ?? '' } catch { /* egal */ }
    console.error('[notion] Kundin anlegen fehlgeschlagen:', res.status, code)
    return null
  }
  return (await res.json()).id as string
}

/** Sucht die Kund*in, legt sie an, wenn es sie noch nicht gibt. */
export async function findeOderLegeAn(
  token: string,
  opts: { name: string; email: string; bogen: string },
): Promise<{ id: string | null; neu: boolean }> {
  const vorhanden = await findeKundin(token, opts.email)
  if (vorhanden) return { id: vorhanden, neu: false }
  const id = await legeKundinAn(token, opts)
  return { id, neu: true }
}
