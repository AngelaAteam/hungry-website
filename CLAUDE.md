# stayhungry.ateam.berlin — STAY HUNGRY / Hungry Program

Angebots-Website für Angela Bauers Fitness- und Ernährungscoaching.
Sprache: Deutsch. Quelle der Inhalte: Notion „🔋 Hungry Program — die drei Pakete".
Quelle des Designs: Notion „stay-hungry-brand-guide-notion".

## Wo was steht
- `frontend/src/app/content.ts` — ALLE Texte. Hier ändert Angela Inhalte.
- `frontend/src/app/globals.css` — ALLE Farben und Schriftregeln (Brand Guide 1:1).
- `frontend/src/app/page.tsx` — Aufbau der Startseite.
- `frontend/src/app/icon.svg` — Browser-Icon: Punch-Fläche, „SH" in echter Fraunces ExtraBold (Vektor).
- `frontend/src/app/impressum/`, `frontend/src/app/datenschutz/` — Rechtsseiten.
- `frontend/public/impressum-adresse.svg` — Adresse als Bild (Spam-Schutz).

## Brand-Regeln (aus dem Guide)
1. Ink `#14121A` trägt die Fläche, Punch `#E8558F` ist die einzige laute Farbe — genau EIN Punch-Block pro Seite.
2. Berry `#C9326B` statt Punch, sobald Pink zu Text auf Hell wird (Kontrast 5,1:1 statt 3,0:1).
3. Fraunces sagt (Headlines, Zitate), Schibsted Grotesk erklärt (Fließtext, Buttons, Zahlen).
4. Max. drei Akzentfarben (Sky/Mint/Butter) pro Grafik.
5. Echte Bilder, kein Stock — bis dahin beschriftete Platzhalter.

## Fotos
Noch keine echten Fotos. `FotoPlatzhalter` in `page.tsx` zeigt das gewünschte Motiv als Text.
Zum Austauschen: `<FotoPlatzhalter motiv="..." />` ersetzen durch
`<Image src="/dateiname.jpg" alt="..." fill className="object-cover rounded-[1.75rem]" />`.

## Deployment
Server 64.226.91.175, `/var/www/hungry-website`, Port **3006**, PM2-App `hungry-website`,
Nginx `stayhungry.ateam.berlin`.

```bash
ssh claude@64.226.91.175
cd /var/www/hungry-website && git pull && cd frontend && npm install && npm run build && pm2 restart hungry-website
```

## ⚠️ Nicht verwechseln: hungry.ateam.berlin
Diese Adresse gehört NICHT zu dieser Website. Dort läuft `hungry-api` (Docker, Port 3600),
das Backend der Endo-App aus dem Repo `ateam-berlin/hungry` — Alex' Projekt.
Diese Website läuft auf **stayhungry**.ateam.berlin, Port 3006. Nginx-Configs sind getrennt.
