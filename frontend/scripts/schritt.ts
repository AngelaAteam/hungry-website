/**
 * Fuehrt genau EINEN Prozessschritt des Pilots aus und zeigt die Ausgabe.
 *
 *   npm run schritt -- 1 pilot          Coach-Konfiguration pruefen
 *   npm run schritt -- 2 pilot energie  Was die Seite /c/pilot/energie anzeigt
 *
 * Weitere Schritte kommen hinzu, sobald sie gebaut sind.
 */
import { existsSync } from 'node:fs'
import path from 'node:path'
import { ladeCoach, listeCoaches } from '../src/pilot/coach.ts'
import { spieleAus } from '../src/pilot/ausspielung.ts'

const [nr, arg, arg2] = process.argv.slice(2)

function schritt1(slug?: string) {
  const slugs = slug ? [slug] : listeCoaches()
  let fehler = 0
  for (const s of slugs) {
    const r = ladeCoach(s)
    if (r.ok) {
      console.log(`\n✓ coaches/${s}.json ist gültig\n`)
      console.log(JSON.stringify(r.coach, null, 2))
      for (const w of r.warnungen) console.log(`\n  ⚠ ${w}`)
    } else {
      fehler++
      console.log(`\n✗ coaches/${s}.json hat Fehler:`)
      for (const f of r.fehler) console.log(`  – ${f}`)
    }
  }
  console.log('')
  process.exitCode = fehler ? 1 : 0
}

function schritt2(slug = 'pilot', bogenId = 'energie') {
  const c = ladeCoach(slug)
  if (!c.ok) {
    console.log(`\n✗ Schritt 1 schlägt fehl:\n  – ${c.fehler.join('\n  – ')}\n`)
    return void (process.exitCode = 1)
  }
  const a = spieleAus(c.coach, bogenId)
  if (!a.ok) {
    console.log(`\n✗ ${a.grund}\n`)
    return void (process.exitCode = 1)
  }
  const schriften = existsSync(path.join(process.cwd(), 'public', a.branding.schriftenCss))
  console.log(`\n✓ /c/${slug}/${bogenId} kann ausgespielt werden\n`)
  console.log('Branding')
  console.log(`  Name          ${a.branding.name}`)
  console.log(`  Logo          ${a.branding.logo}`)
  console.log(`  Akzentfarbe   ${a.branding.akzent}  (Knopfschrift ${a.branding.aufAkzent})`)
  console.log(`  Schriften     ${a.branding.schriftUeberschrift} / ${a.branding.schriftText}  ${schriften ? '(lokal abgelegt)' : '⚠ fehlen — npm run coach:schriften -- ' + slug}`)
  console.log('\nBogen')
  console.log(`  Titel         ${a.bogen.titel}`)
  console.log(`  Fragen        ${a.bogen.fragen.length} in ${a.bogen.abschnitte.length} Abschnitten`)
  console.log(`  Folgebogen    ${a.bogen.naechster ? a.basisPfad + '/' + a.bogen.naechster.id : '— (keiner gebucht)'}`)
  console.log(`  Sendet an     ${a.api}`)
  console.log(`  Einwilligung  ${a.bogen.einverstaendnisText}`)
  console.log(`  Abschluss     ${a.bogen.abschlussText}`)
  console.log(`\nIm Browser: http://localhost:3012/c/${slug}/${bogenId}\n`)
}

switch (nr) {
  case '2':
    schritt2(arg, arg2)
    break
  case '1':
    schritt1(arg)
    break
  default:
    console.log('Aufruf: npm run schritt -- <nr> <eingabe>\n')
    console.log('  1  Coach-Konfiguration prüfen      npm run schritt -- 1 pilot')
    console.log('                                     (ohne Namen: alle Coaches)')
    console.log('  2  Ausspielung zeigen              npm run schritt -- 2 pilot energie')
    process.exitCode = nr ? 1 : 0
}
