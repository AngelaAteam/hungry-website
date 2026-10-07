/**
 * Laedt die Google-Fonts-Schriften eines Coaches EINMAL herunter und legt sie
 * unter public/coaches/<slug>/ ab. Die Coach-Seite laedt sie dann vom eigenen
 * Server — beim Ausfuellen entsteht keine Verbindung zu Google.
 *
 *   npm run coach:schriften -- pilot
 *
 * Nach jeder Schrift-Aenderung in coaches/<slug>.json erneut ausfuehren.
 */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { ladeCoach } from '../src/pilot/coach.ts'

const slug = process.argv[2]
if (!slug) {
  console.log('Aufruf: npm run coach:schriften -- <slug>')
  process.exit(1)
}
const r = ladeCoach(slug)
if (!r.ok) {
  console.log(`✗ coaches/${slug}.json hat Fehler:\n  – ${r.fehler.join('\n  – ')}`)
  process.exit(1)
}

// Mit diesem Browser-Kennzeichen liefert Google das kompakte woff2-Format
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36'
// Nicht jede Schrift hat jede Staerke — von viel nach wenig probieren
const STAERKEN = ['400;500;600;700;800', '400;600;700', '400;700', '400']

async function holeCss(name: string): Promise<string> {
  const familie = name.replace(/ /g, '+')
  for (const w of STAERKEN) {
    const res = await fetch(`https://fonts.googleapis.com/css2?family=${familie}:wght@${w}&display=swap`, {
      headers: { 'User-Agent': UA },
    })
    if (res.ok) return res.text()
  }
  throw new Error(`"${name}" gibt es bei Google Fonts nicht — Schreibweise prüfen.`)
}

const ziel = path.join(process.cwd(), 'public/coaches', slug)
const ordner = path.join(ziel, 'schriften')
rmSync(ordner, { recursive: true, force: true })
mkdirSync(ordner, { recursive: true })

const namen = [...new Set([r.coach.schrift.ueberschrift, r.coach.schrift.text])]
let gesamt = ''
let n = 0
for (const name of namen) {
  let css = await holeCss(name)
  const urls = [...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]))]
  for (const url of urls) {
    const datei = `${String(++n).padStart(3, '0')}.woff2`
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Download fehlgeschlagen: ${url}`)
    writeFileSync(path.join(ordner, datei), Buffer.from(await res.arrayBuffer()))
    css = css.replaceAll(url, `/coaches/${slug}/schriften/${datei}`)
  }
  gesamt += `/* ${name} — von Google Fonts, lokal abgelegt */\n${css}\n`
  console.log(`✓ ${name}: ${urls.length} Dateien`)
}
writeFileSync(path.join(ziel, 'schriften.css'), gesamt)
console.log(`\nGespeichert: public/coaches/${slug}/schriften.css`)
