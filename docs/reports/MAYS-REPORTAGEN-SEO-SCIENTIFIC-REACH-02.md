# MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-02 — Konsolidierung & unabhängige Abnahme

**Gesamtstatus:** `PARTIAL` — technisch weitgehend abgenommen; medizinische Fachfreigabe, produktiver 404-Nachweis und WebKit-Lauf offen.

## 1. Baseline und Commits

| Element | Wert |
|---|---|
| Branch | `feature/mays-reportagen-seo-scientific-reach-01` |
| Baseline-HEAD | `4b80b19` |
| Baseline `main` | `b19893f` |
| Code-Commit 02 | `cdb90f9` |
| Remote-HEAD (Code) | `cdb90f9` |
| Main-Merge / Deployment | **nicht erfolgt** |
| Vorbestehende I18N-Dateien | 3 Dateien unverändert uncommittet, kein Overlap, nicht angefasst |

Die Baseline aus SCIENTIFIC-REACH-01 wurde verifiziert: 21 Referenzen, 14 Cluster, 132 eindeutige DE/EN-Begriffe, 32 Entitäten, 9 Intents, 85 Kapitel-Matches, 0 Validierungsfehler, 65 Unit-Tests, 14 statische Routen.

## 2. Vorher-/Nachher-Vergleich

| Kennzahl | Baseline | Final |
|---|---:|---:|
| Wissenschaftliche Referenzen | 21 | **27** |
| Davon vollständig verifiziert | 20 (S14 partiell) | **27** |
| Analysierte Referenzreportagen/-dokumentationen | 4 | **7** |
| Suchbegriffe DE/EN (eindeutig) | 132 | **202** (101 DE + 101 EN) |
| Keyword-Cluster | 14 | **14** |
| Entitäten | 32 | **49** |
| Suchintentionen | 9 | **13** |
| Kapitel-Matches | 85 | **117** |
| Matching-Validierungsfehler | 0 | **0** |
| Reguläres statisches HTML | Nein | **Ja** |
| Soft-404 behoben | Nein | **Konfiguriert; Host-Nachweis offen** |
| WebKit vollständig geprüft | Nein | **Nein — Umgebungsblocker** |
| Medizinische Fachprüfung | Ausstehend | **Ausstehend** |
| Unit-Tests | 65 | **69** |

## 3. 02B — Full Static Pre-Rendering

- Der bisherige `<noscript>`-Fallback wurde durch reguläres Pre-Rendering in `<div id="root">` ersetzt.
- Quelle: `buildStaticReportageBody()` in `src/content/static-reportage.ts`, gespeist aus derselben Story-/Quellen-Registry wie die React-Version.
- Initiales HTML enthält: H1, Kapitel-H2/H3, alle 27 Referenzen mit DE/EN-Zusammenfassungen, DOI-Links, Glossar, weiterführende Literatur, medizinischen Hinweis und DE/EN-Navigation.
- React nutzt weiterhin `createRoot` und ersetzt den statischen Inhalt beim Mount; E2E prüft genau eine H1 und keine Duplizierung.
- Kein separates SEO-Textsystem, keine Cloaking-Variante, keine Framework-Migration.

## 4. 02C — Erweiterte Quellen- und Keyword-Abdeckung

Neu verifiziert und aufgenommen:

| ID | Quelle | Typ |
|---|---|---|
| S22 | RKI – Antibiotikaresistenz | institutionelle Publikation |
| S23 | WHO Europe – Antimicrobial resistance | institutionelle Publikation |
| S24 | ClinicalTrials.gov NCT05498363 (BT100) | Studienregister |
| S25 | Deutschlandfunk – Bakteriophagen: Suche nach den vergessenen Viren | Reportage |
| S26 | 3sat – Rettende Viren aus dem Slum | Dokumentation |
| S27 | Deutschlandfunk – Bakteriophagen statt Antibiotika | Reportage/Interview |

S14 wurde über die PMC-Fassung (`PMC12129867`) verifiziert und von `partially-verified` auf `verified` gesetzt; der Springer-Volltext war nicht nötig. Keine Paywall umgangen, keine Quelle ohne Prüfung aufgenommen. Für zwei Deutschlandfunk-Beiträge war kein belastbares Publikationsdatum extrahierbar; sie sind ohne Datum, aber mit geprüfter URL/Titel/Beschreibung geführt.

Die Registry wurde auf 27 Referenzen, 23 Keyword-Einträge, 202 eindeutige DE/EN-Begriffe, 49 Entitäten und 13 Intents erweitert. Neue Themen: One Health, Antibiotic Stewardship, WHO-Prioritäten, Phagenbank, Phagenresistenz, Immunneutralisierung, GMP/Ethik, Studientypen, Anlaufstellen/Zugang und Sicherheit.

## 5. 02D — Semantic-Matching-Quality-Gate

- Alle Referenz-Suchintentionen verwenden jetzt kanonische Intent-IDs; DE/EN-Listen müssen übereinstimmen.
- Validierung prüft zusätzlich unbekannte Intents, doppelte URLs/IDs, dangling Relations, unbekannte Kapitel/Entitäten und DE/EN-Parität.
- Neue Positiv-/Negativtests: irrelevante Queries (`Zahnschmerzen`, `tax return`, `Impfstoff`) liefern keine Treffer; explizite Kapitelzuordnung rankt vor zufälligem Begriffstreffer; Match-Begründungen enthalten keine Wirksamkeits- oder Heilaussage.
- Hoher Matching-Score bleibt ausdrücklich kein Wirksamkeitsnachweis.

## 6. 02E — Technical SEO & Soft-404

- Zwei Vercel-Catch-all-Rewrites (`/en/(.*)` und global `/((?!...).*)`) wurden entfernt.
- `public/404.html` liefert eine noindex-Fehlerseite ohne Canonical; `vercel.json` setzt zusätzlich `X-Robots-Tag: noindex` für `/404.html`.
- Gültige DE/EN-Routen behalten explizite Rewrites und HTTP 200; Sitemap, Canonical und hreflang bleiben konsistent.
- `lastmod` bleibt inhaltlich: Reportage `2026-12-01`, übrige Seiten `2026-11-24`.
- **Einschränkung:** Der lokale `vercel dev` startet Vite im Dev-Modus und nutzt dessen SPA-Fallback; er liefert für unbekannte Pfade weiterhin 200. Der tatsächliche 404-Status ist erst auf einem autorisierten Vercel-Preview/Production-Host nachweisbar. Deshalb `TECHNICAL_SEO: PARTIAL`, kein behaupteter Produktions-PASS.

## 7. 02F — Scientific/Medical Safety Review

- KI-gestützte redaktionelle Aussage-Quellen-Prüfung: `docs/reports/assets/MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-02/medical-safety-review.json`.
- Geprüft: Evidenztyp, Stichprobe/Bezugsgröße, Einschränkungen, DE/EN-Konsistenz, keine Heilversprechen, keine Selbstbehandlungsanleitung, Teichwasser-Warnung, Trennung Forschung/zugelassene Behandlung, Fallserie/kontrollierte Studie.
- S20 bleibt ausdrücklich eine kleine unkontrollierte Kompassionsfallserie; S19 eine Phase-1/2-Studie mit spezifischem Produkt/Indikation; S3 eine unkontrollierte Fallserie.
- **Keine menschliche medizinische Fachprüfung durchgeführt.** Alle entsprechenden Einträge bleiben `REQUIRES_MEDICAL_REVIEW`. Ein KI-Agent darf diese Kennzeichnung nicht aufheben.

## 8. 02G — Cross-Browser, I18N und finale Prüfungen

| Prüfung | Ergebnis |
|---|---|
| Lint / Typecheck | PASS |
| Unit-Tests | **69/69 PASS** |
| Build | PASS, 14 Routen |
| Chromium E2E | **97/97 PASS** |
| Firefox E2E | **93 PASS, 4 gerechtfertigte Skips** |
| WebKit E2E | **BLOCKED_ENVIRONMENT** (68 Launch-Fehler) |
| Static-HTML/SEO/JSON-LD | PASS |
| Scientific Matching/Quellenintegrität | PASS, 0 Fehler |
| Security (`npm audit --omit=dev --audit-level=high`) | 0 Schwachstellen |
| Mobile/Accessibility/Performance | bestehende E2E-Suiten PASS (inkl. LCP-Test) |

**WebKit-Ursache:** Minimal-Smoke-Test bricht mit
`MiniBrowser: error while loading shared libraries: libavif.so.16` ab.
Das ist eine fehlende Container-/Betriebssystembibliothek, kein Anwendungsfehler.
Keine Tests wurden deaktiviert. Behebung nur in autorisierter CI oder nach
Installationsfreigabe.

**Firefox-Skips:** 4 Skips sind beabsichtigt (Chromium-only Clipboard-Berechtigung
und Chromium-only Screenshot-Erzeugung), keine verdeckten Fehler.

**I18N:** Die drei vorbestehenden uncommitteten Dateien (`de.ts`, `en.ts`,
`types.ts`) wurden read-only geprüft; sie überschneiden sich nicht mit dieser
Aufgabe und wurden nicht verändert, zurückgesetzt oder committet.

## 9. Final Acceptance Gate

| Dimension | Status |
|---|---|
| `SCIENTIFIC_REFERENCE_INTEGRITY` | **PASS** |
| `SEMANTIC_MATCHING_QUALITY` | **PASS** |
| `ORGANIC_SEARCH_COVERAGE` | **PARTIAL** — Abdeckung erweitert; GSC/Suchvolumina nicht verfügbar |
| `STATIC_RENDERING` | **PASS** |
| `TECHNICAL_SEO` | **PARTIAL** — 404 konfiguriert, produktiver HTTP-Nachweis offen |
| `I18N_INTEGRITY` | **PASS** |
| `CROSS_BROWSER_ACCEPTANCE` | **PARTIAL** — Chromium/Firefox grün, WebKit umgebungsblockiert |
| `MEDICAL_CONTENT_REVIEW` | **REQUIRES_MEDICAL_REVIEW** |
| `PRODUCTION_READINESS` | **BLOCKED** — medizinische Freigabe, Preview-404-Nachweis und WebKit-Lauf offen |

## 10. Verbleibende Findings und Release-Empfehlung

1. Menschliche medizinische Fachprüfung der markierten Zusammenfassungen fehlt.
2. Produktiver 404-Status ist auf Vercel Preview/Production zu verifizieren; lokal ist der Dev-Server nicht repräsentativ.
3. WebKit kann in dieser Umgebung wegen `libavif.so.16` nicht starten.
4. Keine autorisierten GSC-/Suchvolumendaten; es wird **keine** tatsächliche Reichweitensteigerung behauptet.
5. Zwei Deutschlandfunk-Beiträge haben kein extrahierbares Publikationsdatum; als geprüfte URL/Titel ohne Datum dokumentiert.

**Empfehlung:** Kein Production-GO und kein Main-Merge. Zuerst medizinische
Fachfreigabe, Vercel-Preview-Abnahme des 404-Status und WebKit-Lauf in
kompatibler CI; danach erneute Freigabeentscheidung.

**Evidenz:** `docs/reports/assets/MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-01/`
(aktualisierte Registries/Matching/Test-Evidence) und
`docs/reports/assets/MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-02/`
(Medical-Safety-Review, Cross-Browser-Evidence).
