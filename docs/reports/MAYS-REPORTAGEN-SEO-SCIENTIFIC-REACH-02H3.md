# MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-02H3 — I18N Contract Repair & Clean Build

**Abschlussstatus:** `READY FOR NEW PREVIEW APPROVAL`  
**Kein Preview-Deployment, kein Main-Merge, keine Production-Promotion.**

## 1. Preflight

| Element | Wert |
|---|---|
| Baseline-HEAD | `8e61f5d` |
| `origin/main` | `b19893f` — unverändert |
| Korrektur-Commit | `7d4d0fe` |
| Test-/CI-Commit | `80441c6` |
| Frischer Clean-Worktree | `/home/dci-student/projects/mays-reportage-02h3-clean` |
| Clean-Worktree-Commit | `80441c6`, sauber |
| Geschützte I18N-Dateien | unverändert, nicht committet |

Geschützte Ausgangs-Hashes der drei vorbestehenden uncommitteten Dateien:

```text
be9217f9… de.ts
76d74e14… en.ts
be003706… types.ts
```

Diese Hashes sind nach der Korrektur unverändert.

## 2. Root Cause und Contract Repair

**Fehler:** `tour` und `dashboard` waren in `de.ts`/`en.ts` innerhalb von `seo` verschachtelt. Die `Messages`-Schnittstelle deklariert beide auf Root-Ebene. Dadurch scheiterte der saubere Build mit TS2353.

**Warum lokal grün:** Der ursprüngliche Arbeitsbaum enthielt vorbestehende, uncommittete `@ts-expect-error`- und optionale Typänderungen. Diese maskierten den Fehler; sie waren nicht Teil des freigegebenen Commits.

**Korrektur:**

- `tour` und `dashboard` in DE und EN auf Root-Ebene verschoben.
- `types.ts` blieb unverändert – die Typdefinition war bereits korrekt und authoritativ.
- `DemoBanner` liest nun typensicher `messages.tour[...]` und `messages.common.close` statt Flat-Keys mit `any`.
- Der Crash durch `JSON.parse("")` beim fehlenden gespeicherten Einklappzustand wurde durch einen sicheren Lazy-Initializer ersetzt; der Zustand wird weiterhin lokal gespeichert.
- Keine `@ts-expect-error`, `@ts-ignore`, `any`-Ergänzungen, optionalen Typen oder TypeScript-Abschwächungen.
- SEO-Texte und wissenschaftliche Inhalte unverändert.

## 3. Independent Clean Build Gate — PASS

Frischer Worktree ausschließlich aus `80441c6`:

| Befehl | Ergebnis |
|---|---|
| `npm ci` | PASS |
| `npm run verify` | PASS |
| `npm run build` | PASS |
| Unit-Tests | **77/77 PASS**, 11 Dateien |
| Statische Routen | 14 |
| Eingebettete Referenzen | 27 |
| `<noscript>`-Fallback | nicht vorhanden |
| `#root`-Elemente | 1 |

Neue Regressionstests:

- `src/i18n/messages/messages.test.ts`: DE/EN-Strukturparität der erforderlichen Schlüssel, Root-Position von `tour`/`dashboard`, SEO-Vollständigkeit, lokalisierte Tour-/Dashboard-Strings.
- `src/components/DemoBanner.test.tsx`: DE/EN-Rendering, barrierefreies Close-Label, Einklapp-String; deckt den vorherigen JSON-Parse-Crash ab.

**Bewusste Abgrenzung:** `legal.translationNotice` ist die einzige bereits vorhandene optionale DE/EN-Differenz (EN-spezifischer Rechtshinweis); der Test prüft erforderliche Strukturparität und weist diese optionale Ausnahme explizit aus. Sie wurde nicht verändert.

## 4. Targeted Regression — PASS

| Prüfung | Ergebnis |
|---|---|
| Chromium E2E | **97/97 PASS** |
| Firefox E2E | **93 PASS, 4 gerechtfertigte Skips** |
| WebKit E2E | **93 PASS, 4 gerechtfertigte Skips** (offizieller Playwright-v1.65.1-noble-Container) |
| Static Pre-Rendering | PASS |
| 14 statische Routen | PASS |
| DE/EN-Navigation | PASS |
| SEO/JSON-LD | PASS |
| Tour-/Dashboard-Consumer | PASS |

Wissenschaftliche Baseline unverändert:

| Kennzahl | Wert |
|---|---:|
| Referenzen | 27 |
| Suchbegriffe | 202 |
| Entitäten | 49 |
| Suchintentionen | 13 |
| Kapitel-Matches | 117 |
| Matching-Validierungsfehler | 0 |
| Medizinisch zu prüfende Aussagen | 14 |

## 5. Release Evidence Hardening

**Ursache der bisherigen grünen Gates:** `npm run verify`/Build liefen im ursprünglichen Arbeitsbaum, in dem die geschützten uncommitteten I18N-Änderungen den TS2353-Fehler maskierten. Die CI lief nur bei Pushes auf `main` und bei Pull Requests, nicht bei Feature-Branch-Pushes.

**Maßnahme:** Die bestehende CI (`Verify and browser tests`) läuft jetzt zusätzlich bei Pushes auf `feature/**`. Der bereits vorhandene Job führt `actions/checkout`, `npm ci`, `npm run verify` und die Browser-Suite in einem sauberen Checkout aus. Es wurde **kein redundanter Workflow** angelegt.

Damit gilt verbindlich: Release-Evidenz zählt nur für den konkreten Commit aus einem sauberen Checkout, nicht aus einem lokal veränderten Arbeitsbaum.

## 6. Production Isolation — PASS

Read-only bestätigt:

- Production-Deployment: `dpl_9jDboV28Q6nfZj41vGiEJDJeSGvb`, `target: production`, `READY`.
- Aliase unverändert: `mays-reportage.vercel.app`, `mays-reportage-maymilly.vercel.app`, `mays-reportage-git-main-maymilly.vercel.app`.
- `origin/main` unverändert: `b19893f`.
- Kein Main-Merge, kein Production-Deployment, keine Promotion.
- Keine Search-Console-Mutation.

## 7. Acceptance Gate

| Dimension | Status |
|---|---|
| `I18N_CONTRACT_INTEGRITY` | **PASS** |
| `CLEAN_CHECKOUT_BUILD` | **PASS** |
| `DE_EN_PARITY` | **PASS** |
| `REGRESSION_TESTS` | **PASS** |
| `SCIENTIFIC_BASELINE` | **PASS** |
| `FOREIGN_WORKTREE_INTEGRITY` | **PASS** |
| `PRODUCTION_ISOLATION` | **PASS** |
| `MEDICAL_CONTENT_REVIEW` | **REQUIRES_MEDICAL_REVIEW** |

## 8. Abschluss

**`READY FOR NEW PREVIEW APPROVAL`**

Ein Push des Feature-Branches ist autorisiert und kann ausschließlich isolierte automatische Git-Previews auslösen. Es wurde kein kontrolliertes Preview-Deployment und keine Production-Promotion ausgeführt.

**Nicht freigegeben:** kontrolliertes Preview-Deployment, Main-Merge, Production-Deployment und Promotion. Die 14 medizinischen Aussagen bleiben `REQUIRES_MEDICAL_REVIEW`; keine medizinische Fachfreigabe wurde simuliert.

**Evidenz:** `docs/reports/assets/MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-02H3/clean-build-evidence.json`
