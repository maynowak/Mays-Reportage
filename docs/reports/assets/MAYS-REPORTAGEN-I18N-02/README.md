# Evidence Index — MAYS-REPORTAGEN-I18N-02

**Zweck:** Arbeitsverzeichnis des abschließenden DE/EN-Quality-Gates.
**Stand:** 22. November 2026
**Übergeordneter Bericht:**
[17-01-MAYS-REPORTAGEN-I18N-02-FINAL-QUALITY-GATE.md](../../17-01-MAYS-REPORTAGEN-I18N-02-FINAL-QUALITY-GATE.md)

## Inhalt

| Datei | Inhalt |
| --- | --- |
| `seo-audit.txt` | Prüfung aller 14 URLs: Canonical, hreflang, `html lang`, OG, Twitter, JSON-LD, Sitemap, Rewrites, Google-Dateien |
| `logs/npm-run-verify.txt` | ESLint, TypeScript, 53 Unit-Tests, Build mit 14 statischen Routen |
| `logs/playwright-chromium-firefox.txt` | 186 passed / 4 skipped |
| `logs/playwright-all-browsers-webkit-isolated.txt` | 277 passed / 8 skipped für Chromium, Firefox und WebKit |

## Ergebnis

- Alle 14 veröffentlichten URLs bestehen die SEO-/Open-Graph-Prüfung.
- Alle drei Browser bestehen; WebKit lief mit einer isoliert nach
  `/tmp/mays-libavif/` entpackten `libavif16`-Bibliothek.
- Keine unveröffentlichten Übersetzungen werden indexiert.
- Kein Push, Merge oder Deployment.

## Einordnung

Die WebKit-Ausführung benötigt auf diesem Host weiterhin die isolierte
Bibliothek oder einen Host mit `npx playwright install-deps`. Die CI installiert
die Browser-Abhängigkeiten regulär. Die englischen Rechtstexte sind eine
sinngemäße Übersetzung; die deutsche Fassung bleibt maßgeblich.
