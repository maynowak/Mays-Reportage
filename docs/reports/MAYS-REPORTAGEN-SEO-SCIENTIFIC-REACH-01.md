# MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-01 — Ergebnisdokumentation

**Status:** `PARTIAL` — Inhalt, Matching, SEO und statische Auslieferung umgesetzt und getestet; WebKit-E2E konnte in dieser Umgebung nicht gestartet werden, S14-Volltext und medizinische Fachprüfung bleiben offen.

## Baseline und Commits

| Element | Wert |
| --- | --- |
| Repository | `maynowak/Mays-Reportage` |
| Branch | `feature/mays-reportagen-seo-scientific-reach-01` |
| Baseline `main` | `b19893f` (vor Beginn) |
| Feature-Commit | `50c8ef3` |
| Produktionsstand | `8dc8e13` (nicht verändert) |
| Main-Merge/Deployment | **nicht erfolgt** |

## 01A — Repository- und SEO-Baseline

- Bestehende SEO-/I18N-/Static-Implementierung geprüft: `src/lib/seo.ts`,
  `structured-data.ts`, `static-meta.ts`, `generate-static-pages.mjs`,
  `generate-sitemap.mjs`, `StorySources.tsx`.
- Baseline: 53 Unit-Tests PASS, Build PASS, 14 statische Routen (7 DE/7 EN),
  Sitemap 14 URLs.
- Vorher: Reportage-HTML enthielt nur Head + `<div id="root">`; ohne JS kein
  redaktioneller Text. Soft-404-Restrisiko und fehlender GSC-Zugang bleiben
  bestehende, dokumentierte Findings aus `18-02`.
- Neue Maßnahme: `<noscript>`-Inhalt mit Artikeltext, Quellen, weiterführenden
  Referenzen, Glossar und medizinischem Hinweis in der initialen HTML-Ausgabe.

## 01B — Analyse der bestehenden Quellen S1–S14

Alle S1–S14 wurden anhand der vorhandenen, am 14.11.2026 geprüften Metadaten und
– soweit öffentlich zugänglich – der Originalinhalte eingeordnet. Bestehende IDs
und URLs bleiben unverändert.

| Status | Quellen |
| --- | --- |
| verified | S1–S13 |
| partially-verified | S14 (Springer-Volltext Bot-geschützt; DOI/Metadaten über Crossref bestätigt) |
| unavailable | keine der S1–S14 |

Wesentliche Aussagen und Grenzen (77,2 %/61,3 % nur auf dokumentierte Infektionen,
unkontrollierte Fallserie, keine allgemeine Heilwahrscheinlichkeit) bleiben
erhalten. Details: `docs/WISSENSCHAFTLICHER-QUELLEN-AUDIT.md`.

## 01C — Neue wissenschaftliche Referenzen

Sieben neue, tatsächlich geprüfte Referenzen, keine willkürliche Obergrenze:

| ID | Quelle | Typ |
| --- | --- | --- |
| S15 | WHO – Antimicrobial resistance fact sheet (16.07.2026) | institutional-publication |
| S16 | ECDC – Antimicrobial resistance topic page (18.11.2026) | institutional-publication |
| S17 | CDC – Antimicrobial Resistance Threats Reports (26.10.2026) | institutional-publication |
| S18 | Uyttebroek et al., Lancet Infect Dis 2022, DOI 10.1016/S1473-3099(21)00612-5 | systematic-review |
| S19 | Jault et al., PhagoBurn, Lancet Infect Dis 2019, DOI 10.1016/S1473-3099(18)30482-1 | study (RCT phase 1/2) |
| S20 | Chan et al., Nat Med 2025, DOI 10.1038/s41591-025-03678-8 | study (compassionate case series) |
| S21 | WHO Bacterial Priority Pathogens List 2024 | institutional-publication |

Nicht aufgenommen: RKI/weitere Quellen ohne ausreichende eigene Prüfung in diesem
Lauf. Keine Paywall umgangen, keine nicht gelesenen Volltexte vorgetäuscht.

## 01D — Multilinguale Keywords und Suchintentionen

- 14 Cluster, 14 Keyword-Einträge, **132 eindeutige Begriffe** (66 DE + 66 EN).
- 32 Entitäten: u. a. S. aureus/MRSA, P. aeruginosa, E. coli/ESBL,
  K. pneumoniae, A. baumannii/CRAB, E. faecium/VRE, Enterobacterales, ESKAPE,
  C. auris, Mukoviszidose sowie Institutionen/Orte.
- 9 Suchintentionen: Antibiotikaversagen, Alternativen, MDR-Behandlung,
  Forschungsorte, Heilversuch, Wirkmechanismus, Studien, Risiken, Reportagen.
- Keine Suchvolumina/Rankings erfunden. Google Trends/GSC nicht autorisiert
  verfügbar; Nachfrage bleibt als nicht gemessen gekennzeichnet.

## 01E — Semantic-Matching-Engine

Dateien: `src/content/scientific/{types,references,keywords,matching,index}.ts`.

- Deterministische Normalisierung (Umlaute/Diakritika/Kleinschreibung),
  Tokenisierung, Synonym-, Entity-, Themen-, Intent- und Kapitel-Matching.
- Referenz-zu-Kapitel und Referenz-zu-Referenz mit nachvollziehbaren
  `reasons`; 85 Kapitel-Matches.
- Validierung: 0 Fehler (keine doppelten IDs/URLs, keine dangling Relations,
  keine unbekannten Entitäten/Intents/Kapitel).
- Hoher Score ist ausdrücklich **kein** Wirksamkeitsnachweis.

## 01F — Sichtbare wissenschaftliche Anreicherung

- `StorySources` zeigt Quellenart, Institution, Datum, Evidenzniveau, DE/EN-
  Zusammenfassung, DOI-Link und „Medizinische Fachprüfung ausstehend“.
- Neues wissenschaftliches Glossar und „Weiterführende wissenschaftliche
  Quellen“ (S15–S21) in der Story.
- Bestehendes visuelles Storytelling und Layout bleiben erhalten; keine
  Keyword-Listen, keine versteckten SEO-Texte, keine Doorway-Pages.
- Fremdtexte werden nicht kopiert; eigene Zusammenfassungen mit Original-Links.

## 01G — On-Page-SEO

| Element | Wert |
| --- | --- |
| DE SEO-Title | Antibiotikaresistente Bakterien: Was Phagentherapie leisten kann |
| DE H1 | Bakteriophagen gegen antibiotikaresistente Bakterien |
| EN SEO-Title | Antibiotic-Resistant Bacteria: The Potential of Phage Therapy |
| EN H1 | Bacteriophages against antibiotic-resistant bacteria |
| Visueller Titel | `BACTERIA CAN BE FOUGHT.` unverändert |
| OG/Twitter | aus denselben SEO-Titel-/Description-Quellen |
| Alt-Texte | bestehende, KI-Illustration gekennzeichnet |

Keine Meta-Keywords als Rankingstrategie; keine Cloaking-/Doorway-Strategien.

## 01H — Crawlability, Static HTML, Sitemap

- Reportage-Seiten enthalten jetzt `<noscript>` mit Text, Quellen,
  weiterführenden Referenzen, Glossar und medizinischem Hinweis.
- 14 statische Routen, 14 Sitemap-URLs, Canonicals/hreflang unverändert korrekt.
- `lastmod`: Reportage `2026-12-01`, statische Seiten `2026-11-24` (nicht
  Build-Zeitstempel).
- Offen: Soft-404-Verhalten für unbekannte Pfade (bestehendes Hosting-/Routing-
  Finding), WebKit-E2E-Umgebung.

## 01I — Strukturierte Daten

- `NewsArticle` mit `citation` (21 Referenzen, `ScholarlyArticle` für Studien/
  Reviews, sonst `CreativeWork`), `keywords`, `about` (Pathogene),
  `mentions` (Institutionen/Orte/Konzepte), `dateModified`,
  `mainEntityOfPage`, `inLanguage`, `isAccessibleForFree`.
- Keine erfundenen Autoren, Qualifikationen, Prüfungen oder Partnerschaften.
- JSON-LD entspricht den sichtbaren Inhalten; keine Rich-Result-Garantie.

## 01J — Scientific/Medical/Legal Quality Gate

- Keine Heilversprechen; 77,2 %/61,3 % bleiben als unkontrollierte
  Fallserien-Beobachtung mit Nenner und Einschränkungen gekennzeichnet.
- Teichwasser-Warnung und „keine Selbstbehandlung“ bleiben erhalten.
- Neue redaktionelle Zusammenfassungen sind als
  `requires-medical-review` markiert; keine medizinische Fachprüfung behauptet.
- S14-Volltext bleibt `partially-verified`; keine Paywall-Umgehung.
- DE/EN-Inhalte und Quellen-IDs konsistent.

## 01K — Tests und Abnahme

| Prüfung | Ergebnis |
| --- | --- |
| Unit-Tests | **65/65 PASS** (9 Dateien) |
| Build | PASS, 14 statische Routen |
| Lint / Typecheck | PASS |
| Playwright Chromium | **95/95 PASS** |
| Playwright Firefox | **91 PASS, 4 SKIP, 0 FAIL** |
| Playwright WebKit | **68 Launch-Fehler** („Target page, context or browser has been closed“) — Umgebungsfehler, kein Inhaltsfehler |
| Static-HTML-/SEO-/JSON-LD-Tests | PASS |
| Sitemap | 14 URLs, korrekte lastmod |

Maschinenlesbare Evidenz:
`docs/reports/assets/MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-01/`
(`scientific-reference-registry.json`, `semantic-keyword-registry.json`,
`entity-registry.json`, `search-intent-mapping.json`,
`reference-matching.json`, `source-verification.json`,
`seo-test-evidence.json`).

## 01L — Organic Scientific Reach Monitoring

Monitoring-Plan (keine GSC-Mutation, keine Indexierungsanfrage):

- Unterschiedliche organische Suchanfragen, Impressionen, Klicks, CTR,
  Durchschnittsposition (7/28/90 Tage nach freigegebener Veröffentlichung).
- Indexierte DE/EN-Seiten, technische Indexierungsfehler.
- Reichweite medizinischer Fachbegriffe, Alltagssprachfragen und
  referenzbezogener Anfragen.
- Internationale Sichtbarkeit (DACH/EU) und Quellenaktualität.
- Keine Search-Console-Mutation ohne Freigabe.

## Offene Findings

1. **S14** Volltext Bot-geschützt; nur Metadaten/DOI geprüft.
2. **Medizinische Fachprüfung** der neuen Zusammenfassungen ausstehend.
3. **Soft-404** für unbekannte Pfade bleibt bestehen.
4. **WebKit-E2E** in dieser Umgebung nicht lauffähig; Chromium/Firefox grün.
5. **GSC/Suchvolumina** nicht autorisiert; keine erfundenen Nachfragewerte.

## Review- und Deployment-Empfehlung

- **Review:** Code, Quellen und sichtbare Inhalte sind reviewfähig; medizinische
  Fachprüfung vor Veröffentlichung erforderlich.
- **Deployment:** **kein** Production-Deployment und **kein** Main-Merge ohne
  ausdrückliche Freigabe. Branch ist gepusht:
  `feature/mays-reportagen-seo-scientific-reach-01` @ `50c8ef3`.

**Gesamtstatus:** `PARTIAL` (WebKit-Umgebungsprüfung und medizinische
Fachprüfung offen; keine unbegründete READY-Erklärung).
