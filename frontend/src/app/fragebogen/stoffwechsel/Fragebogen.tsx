// Stay Hungry — Stoffwechseltyp-Fragebogen (von Angela vorbereitet, hier eingebaut)
//
// Quelle: ~/Downloads/Stoffwechseltyp-Fragebogen.html
// Von reinem HTML/JS nach React uebersetzt. Fragen, Antworten, Auswertungs-
// logik, Schwellenwerte und alle Texte sind 1:1 uebernommen.
//
// Geaendert gegenueber der Vorlage:
//   * Schriften kommen ueber next/font vom eigenen Server statt von
//     fonts.googleapis.com (Datenschutzerklaerung dieser Seite sagt zu,
//     dass keine Verbindung zu Google entsteht).
//   * Dunkelmodus entfernt: der Rahmen der Seite (Kopf/Fuss) ist hell,
//     sonst waere die Seite halb dunkel, halb hell.
//   * CSS auf #shd-fb eingegrenzt, damit es nichts ausserhalb faerbt.

'use client'

import { useEffect, useMemo, useState } from 'react'

/* --- Fragen. Antwort a = Fett-Protein, b = neutral, c = Kohlenhydrat --- */
const BLOCKS: { t: string; q: [string, string, string, string][] }[] = [
  {
    t: 'Hunger und Appetit',
    q: [
      ['Wie ist dein Hunger morgens?', 'Groß, ich brauche ein richtiges Frühstück', 'Mittel', 'Kaum, ein Kaffee reicht mir lange'],
      ['Wie lange kommst du gut ohne Essen aus?', '2 bis 3 Stunden, dann werde ich unruhig', '4 bis 5 Stunden', '6 Stunden und mehr ohne Probleme'],
      ['Wenn du eine Mahlzeit auslässt …', 'werde ich gereizt, zittrig oder unkonzentriert', 'habe ich Hunger, komme aber klar', 'fällt es mir kaum auf'],
      ['Welche Portionen brauchst du, um satt zu sein?', 'Große', 'Normale', 'Kleine'],
      ['Wie oft isst du am Tag?', '4 bis 6 Mal, mit Snacks', '3 Mahlzeiten', '2 bis 3 Mahlzeiten, Snacks selten'],
      ['Hast du spätabends Hunger?', 'Oft', 'Manchmal', 'Selten'],
    ],
  },
  {
    t: 'Nach dem Essen',
    q: [
      ['Frühstück aus Müsli, Obst und Saft. Danach …', 'bin ich bald wieder hungrig und schlapp', 'geht es mir normal', 'bin ich fit und satt bis mittags'],
      ['Frühstück aus Eiern, Käse und Schinken. Danach …', 'bin ich lange satt und fit', 'geht es mir normal', 'fühle ich mich schwer und träge'],
      ['Ein Teller Nudeln mit Tomatensoße. Danach …', 'werde ich müde und bald wieder hungrig', 'geht es mir normal', 'habe ich gute Energie'],
      ['Steak oder Lachs mit Gemüse. Danach …', 'bin ich satt und habe Energie', 'geht es mir normal', 'fühle ich mich schwer und müde'],
      ['Ein Stück Kuchen am Nachmittag. Danach …', 'kommt ein Tief und ich will mehr Süßes', 'habe ich ein kurzes Hoch', 'geht es mir gut'],
      ['Ein Salat ohne Beilage als Mittagessen …', 'hält keine Stunde vor', 'reicht knapp', 'reicht mir gut'],
    ],
  },
  {
    t: 'Vorlieben',
    q: [
      ['Worauf hast du meistens Lust?', 'Herzhaftes und Salziges, etwa Käse, Nüsse, Wurst', 'Mal so, mal so', 'Süßes, Brot, Obst'],
      ['Fettes Essen wie Sahnesoße oder fettes Fleisch …', 'mag ich und vertrage ich gut', 'esse ich ab und zu', 'liegt mir schwer im Magen'],
      ['Rotes Fleisch …', 'esse ich gern und oft', 'esse ich gelegentlich', 'brauche ich kaum'],
      ['Obst …', 'macht mich nicht satt', 'ist in Ordnung', 'esse ich gern und viel, es tut mir gut'],
      ['Wenn Heißhunger kommt, dann auf …', 'Salziges oder Fettiges', 'Unterschiedliches', 'Süßes oder Brot'],
      ['Brot, Reis oder Kartoffeln zu jeder Mahlzeit …', 'brauche ich nicht', 'mal ja, mal nein', 'fehlen mir, wenn sie nicht dabei sind'],
    ],
  },
  {
    t: 'Energie und Leistung',
    q: [
      ['Wie wirkt Kaffee auf dich?', 'Ich werde schnell nervös oder zittrig', 'Normal', 'Gut, ich vertrage auch mehrere Tassen'],
      ['Wie ist deine Energie am Nachmittag?', 'Tief, bis ich etwas Herzhaftes esse', 'Ein leichtes Tief', 'Stabil'],
      ['Training auf nüchternen Magen …', 'geht kaum', 'geht, wenn es locker ist', 'geht gut'],
      ['Nach einem Mittagessen mit viel Brot oder Reis ist deine Konzentration …', 'deutlich schlechter', 'etwas schlechter', 'unverändert'],
      ['Nudeln oder Reis am Abend vor dem Sport. Am nächsten Tag …', 'fühle ich mich schwer', 'merke ich keinen Unterschied', 'habe ich mehr Kraft'],
      ['Ein großes Glas Saft auf leeren Magen …', 'macht mich zittrig und hungrig', 'ist in Ordnung', 'erfrischt mich'],
    ],
  },
  {
    t: 'Alltag und Schlaf',
    q: [
      ['Was hilft dir abends beim Einschlafen?', 'Etwas Herzhaftes, etwa Käse oder Nüsse', 'Das macht keinen Unterschied', 'Nichts oder etwas Leichtes wie Obst oder Joghurt'],
      ['Wachst du nachts mit Hunger auf?', 'Kommt vor', 'Selten', 'Nie'],
      ['Nach einem Abendessen mit Reis oder Kartoffeln schläfst du …', 'unruhiger', 'wie immer', 'besser'],
      ['Wenn du dir den Teller selbst füllst …', 'viel Fleisch, Fisch oder Eier, wenig Beilage', 'von allem etwas', 'viel Beilage und Gemüse, wenig Fleisch'],
      ['Wie salzt du?', 'Kräftig, ich salze oft nach', 'Normal', 'Wenig'],
      ['Womit fühlst du dich insgesamt am wohlsten?', 'Eiweiß- und fettreich', 'Gemischt', 'Leicht, mit Getreide, Obst und Gemüse'],
    ],
  },
]

const TYPES = {
  F: {
    name: 'Fett-Protein-Typ',
    kh: 25,
    p: 30,
    f: 45,
    txt: 'Du wirst mit eiweiß- und fettreichen Mahlzeiten länger satt und hältst die Energie stabiler.',
    teller: [
      'Eiweiß zu jeder Mahlzeit: Eier, Fisch, Fleisch, Hülsenfrüchte, Quark',
      'Fettquelle dazu: Olivenöl, Nüsse, Avocado, Käse',
      'Stärkebeilage klein halten, Gemüse füllt den Teller',
      'Süßes und Saft nicht allein, sondern nach einer Mahlzeit',
    ],
  },
  M: {
    name: 'Mischtyp',
    kh: 40,
    p: 30,
    f: 30,
    txt: 'Du kommst mit einer ausgewogenen Verteilung gut zurecht. Keine Seite zieht deutlich stärker.',
    teller: [
      'Pro Mahlzeit: ein Viertel Eiweiß, ein Viertel Beilage, die Hälfte Gemüse',
      'Eiweiß und eine Kohlenhydratquelle kombinieren, nicht einzeln essen',
      'Beilagen eher Vollkorn, Kartoffeln, Hülsenfrüchte',
      'Die Verteilung über den Tag an Training und Hunger anpassen',
    ],
  },
  K: {
    name: 'Kohlenhydrat-Typ',
    kh: 50,
    p: 25,
    f: 25,
    txt: 'Du fühlst dich mit leichteren Mahlzeiten und mehr Kohlenhydraten wohler. Schweres, fettes Essen bremst dich.',
    teller: [
      'Kohlenhydrate aus Vollkorn, Kartoffeln, Obst, Hülsenfrüchten',
      'Mageres Eiweiß: Fisch, Geflügel, Joghurt, Tofu',
      'Fett sparsam einsetzen, vor allem abends',
      'Eiweiß trotzdem zu jeder Mahlzeit, damit die Sättigung hält',
    ],
  },
} as const

const TOTAL = BLOCKS.reduce((s, b) => s + b.q.length, 0) // 30
const SPEICHER = 'sh-stoffwechsel'

/* Fragen durchnummerieren: welcher Block gehoert zu welcher Frage */
const FRAGEN = BLOCKS.flatMap((b, bi) => b.q.map((q, qi) => ({ bi, qi, text: q[0], opts: [q[1], q[2], q[3]] })))

export default function Fragebogen() {
  const [antworten, setAntworten] = useState<Record<number, 'a' | 'b' | 'c'>>({})
  const [vorname, setVorname] = useState('')
  const [datum, setDatum] = useState('')
  const [scharf, setScharf] = useState(false)
  const [notiz, setNotiz] = useState('')
  const [kopierText, setKopierText] = useState<string | null>(null)
  // Versand an Notion
  const [einverstanden, setEinverstanden] = useState(false)
  const [sendet, setSendet] = useState(false)
  const [gesendet, setGesendet] = useState(false)
  const [sendeFehler, setSendeFehler] = useState('')

  // Erst nach dem Laden im Browser: gespeicherte Antworten und heutiges Datum.
  // (Nicht beim Rendern, sonst weicht der Server vom Browser ab.)
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(SPEICHER) || 'null')
      if (s) {
        setAntworten(s.a || {})
        setVorname(s.name || '')
        if (s.datum) setDatum(s.datum)
      }
      if (!s?.datum) setDatum(new Date().toISOString().slice(0, 10))
    } catch {
      setDatum(new Date().toISOString().slice(0, 10))
    }
  }, [])

  function speichern(a: typeof antworten, name: string, d: string) {
    try {
      localStorage.setItem(SPEICHER, JSON.stringify({ a, name, datum: d }))
    } catch {
      /* privates Fenster o. Ae. — dann eben ohne Speichern */
    }
  }

  function waehle(i: number, v: 'a' | 'b' | 'c') {
    const neu = { ...antworten, [i]: v }
    setAntworten(neu)
    speichern(neu, vorname, datum)
    setNotiz('')
    setScharf(false)
  }

  const aus = useMemo(() => {
    let F = 0, M = 0, K = 0
    const per = BLOCKS.map(() => ({ F: 0, M: 0, K: 0, n: 0 }))
    FRAGEN.forEach((f, i) => {
      const v = antworten[i]
      if (!v) return
      const p = per[f.bi]
      p.n++
      if (v === 'a') { F++; p.F++ } else if (v === 'b') { M++; p.M++ } else { K++; p.K++ }
    })
    const done = F + M + K
    const diff = K - F // −30 … +30
    const pos = 50 + (diff / 30) * 50
    const key = diff <= -6 ? 'F' : diff >= 6 ? 'K' : 'M'
    return { F, M, K, per, done, diff, pos, T: TYPES[key as keyof typeof TYPES] }
  }, [antworten])

  const fertig = aus.done === TOTAL

  function ergebnisText() {
    const d = datum ? datum.split('-').reverse().join('.') : ''
    return [
      `Stoffwechseltyp-Fragebogen${vorname ? ' – ' + vorname : ''}${d ? ', ' + d : ''}`,
      `• Ergebnis: ${aus.T.name} (Index ${aus.diff > 0 ? '+' : ''}${aus.diff})`,
      `• Antworten: Fett-Protein ${aus.F} · Neutral ${aus.M} · Kohlenhydrat ${aus.K}`,
      `• Start: KH ${aus.T.kh} % · Eiweiß ${aus.T.p} % · Fett ${aus.T.f} %`,
      ...aus.per.map((p, i) => `• ${BLOCKS[i].t}: F ${p.F} · N ${p.M} · K ${p.K}`),
    ].join('\n')
  }

  function kopieren() {
    if (!fertig) {
      setNotiz('Erst alle 30 Fragen beantworten.')
      return
    }
    const text = ergebnisText()
    navigator.clipboard
      .writeText(text)
      .then(() => { setNotiz('Kopiert.'); setKopierText(null) })
      .catch(() => { setKopierText(text); setNotiz('Kopieren nicht möglich. Text markiert, bitte mit Cmd+C kopieren.') })
  }

  async function senden() {
    setSendeFehler('')
    if (!fertig) {
      setSendeFehler('Bitte beantworte erst alle 30 Fragen.')
      return
    }
    if (!vorname.trim()) {
      setSendeFehler('Bitte trag oben deinen Namen ein.')
      return
    }
    if (!einverstanden) {
      setSendeFehler('Bitte setz das Häkchen beim Einverständnis.')
      return
    }
    setSendet(true)
    try {
      const res = await fetch('/api/fragebogen/stoffwechsel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: vorname.trim(), einverstaendnis: true, antworten }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.ok) {
        setGesendet(true)
      } else {
        setSendeFehler(data.fehler || 'Das hat leider nicht geklappt.')
      }
    } catch {
      setSendeFehler('Keine Verbindung. Bist du online?')
    } finally {
      setSendet(false)
    }
  }

  function loeschen() {
    if (scharf) {
      setAntworten({})
      speichern({}, vorname, datum)
      setScharf(false)
      setNotiz('Antworten gelöscht.')
    } else {
      setScharf(true)
      setNotiz('Zum Bestätigen noch einmal klicken.')
    }
  }

  return (
    <div id="shd-fb">
      <style>{CSS}</style>
      <div className="fb-bar" />

      <div className="fb-wrap">
        <div className="fb-brand">Stay Hungry</div>
        <h1>Welcher Stoffwechseltyp bist du?</h1>
        <p className="fb-lead">
          30 Fragen dazu, wie du auf Essen reagierst. Wähle pro Frage die Antwort, die am ehesten
          passt. Denk an einen normalen Alltag, nicht an Urlaub oder eine Diätphase. Dauer: etwa
          8&nbsp;Minuten.
        </p>

        <div className="fb-meta">
          <label htmlFor="fb-name">
            Name
            <input
              id="fb-name"
              type="text"
              autoComplete="off"
              placeholder="Vorname Nachname"
              value={vorname}
              onChange={(e) => { setVorname(e.target.value); speichern(antworten, e.target.value, datum) }}
            />
          </label>
          <label htmlFor="fb-datum">
            Datum
            <input
              id="fb-datum"
              type="date"
              value={datum}
              onChange={(e) => { setDatum(e.target.value); speichern(antworten, vorname, e.target.value) }}
            />
          </label>
        </div>

        {BLOCKS.map((b, bi) => (
          <section className="fb-block" key={b.t}>
            <div className="fb-bhead">
              <h2>{b.t}</h2>
              <span className="fb-bcount">
                {aus.per[bi].n} / {b.q.length}
              </span>
            </div>
            {b.q.map((_, qi) => {
              const i = BLOCKS.slice(0, bi).reduce((s, x) => s + x.q.length, 0) + qi
              const f = FRAGEN[i]
              return (
                <fieldset className="fb-q" key={i}>
                  <legend className="fb-qt">
                    <span className="fb-qn">{String(i + 1).padStart(2, '0')}</span>
                    <span>{f.text}</span>
                  </legend>
                  <div className="fb-opts">
                    {(['a', 'b', 'c'] as const).map((v, oi) => (
                      <label className="fb-opt" key={v}>
                        <input
                          type="radio"
                          name={`q${i}`}
                          value={v}
                          checked={antworten[i] === v}
                          onChange={() => waehle(i, v)}
                        />
                        <span>{f.opts[oi]}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )
            })}
          </section>
        ))}

        {/* ---------------- Auswertung ---------------- */}
        <div className="fb-result" aria-live="polite">
          <h2>Auswertung</h2>
          <div className="fb-rtype">
            {fertig ? aus.T.name : aus.done === 0 ? 'Noch offen' : 'Zwischenstand'}
          </div>
          <p className="fb-rsub">
            {fertig
              ? `Alle ${TOTAL} Fragen beantwortet. Index ${aus.diff > 0 ? '+' : ''}${aus.diff} auf einer Skala von −30 bis +30.`
              : aus.done === 0
                ? `0 von ${TOTAL} Fragen beantwortet`
                : `${aus.done} von ${TOTAL} Fragen beantwortet. Das Ergebnis erscheint, wenn alle beantwortet sind.`}
          </p>

          <div className="fb-scalewrap">
            <div className="fb-scale">
              <div />
              <div />
              <div />
            </div>
            <div className="fb-marker" style={{ left: `${aus.pos}%` }} />
          </div>
          <div className="fb-slabels">
            <span>Fett-Protein</span>
            <span>Misch</span>
            <span>Kohlenhydrat</span>
          </div>

          <div className="fb-counts">
            <span>Fett-Protein: {aus.F}</span>
            <span>Neutral: {aus.M}</span>
            <span>Kohlenhydrat: {aus.K}</span>
            <span>Index: {aus.diff > 0 ? '+' : ''}{aus.diff}</span>
          </div>

          {fertig && (
            <div>
              <div className="fb-rtext">
                <p>{aus.T.txt}</p>
              </div>

              <h2 style={{ marginTop: 14 }}>Startverteilung, Anteil an der Energie</h2>
              <div className="fb-macros">
                <div className="fb-macro">
                  <small>Kohlenhydrate</small>
                  <b>{aus.T.kh} %</b>
                </div>
                <div className="fb-macro">
                  <small>Eiweiß</small>
                  <b>{aus.T.p} %</b>
                </div>
                <div className="fb-macro">
                  <small>Fett</small>
                  <b>{aus.T.f} %</b>
                </div>
              </div>

              <div className="fb-rtext">
                <h2>So sieht dein Teller aus</h2>
                <ul>
                  {aus.T.teller.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p>
                  Mit dieser Verteilung startest du zwei Wochen. Notier täglich Energie, Sättigung
                  und ob ein Nachmittagstief kommt. Danach passen wir an.
                </p>
              </div>

              <h2 style={{ marginTop: 14 }}>Nach Themen</h2>
              <div className="fb-tablebox">
                <table className="fb-blocks">
                  <thead>
                    <tr>
                      <th>Thema</th>
                      <th style={{ textAlign: 'right' }}>Fett-Protein</th>
                      <th style={{ textAlign: 'right' }}>Neutral</th>
                      <th style={{ textAlign: 'right' }}>Kohlenhydrat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {aus.per.map((p, i) => (
                      <tr key={BLOCKS[i].t}>
                        <td>{BLOCKS[i].t}</td>
                        <td className="fb-n">{p.F}</td>
                        <td className="fb-n">{p.M}</td>
                        <td className="fb-n">{p.K}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* --- Antworten an Angela schicken --- */}
          <div className="fb-send">
            {gesendet ? (
              <p className="fb-sent">
                <strong>Angekommen.</strong> Deine Antworten liegen jetzt bei Angela. Sie meldet sich
                bei dir.
              </p>
            ) : (
              <>
                <label className="fb-check">
                  <input
                    type="checkbox"
                    checked={einverstanden}
                    onChange={(e) => { setEinverstanden(e.target.checked); setSendeFehler('') }}
                  />
                  <span>
                    Angela speichert meine Antworten in ihrem privaten Notion-Bereich und verwendet
                    sie ausschließlich für meinen Fahrplan. Keine Weitergabe an Dritte. Löschung
                    jederzeit auf Wunsch.
                  </span>
                </label>
                <button
                  className="fb-btn fb-primary fb-send-btn"
                  type="button"
                  onClick={senden}
                  disabled={sendet}
                >
                  {sendet ? 'Wird gesendet …' : 'Antworten an Angela schicken'}
                </button>
                {sendeFehler && <p className="fb-error">{sendeFehler}</p>}
              </>
            )}
          </div>

          <div className="fb-actions">
            <button className="fb-btn" type="button" onClick={kopieren}>
              Ergebnis kopieren
            </button>
            <button className="fb-btn" type="button" onClick={loeschen}>
              {scharf ? 'Wirklich löschen?' : 'Alle Antworten löschen'}
            </button>
          </div>
          <div className="fb-note">{notiz}</div>
          {kopierText !== null && (
            <textarea
              readOnly
              value={kopierText}
              style={{ width: '100%', height: '10em', marginTop: 8 }}
              ref={(el) => el?.select()}
            />
          )}
        </div>

        <p className="fb-disclaimer">
          Der Fragebogen ist ein Einstieg in die Ernährungsplanung und keine medizinische Diagnose.
          Ernährung und Training besprechen wir hier, Medizinisches gehört zu deiner Ärztin.
        </p>
        <footer className="fb-footer">Stay hungry. Never go hungry.</footer>
      </div>
    </div>
  )
}

const CSS = `
#shd-fb{
  --bg:#FAF7F5; --surface:#FFFFFF; --ink:#14121A; --muted:#5E5663;
  --head:#C9326B; --punch:#E8558F; --line:#E4D3DA; --soft:#FBF3F6;
  --fett:#F2D96B; --misch:#9FD9C8; --kh:#8FB8D8;
  --mono:var(--font-mono),ui-monospace,Menlo,monospace;
  --sans:var(--font-body),system-ui,-apple-system,"Segoe UI",sans-serif;
  background:var(--bg);color:var(--ink);font-family:var(--sans);font-size:16px;line-height:1.6;
  color-scheme:light;
}
#shd-fb *{box-sizing:border-box}
#shd-fb .fb-bar{height:10px;background:var(--punch)}
#shd-fb .fb-wrap{max-width:760px;margin:0 auto;padding-inline:20px;padding-block:28px 40px}
#shd-fb .fb-brand{font-family:var(--mono);font-weight:700;letter-spacing:.28em;font-size:12px;color:var(--head);text-transform:uppercase}
#shd-fb h1{font-size:clamp(28px,5vw,38px);line-height:1.15;margin:.5em 0 .3em;font-weight:800;color:var(--head);text-wrap:balance;font-family:var(--sans)}
#shd-fb h2{font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--head);margin:0;font-family:var(--sans)}
#shd-fb .fb-lead{max-width:62ch;margin:0 0 1.2em}
#shd-fb .fb-meta{display:flex;flex-wrap:wrap;gap:12px;align-items:end;margin-bottom:28px}
#shd-fb .fb-meta label{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
#shd-fb .fb-meta input{font:inherit;font-size:16px;padding:8px 10px;border:1px solid var(--line);border-radius:4px;background:var(--surface);color:var(--ink);min-width:0;width:240px;max-width:100%}
#shd-fb .fb-btn{font:inherit;font-weight:700;font-size:14px;padding:9px 14px;border-radius:4px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer}
#shd-fb .fb-btn.fb-primary{background:var(--punch);border-color:var(--punch);color:#14121A}
#shd-fb .fb-btn:focus-visible,#shd-fb .fb-opt input:focus-visible+span{outline:2px solid var(--head);outline-offset:2px}
#shd-fb section.fb-block{margin-top:34px}
#shd-fb .fb-bhead{display:flex;justify-content:space-between;align-items:baseline;gap:12px;border-bottom:1px solid var(--line);padding-bottom:8px;margin-bottom:6px}
#shd-fb .fb-bcount{font-family:var(--mono);font-size:12px;color:var(--muted)}
#shd-fb .fb-q{padding-block:16px;border-bottom:1px solid var(--line);border-inline:0;border-top:0;margin:0;padding-inline:0}
#shd-fb .fb-qt{display:flex;gap:10px;font-weight:600;margin-bottom:10px;padding:0}
#shd-fb .fb-qn{font-family:var(--mono);font-size:13px;color:var(--head);min-width:2.2em;padding-top:2px}
#shd-fb .fb-opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-left:calc(2.2em + 10px)}
@media (max-width:560px){#shd-fb .fb-opts{grid-template-columns:1fr;margin-left:0}}
#shd-fb .fb-opt{position:relative;display:block;cursor:pointer}
#shd-fb .fb-opt input{position:absolute;opacity:0;pointer-events:none}
#shd-fb .fb-opt span{display:block;height:100%;padding:9px 11px;border:1px solid var(--line);border-radius:4px;background:var(--surface);font-size:14.5px;line-height:1.4}
#shd-fb .fb-opt:hover span{border-color:var(--punch)}
#shd-fb .fb-opt input:checked+span{border:2px solid var(--punch);background:var(--soft);padding:8px 10px;font-weight:600}
#shd-fb .fb-result{margin-top:44px;background:var(--surface);border:1px solid var(--line);border-top:3px solid var(--punch);border-radius:4px;padding:22px}
#shd-fb .fb-rtype{font-size:clamp(24px,4.5vw,32px);font-weight:800;color:var(--head);margin:.2em 0 .1em;line-height:1.2}
#shd-fb .fb-rsub{color:var(--muted);font-size:14px;margin:0 0 16px}
#shd-fb .fb-scalewrap{position:relative}
#shd-fb .fb-scale{position:relative;height:14px;border-radius:7px;display:grid;grid-template-columns:1fr 1fr 1fr;overflow:hidden;margin:26px 0 6px}
#shd-fb .fb-scale div:nth-child(1){background:var(--fett)}
#shd-fb .fb-scale div:nth-child(2){background:var(--misch)}
#shd-fb .fb-scale div:nth-child(3){background:var(--kh)}
#shd-fb .fb-marker{position:absolute;top:20px;width:4px;height:26px;background:var(--ink);border-radius:2px;transform:translateX(-50%);transition:left .3s}
@media (prefers-reduced-motion:reduce){#shd-fb .fb-marker{transition:none}}
#shd-fb .fb-slabels{display:grid;grid-template-columns:1fr 1fr 1fr;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
#shd-fb .fb-slabels span:nth-child(2){text-align:center}
#shd-fb .fb-slabels span:nth-child(3){text-align:right}
#shd-fb .fb-counts{display:flex;flex-wrap:wrap;gap:8px 22px;font-family:var(--mono);font-size:13px;margin:14px 0 4px;font-variant-numeric:tabular-nums}
#shd-fb .fb-macros{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:18px 0}
#shd-fb .fb-macro{border:1px solid var(--line);border-radius:4px;padding:10px 12px}
#shd-fb .fb-macro b{display:block;font-family:var(--mono);font-size:24px;font-variant-numeric:tabular-nums}
#shd-fb .fb-macro small{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
#shd-fb .fb-rtext{max-width:62ch}
#shd-fb .fb-rtext ul{padding-left:1.1em;margin:.4em 0}
#shd-fb table.fb-blocks{width:100%;border-collapse:collapse;font-size:14px;margin-top:10px;font-variant-numeric:tabular-nums}
#shd-fb table.fb-blocks th,#shd-fb table.fb-blocks td{border-bottom:1px solid var(--line);padding:6px 4px;text-align:left}
#shd-fb table.fb-blocks th{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
#shd-fb table.fb-blocks td.fb-n{font-family:var(--mono);text-align:right}
#shd-fb .fb-tablebox{overflow-x:auto}
#shd-fb .fb-send{margin-top:22px;padding-top:18px;border-top:1px solid var(--line)}
#shd-fb .fb-check{display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.5;cursor:pointer;max-width:62ch}
#shd-fb .fb-check input{margin-top:3px;width:18px;height:18px;accent-color:var(--punch);flex:0 0 auto}
#shd-fb .fb-send-btn{margin-top:14px}
#shd-fb .fb-send-btn:disabled{opacity:.6;cursor:default}
#shd-fb .fb-error{margin-top:10px;font-size:14px;color:var(--head);font-weight:600}
#shd-fb .fb-sent{margin:0;padding:14px 16px;border-left:3px solid var(--punch);background:var(--soft);font-size:15px}
#shd-fb .fb-sent strong{color:var(--head)}
#shd-fb .fb-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
#shd-fb .fb-note{font-size:13px;color:var(--muted);margin-top:8px;min-height:1.2em}
#shd-fb .fb-disclaimer{margin-top:34px;background:var(--soft);border-radius:4px;padding:12px 14px;font-size:13.5px}
#shd-fb .fb-footer{margin-top:30px;border-top:1px solid var(--line);padding-top:12px;font-family:var(--mono);font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
`
