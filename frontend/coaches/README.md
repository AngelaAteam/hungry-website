# Coaches

Eine Datei pro Coach: `coaches/<slug>.json`. Ein neuer Coach heißt: Datei kopieren, Werte ändern, Logo ablegen. Am Code ändert sich nichts.

| Feld | Bedeutung | Beispiel |
|---|---|---|
| `slug` | Kurzname in der Adresse `/c/<slug>/…`. Nur Kleinbuchstaben, Ziffern, Bindestriche. Muss gleich dem Dateinamen sein. | `"lea-mueller"` |
| `name` | So heißt der Coach im Bogen und im Report | `"Lea Müller Coaching"` |
| `logo` | Datei unter `public/`, Pfad mit `/` am Anfang | `"/coaches/lea-mueller/logo.svg"` |
| `schrift.ueberschrift`, `schrift.text` | Namen aus Google Fonts, genau wie dort geschrieben | `"DM Serif Display"`, `"Inter"` |
| `akzentfarbe` | Hex-Wert für Knöpfe und Hervorhebungen | `"#2F6F62"` |
| `boegen` | Gebuchte Fragebögen: `energie`, `sport` | `["energie"]` |
| `paket` | Steht im Metadaten-Log | `"Pilot"` |
| `ablage.adapter` | Wohin der Report geht. Heute nur `test` (lokaler Ordner). | `"test"` |
| `einwilligungstext` | Einwilligung im Namen des Coaches | — |

## Neuen Coach einrichten

1. `coaches/pilot.json` kopieren, umbenennen in `<slug>.json`, Werte ändern.
2. Logo nach `public/coaches/<slug>/` legen.
3. Schriften einmalig herunterladen (danach lädt die Seite sie vom eigenen Server, nicht von Google):
   ```bash
   npm run coach:schriften -- <slug>
   ```
4. Prüfen (siehe unten), dann ist der Bogen erreichbar unter `/c/<slug>/energie`.

## Prüfen

```bash
npm run schritt -- 1 lea-mueller
```

Zeigt die geprüfte Konfiguration oder sagt genau, welches Feld nicht stimmt. Ohne Namen werden alle Coaches geprüft.

```bash
npm run schritt -- 2 <slug> energie
```

Zeigt, was die Seite `/c/<slug>/energie` anzeigen wird: Branding, Einwilligung, Folgebogen.

Warnungen (⚠) blockieren nicht, sollten aber vor echten Kund*innen weg sein: zu helle Akzentfarbe, Platzhalter im Einwilligungstext.
