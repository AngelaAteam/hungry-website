# Online-Fragebogen Website — Roadmap

Projekt in Notion: https://app.notion.com/p/3f15c1c6ddd4813fa27fd3785bd71893
Stand: 06.10.2026

**Regel: Pro Session nur eine Phase.** Danach berichten und auf Angelas OK warten.
**Nichts geht live, bevor Phase 5 (Datenschutz) fertig ist.**

---

## Worum es geht

Kund*innen füllen den Energie- und den Sport-Fragebogen online aus. Die Antworten landen
automatisch in den bestehenden Notion-Datenbanken, verknüpft mit dem CRM. Angela bekommt
eine Hinweis-Mail mit Link — ohne Antworten im Text, weil es Gesundheitsdaten sind.

**Erfolgskriterium:** Die nächste neue Kund*in füllt beide Bögen online aus, beide Einträge
landen vollständig in Notion, sind mit dem CRM-Eintrag verknüpft, Angela muss nichts abtippen.

---

## Entscheidungen (06.10.2026)

| Frage | Entscheidung |
|---|---|
| Hosting der Server-Funktion | **Eigener Server**, als Next.js-API-Route. Kein Netlify/Vercel/Cloudflare |
| Warum | Läuft bereits bewiesen; Server steht in Deutschland → ein Drittland-Anbieter weniger in Phase 5; keine Zusatzkosten |
| Mail-Versand | **SMTP über Google Workspace** (`smtp.gmail.com:587`, App-Passwort). Kein zusätzlicher Auftragsverarbeiter |
| Name im Formular | **Vorname und Nachname** |
| Unbekannte E-Mail | Eintrag **trotzdem speichern, ohne CRM-Verknüpfung**, Hinweis in der Mail. Keine automatische Neuanlage |
| Bestätigungsmail an Kund*in | **Ja** |
| Pflichtfragen | **Keine** — außer Vorname, Nachname, E-Mail und Einwilligung im Start-Schritt |
| Routen | `/fragebogen/energie`, `/fragebogen/sport`, bestehender Stoffwechseltyp zieht auf `/fragebogen/stoffwechsel` |

---

## Technischer Stand

- **Repo:** https://github.com/AngelaAteam/hungry-website (privat)
- **Technik:** Next.js 16, React 19, TypeScript, Tailwind v4
- **Server:** 64.226.91.175, `/var/www/hungry-website`, Port 3006, PM2-App `hungry-website`, Nginx, Let's-Encrypt
- **Deploy:** `bash ~/.claude/skills/seite-aendern/scripts/deploy.sh hungry "Nachricht"`
- **Geheimnisse:** `/var/www/hungry-website/frontend/.env.local`, `chmod 600`, **nie im Repo**
- **Vorbild:** `src/app/api/fragebogen/route.ts` schreibt bereits per Notion-API (Stoffwechseltyp-Bogen)

### Ziel-Datenbanken in Notion

| | Datenbank | Data Source | Felder |
|---|---|---|---|
| Energie | [Fragebogen Energie & Alltag](https://app.notion.com/p/f8155cdd867d402eb469a553a41290d1) | `collection://9600be13-d0a0-4b37-bcfc-9bcb37f62e30` | 42 Fragen |
| Sport | [Fragebogen Sport](https://app.notion.com/p/13534f2390f14350925ef2e70545e3aa) | `collection://ac6b996d-f468-4fac-bb7e-350b51a166d7` | 20 Fragen |
| CRM | [Kund*innen](https://app.notion.com/p/f709c29da40146e190b72332e755f0a9) | `collection://ed55414f-1f47-497d-beb9-d3d3f9510d55` | — |

**Regeln:** Keine neue Datenbank anlegen. Bestehende Einträge nicht verändern. Feldnamen aus
Notion 1:1 als Schlüssel in der JSON-Konfiguration. Auswahloptionen exakt übernehmen.
Fragetext steht in der **Feldbeschreibung**, Antworten in den **Auswahloptionen**.

---

## Phasen

### Phase 0 — Klären vor dem Bau ✅
**Fertig wenn:** Hosting entschieden; beide Fragebogen-DBs haben ein E-Mail-Feld; CRM hat ein
E-Mail-Feld; Inhalt der Benachrichtigungsmail festgelegt.

### Phase 1 — Fragebögen als Daten
**Fertig wenn:** Beide Bögen liegen als JSON vor. Jede Frage mit Text, Typ (select,
multi_select, text, number, checkbox), Pflicht ja/nein und Abschnitt. Schlüssel = Feldname
in Notion. Optionen identisch mit Notion. Fragen änderbar ohne Code anzufassen.

### Phase 2 — Flow (Frontend)
**Fertig wenn:** Start-Schritt mit Vorname, Nachname, E-Mail, Einwilligung; ein Abschnitt pro
Bildschirm mit Fortschritt und Zurück; Zwischenstand bleibt im Browser; mobil zuerst im
Brand-CI; Abschluss-Seite.

### Phase 3 — Annahme der Antworten (Backend)
**Fertig wenn:** Funktion prüft Eingaben, schreibt nach Notion, verschickt Benachrichtigung;
Spam-Schutz aktiv; Fehlermeldung bei Notion-Ausfall; Token und Mail-Zugang nur als
Umgebungsvariablen.

### Phase 4 — Test
**Fertig wenn:** Desktop und Handy, Abbruch und Wiederaufnahme, falsche E-Mail, Notion-Ausfall
getestet — mit Test-Eintrag im CRM (Paketbuchung **„Tester"**), echte Daten unberührt.
Notion-Ansicht zeigt Antworten pro Kund*in auf einen Blick.

### Phase 5 — Datenschutz und Launch ⛔ erst gemeinsam mit Angela
**Fertig wenn:** Ausdrückliche Einwilligung für Gesundheitsdaten; Abschnitt in der
Datenschutzerklärung; AV-Verträge geprüft; Löschkonzept; juristisch gegengelesen. **Danach erst live.**

### Später — Ausbau
Persönliche Einladungslinks, Check-in-Bogen Woche 4, Abschluss-Bogen Woche 12.

---

## Design (Brand Guide)

Paper `#FAF7F5` als Lesefläche · Punch `#E8558F` nur für Buttons, einer pro Bildschirm ·
Berry `#C9326B` für pinken Text · Ink `#14121A` als dunkle Fläche ·
**Fraunces** für Überschriften, **Schibsted Grotesk** für Fragen und Antworten ·
Mobil zuerst, bei 375 px kein horizontales Scrollen.
Schriften kommen über `next/font` vom eigenen Server — **nie** von fonts.googleapis.com,
das widerspricht der Datenschutzerklärung dieser Seite.

---

## Gesundheitsdaten — harte Regeln

- **Keine Antworten in Mails**, nur Name, welcher Bogen und Link zum Notion-Eintrag.
- **Keine Antworten in Logs oder Fehlermeldungen.**
- Zwischenstand im Browser wird nach erfolgreichem Absenden **gelöscht**.
- Notion-Integration bekommt Zugriff **nur** auf die beiden Fragebogen-DBs und das CRM.

---

## Stolpersteine

- Läuft der Vorschau-Server (`hungry-dev`, Port 3012) parallel zu `npm run build`, bricht der
  Build mit irreführenden Fehlern ab. Fix: Vorschau stoppen, `rm -rf .next`, neu bauen.
- `hungry.ateam.berlin` ist **nicht** diese Website, sondern Alex' Endo-App-Backend. Niemals anfassen.
