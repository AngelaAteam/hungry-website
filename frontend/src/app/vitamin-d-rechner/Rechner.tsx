// Stay Hungry — Vitamin-D-Rechner (von Angela vorbereitet, hier eingebaut)
//
// Stand: 2. Fassung vom 30.09.2026. Formeln jetzt nach van Groningen (2010)
// fuer den Aufbau und Ekwaru (2014) fuer die Erhaltungsdosis.
//
// Route: /vitamin-d-rechner  ->  page.tsx (Server-Komponente mit Metadaten
// sowie Kopf- und Fusszeile) rendert diese Client-Komponente.
//
// >>> BEIM NAECHSTEN UPDATE WIEDER ANWENDEN <<<
// Geaendert gegenueber Angelas Vorlage, sonst nichts:
//   1. Der <link> auf fonts.googleapis.com ist raus. Sonst ginge bei jedem
//      Aufruf die IP-Adresse der Besucherin an Google — das widerspricht
//      der Datenschutzerklaerung dieser Seite.
//   2. --mono und --sans lesen die Schrift-Variablen aus layout.tsx
//      (dort via next/font lokal geladen).
// Formeln, Faktoren, Texte und Layout sind unveraendert.

"use client";

import { useState } from "react";

// Aufbau: van Groningen 2010 — Faktor 40 je nmol/l entspricht 100 je ng/ml
const F_AUFBAU = 100;
// Erhaltung: Ekwaru 2014 — 2.080 I.E./Tag für 40 ng/ml bei 70 kg -> 0,74 je kg je ng/ml
const F_ERHALT = 0.74;
const nf = new Intl.NumberFormat("de-DE");
const nf1 = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 });

const STUFEN = [
  { max: 10, name: "Schwerer Mangel" },
  { max: 20, name: "Mangel" },
  { max: 30, name: "Leichter Mangel" },
  { max: 40, name: "Ausreichend versorgt" },
  { max: 60, name: "Gut versorgt" },
  { max: 80, name: "Leicht über Ziel" },
  { max: Infinity, name: "Zu hoch" },
];

const TABELLE = [
  { name: "Schwerer Mangel", min: 0, max: 10, ng: "unter 10", nmol: "unter 25" },
  { name: "Mangel", min: 10, max: 20, ng: "10 – 20", nmol: "25 – 50" },
  { name: "Leichter Mangel", min: 20, max: 30, ng: "20 – 30", nmol: "50 – 75" },
  { name: "Ausreichend", min: 30, max: 40, ng: "30 – 40", nmol: "75 – 100" },
  { name: "Gut versorgt", min: 40, max: 60, ng: "40 – 60", nmol: "100 – 150" },
  { name: "Leicht über Ziel", min: 60, max: 80, ng: "60 – 80", nmol: "150 – 200" },
  { name: "Zu hoch", min: 80, max: 9999, ng: "über 80", nmol: "über 200" },
];

function toNum(v: string, fallback: number) {
  const n = parseFloat(v);
  return isFinite(n) && n > 0 ? n : fallback;
}
const round100 = (v: number) => Math.round(v / 100) * 100;
const clamp = (v: number) => Math.min(100, Math.max(0, v));

export default function VitaminDRechner() {
  const [istRaw, setIstRaw] = useState("20");
  const [zielRaw, setZielRaw] = useState("50");
  const [gewichtRaw, setGewichtRaw] = useState("70");
  const [tageRaw, setTageRaw] = useState("56");
  const [inNmol, setInNmol] = useState(false);

  const istNg = toNum(istRaw, 20) / (inNmol ? 2.5 : 1);
  const zielNg = toNum(zielRaw, 50);
  const kg = toNum(gewichtRaw, 70);
  const tage = Math.max(1, Math.round(toNum(tageRaw, 56)));

  const luecke = Math.max(0, zielNg - istNg);
  const gesamt = round100(luecke * kg * F_AUFBAU);
  const proTag = round100(gesamt / tage);
  const erhalt = round100(zielNg * kg * F_ERHALT);

  const stufe = STUFEN.find((s) => istNg < s.max)!;

  function switchUnit(nmol: boolean) {
    if (nmol === inNmol) return;
    const v = parseFloat(istRaw);
    if (isFinite(v)) {
      setIstRaw(String(nmol ? Math.round(v * 2.5 * 10) / 10 : Math.round((v / 2.5) * 10) / 10));
    }
    setInNmol(nmol);
  }

  let warnung: React.ReactNode;
  if (luecke <= 0) {
    warnung = (
      <>
        <strong>Zielwert erreicht.</strong> Mit der Erhaltungsdosis halten und in acht bis zwölf
        Wochen nachmessen.
      </>
    );
  } else if (proTag > 10000) {
    warnung = (
      <>
        <strong>{nf.format(proTag)} I.E. pro Tag sind sehr hoch.</strong> Ab 10.000 I.E. täglich
        steigt das Risiko einer Überdosierung deutlich. Verteile die Aufbaumenge über mehr Tage — bei{" "}
        {Math.ceil(gesamt / 4000)} Tagen bliebe die Tagesdosis unter 4.000 I.E. — oder besprich die
        Dosis vorher ärztlich.
      </>
    );
  } else if (proTag > 4000) {
    warnung = (
      <>
        <strong>Über 4.000 I.E. pro Tag.</strong> In diesem Bereich gehört die Einnahme ärztlich
        begleitet, mit Kontrolle des Spiegels nach der Aufbauphase.
      </>
    );
  } else {
    warnung = (
      <>
        <strong>Dosis im gut untersuchten Bereich.</strong> Nach acht bis zwölf Wochen nachmessen und
        die Erhaltungsdosis anpassen.
      </>
    );
  }

  return (
    <div id="shd-vdr">
      <style>{CSS}</style>

      <div className="vdr-punchbar" />

      <div className="vdr-wrap">
        <p className="vdr-eyebrow">Stay Hungry</p>
        <h1 className="vdr-h1">Vitamin-D-Rechner</h1>
        <p className="vdr-lede">
          Rechnet aus Blutwert, Zielwert und Körpergewicht die Aufbaumenge und die Erhaltungsdosis.
          Nach der Ladedosis-Formel von van&nbsp;Groningen (2010), die Erhaltungsdosis kalibriert an
          der Dosis-Wirkungs-Studie von Ekwaru (2014). Alles läuft im Browser, nichts wird gesendet.
        </p>

        <section className="vdr-sec">
          <h2 className="vdr-h2">Deine Werte</h2>
          <div className="vdr-grid">
            <div className="vdr-field">
              <label htmlFor="vdr-ist">Aktueller Blutwert (25-OH-D)</label>
              <div className="vdr-toggle" role="group" aria-label="Einheit des Blutwerts">
                <button type="button" aria-pressed={!inNmol} onClick={() => switchUnit(false)}>
                  ng/ml
                </button>
                <button type="button" aria-pressed={inNmol} onClick={() => switchUnit(true)}>
                  nmol/l
                </button>
              </div>
              <div className="vdr-inputrow">
                <input
                  id="vdr-ist"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={inNmol ? 375 : 150}
                  step={0.1}
                  value={istRaw}
                  onChange={(e) => setIstRaw(e.target.value)}
                />
                <span className="vdr-unit">{inNmol ? "nmol/l" : "ng/ml"}</span>
              </div>
              <p className="vdr-hint">
                entspricht {inNmol ? `${nf1.format(istNg)} ng/ml` : `${nf1.format(istNg * 2.5)} nmol/l`}
              </p>
            </div>

            <div className="vdr-field">
              <label htmlFor="vdr-gewicht">Körpergewicht</label>
              <div className="vdr-inputrow">
                <input
                  id="vdr-gewicht"
                  type="number"
                  inputMode="numeric"
                  min={20}
                  max={250}
                  step={1}
                  value={gewichtRaw}
                  onChange={(e) => setGewichtRaw(e.target.value)}
                />
                <span className="vdr-unit">kg</span>
              </div>
              <p className="vdr-hint">
                Geht direkt in die Menge ein — Vitamin D wird im Fettgewebe gespeichert.
              </p>
            </div>

            <div className="vdr-field">
              <label htmlFor="vdr-ziel">Zielwert</label>
              <div className="vdr-inputrow">
                <input
                  id="vdr-ziel"
                  type="number"
                  inputMode="numeric"
                  min={20}
                  max={100}
                  step={1}
                  value={zielRaw}
                  onChange={(e) => setZielRaw(e.target.value)}
                />
                <span className="vdr-unit">ng/ml</span>
              </div>
              <p className="vdr-hint">
                {zielNg > 60
                  ? "Über 60 ng/ml. Oberhalb dieses Werts ist kein zusätzlicher Nutzen belegt, und die Formel rechnet dort eher zu knapp."
                  : "Üblicher Korridor: 40 bis 60 ng/ml (100 bis 150 nmol/l)."}
              </p>
            </div>

            <div className="vdr-field">
              <label htmlFor="vdr-tage">Aufbauphase</label>
              <div className="vdr-inputrow">
                <input
                  id="vdr-tage"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={365}
                  step={1}
                  value={tageRaw}
                  onChange={(e) => setTageRaw(e.target.value)}
                />
                <span className="vdr-unit">Tage</span>
              </div>
              <p className="vdr-hint">
                Über wie viele Tage die Aufbaumenge verteilt wird. Je kürzer, desto höher die
                Tagesdosis.
              </p>
            </div>
          </div>

          <div className="vdr-scale" aria-hidden="true">
            <div className="vdr-track">
              <span className="vdr-z1" style={{ width: "30%" }} />
              <span className="vdr-z2" style={{ width: "10%" }} />
              <span className="vdr-z3" style={{ width: "20%" }} />
              <span className="vdr-z4" style={{ width: "40%" }} />
            </div>
            <div className="vdr-marks">
              <div className="vdr-mark vdr-mark-ist" style={{ left: `${clamp(istNg)}%` }}>
                Ist
                <br />
                {nf1.format(istNg)}
              </div>
              <div
                className="vdr-mark vdr-mark-ziel"
                style={{ left: `${clamp(zielNg)}%`, top: "20px" }}
              >
                Ziel {nf1.format(zielNg)}
              </div>
            </div>
            <div className="vdr-axis">
              <span>0</span>
              <span>50</span>
              <span>100 ng/ml</span>
            </div>
          </div>
        </section>

        <section className="vdr-sec">
          <h2 className="vdr-h2">Ergebnis</h2>
          <span className="vdr-status">
            {stufe.name} · {nf1.format(istNg)} ng/ml
          </span>

          <div className="vdr-results">
            <div className="vdr-cell vdr-lead">
              <div className="vdr-cell-label">Aufbaumenge gesamt</div>
              <div className="vdr-num">
                {nf.format(gesamt)}
                <small>I.E.</small>
              </div>
              <div className="vdr-cell-note">
                {luecke > 0
                  ? `Einmalig, um von ${nf1.format(istNg)} auf ${nf1.format(zielNg)} ng/ml zu kommen. Entspricht ${nf.format(Math.round(gesamt / 40))} µg.`
                  : "Der Zielwert ist erreicht. Es braucht keine Aufbauphase."}
              </div>
            </div>
            <div className="vdr-cell">
              <div className="vdr-cell-label">Aufbaudosis pro Tag</div>
              <div className="vdr-num">
                {nf.format(proTag)}
                <small>I.E. / Tag</small>
              </div>
              <div className="vdr-cell-note">
                {luecke > 0
                  ? `${tage} ${tage === 1 ? "Tag lang, danach umstellen." : "Tage lang, danach auf die Erhaltungsdosis umstellen."}`
                  : "Entfällt — direkt mit der Erhaltungsdosis weiter."}
              </div>
            </div>
            <div className="vdr-cell">
              <div className="vdr-cell-label">Erhaltungsdosis</div>
              <div className="vdr-num">
                {nf.format(erhalt)}
                <small>I.E. / Tag</small>
              </div>
              <div className="vdr-cell-note">
                Dauerhaft, um {nf1.format(zielNg)} ng/ml zu halten. Entspricht{" "}
                {nf.format(Math.round(erhalt / 40))} µg pro Tag.
              </div>
            </div>
          </div>

          <div className="vdr-note">{warnung}</div>
        </section>

        <section className="vdr-sec">
          <h2 className="vdr-h2">Einordnung der Blutwerte</h2>
          <div className="vdr-tablewrap">
            <table>
              <thead>
                <tr>
                  <th>Bereich</th>
                  <th>ng/ml</th>
                  <th>nmol/l</th>
                </tr>
              </thead>
              <tbody>
                {TABELLE.map((r) => (
                  <tr
                    key={r.name}
                    className={istNg >= r.min && istNg < r.max ? "vdr-here" : undefined}
                  >
                    <td>{r.name}</td>
                    <td className="vdr-n">{r.ng}</td>
                    <td className="vdr-n">{r.nmol}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="vdr-sec">
          <h2 className="vdr-h2">So wird gerechnet</h2>
          <div className="vdr-prose">
            <p className="vdr-formula">
              Aufbaumenge (I.E.) = (Zielwert − Istwert) × Gewicht in kg × 100
            </p>
            <p className="vdr-formula">
              Erhaltungsdosis (I.E./Tag) = Zielwert × Gewicht in kg × 0,74
            </p>
            <p>
              Der Faktor 100 stammt aus der Ladedosis-Studie von van Groningen (2010, 208
              Teilnehmende). Dort steht er als 40 bei einem Blutwert in nmol/l — in ng/ml gerechnet
              sind das 100, weil 1 ng/ml = 2,5 nmol/l entspricht.
            </p>
            <p>
              Die 0,74 der Erhaltungsdosis kommen aus Ekwaru (2014, 17.614 Personen):
              normalgewichtige Erwachsene brauchten dort rund 2.080 I.E. am Tag, um 40 ng/ml zu
              halten.
            </p>
            <p>
              Beide Faktoren sind Mittelwerte. Wie stark der Spiegel tatsächlich steigt, hängt von
              Körperzusammensetzung, Aufnahme im Darm und Sonnenzeit ab. Ab etwa 60 ng/ml flacht die
              Wirkung zusätzlicher Dosis ab, dort rechnet die Formel eher zu knapp. Bei einem BMI
              über 30 eher das 1,5- bis 2-Fache ansetzen. In allen Fällen gilt: nach acht bis zwölf
              Wochen nachmessen statt weiterrechnen.
            </p>
            <p>Umrechnungen: 1 ng/ml = 2,5 nmol/l. 1 µg Vitamin D = 40 I.E.</p>
            <p>
              <strong>Kofaktor Magnesium:</strong> Die Enzyme, die Vitamin D in die wirksamen Formen
              umbauen, brauchen Magnesium. Bei Magnesiummangel bleibt eine Vitamin-D-Gabe
              entsprechend wirkungsarm.
            </p>
          </div>
        </section>

        <p className="vdr-disclaimer">
          Modellrechnung auf Basis veröffentlichter Formeln, keine medizinische Empfehlung und kein
          Ersatz für ärztliche Beratung. Ernährung und Training begleite ich — alles Medizinische
          gehört in ärztliche Hände. Ab 4.000 I.E. am Tag gehört die Einnahme ärztlich begleitet und
          der Spiegel kontrolliert.
        </p>

        <div className="vdr-footer">
          <span>Stay hungry. Never go hungry.</span>
          <span>Eingaben bleiben im Browser</span>
        </div>
      </div>
    </div>
  );
}

const CSS = `
#shd-vdr{
  --paper:#FFFFFF; --paper-2:#FAF7F5; --ink:#14121A; --ink-soft:#4A4550;
  --berry:#C9326B; --punch:#E8558F; --hairline:#E4D3DA; --tint:#FBF3F6;
  --mono:var(--font-mono),ui-monospace,Menlo,monospace;
  --sans:var(--font-body),system-ui,-apple-system,"Segoe UI",sans-serif;
  background:var(--paper); color:var(--ink); font-family:var(--sans);
  font-size:16px; line-height:1.6; color-scheme:light;
  max-width:880px; margin:0 auto; text-align:left;
}
#shd-vdr *{box-sizing:border-box;}
#shd-vdr .vdr-punchbar{height:10px;background:var(--punch);}
#shd-vdr .vdr-wrap{padding-inline:20px;padding-block:28px 0;}
#shd-vdr .vdr-eyebrow{font-family:var(--mono);font-weight:700;font-size:12px;letter-spacing:.28em;text-transform:uppercase;color:var(--berry);margin:0;}
#shd-vdr .vdr-h1{font-family:var(--sans);font-weight:800;font-size:clamp(28px,5.5vw,42px);line-height:1.1;letter-spacing:-.02em;margin:14px 0 10px;color:var(--ink);text-wrap:balance;}
#shd-vdr .vdr-lede{max-width:62ch;color:var(--ink-soft);margin:0 0 6px;font-size:16px;}
#shd-vdr .vdr-h2{font-family:var(--sans);font-weight:700;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--berry);margin:0 0 18px;}
#shd-vdr .vdr-sec{margin-top:36px;}
#shd-vdr .vdr-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 22px;}
@media (max-width:560px){#shd-vdr .vdr-grid{grid-template-columns:1fr;}}
#shd-vdr .vdr-field{display:flex;flex-direction:column;gap:7px;}
#shd-vdr .vdr-field label{font-weight:700;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink);margin:0;}
#shd-vdr .vdr-hint{font-size:13px;color:var(--ink-soft);line-height:1.45;margin:0;}
#shd-vdr .vdr-inputrow{display:flex;align-items:stretch;}
#shd-vdr input[type=number]{flex:1 1 auto;min-width:0;font-family:var(--mono);font-size:18px;font-weight:700;color:var(--ink);background:var(--paper-2);border:1px solid var(--hairline);border-radius:2px 0 0 2px;padding:11px 12px;margin:0;height:auto;box-shadow:none;}
#shd-vdr input[type=number]:focus-visible{outline:2px solid var(--punch);outline-offset:-1px;}
#shd-vdr .vdr-unit{display:flex;align-items:center;padding:0 12px;font-family:var(--mono);font-size:13px;background:var(--tint);border:1px solid var(--hairline);border-left:0;border-radius:0 2px 2px 0;color:var(--ink-soft);white-space:nowrap;}
#shd-vdr .vdr-toggle{display:inline-flex;border:1px solid var(--hairline);border-radius:2px;overflow:hidden;align-self:flex-start;}
#shd-vdr .vdr-toggle button{font-family:var(--mono);font-size:12px;letter-spacing:.06em;padding:7px 14px;border:0;background:var(--paper-2);color:var(--ink-soft);cursor:pointer;margin:0;text-transform:none;line-height:1.4;box-shadow:none;}
#shd-vdr .vdr-toggle button[aria-pressed=true]{background:var(--punch);color:#FFF;}
#shd-vdr .vdr-toggle button:focus-visible{outline:2px solid var(--berry);outline-offset:-2px;}
#shd-vdr .vdr-scale{margin-top:22px;}
#shd-vdr .vdr-track{position:relative;height:16px;border:1px solid var(--hairline);border-radius:2px;display:flex;overflow:hidden;}
#shd-vdr .vdr-track span{display:block;height:100%;}
#shd-vdr .vdr-z1{background:var(--tint);}
#shd-vdr .vdr-z2{background:#F0D4E0;}
#shd-vdr .vdr-z3{background:#E3AAC5;}
#shd-vdr .vdr-z4{background:#F0D4E0;}
#shd-vdr .vdr-marks{position:relative;height:44px;margin-top:4px;}
#shd-vdr .vdr-mark{position:absolute;top:0;transform:translateX(-50%);text-align:center;font-family:var(--mono);font-size:11px;line-height:1.3;color:var(--ink-soft);white-space:nowrap;}
#shd-vdr .vdr-mark::before{content:"";display:block;width:2px;height:9px;margin:0 auto 3px;background:currentColor;}
#shd-vdr .vdr-mark-ist{color:var(--ink);font-weight:700;}
#shd-vdr .vdr-mark-ziel{color:var(--berry);font-weight:700;}
#shd-vdr .vdr-axis{display:flex;justify-content:space-between;font-family:var(--mono);font-size:11px;color:var(--ink-soft);margin-top:2px;}
#shd-vdr .vdr-status{display:inline-block;font-family:var(--mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;padding:5px 11px;border:1px solid var(--berry);border-radius:2px;color:var(--berry);margin-bottom:18px;}
#shd-vdr .vdr-results{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid var(--hairline);border-radius:2px;overflow:hidden;}
@media (max-width:660px){#shd-vdr .vdr-results{grid-template-columns:1fr;}}
#shd-vdr .vdr-cell{padding:20px 18px;background:var(--paper-2);border-right:1px solid var(--hairline);}
#shd-vdr .vdr-cell:last-child{border-right:0;}
@media (max-width:660px){#shd-vdr .vdr-cell{border-right:0;border-bottom:1px solid var(--hairline);}#shd-vdr .vdr-cell:last-child{border-bottom:0;}}
#shd-vdr .vdr-cell.vdr-lead{background:var(--tint);}
#shd-vdr .vdr-cell-label{font-weight:700;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--berry);margin-bottom:8px;}
#shd-vdr .vdr-num{font-family:var(--mono);font-weight:700;font-size:clamp(26px,5vw,34px);line-height:1.05;font-variant-numeric:tabular-nums;letter-spacing:-.02em;color:var(--ink);}
#shd-vdr .vdr-num small{display:block;font-size:13px;font-weight:400;letter-spacing:.08em;color:var(--ink-soft);margin-top:6px;}
#shd-vdr .vdr-cell-note{font-size:13px;color:var(--ink-soft);margin-top:10px;line-height:1.5;}
#shd-vdr .vdr-note{border-left:3px solid var(--punch);background:var(--tint);padding:14px 16px;margin-top:18px;font-size:14.5px;color:var(--ink);}
#shd-vdr .vdr-note strong{color:var(--berry);}
#shd-vdr table{width:100%;border-collapse:collapse;font-size:14.5px;margin:0;}
#shd-vdr th,#shd-vdr td{text-align:left;padding:9px 10px 9px 0;border-bottom:1px solid var(--hairline);background:none;}
#shd-vdr th{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--berry);font-weight:700;}
#shd-vdr td.vdr-n{font-family:var(--mono);font-variant-numeric:tabular-nums;white-space:nowrap;}
#shd-vdr tr.vdr-here td{background:var(--tint);font-weight:700;}
#shd-vdr .vdr-tablewrap{overflow-x:auto;}
#shd-vdr .vdr-prose{max-width:65ch;}
#shd-vdr .vdr-prose p{margin:0 0 12px;font-size:15.5px;}
#shd-vdr .vdr-formula{font-family:var(--mono);font-size:14px;background:var(--paper-2);border:1px solid var(--hairline);border-radius:2px;padding:14px 16px;margin:0 0 14px;overflow-x:auto;white-space:nowrap;}
#shd-vdr .vdr-disclaimer{margin-top:40px;padding-top:20px;border-top:1px solid var(--hairline);font-size:13.5px;color:var(--ink-soft);max-width:65ch;}
#shd-vdr .vdr-footer{margin-top:32px;padding:18px 0 32px;border-top:1px solid var(--hairline);font-family:var(--mono);font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--ink-soft);display:flex;flex-wrap:wrap;gap:10px 20px;justify-content:space-between;}
@media (prefers-reduced-motion:reduce){#shd-vdr *{transition:none!important;animation:none!important;}}
`;
