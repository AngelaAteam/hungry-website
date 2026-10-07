/**
 * Fuehrt genau EINEN Prozessschritt des Pilots aus und zeigt die Ausgabe.
 *
 *   npm run schritt -- 1 pilot          Coach-Konfiguration pruefen
 *
 * Weitere Schritte kommen hinzu, sobald sie gebaut sind.
 */
import { ladeCoach, listeCoaches } from '../src/pilot/coach.ts'

const [nr, arg] = process.argv.slice(2)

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

switch (nr) {
  case '1':
    schritt1(arg)
    break
  default:
    console.log('Aufruf: npm run schritt -- <nr> <eingabe>\n')
    console.log('  1  Coach-Konfiguration prüfen      npm run schritt -- 1 pilot')
    console.log('                                     (ohne Namen: alle Coaches)')
    process.exitCode = nr ? 1 : 0
}
