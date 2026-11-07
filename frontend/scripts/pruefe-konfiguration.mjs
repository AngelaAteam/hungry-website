#!/usr/bin/env node
/**
 * Gleicht die Fragebogen-Konfigurationen gegen Notion ab.
 *
 * Prueft fuer jeden Bogen:
 *   - existiert jedes Feld in Notion?
 *   - stimmt der Typ ueberein?
 *   - stimmen die Auswahloptionen Zeichen fuer Zeichen?
 *   - gibt es Felder in Notion, die in der Konfiguration fehlen?
 *
 * Eine falsch geschriebene Option wuerde beim Schreiben eine NEUE Option in
 * Notion anlegen, statt zu scheitern. Deshalb dieser Abgleich.
 *
 * Aufruf (NOTION_TOKEN muss gesetzt sein):
 *   node --env-file=.env.local scripts/pruefe-konfiguration.mjs
 */
import { readFileSync } from 'node:fs'

const TOKEN = process.env.NOTION_TOKEN
if (!TOKEN) {
  console.error('NOTION_TOKEN fehlt. Aufruf: node --env-file=.env.local scripts/pruefe-konfiguration.mjs')
  process.exit(1)
}

const BOEGEN = ['energie', 'sport', 'hautpflege']
/* In der Konfiguration heisst ein Freitextfeld "text", die Notion-API nennt
   dasselbe "rich_text". Gleicher Typ, anderer Name. */
const NOTION_TYP = { text: 'rich_text' }
const alsNotion = (t) => NOTION_TYP[t] ?? t
const SYSTEMFELDER = ['Dein Vorname', 'Nachname', 'E-Mail', 'Kundin', 'Ausgewertet', 'Eingegangen']

let fehler = 0
const melde = (s) => { console.log('  ✗ ' + s); fehler++ }

for (const id of BOEGEN) {
  const cfg = JSON.parse(readFileSync(new URL(`../src/app/fragebogen/config/${id}.json`, import.meta.url)))
  console.log(`\n=== ${cfg.titel} (${cfg.fragen.length} Fragen) ===`)

  const res = await fetch(`https://api.notion.com/v1/databases/${cfg.notionDatenbank}`, {
    headers: { Authorization: `Bearer ${TOKEN}`, 'Notion-Version': '2022-06-28' },
  })
  if (!res.ok) {
    melde(`Notion antwortete ${res.status} — ist die Datenbank mit der Connection verbunden?`)
    continue
  }
  const props = (await res.json()).properties

  for (const f of cfg.fragen) {
    const p = props[f.feld]
    if (!p) { melde(`Feld fehlt in Notion: "${f.feld}"`); continue }
    if (p.type !== alsNotion(f.typ)) { melde(`"${f.feld}": Typ ${f.typ} in Konfig, ${p.type} in Notion`); continue }
    if (f.optionen) {
      const inNotion = (p[alsNotion(f.typ)]?.options ?? []).map((o) => o.name)
      for (const o of f.optionen)
        if (!inNotion.includes(o)) melde(`"${f.feld}": Option "${o}" gibt es in Notion nicht`)
      for (const o of inNotion)
        if (!f.optionen.includes(o)) melde(`"${f.feld}": Notion-Option "${o}" fehlt in der Konfig`)
    }
  }

  // Einverstaendnis-Feld
  const ev = props[cfg.einverstaendnisFeld]
  if (!ev) melde(`Einverständnis-Feld fehlt in Notion: "${cfg.einverstaendnisFeld}"`)
  else if (ev.type !== 'checkbox') melde(`"${cfg.einverstaendnisFeld}" ist ${ev.type}, erwartet checkbox`)

  // Felder in Notion, die niemand fuellt
  // nurInNotion: Felder, die Angela selbst in Notion fuellt (nicht im Online-Bogen)
  const bekannt = new Set([...cfg.fragen.map((f) => f.feld), cfg.einverstaendnisFeld, ...SYSTEMFELDER, ...(cfg.nurInNotion ?? [])])
  for (const name of Object.keys(props))
    if (!bekannt.has(name)) melde(`Feld "${name}" steht in Notion, aber in keiner Konfiguration`)
}

console.log(fehler === 0 ? '\n✓ Konfiguration und Notion stimmen überein.' : `\n${fehler} Abweichung(en) gefunden.`)
process.exit(fehler === 0 ? 0 : 1)
