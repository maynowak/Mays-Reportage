# MAYS-REPORTAGEN-I18N-02 — Final Quality Gate

**Status:** **READY WITH DOCUMENTED EXCEPTIONS**
**Audit-Zeitpunkt:** 22. November 2026
**Git-Baseline:** `4a1fed08e09e46111fcecd8a3ee0038e6c45595c`
**Code-HEAD:** `0c89f27` (nach den Quality-Gate-Fixes)
**Test-/Evidenz-Commit:** `035c7d5`
**Kein Push, Merge oder Deployment.**

---

## 1. Git-Baseline

- Start: `main`, HEAD `4a1fed0`, Worktree clean, 5 Commits vor `origin/main`
  (letzter Remote-Stand `8dc8e13`).
- Gelesen: `AGENTS.md`, `AI_AUDITLOG.md`, `AI_AUDITINDEX.md`,
  I18N-01-Bericht, Architektur-/Storytelling-Doku, Quellen-Audit.
- CI geprüft: `.github/workflows/ci.yml` installiert Chromium, Firefox und
  WebKit inklusive Dependencies und führt `npx playwright test` aus.
- Kein Branch-Push zur Ausführung von GitHub Actions.
- Keine Änderungen außerhalb des Repositories; keine Systempakete installiert.

## 2. Wissenschaftliches Übersetzungsreview

Vollständiger Bericht:
[17-02-MAYS-REPORTAGEN-I18N-02-SCIENTIFIC-TRANSLATION-REVIEW.md](17-02-MAYS-REPORTAGEN-I18N-02-SCIENTIFIC-TRANSLATION-REVIEW.md)

Ergebnis **PASS**:

- 7/7 Kapitel, identische IDs, Typen und Quellenreferenzen.
- 14/14 Quellen, identische IDs und URLs; eine zentrale Liste.
- 77,2 % / 61,3 % bleiben 77.2 % / 61.3 % mit Nenner „documented infections“.
- 15 unerwünschte Ereignisse, davon 7 nicht-schwere vermutete
  Arzneimittelreaktionen, bleiben erhalten.
- Retrospektiv, unkontrolliert, keine randomisierte Kontrollgruppe, häufige
  Antibiotika-Kombination, keine Heilungswahrscheinlichkeit: erhalten.
- Keine neuen Studien, Zahlen, Heilversprechen oder Kausalaussagen.

Korrigiert wurden nur belegbare Stellen:

1. S11/S14: Originaltitel bleiben unverändert, englische Beschreibung separat.
2. Teichwasser-Zitat: deutsches Original plus ausdrücklich markierte englische
   Übersetzung.
3. Story-Pullquote: „translated from German“.
4. Faktencheck: „the EMA is consulting“ → „the EMA consulted“ (dokumentierter
   Konsultationszeitraum 2025/26).

## 3. Rechtstextprüfung

Vollständiger Bericht:
[17-03-MAYS-REPORTAGEN-I18N-02-LEGAL-AND-SEO-REVIEW.md](17-03-MAYS-REPORTAGEN-I18N-02-LEGAL-AND-SEO-REVIEW.md)

Ergebnis **PASS mit dokumentierter juristischer Einschränkung**:

- `/impressum` ↔ `/en/imprint`, `/datenschutz` ↔ `/en/privacy`,
  `/bildnachweis` ↔ `/en/image-credits` vollständig.
- Betreiberangaben, Anschrift, E-Mail und verantwortliche Person unverändert.
- § 5 DDG, § 18 Abs. 1/2 MStV, DSGVO und Vercel-Hinweise erhalten.
- Englische Fassung nennt die deutsche Fassung als maßgebliche Originalfassung.
- Keine erfundenen Register-, Steuer- oder Aufsichtsangaben.
- Keine juristische Freigabe behauptet.

Offen: juristische Prüfung der englischen Übersetzung, Vercel-DPA/Tarif,
Bildrechte. Diese Punkte sind keine Übersetzungsfehler, sondern
Freigabeentscheidungen.

## 4. SEO- und Open-Graph-Prüfung

Vollständiger Audit:
`docs/reports/assets/MAYS-REPORTAGEN-I18N-02/seo-audit.txt`

Ergebnis **PASS für alle 14 URLs**:

- 14 eindeutige Canonicals, keine doppelten Einträge.
- Gegenseitige hreflang-Verweise `de`/`en`; `x-default` nur Startseiten auf `/`.
- `html lang="de"` / `"en"`, `og:locale` `de_DE`/`en_US`,
  `og:locale:alternate`.
- Open Graph, Twitter Cards, Titel und Description pro Sprache.
- JSON-LD mit `inLanguage` und kanonischer `url` auf allen 14 Seiten.
- Sitemap mit 14 eindeutigen URLs und hreflang.
- Beide Google-Verifizierungsdateien unverändert erreichbar.
- Keine statischen Dateien für unveröffentlichte Übersetzungen; 404 `noindex`.
- Deutsche URLs unverändert.

Behobene Lücke: About-/Rechtsseiten hatten noch kein JSON-LD. Ergänzt wurde
`WebPage` mit `inLanguage` und `isPartOf` (Commit `fd8ccbc`).

## 5. WebKit-Status

Vollständiger Bericht:
[17-04-MAYS-REPORTAGEN-I18N-02-WEBKIT-AND-REGRESSION.md](17-04-MAYS-REPORTAGEN-I18N-02-WEBKIT-AND-REGRESSION.md)

**WebKit: VERIFIED.** Der frühere `libavif16`-Blocker wurde ohne sudo und ohne
Repository-Änderung mit einer isolierten `/tmp`-Bibliothek behoben:

```bash
apt-get download libavif16 libgav1-1 libyuv0
dpkg-deb -x ... /tmp/mays-libavif/root
export LD_LIBRARY_PATH=/tmp/mays-libavif/root/usr/lib/x86_64-linux-gnu:$LD_LIBRARY_PATH
```

WebKit startete danach und bestand die vollständige Suite. Die CI installiert
die Abhängigkeiten regulär; die lokale Isolation ist nur für diesen Host nötig.
Keine Systempakete wurden installiert.

## 6. Testergebnisse

Getesteter Stand: Arbeitsbaum auf `0c89f27` mit den unter `035c7d5`
committeten Test-/Evidenzdateien.

| Prüfung | Ergebnis |
| --- | --- |
| `npm run verify` | **PASS** — ESLint, TypeScript, **53/53 Unit-Tests**, Build mit 14 Routen |
| `npx playwright test --project=chromium --project=firefox` | **186 passed / 4 skipped**, Exit 0 |
| `npm run e2e` (Chromium, Firefox, WebKit) | **277 passed / 8 skipped**, Exit 0 |
| axe WCAG 2.1 A/AA | 0 serious/critical |
| DE/EN-Umschaltung | PASS, inkl. Deep-Link-Erhalt |
| Direkte Sprach-URLs | PASS, 7/7 englische Routen |
| 7 Story-Kapitel, Faktencheck, 14 Quellen | PASS |
| Mobile Navigation | PASS |
| Responsive 320–1440 px | PASS, kein horizontaler Überlauf |
| Reduced Motion | PASS |
| Statische Metadaten ohne JavaScript | PASS, 14/14 |
| Sitemap / hreflang / Canonical | PASS |
| Google-Verifizierungsdateien | PASS, beide HTTP 200 |
| Keine unveröffentlichten Inhalte | PASS |

Skips: Screenshot-Tests nur Chromium (je 3), Clipboard nur Chromium (je 1).
Es gibt keine fehlgeschlagenen Tests.

## 7. Visuelle Qualität und Sprachumschalter

- Startseite, Reportage, Phagenzyklus, Faktencheck, Footer, Glossar-Dialog und
  Mobile-Menü in DE/EN geprüft.
- Englische Überschriften und Buttons ohne Überlauf; Infografiken unverändert.
- Cinematic Hero und Living Science Background erhalten.
- Sprachumschalter: 🇩🇪 DE | 🇬🇧 EN bei 361–520 px und Desktop sichtbar;
  unter 361 px bleiben DE/EN sichtbar, Flags werden aus Platzgründen
  ausgeblendet. Menü in 320/350/360/361/390/430/520 px klickbar.
- Header-Korrektur: Commit `0c89f27`; keine Änderung der Designsprache.

Screenshots:
`docs/reports/assets/MAYS-REPORTAGEN-I18N-01/`
(inkl. `footer-en-1440.png`, `phage-dialog-en-1440.png`,
`mobile-menu-en-390.png`)

## 8. Änderungen und Commit-Hashes

| Commit | Inhalt |
| --- | --- |
| `fd8ccbc` | `fix(seo)`: `WebPage`-JSON-LD für About/Recht auf allen 14 Seiten |
| `52dcf23` | `fix(i18n)`: Originaltitel S11/S14, Zitatkennzeichnung, EMA-Zeitform |
| `0c89f27` | `fix(i18n)`: DE/EN-Flags auf Mobile sichtbar, kompakter Header |
| `035c7d5` | `test(i18n)`: visuelle Evidenz, Footer-/Dialog-/Mobile-Menü-Screenshots |
| `5d5d145` | `docs(i18n)`: Abschlussberichte, Evidence-Indizes, Logs, Auditindex |
| dieser Nachtrag | Commit-Hash-Finalisierung |

Keine Architekturänderung, keine neue Reportage, kein neues Framework.
Kein Push, Merge oder Deployment.

## 9. Offene Risiken

1. **Recht:** Englische Rechtstexte sind sinngemäß übersetzt, nicht juristisch
   freigegeben. Die deutsche Fassung bleibt maßgeblich.
2. **Deployment:** Produktion ist unverändert; `/en` ist erst nach einem
   freigegebenen Deployment live.
3. **WebKit-Umgebung:** Lokal ist die isolierte `libavif16`-Bibliothek nötig;
   CI/Host mit `playwright install-deps` löst das regulär.
4. **Search Console:** Englische URLs/Properties sind nicht verifiziert.
5. **Bildrechte:** Unverändert offen; keine neuen Bilder.
6. **Externe Quellen:** Stand 14.11.2026; URLs können sich ändern.
7. **Mobile-Schmalspur:** Unter 361 px werden nur DE/EN, nicht die Flaggen
   gezeigt. Dokumentierte Responsive-Ausnahme.

## 10. Release-Gate-Entscheidung

# **READY WITH DOCUMENTED EXCEPTIONS**

Die technische, wissenschaftliche, SEO- und Browser-Prüfung ist bestanden.
Ein kontrollierter Release ist möglich, sobald:

1. die englischen Rechtstexte juristisch/redaktionell freigegeben sind,
2. Push/Merge/Deployment ausdrücklich freigegeben ist,
3. nach dem Deployment `/en`, Canonicals, hreflang, Sitemap und
   Social-Previews produktiv geprüft werden.

Bis dahin gilt: **kein Push, kein Merge, kein Deployment.**

## 11. Arbeitsverzeichnisse / Evidenz

- [I18N-01 Evidence Index](assets/MAYS-REPORTAGEN-I18N-01/README.md)
- [I18N-02 Evidence Index](assets/MAYS-REPORTAGEN-I18N-02/README.md)
- [Scientific Review](17-02-MAYS-REPORTAGEN-I18N-02-SCIENTIFIC-TRANSLATION-REVIEW.md)
- [Legal & SEO Review](17-03-MAYS-REPORTAGEN-I18N-02-LEGAL-AND-SEO-REVIEW.md)
- [WebKit & Regression](17-04-MAYS-REPORTAGEN-I18N-02-WEBKIT-AND-REGRESSION.md)
- `assets/MAYS-REPORTAGEN-I18N-02/logs/` — Verify, Chromium/Firefox, alle drei Browser
- `assets/MAYS-REPORTAGEN-I18N-02/seo-audit.txt` — 14-URL-Audit

## 12. Resume-Punkt

Alle Quality-Gate-Prüfungen sind abgeschlossen. Der Arbeitsbaum ist nach diesem
Doku-Commit clean. Wiederaufnahme bei juristischer Freigabe oder
Deployment-Freigabe.
