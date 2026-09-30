// Stay Hungry — Kalorienrechner (von Angela vorbereitet, hier eingebaut)
//
// Quelle: ~/Documents/Claude/Artifacts/kalorienrechner/index.html
// Uebersetzt von reinem HTML/JS nach React. Formeln, Grenzwerte und
// saemtliche Texte sind 1:1 uebernommen. Geaendert wurde nur:
//   * Aufbau als React-Komponente statt DOM-Steuerung
//   * Farben und Schriften auf das Stay-Hungry-Set, damit dieser Rechner
//     wie der Vitamin-D-Rechner aussieht (vorher Braun/Beige #8a6b4f)

'use client'

import { useMemo, useState } from 'react'

const nf = new Intl.NumberFormat('de-DE')
const fmt = (n: number) => nf.format(Math.round(n))
const komma = (n: number, d = 1) => n.toFixed(d).replace('.', ',')

type Sex = 'f' | 'm'
type Goal = 'lose' | 'hold' | 'gain'
type Profil = 'std' | 'cp' | 'mix' | 'fp' | 'man'

const PACES: Record<'lose' | 'gain', { v: number; t: string }[]> = {
  lose: [
    { v: -300, t: 'Sanft – ca. 0,25 kg pro Woche' },
    { v: -500, t: 'Moderat – ca. 0,5 kg pro Woche' },
    { v: -750, t: 'Zügig – ca. 0,75 kg pro Woche' },
  ],
  gain: [
    { v: 250, t: 'Lean Bulk – ca. 0,25 kg pro Woche' },
    { v: 500, t: 'Aufbau – ca. 0,5 kg pro Woche' },
  ],
}

const PAL = [
  { v: 1.2, t: 'Wenig aktiv – Bürojob, kaum Sport (1,2)' },
  { v: 1.375, t: 'Leicht aktiv – 1–3× Sport pro Woche (1,375)' },
  { v: 1.55, t: 'Mäßig aktiv – 3–5× Sport pro Woche (1,55)' },
  { v: 1.725, t: 'Sehr aktiv – 6–7× Sport pro Woche (1,725)' },
  { v: 1.9, t: 'Extrem aktiv – körperliche Arbeit + tägl. Training (1,9)' },
]

const PROFILE: { v: Profil; t: string }[] = [
  { v: 'std', t: 'Standard – proteinbasiert (g pro kg Körpergewicht)' },
  { v: 'cp', t: 'Kohlenhydrat-Protein-Typ (C-P) – 48 % KH / 28 % EW / 24 % Fett' },
  { v: 'mix', t: 'Mischtyp – 40 % KH / 30 % EW / 30 % Fett' },
  { v: 'fp', t: 'Fett-Protein-Typ (F-P) – 25 % KH / 30 % EW / 45 % Fett' },
  { v: 'man', t: 'Manuell – eigene Prozentwerte' },
]

const PCT: Record<'cp' | 'mix' | 'fp', { p: number; f: number }> = {
  cp: { p: 28, f: 24 },
  mix: { p: 30, f: 30 },
  fp: { p: 30, f: 45 },
}

function toNum(v: string, fallback: number) {
  const n = parseFloat(v)
  return isFinite(n) ? n : fallback
}

export default function Kalorienrechner() {
  const [sex, setSex] = useState<Sex>('f')
  const [goal, setGoal] = useState<Goal>('hold')
  const [alter, setAlter] = useState('35')
  const [groesse, setGroesse] = useState('168')
  const [gewicht, setGewicht] = useState('68')
  const [pal, setPal] = useState('1.55')
  const [pace, setPace] = useState('0')
  const [profil, setProfil] = useState<Profil>('std')
  const [mP, setMP] = useState('28')
  const [mF, setMF] = useState('24')

  // Beim Zielwechsel auf die Standard-Geschwindigkeit springen
  function wechselZiel(g: Goal) {
    setGoal(g)
    setPace(g === 'lose' ? '-500' : g === 'gain' ? '500' : '0')
  }

  const r = useMemo(() => {
    const w = toNum(gewicht, 0)
    const h = toNum(groesse, 0)
    const a = toNum(alter, 0)
    const palN = parseFloat(pal)
    if (w <= 0 || h <= 0 || a <= 0) return null

    const bmr = 10 * w + 6.25 * h - 5 * a + (sex === 'm' ? 5 : -161)
    const tdee = bmr * palN
    const adj = goal === 'hold' ? 0 : toNum(pace, 0)

    let target = tdee + adj
    let flag = ''
    // Sicherheitsuntergrenze: nie unter den Grundumsatz
    if (target < bmr) {
      target = bmr
      flag =
        'Das gewünschte Defizit würde unter deinen Grundumsatz führen. Die Zielkalorien wurden auf den Grundumsatz angehoben – langfristig unter dem Grundumsatz zu essen kostet Muskelmasse und drückt den Stoffwechsel.'
    }

    const diff = target - tdee
    const perWeek = (diff * 7) / 7000

    // --- Makronaehrstoffe ---
    let pG: number, fG: number, rest: number, note: string

    if (profil === 'std') {
      const pPerKg = goal === 'lose' ? 2.0 : goal === 'gain' ? 1.8 : 1.6
      const fPerKg = goal === 'lose' ? 0.9 : 1.0
      pG = w * pPerKg
      fG = w * fPerKg
      rest = target - pG * 4 - fG * 9
      let adjusted = false

      // Bleiben kaum Kohlenhydrate uebrig: Protein/Fett auf die Untergrenzen
      if (rest < target * 0.15) {
        pG = w * 1.6
        fG = w * 0.8
        rest = target - pG * 4 - fG * 9
        adjusted = true
        if (rest < target * 0.15) {
          // Auch die Untergrenzen passen nicht: auf 30/30/40 skalieren
          pG = (target * 0.3) / 4
          fG = (target * 0.3) / 9
          rest = target * 0.4
        }
      }
      note = adjusted
        ? 'Protein und Fett wurden auf die Untergrenzen gesenkt, weil die Standardwerte pro kg das Kalorienbudget sprengen würden. Das passiert typischerweise bei deutlichem Übergewicht – dann besser mit dem Zielgewicht statt dem aktuellen Gewicht rechnen.'
        : `Basis: ${komma(pPerKg)} g Protein und ${komma(fPerKg)} g Fett pro kg Körpergewicht, Kohlenhydrate füllen den Rest auf.`
    } else {
      let pPct: number, fPct: number
      if (profil === 'man') {
        pPct = Math.min(45, Math.max(10, toNum(mP, 28)))
        fPct = Math.min(65, Math.max(15, toNum(mF, 24)))
        if (pPct + fPct > 85) fPct = 85 - pPct // mindestens 15 % Kohlenhydrate
      } else {
        pPct = PCT[profil].p
        fPct = PCT[profil].f
      }
      pG = (target * (pPct / 100)) / 4
      fG = (target * (fPct / 100)) / 9
      rest = target * ((100 - pPct - fPct) / 100)

      const gPerKg = pG / w
      note =
        `Feste Verteilung: ${Math.round(100 - pPct - fPct)} % Kohlenhydrate / ${pPct} % Eiweiß / ${fPct} % Fett. ` +
        `Das ergibt ${komma(gPerKg)} g Eiweiß pro kg Körpergewicht` +
        (gPerKg < 1.4
          ? ' – das ist wenig; wenn du Muskeln halten willst, den Eiweißanteil hochziehen.'
          : gPerKg > 2.5
            ? ' – das ist sehr viel; mehr als ca. 2,2 g/kg bringt erfahrungsgemäß nichts zusätzlich.'
            : '.') +
        (fPct < 20
          ? ' Fett unter 20 % der Kalorien dauerhaft ist grenzwertig – darunter leidet die Hormonproduktion.'
          : '')
    }

    const cG = rest / 4
    const pK = pG * 4
    const fK = fG * 9
    const cK = cG * 4
    const tot = pK + fK + cK

    return { bmr, tdee, target, diff, perWeek, flag, pG, fG, cG, pK, fK, cK, tot, note }
  }, [sex, goal, alter, groesse, gewicht, pal, pace, profil, mP, mF])

  const restPct = (() => {
    const p = Math.min(45, Math.max(10, toNum(mP, 28)))
    let f = Math.min(65, Math.max(15, toNum(mF, 24)))
    if (p + f > 85) f = 85 - p
    return Math.round(100 - p - f)
  })()

  const zielLabel =
    goal === 'lose' ? 'Zielkalorien (Defizit)' : goal === 'gain' ? 'Zielkalorien (Überschuss)' : 'Zielkalorien (Erhalt)'

  return (
    <div id="shd-kr">
      <style>{CSS}</style>
      <div className="kr-punchbar" />

      <div className="kr-wrap">
        <p className="kr-eyebrow">Stay Hungry</p>
        <h1 className="kr-h1">Kalorienrechner</h1>
        <p className="kr-lede">
          Grundumsatz nach Mifflin-St.&nbsp;Jeor, Gesamtumsatz über den Aktivitätsfaktor, daraus
          Zielkalorien und eine Makro-Verteilung. Alle Werte sind Schätzungen – kein Ersatz für eine
          Messung. Alles läuft im Browser, nichts wird gesendet.
        </p>

        {/* ---------------- Eingaben ---------------- */}
        <section className="kr-sec">
          <h2 className="kr-h2">Deine Angaben</h2>

          <div className="kr-field">
            <label>
              Geschlecht <span className="kr-hint-inline">– bestimmt die Konstante in der Formel</span>
            </label>
            <div className="kr-seg" role="group" aria-label="Geschlecht">
              <button type="button" aria-pressed={sex === 'f'} onClick={() => setSex('f')}>
                Weiblich
              </button>
              <button type="button" aria-pressed={sex === 'm'} onClick={() => setSex('m')}>
                Männlich
              </button>
            </div>
          </div>

          <div className="kr-grid">
            <div className="kr-field">
              <label htmlFor="kr-alter">
                Alter <span className="kr-hint-inline">(Jahre)</span>
              </label>
              <div className="kr-inputrow">
                <input id="kr-alter" type="number" inputMode="numeric" min={14} max={100} step={1} value={alter} onChange={(e) => setAlter(e.target.value)} />
                <span className="kr-unit">Jahre</span>
              </div>
            </div>
            <div className="kr-field">
              <label htmlFor="kr-groesse">
                Größe <span className="kr-hint-inline">(cm)</span>
              </label>
              <div className="kr-inputrow">
                <input id="kr-groesse" type="number" inputMode="numeric" min={120} max={220} step={1} value={groesse} onChange={(e) => setGroesse(e.target.value)} />
                <span className="kr-unit">cm</span>
              </div>
            </div>
            <div className="kr-field">
              <label htmlFor="kr-gewicht">
                Gewicht <span className="kr-hint-inline">(kg)</span>
              </label>
              <div className="kr-inputrow">
                <input id="kr-gewicht" type="number" inputMode="decimal" min={35} max={250} step={0.1} value={gewicht} onChange={(e) => setGewicht(e.target.value)} />
                <span className="kr-unit">kg</span>
              </div>
            </div>
          </div>

          <div className="kr-field kr-mt">
            <label htmlFor="kr-pal">Aktivitätslevel</label>
            <select id="kr-pal" value={pal} onChange={(e) => setPal(e.target.value)}>
              {PAL.map((o) => (
                <option key={o.v} value={o.v}>
                  {o.t}
                </option>
              ))}
            </select>
          </div>

          <div className="kr-field kr-mt">
            <label>Ziel</label>
            <div className="kr-seg" role="group" aria-label="Ziel">
              <button type="button" aria-pressed={goal === 'lose'} onClick={() => wechselZiel('lose')}>
                Abnehmen
              </button>
              <button type="button" aria-pressed={goal === 'hold'} onClick={() => wechselZiel('hold')}>
                Halten
              </button>
              <button type="button" aria-pressed={goal === 'gain'} onClick={() => wechselZiel('gain')}>
                Aufbauen
              </button>
            </div>
          </div>

          {goal !== 'hold' && (
            <div className="kr-field kr-mt">
              <label htmlFor="kr-pace">Tempo</label>
              <select id="kr-pace" value={pace} onChange={(e) => setPace(e.target.value)}>
                {PACES[goal].map((p) => (
                  <option key={p.v} value={p.v}>
                    {p.t}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="kr-field kr-mt">
            <label htmlFor="kr-profil">
              Makro-Profil{' '}
              <span className="kr-hint-inline">– z. B. aus DNA-Test oder Stoffwechselanalyse</span>
            </label>
            <select id="kr-profil" value={profil} onChange={(e) => setProfil(e.target.value as Profil)}>
              {PROFILE.map((o) => (
                <option key={o.v} value={o.v}>
                  {o.t}
                </option>
              ))}
            </select>
          </div>

          {profil === 'man' && (
            <div className="kr-grid kr-mt">
              <div className="kr-field">
                <label htmlFor="kr-mp">
                  Eiweiß <span className="kr-hint-inline">(% der kcal)</span>
                </label>
                <div className="kr-inputrow">
                  <input id="kr-mp" type="number" inputMode="numeric" min={10} max={45} step={1} value={mP} onChange={(e) => setMP(e.target.value)} />
                  <span className="kr-unit">%</span>
                </div>
              </div>
              <div className="kr-field">
                <label htmlFor="kr-mf">
                  Fett <span className="kr-hint-inline">(% der kcal)</span>
                </label>
                <div className="kr-inputrow">
                  <input id="kr-mf" type="number" inputMode="numeric" min={15} max={65} step={1} value={mF} onChange={(e) => setMF(e.target.value)} />
                  <span className="kr-unit">%</span>
                </div>
              </div>
              <div className="kr-field">
                <label htmlFor="kr-mc">
                  Kohlenhydrate <span className="kr-hint-inline">(Rest)</span>
                </label>
                <div className="kr-inputrow">
                  <input id="kr-mc" type="number" value={restPct} disabled readOnly />
                  <span className="kr-unit">%</span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* ---------------- Ergebnis ---------------- */}
        <section className="kr-sec">
          <h2 className="kr-h2">Ergebnis</h2>
          {r && (
            <>
              <div className="kr-results">
                <div className="kr-cell">
                  <div className="kr-cell-label">Grundumsatz</div>
                  <div className="kr-num">
                    {fmt(r.bmr)}
                    <small>kcal / Tag</small>
                  </div>
                </div>
                <div className="kr-cell">
                  <div className="kr-cell-label">Gesamtumsatz</div>
                  <div className="kr-num">
                    {fmt(r.tdee)}
                    <small>kcal / Tag</small>
                  </div>
                </div>
                <div className="kr-cell kr-lead">
                  <div className="kr-cell-label">{zielLabel}</div>
                  <div className="kr-num">
                    {fmt(r.target)}
                    <small>
                      kcal / Tag
                      {Math.round(r.diff) !== 0
                        ? `  ·  ${r.diff > 0 ? '+' : '−'}${fmt(Math.abs(r.diff))}`
                        : ''}
                    </small>
                  </div>
                </div>
              </div>

              {r.flag && <div className="kr-flag">{r.flag}</div>}

              <p className="kr-note-plain">
                {Math.abs(r.perWeek) < 0.02
                  ? 'Bei diesem Wert bleibt dein Gewicht rechnerisch stabil.'
                  : `Rechnerisch entspricht das etwa ${komma(Math.abs(r.perWeek), 2)} kg ${
                      r.perWeek < 0 ? 'Abnahme' : 'Zunahme'
                    } pro Woche (1 kg Körperfett ≈ 7.000 kcal).`}
              </p>
            </>
          )}
        </section>

        {/* ---------------- Makros ---------------- */}
        {r && (
          <section className="kr-sec">
            <h2 className="kr-h2">Makronährstoffe</h2>
            <div className="kr-tablewrap">
              <table>
                <thead>
                  <tr>
                    <th>Nährstoff</th>
                    <th className="kr-n">Gramm/Tag</th>
                    <th className="kr-n">kcal</th>
                    <th className="kr-n">Anteil</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <span className="kr-dot kr-dot-p" />
                      Protein
                    </td>
                    <td className="kr-n">{fmt(r.pG)} g</td>
                    <td className="kr-n">{fmt(r.pK)}</td>
                    <td className="kr-n">{Math.round((r.pK / r.tot) * 100)} %</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="kr-dot kr-dot-f" />
                      Fett
                    </td>
                    <td className="kr-n">{fmt(r.fG)} g</td>
                    <td className="kr-n">{fmt(r.fK)}</td>
                    <td className="kr-n">{Math.round((r.fK / r.tot) * 100)} %</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="kr-dot kr-dot-c" />
                      Kohlenhydrate
                    </td>
                    <td className="kr-n">{fmt(r.cG)} g</td>
                    <td className="kr-n">{fmt(r.cK)}</td>
                    <td className="kr-n">{Math.round((r.cK / r.tot) * 100)} %</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="kr-bar" aria-hidden="true">
              <span className="kr-dot-p" style={{ width: `${(r.pK / r.tot) * 100}%` }} />
              <span className="kr-dot-f" style={{ width: `${(r.fK / r.tot) * 100}%` }} />
              <span className="kr-dot-c" style={{ width: `${(r.cK / r.tot) * 100}%` }} />
            </div>
            <div className="kr-legend">
              <span>
                <span className="kr-dot kr-dot-p" />
                Protein
              </span>
              <span>
                <span className="kr-dot kr-dot-f" />
                Fett
              </span>
              <span>
                <span className="kr-dot kr-dot-c" />
                Kohlenhydrate
              </span>
            </div>
            <p className="kr-note">{r.note}</p>
          </section>
        )}

        {/* ---------------- Erklaerung ---------------- */}
        <section className="kr-sec">
          <h2 className="kr-h2">Wie wird gerechnet?</h2>
          <div className="kr-prose">
            <p className="kr-formula">Frauen: Grundumsatz = (10 × kg) + (6,25 × cm) − (5 × Alter) − 161</p>
            <p className="kr-formula">Männer: Grundumsatz = (10 × kg) + (6,25 × cm) − (5 × Alter) + 5</p>
            <p>
              <strong>Gesamtumsatz:</strong> Grundumsatz × Aktivitätsfaktor (1,2 bis 1,9).
            </p>
            <p>
              <strong>Zielkalorien:</strong> Defizit bzw. Überschuss auf den Gesamtumsatz. 1 kg
              Körperfett entspricht rund 7.000 kcal – ein Defizit von 500 kcal/Tag ergibt daher etwa
              0,5 kg pro Woche.
            </p>
            <p>
              <strong>Makros – Standard:</strong> Protein und Fett werden pro kg Körpergewicht
              angesetzt, Kohlenhydrate füllen den Rest auf. Protein wird beim Abnehmen erhöht, weil es
              Muskelmasse im Defizit schützt und satt hält. Fett bleibt bei mindestens 0,8 g/kg, weil
              darunter die Hormonproduktion leidet.
            </p>
            <p>
              <strong>Makros – Typ-Profile:</strong> Wer aus DNA-Test oder Stoffwechselanalyse eine
              Verteilung vorgegeben bekommen hat, rechnet über Prozentanteile statt g/kg. Der{' '}
              <em>Kohlenhydrat-Protein-Typ</em> verwertet Kohlenhydrate und Eiweiß gut und Fett
              schlechter – hier wird zuerst am Fett gespart, nicht an den Kohlenhydraten. Beim{' '}
              <em>Fett-Protein-Typ</em> ist es umgekehrt. Unter „Manuell" lassen sich eigene Werte
              eintragen; Kohlenhydrate ergeben sich immer als Rest.
            </p>
          </div>
        </section>

        <p className="kr-disclaimer">
          Formeln und Aktivitätsfaktoren nach dem Glossar-Beitrag „Kalorienrechner" von artgerecht.com.
          Rechner liefern Schätzwerte, keine exakten Messwerte – der tatsächliche Verbrauch kann um
          10–15 % abweichen. Am aussagekräftigsten ist, den Wert 2–3 Wochen zu testen und anhand von
          Gewicht und Wohlbefinden nachzujustieren. Bei Erkrankungen, Schwangerschaft oder Stillzeit
          bitte ärztlich abklären.
        </p>

        <div className="kr-footer">
          <span>Stay hungry. Never go hungry.</span>
          <span>Eingaben bleiben im Browser</span>
        </div>
      </div>
    </div>
  )
}

const CSS = `
#shd-kr{
  --paper:#FFFFFF; --paper-2:#FAF7F5; --ink:#14121A; --ink-soft:#4A4550;
  --berry:#C9326B; --punch:#E8558F; --hairline:#E4D3DA; --tint:#FBF3F6;
  --mono:var(--font-mono),ui-monospace,Menlo,monospace;
  --sans:var(--font-body),system-ui,-apple-system,"Segoe UI",sans-serif;
  background:var(--paper); color:var(--ink); font-family:var(--sans);
  font-size:16px; line-height:1.6; color-scheme:light;
  max-width:880px; margin:0 auto; text-align:left;
}
#shd-kr *{box-sizing:border-box;}
#shd-kr .kr-punchbar{height:10px;background:var(--punch);}
#shd-kr .kr-wrap{padding-inline:20px;padding-block:28px 0;}
#shd-kr .kr-eyebrow{font-family:var(--mono);font-weight:700;font-size:12px;letter-spacing:.28em;text-transform:uppercase;color:var(--berry);margin:0;}
#shd-kr .kr-h1{font-weight:800;font-size:clamp(28px,5.5vw,42px);line-height:1.1;letter-spacing:-.02em;margin:14px 0 10px;color:var(--ink);text-wrap:balance;}
#shd-kr .kr-lede{max-width:62ch;color:var(--ink-soft);margin:0 0 6px;font-size:16px;}
#shd-kr .kr-h2{font-weight:700;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--berry);margin:0 0 18px;}
#shd-kr .kr-sec{margin-top:36px;}
#shd-kr .kr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:18px 22px;}
#shd-kr .kr-mt{margin-top:18px;}
#shd-kr .kr-field{display:flex;flex-direction:column;gap:7px;}
#shd-kr .kr-field label{font-weight:700;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink);margin:0;}
#shd-kr .kr-hint-inline{font-weight:400;letter-spacing:0;text-transform:none;color:var(--ink-soft);}
#shd-kr .kr-inputrow{display:flex;align-items:stretch;}
#shd-kr input[type=number]{flex:1 1 auto;min-width:0;font-family:var(--mono);font-size:18px;font-weight:700;color:var(--ink);background:var(--paper-2);border:1px solid var(--hairline);border-radius:2px 0 0 2px;padding:11px 12px;margin:0;height:auto;box-shadow:none;}
#shd-kr input[type=number]:disabled{color:var(--ink-soft);}
#shd-kr input[type=number]:focus-visible{outline:2px solid var(--punch);outline-offset:-1px;}
#shd-kr select{width:100%;font-family:var(--sans);font-size:15px;color:var(--ink);background:var(--paper-2);border:1px solid var(--hairline);border-radius:2px;padding:11px 12px;}
#shd-kr select:focus-visible{outline:2px solid var(--punch);outline-offset:-1px;}
#shd-kr .kr-unit{display:flex;align-items:center;padding:0 12px;font-family:var(--mono);font-size:13px;background:var(--tint);border:1px solid var(--hairline);border-left:0;border-radius:0 2px 2px 0;color:var(--ink-soft);white-space:nowrap;}
#shd-kr .kr-seg{display:flex;gap:8px;flex-wrap:wrap;}
#shd-kr .kr-seg button{flex:1;min-width:90px;font-family:var(--mono);font-size:13px;letter-spacing:.04em;padding:10px 8px;border:1px solid var(--hairline);border-radius:2px;background:var(--paper-2);color:var(--ink-soft);cursor:pointer;margin:0;line-height:1.4;box-shadow:none;}
#shd-kr .kr-seg button[aria-pressed=true]{background:var(--punch);color:#FFF;border-color:var(--punch);font-weight:700;}
#shd-kr .kr-seg button:focus-visible{outline:2px solid var(--berry);outline-offset:-2px;}
#shd-kr .kr-results{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid var(--hairline);border-radius:2px;overflow:hidden;}
@media (max-width:660px){#shd-kr .kr-results{grid-template-columns:1fr;}}
#shd-kr .kr-cell{padding:20px 18px;background:var(--paper-2);border-right:1px solid var(--hairline);}
#shd-kr .kr-cell:last-child{border-right:0;}
@media (max-width:660px){#shd-kr .kr-cell{border-right:0;border-bottom:1px solid var(--hairline);}#shd-kr .kr-cell:last-child{border-bottom:0;}}
#shd-kr .kr-cell.kr-lead{background:var(--tint);}
#shd-kr .kr-cell-label{font-weight:700;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--berry);margin-bottom:8px;}
#shd-kr .kr-num{font-family:var(--mono);font-weight:700;font-size:clamp(26px,5vw,34px);line-height:1.05;font-variant-numeric:tabular-nums;letter-spacing:-.02em;color:var(--ink);}
#shd-kr .kr-num small{display:block;font-size:13px;font-weight:400;letter-spacing:.08em;color:var(--ink-soft);margin-top:6px;}
#shd-kr .kr-flag{border-left:3px solid var(--punch);background:var(--tint);padding:14px 16px;margin-top:18px;font-size:14.5px;color:var(--ink);}
#shd-kr .kr-note{border-left:3px solid var(--punch);background:var(--tint);padding:14px 16px;margin-top:18px;font-size:14.5px;color:var(--ink);}
#shd-kr .kr-note-plain{font-size:14px;color:var(--ink-soft);margin-top:14px;}
#shd-kr table{width:100%;border-collapse:collapse;font-size:14.5px;margin:0;}
#shd-kr th,#shd-kr td{text-align:left;padding:9px 10px 9px 0;border-bottom:1px solid var(--hairline);background:none;}
#shd-kr th{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--berry);font-weight:700;}
#shd-kr th.kr-n,#shd-kr td.kr-n{text-align:right;font-family:var(--mono);font-variant-numeric:tabular-nums;white-space:nowrap;}
#shd-kr th.kr-n{font-family:var(--sans);}
#shd-kr .kr-tablewrap{overflow-x:auto;}
#shd-kr .kr-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:8px;}
#shd-kr .kr-dot-p{background:var(--berry);}
#shd-kr .kr-dot-f{background:var(--punch);}
#shd-kr .kr-dot-c{background:#F0D4E0;}
#shd-kr .kr-bar{height:8px;border-radius:2px;background:var(--hairline);overflow:hidden;display:flex;margin-top:16px;}
#shd-kr .kr-bar span{display:block;height:100%;}
#shd-kr .kr-legend{display:flex;gap:18px;flex-wrap:wrap;font-size:13px;color:var(--ink-soft);margin-top:10px;}
#shd-kr .kr-prose{max-width:65ch;}
#shd-kr .kr-prose p{margin:0 0 12px;font-size:15.5px;}
#shd-kr .kr-formula{font-family:var(--mono);font-size:13.5px;background:var(--paper-2);border:1px solid var(--hairline);border-radius:2px;padding:14px 16px;margin:0 0 14px;overflow-x:auto;white-space:nowrap;}
#shd-kr .kr-disclaimer{margin-top:40px;padding-top:20px;border-top:1px solid var(--hairline);font-size:13.5px;color:var(--ink-soft);max-width:65ch;}
#shd-kr .kr-footer{margin-top:32px;padding:18px 0 32px;border-top:1px solid var(--hairline);font-family:var(--mono);font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--ink-soft);display:flex;flex-wrap:wrap;gap:10px 20px;justify-content:space-between;}
@media (prefers-reduced-motion:reduce){#shd-kr *{transition:none!important;animation:none!important;}}
`
