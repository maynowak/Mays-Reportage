# MAYS-REPORTAGEN-I18N-01 — Deutsch/Englisch — Execution Log

**Status:** **LOCAL VERIFIED** (WebKit auf diesem Host nicht lauffähig; dokumentiert)
**Audit-Zeitpunkt:** 22. November 2026, 13:30 CET
**Git-Baseline:** `5a0a909` (`main`, 1 lokaler Doku-Commit vor `origin/main`; bekannter
Remote-Stand `8dc8e13`).
**Scope:** Vollständige Zweisprachigkeit DE/EN, keine neuen Reportagen, kein Push,
Merge oder Deployment.
**Klassifikation:** GREEN lokal, WebKit-YELLOW (Host-Dependency).

---

## 1. Baseline und Governance

- Arbeitsbaum zu Beginn clean; HEAD `5a0a90909b9879e4dbc51fdf6885e32b741ca63e`.
- Gelesen: `AGENTS.md`, `AI_AUDITLOG.md`, `AI_AUDITINDEX.md`,
  `docs/REPORTAGEN-ARCHITEKTUR.md`, `docs/STORYTELLING-ENGINE.md`,
  `docs/WISSENSCHAFTLICHER-QUELLEN-AUDIT.md`, `docs/RELEASE-GATE.md`,
  `docs/RELEASE-CHECKLIST.md`.
- Keine Änderungen an anderen Projekten unter `/home/dci-student/projects/`.
- Keine neuen Reportagen, keine neuen Cloud-Dienste, kein i18n-Framework.
- Bestehende deutsche URLs, Inhalte, Quellen, Rechtstexte und Betreiberangaben
  bleiben erhalten.

## 2. Architekturänderungen

- `src/i18n/types.ts`, `routes.ts`: Locale-Typ, explizite Routentabelle, kein
  automatischer Slug- oder Browser-Sprach-Redirect.
- `src/i18n/messages/{types,de,en}.ts`: typisierte UI-, Story-, SEO- und
  Rechtstexte.
- `src/i18n/LocaleProvider.tsx` + `locale-context.ts`: Locale ausschließlich aus
  `pathname`; setzt `html lang`/`xml:lang`.
- `src/i18n/LanguageSwitch.tsx`: Header-Umschalter, echte Links, `hreflang`,
  `aria-current`, Flags dekorativ (`aria-hidden`), Tastatur/Screenreader-tauglich.
- `src/i18n/alternate.ts`: explizite Gegenstück-URL, erhält `#hash`; fehlende
  Übersetzung fällt aufs Archiv zurück.
- `src/i18n/RichText.tsx`: Rechtstexte mit internen/externen Links.
- `src/content/types.ts`: `ReportageEntry` mit sprachunabhängigen Daten
  (`priority`, `accent`, Hero-Medien, `sources`) und
  `translations: Record<Locale, published|draft|missing>`.
- `src/content/reportagen.ts`: eine Registry, locale-spezifische Auflösung
  (`listPublishedReportagen(locale)`, `getReportage(locale, slug)`,
  `getFeaturedReportage(locale)`, `getTranslationStatus`). Keine doppelten
  Reportagen.
- `src/content/stories/bakteriophagen.story.en.ts`: englische Story mit
  identischen Kapitel- und Item-IDs.
- Story-Engine-Komponenten enthalten keine sichtbaren deutschen Texte mehr;
  Labels kommen aus dem i18n-Context.
- `src/content/static-meta.ts`: 14 statische Seiten (7 DE + 7 EN) mit eigener
  Canonical-URL, `og:locale`, hreflang, JSON-LD `inLanguage`.
- `scripts/generate-static-pages.mjs`: schreibt `<html lang>`, hreflang,
  `og:locale:alternate`, robots und JSON-LD pro Sprache.
- `scripts/generate-sitemap.mjs`: nutzt dieselbe Quelle, 14 URLs, gegenseitige
  hreflang-Verweise, `EXCLUDE_LEGAL` weiterhin unterstützt.
- `vercel.json`: explizite Rewrites für alle englischen Routen plus
  `/en/(.*)`-Fallback; Google-Verifizierungsdateien bleiben ausgenommen.
- `src/styles/layout.css`, `story.css`, `pages.css`: Sprachumschalter,
  responsive Header-Anpassung, englische Anführungszeichen, Übersetzungshinweis.

## 3. Übersetzungsumfang

Vollständig übersetzt bzw. lokalisiert:

- Navigation, Header, Mobile-Menü, Footer, Logo-Claim, Skip-Link.
- Startseite, Magazinpositionierung, Trust-Bereiche, Erklärkarten, Archivteaser,
  geplante Themen, Abschluss-CTA.
- Archiv, Über uns, 404, Breadcrumbs, Metadaten, Share-Bar.
- Titelgeschichte: Hero, Unterzeile, Fakten, alle sieben Story-Kapitel
  (Bedrohung, Phagenzyklus, Teichwasser-Prozess, Zeitleiste, Evidenz,
  Einrichtungen, Faktencheck), Quellen-Intro, medizinischer Hinweis,
  Teilen-Funktionen, Dialoge, Stepper, Filter und Statusmeldungen.
- Alt-Texte, Bildunterschriften, ARIA-Labels und Fehlermeldungen.
- Impressum, Datenschutz, Bildnachweis inklusive aller vorhandenen
  Betreiberangaben und Vercel-Hinweise. Deutsche Gesetzesbezeichnungen
  (§ 5 DDG, § 18 MStV, DSGVO) bleiben erhalten. Englische Fassung trägt den
  Hinweis, dass die deutsche Fassung die maßgebliche Originalfassung ist.
- Marke: „MAYS-REPORTAGEN“, deutscher Claim „Geschichten, die bewegen. Wissen,
  das bleibt.“, englischer Claim „Stories that move. Knowledge that lasts.“
- Titelgeschichte EN: „BACTERIA CAN BE FOUGHT.“, Unterzeile „When antibiotics
  reach their limits, a new story begins.“

**Wissenschaftliche Integrität:** Alle 14 Quellen und IDs S1–S14 bleiben zentral
und identisch; `Source.labelEn` übersetzt nur die Beschreibung, Originaltitel
bleiben. 77,2 % / 61,3 % werden im Englischen als 77.2 % / 61.3 % mit demselben
Nenner „documented infections“ und denselben Einschränkungen wiedergegeben.
Retrospektivität, fehlende Randomisierung, Antibiotika-Kombination, 15
unerwünschte Ereignisse, Forschungs-/Einzelfallstatus und fehlende
Heilungswahrscheinlichkeit bleiben ausdrücklich erhalten. Keine neuen Zahlen,
keine Heilversprechen.

## 4. Sprachrouting

| Deutsch | Englisch |
| --- | --- |
| `/` | `/en` |
| `/reportagen` | `/en/reportages` |
| `/reportagen/bakteriophagen` | `/en/reportages/bacteriophages` |
| `/ueber-uns` | `/en/about` |
| `/impressum` | `/en/imprint` |
| `/datenschutz` | `/en/privacy` |
| `/bildnachweis` | `/en/image-credits` |

- Sprache wird eindeutig aus der URL abgeleitet; kein Browser-Redirect, keine
  Cookies, keine Persistenz.
- Der Umschalter navigiert auf die explizite Gegenstück-URL und übernimmt den
  Kapitelanker, z. B. `/reportagen/bakteriophagen#forschung` →
  `/en/reportages/bacteriophages#forschung`.
- Unbekannte englische Pfade rendern die englische 404-Seite mit `noindex`.

## 5. SEO-Anpassungen

- Eigene Titel, Descriptions und Canonical-URLs pro Sprache.
- `<html lang="de|en">` und `xml:lang` bereits im statischen HTML.
- `og:locale` (`de_DE`/`en_US`), `og:locale:alternate`, sprachabhängige
  OG-/Twitter-Daten und JSON-LD `inLanguage`.
- Gegenseitige hreflang-Verweise `de`/`en`; `x-default` nur für die
  Startseiten und zeigt auf `/`.
- Englische Canonicals zeigen nie auf die deutsche Seite.
- Sitemap: 14 URLs (7 DE + 7 EN) mit hreflang; `EXCLUDE_LEGAL=true` ergibt 10.
- Beide Google-Verifizierungsdateien bleiben unverändert erreichbar.
- Keine SSR-Migration.

## 6. Testergebnisse (verifiziert)

**Verifizierter Code-/Test-HEAD:** `7eca1cf` (nach diesem Stand wurden nur
Screenshots aktualisiert; Test-Commit final `3ba8885`).

| Prüfung | Befehl | Ergebnis |
| --- | --- | --- |
| ESLint | `npm run verify` | PASS |
| TypeScript | `npm run verify` | PASS |
| Unit-Tests | `npm run verify` | **52/52 passed** |
| Produktions-Build | `npm run verify` | PASS, 14 statische Routen (7 DE/7 EN) |
| Playwright Chromium + Firefox | `npx playwright test --project=chromium --project=firefox` | **186 passed / 4 skipped**, Exit 0 |
| Playwright alle drei Browser | `npm run e2e` | **213 passed / 4 skipped / 68 failed**; alle 68 Fehler sind WebKit-Startfehler |
| axe WCAG 2.1 A/AA | in Playwright | 0 serious/critical in Chromium/Firefox |
| DE/EN-Umschaltung | `e2e/i18n.spec.ts` | PASS |
| Navigation beide Sprachen | `e2e/i18n.spec.ts`, `accessibility.spec.ts` | PASS |
| Vollständige EN-Story, 7 Kapitel | `e2e/i18n.spec.ts` | PASS |
| 14 Quellen, Faktencheck | `e2e/i18n.spec.ts` | PASS |
| Direkte EN-URLs | `e2e/i18n.spec.ts`, `static-html.spec.ts` | PASS |
| Statische HTML-Metadaten | `e2e/static-html.spec.ts` | 14 Routen PASS |
| hreflang/Canonical | Unit + Playwright | PASS |
| Sitemap | Unit + `e2e/seo.spec.ts` | 14 URLs / 10 ohne Legal PASS |
| Google-Verifizierungsdateien | `e2e/i18n.spec.ts` | beide HTTP 200 PASS |
| Keine unveröffentlichten Inhalte | `e2e/i18n.spec.ts` | 404 + `noindex` PASS |
| Responsive 320–1440 px | `reportagen.spec.ts`, `i18n.spec.ts` | kein horizontaler Überlauf PASS |
| Reduced Motion | `story.spec.ts`, `i18n.spec.ts` | PASS |

**WebKit:** Der Host meldet `Host system is missing dependencies to run
browsers` und verlangt `libavif16` (`sudo npx playwright install-deps`). Ohne
sudo nicht installierbar. Das ist eine Umgebungs-, keine Code-Ursache. Log:
`docs/reports/assets/MAYS-REPORTAGEN-I18N-01/logs/playwright-all-browsers-webkit-unavailable.txt`.

**Beleg-Logs:**

- `logs/npm-run-verify.txt`
- `logs/playwright-chromium-firefox.txt`
- `logs/playwright-all-browsers-webkit-unavailable.txt`

## 7. Screenshots / visuelle Abnahme

`docs/reports/assets/MAYS-REPORTAGEN-I18N-01/`:

- `home-de-1440.png`, `home-en-1440.png`
- `home-de-390.png`, `home-en-390.png`
- `reportage-de-1440.png`, `reportage-en-1440.png`
- `reportage-de-390.png`, `reportage-en-390.png`
- `phagenzyklus-de-1440.png`, `phagenzyklus-en-1440.png`
- `faktencheck-de-1440.png`, `faktencheck-en-1440.png`

Geprüft: englische Typografie ohne abgeschnittene Überschriften oder
überlaufende Buttons, Header mit Sprachumschalter bei 390 px, englische
Anführungszeichen, sichtbare Kapitel, Reduced-Motion. Impressum/Datenschutz
wurden bewusst nicht als Screenshot dokumentiert, um Betreiber-/Kontaktdaten
nicht zusätzlich zu verbreiten; die Seiten sind über E2E/A11y geprüft.

## 8. Commit-Hashes

- Code/Inhalt/SEO: `003b4ca` — `feat(i18n): add German and English edition`
- Tests/Screenshots: `3ba8885` — `test(i18n): cover bilingual routing, story, SEO and accessibility`
- Doku/Report: `c578d26` — `docs(i18n): record architecture and verification`
- Doku-Finalisierung (dieser Nachtrag): Hash im Git-Log

Kein Push, Merge oder Deployment.

## 9. Offene Punkte

1. **WebKit:** Host-Dependency `libavif16` fehlt; Nachholprüfung auf einem Host
   mit `npx playwright install-deps` erforderlich.
2. **Recht:** Englische Rechtsseiten sind eine sinngemäße Übersetzung, keine
   juristische Freigabe. Die deutsche Fassung bleibt maßgeblich.
3. **Deployment:** Produktion bleibt unverändert; keine Vercel-Änderung, kein
   Push. `/en`-Routen sind erst nach Deployment live.
4. **Search Console:** Englische Properties/URLs sind nicht verifiziert.
5. **Bildrechte:** Unverändert offen; keine neuen Bilder.
6. **Domain:** `mays-reportage.vercel.app` ist gesetzt; eine spätere
   Domainänderung erfordert erneute Sitemap-/Canonical-Prüfung.

## 10. Release-Empfehlung

**LOCAL VERIFIED — Freigabe für einen kontrollierten Release nach Review.**
Technisch ist die zweisprachige Ausgabe lokal vollständig geprüft. Vor einer
Produktion:

1. WebKit auf geeignetem Host nachziehen oder als Umgebungsabweichung abnehmen.
2. Englische Rechtsseiten redaktionell/juristisch prüfen lassen.
3. Freigabe für Push/Merge/Deployment ausdrücklich erteilen.
4. Nach Deployment `/en`, `/en/reportages/bacteriophages`, Sitemap und
   hreflang produktiv prüfen.

## 11. Git-Status / geänderte Dateien

- Neu: `src/i18n/**`, `src/content/stories/bakteriophagen.story.en.ts`,
  `e2e/i18n.spec.ts`, `docs/reports/assets/MAYS-REPORTAGEN-I18N-01/**`,
  dieser Report.
- Geändert: App/Routing, Registry/Typen, Inhalte, Pages, Layout/Reportage-/
  Story-Komponenten, SEO/Static-Meta, Sitemap-/Static-Generator, `vercel.json`,
  Styles, Unit-/E2E-Tests, README und Architektur-Doku.
- Keine Änderungen an anderen Projekten.
- Terraform: keine Prüfung, da kein IaC vorhanden.
- Kein Push, Merge oder Deployment.

## 12. Klassifikation

**GREEN lokal / WebKit-YELLOW (Host).** Keine inhaltlichen oder technischen
Blocker in Chromium/Firefox; WebKit ist auf diesem Rechner nicht startfähig.

## 13. Terraform / Infrastruktur

Keine Terraform-/IaC-Prüfung ausgeführt: Das Repository enthält kein IaC.
Vercel-Kontoeinstellungen wurden nicht verändert.

## 14. Risiken

- WebKit-spezifische Darstellungsfehler sind auf diesem Host nicht ausschließbar,
  bis die Dependency nachgezogen ist.
- Englische Rechtstexte sind Übersetzungen; rechtliche Verbindlichkeit liegt bei
  der deutschen Fassung und einer juristischen Prüfung.
- Neue Reportagen mit nur einer Sprache müssen bewusst `draft`/`missing` bleiben;
  das Typsystem und die Tests verhindern eine versehentliche Veröffentlichung,
  ersetzen aber keine redaktionelle Kontrolle.
- Externe Quellen können sich ändern; der Recherchestand 14.11.2026 bleibt
  datiert.

## 15. Empfohlene nächste Aktionen

1. `sudo npx playwright install-deps` auf einem berechtigten Host, dann
   `npm run e2e` vollständig.
2. Englische Rechtsseiten prüfen und freigeben.
3. Freigabe für Commit-Push/Deployment einholen.
4. Nach Deployment produktive Prüfung von Canonicals, hreflang, Sitemap,
   Google-Dateien und Social-Previews.

## 16. Resume-Punkt / Endstand

Alle Implementierungs-, Test- und Doku-Arbeiten sind abgeschlossen. Der
Arbeitsbaum enthält nach dem Doku-Commit keine unbeabsichtigten Änderungen.
Wiederaufnahme bei Bedarf: WebKit-Nachlauf, Rechtsreview, Release-Freigabe.
