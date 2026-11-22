# I18N-02 — WebKit and Full Regression

**Status:** PASS
**Datum:** 22. November 2026
**Code-HEAD der Läufe:** `0c89f27`
**Gegenstand:** WebKit-Umgebung, vollständige Regression, Accessibility,
Responsive und Reduced Motion.

---

## 1. WebKit-Blocker und Lösung

Der bisherige Host scheiterte beim WebKit-Start mit:

```text
Host system is missing dependencies to run browsers.
sudo apt-get install libavif16
```

Eine Installation mit sudo war nicht verfügbar. Daher wurde eine isolierte
Testumgebung ohne Systemänderung verwendet:

```bash
mkdir -p /tmp/mays-libavif && cd /tmp/mays-libavif
apt-get download libavif16 libgav1-1 libyuv0
for f in *.deb; do dpkg-deb -x "$f" root; done
export LD_LIBRARY_PATH=/tmp/mays-libavif/root/usr/lib/x86_64-linux-gnu:$LD_LIBRARY_PATH
```

Danach startete WebKit erfolgreich. Es wurden keine Dateien im Repository und
keine Systempakete verändert. Die CI installiert die Abhängigkeiten regulär über
`npx playwright install --with-deps chromium firefox webkit`.

## 2. Ausgeführte Befehle

| Befehl | Ergebnis | Exit |
| --- | --- | --- |
| `npm run verify` | ESLint, TypeScript, **53/53 Unit-Tests**, Build mit 14 Routen | 0 |
| `npx playwright test --project=chromium --project=firefox` | **186 passed / 4 skipped** | 0 |
| `npm run e2e` (Chromium, Firefox, WebKit) | **277 passed / 8 skipped** | 0 |

Die 8 Skips sind bewusst:
- Screenshot-Tests laufen nur in Chromium (Firefox/WebKit: je 3 Skips).
- Clipboard-Test läuft nur in Chromium (Firefox/WebKit: je 1 Skip).

Es gibt keine fehlgeschlagenen Tests.

## 3. Zusätzliche Prüfungen

- **DE/EN-Umschaltung:** Hin- und Rückwechsel mit Erhalt des Kapitelankers.
- **Direkte Sprach-URLs:** alle 7 englischen Routen liefern englisches HTML.
- **Deep Links:** `#forschung`, `#faktencheck`, `#quellen` funktionieren.
- **Sieben Story-Kapitel:** alle vorhanden; Kapitel-Navigation 8 Links.
- **Faktencheck:** 6 Antworten, öffnen/schließen.
- **Quellen:** 14 Einträge in beiden Sprachen.
- **Mobile Navigation:** Menü öffnet/schließt, Links funktionieren.
- **Responsive:** 320/390/768/1024/1440 px ohne horizontalen Überlauf.
- **Reduced Motion:** Inhalte sichtbar, Animationen statisch.
- **Accessibility:** axe WCAG 2.1 A/AA, 0 serious/critical in allen geprüften
  DE/EN-Seiten.

## 4. Header-Korrektur im Quality Gate

Der Sprachumschalter zeigte auf 390 px keine Flags, weil der Header zuvor
kompakt geschaltet wurde. Die Abstände und Logo-Größe wurden so angepasst, dass
🇩🇪 DE | 🇬🇧 EN bei 361–520 px sichtbar bleibt. Unter 361 px bleiben die
Sprachcodes DE/EN sichtbar, die Flaggen werden ausgeblendet, um Überlauf und
einen nicht klickbaren Menü-Button zu vermeiden.

Geprüft: 320, 350, 360, 361, 390, 430, 520 px; Menü in allen Breiten klickbar,
kein horizontaler Überlauf. Commit `0c89f27`.

## 5. Bewertung

**PASS.** Chromium, Firefox und WebKit sind vollständig grün. Die WebKit-Ausführung
benötigt auf diesem Host weiterhin die isolierte Bibliothek oder einen Host mit
installierten Playwright-Dependencies.

Kein Push, Merge oder Deployment.
