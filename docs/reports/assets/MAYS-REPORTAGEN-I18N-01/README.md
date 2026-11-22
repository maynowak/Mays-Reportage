# Evidence Index — MAYS-REPORTAGEN-I18N-01

**Zweck:** Arbeitsverzeichnis der DE/EN-Implementierung und visuellen Abnahme.
**Stand:** 22. November 2026
**Übergeordneter Bericht:**
[16-01-MAYS-REPORTAGEN-I18N-01-EXECUTION_LOG.md](../../16-01-MAYS-REPORTAGEN-I18N-01-EXECUTION_LOG.md)
**Nachfolgendes Quality Gate:**
[17-01-MAYS-REPORTAGEN-I18N-02-FINAL-QUALITY-GATE.md](../../17-01-MAYS-REPORTAGEN-I18N-02-FINAL-QUALITY-GATE.md)

## Inhalt

| Datei | Inhalt |
| --- | --- |
| `home-de-1440.png`, `home-en-1440.png` | Startseite Desktop DE/EN |
| `home-de-390.png`, `home-en-390.png` | Startseite Mobile DE/EN |
| `reportage-de-1440.png`, `reportage-en-1440.png` | Titelgeschichte Desktop DE/EN |
| `reportage-de-390.png`, `reportage-en-390.png` | Titelgeschichte Mobile DE/EN |
| `phagenzyklus-de-1440.png`, `phagenzyklus-en-1440.png` | Phagenzyklus DE/EN |
| `faktencheck-de-1440.png`, `faktencheck-en-1440.png` | Faktencheck DE/EN |
| `footer-en-1440.png` | englischer Footer und Sprachumschalter |
| `phage-dialog-en-1440.png` | englischer Glossar-Dialog |
| `mobile-menu-en-390.png` | englisches Mobile-Menü |
| `logs/npm-run-verify.txt` | I18N-01-Verifikation |
| `logs/playwright-chromium-firefox.txt` | Chromium-/Firefox-Lauf |
| `logs/playwright-all-browsers-webkit-unavailable.txt` | historischer WebKit-Blocker (Host ohne `libavif16`) |

## Status

Die Screenshots wurden im I18N-02-Quality-Gate mit dem kompakten Header
aktualisiert (DE/EN-Flags bei 390 px sichtbar). Der historische WebKit-Blocker
aus I18N-01 wurde in I18N-02 mit einer isolierten `/tmp`-Bibliothek behoben;
der vollständige Drei-Browser-Lauf liegt unter
`docs/reports/assets/MAYS-REPORTAGEN-I18N-02/logs/`.

Kein Push, Merge oder Deployment.
