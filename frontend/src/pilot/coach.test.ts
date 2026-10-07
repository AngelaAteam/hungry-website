import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { kontrast, ladeCoach, listeCoaches, pruefeCoach } from './coach.ts'

const pilot = JSON.parse(readFileSync(path.join(process.cwd(), 'coaches/pilot.json'), 'utf8'))
const mit = (aenderung: Record<string, unknown>) => ({ ...pilot, ...aenderung })
const fehlerVon = (roh: unknown) => {
  const r = pruefeCoach(roh)
  assert.equal(r.ok, false)
  return r.ok ? [] : r.fehler.join(' | ')
}

test('Test-Coach "pilot" ist gültig und wird geladen', () => {
  const r = ladeCoach('pilot')
  assert.ok(r.ok, r.ok ? '' : r.fehler.join(', '))
  assert.equal(r.coach.slug, 'pilot')
  assert.deepEqual(r.coach.boegen, ['energie'])
  assert.equal(r.coach.ablage.adapter, 'test')
})

test('Platzhalter im Einwilligungstext wird als Warnung gemeldet', () => {
  const r = pruefeCoach(pilot)
  assert.ok(r.ok)
  assert.ok(r.warnungen.some((w) => w.includes('PLATZHALTER')))
})

test('Pflichtangaben fehlen → verständliche Fehler', () => {
  assert.match(String(fehlerVon(mit({ name: '' }))), /name/)
  assert.match(String(fehlerVon(mit({ einwilligungstext: '' }))), /einwilligungstext/)
  assert.match(String(fehlerVon(mit({ paket: undefined }))), /paket/)
  assert.match(String(fehlerVon(null)), /kein JSON-Objekt/)
})

test('Akzentfarbe muss Hex sein; zu hell gibt eine Warnung', () => {
  assert.match(String(fehlerVon(mit({ akzentfarbe: 'grün' }))), /akzentfarbe/)
  const hell = pruefeCoach(mit({ akzentfarbe: '#F2D96B' }))
  assert.ok(hell.ok)
  assert.ok(hell.warnungen.some((w) => w.includes('schwer lesbar')))
})

test('Schrift: nur Google-Fonts-Namen, keine URLs', () => {
  assert.match(String(fehlerVon(mit({ schrift: { ueberschrift: 'https://evil.example/x.css', text: 'Inter' } }))), /schrift/)
})

test('Unbekannter Bogen wird abgelehnt', () => {
  assert.match(String(fehlerVon(mit({ boegen: ['energie', 'stoffwechsel'] }))), /stoffwechsel/)
  assert.match(String(fehlerVon(mit({ boegen: [] }))), /boegen/)
})

test('Noch nicht entschiedene Ablageorte werden abgelehnt', () => {
  for (const a of ['google-drive', 'notion', 'einmal-link']) {
    assert.match(String(fehlerVon(mit({ ablage: { adapter: a } }))), /noch nicht gebaut/)
  }
  assert.match(String(fehlerVon(mit({ ablage: { adapter: 'mail' } }))), /gibt es nicht/)
})

test('Slug: kein Pfad-Trick über die URL möglich', () => {
  for (const s of ['../package', 'Pilot', 'a/b', '', '..']) {
    const r = ladeCoach(s)
    assert.equal(r.ok, false, s)
  }
})

test('Slug in der Datei muss zum Dateinamen passen', () => {
  const r = pruefeCoach(pilot, 'jemand-anders')
  assert.equal(r.ok, false)
})

test('Neuer Coach = neue Datei, kein Code-Umbau', () => {
  const ordner = mkdtempSync(path.join(tmpdir(), 'coaches-'))
  const pub = mkdtempSync(path.join(tmpdir(), 'public-'))
  mkdirSync(path.join(pub, 'coaches/lea'), { recursive: true })
  writeFileSync(path.join(pub, 'coaches/lea/logo.png'), '')
  writeFileSync(
    path.join(ordner, 'lea.json'),
    JSON.stringify(mit({ slug: 'lea', name: 'Lea', logo: '/coaches/lea/logo.png', boegen: ['energie', 'sport'] })),
  )
  assert.deepEqual(listeCoaches(ordner), ['lea'])
  const r = ladeCoach('lea', ordner, pub)
  assert.ok(r.ok, r.ok ? '' : r.fehler.join(', '))
  assert.equal(r.coach.name, 'Lea')
})

test('Fehlendes Logo wird erkannt', () => {
  const ordner = mkdtempSync(path.join(tmpdir(), 'coaches-'))
  writeFileSync(path.join(ordner, 'ohne.json'), JSON.stringify(mit({ slug: 'ohne', logo: '/gibtsnicht.svg' })))
  const r = ladeCoach('ohne', ordner)
  assert.equal(r.ok, false)
})

test('Kontrastrechnung stimmt mit WCAG überein', () => {
  assert.equal(Math.round(kontrast('#000000', '#FFFFFF')), 21)
  assert.equal(kontrast('#FFFFFF', '#FFFFFF'), 1)
})
