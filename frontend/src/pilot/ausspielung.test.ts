import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ladeCoach, type Coach } from './coach.ts'
import { spieleAus } from './ausspielung.ts'

const r = ladeCoach('pilot')
if (!r.ok) throw new Error(r.fehler.join(', '))
const pilot: Coach = r.coach

/* Alles, was die Kund*in auf einer Coach-Seite lesen kann */
const sichtbar = (a: ReturnType<typeof spieleAus>) => {
  assert.ok(a.ok)
  const b = a.bogen
  return JSON.stringify([b.titel, b.untertitel, b.einverstaendnisText, b.abschnitte, b.abschnittHinweise,
    b.naechster, b.abschlussText, b.fragen.map((f) => [f.frage, f.optionen]), a.branding.name])
}

test('Pilot + Energie wird ausgespielt, mit Einwilligung und Branding des Coaches', () => {
  const a = spieleAus(pilot, 'energie')
  assert.ok(a.ok)
  assert.equal(a.bogen.einverstaendnisText, pilot.einwilligungstext)
  assert.equal(a.branding.akzent, pilot.akzentfarbe)
  assert.equal(a.api, '/api/c/pilot/energie')
  assert.equal(a.speicherPraefix, 'coach-pilot')
})

test('Kein Hinweis auf Stay Hungry oder Angela im sichtbaren Text', () => {
  for (const id of ['energie', 'sport']) {
    const text = sichtbar(spieleAus({ ...pilot, boegen: ['energie', 'sport'] }, id))
    assert.doesNotMatch(text, /stay\s*hungry|angela|keine Ärztin/i, id)
  }
})

test('Fragen kommen unverändert aus der bestehenden Konfiguration', () => {
  const a = spieleAus(pilot, 'energie')
  assert.ok(a.ok)
  assert.equal(a.bogen.fragen.length, 51)
})

test('Nicht gebuchter Bogen wird nicht ausgespielt', () => {
  const a = spieleAus(pilot, 'sport') // pilot hat nur energie gebucht
  assert.equal(a.ok, false)
  assert.equal(spieleAus(pilot, 'gibtsnicht').ok, false)
})

test('Folgebogen nur, wenn er gebucht ist', () => {
  const nurEnergie = spieleAus(pilot, 'energie')
  assert.ok(nurEnergie.ok)
  assert.equal(nurEnergie.bogen.naechster, undefined)
  const beide = spieleAus({ ...pilot, boegen: ['energie', 'sport'] }, 'energie')
  assert.ok(beide.ok)
  assert.equal(beide.bogen.naechster?.id, 'sport')
})

test('Knopfschrift ist auf der Akzentfarbe lesbar', () => {
  const dunkel = spieleAus({ ...pilot, akzentfarbe: '#2F6F62' }, 'energie')
  const hell = spieleAus({ ...pilot, akzentfarbe: '#F2D96B' }, 'energie')
  assert.ok(dunkel.ok && hell.ok)
  assert.equal(dunkel.branding.aufAkzent, '#FFFFFF')
  assert.equal(hell.branding.aufAkzent, '#14121A')
})
