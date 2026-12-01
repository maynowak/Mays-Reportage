# MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-02H — Technical Preview Acceptance

**Gesamtstatus:** `PARTIAL` — Code, Browser und lokale Produktionsprüfung grün; autorisierte Vercel-Preview, produktiver 404-Nachweis und medizinische Fachfreigabe fehlen.

## 1. Preflight

| Element | Wert |
|---|---|
| Branch | `feature/mays-reportagen-seo-scientific-reach-01` |
| Baseline-HEAD | `48d00e7` |
| Feature-Commit 02H | `2fdc38f` |
| `origin/main` | `b19893f` — unverändert |
| Remote-HEAD (Code) | `2fdc38f` |
| Main-Merge / Production-Deployment | **nicht erfolgt** |

Baseline bestätigt: **27 Referenzen, 202 eindeutige Suchbegriffe DE/EN, 49 Entitäten, 13 Intents, 117 Kapitel-Matches, 0 Validierungsfehler**. Die drei vorbestehenden I18N-Dateien (`de.ts`, `en.ts`, `types.ts`) wurden read-only geprüft, nicht verändert und nicht committet.

## 2. WebKit Environment Recovery — PASS

**Hostursache:** Ubuntu 24.04.5; lokale WebKit-Binaries benötigen fehlende Systembibliotheken, u. a. `libavif.so.16`, `libjxl.so.0.8`, `libWPEWebKit-2.0.so.1`, `libbacktrace.so.0`. Keine unsicheren Symlinks, keine globalen Systemänderungen.

**Lösung:** Offizielles Playwright-Containerimage `mcr.microsoft.com/playwright:v1.65.1-noble` (Playwright 1.65.1, WebKit 27.2), isoliert per Docker.

| Prüfung | Ergebnis |
|---|---|
| WebKit-Minimal-Smoke-Test | **PASS** (`smoke` / `ok` / WebKit 27.2) |
| WebKit vollständige E2E-Suite | **93 PASS, 4 gerechtfertigte Skips, 0 FAIL** |
| LCP-Kompatibilität | WebKit liefert keinen LCP-Eintrag; Test nutzt echten `loadEventEnd`-Budgetfallback (1064 ms) statt Skip |
| Chromium | **97/97 PASS** |
| Firefox | **93 PASS, 4 gerechtfertigte Skips** |

Keine Tests wurden deaktiviert. Die 4 Skips sind weiterhin Chromium-only Clipboard-Berechtigung bzw. Chromium-only Screenshot-Erzeugung.

## 3. Controlled Vercel Preview — BLOCKED (keine Freigabe)

- Projekt `maymilly/mays-reportage` geprüft.
- Vorhandene Deployments: ausschließlich **Production** von `main`; **kein Preview-Deployment** für den Feature-Branch.
- Ein lokaler Link/Dry-Run wurde vorbereitet und wieder entfernt; **kein Deployment ausgeführt**, keine Production-Mutation, keine Domain-Umschaltung.
- Dry-Run: Framework Vite, 346 Dateien, 83.207.939 Bytes, gültig.
- Vorbereiteter Befehl für die spätere ausdrückliche Freigabe:
  `vercel link --yes --project mays-reportage && vercel deploy --yes --scope maymilly`

**Ohne explizite Owner-Freigabe wurde bewusst kein Preview-Deployment erzeugt.**

## 4. HTTP- und SEO-Acceptance

### Lokal gegen den Produktions-Build

| Prüfung | Ergebnis |
|---|---|
| 14 gültige DE/EN-Routen | **14/14 HTTP 200** |
| Statische Reportage | reguläres HTML in `<div id="root">` |
| Eingebettete Referenzen | **27/27** (`S1`–`S27`) |
| `<noscript>`-Fallback | nicht mehr vorhanden |
| Doppelte H1 nach React-Mount | **0** |
| Static-HTML-/SEO-/JSON-LD-Tests | PASS |
| Canonical/hreflang/Sitemap | PASS |

### Offen: autorisierte Preview

- Unbekannte Pfade liefern lokal über Vite-Dev/Preview weiterhin **200** (SPA-Fallback); das ist **nicht** repräsentativ für Vercel Production.
- Konfiguration ist korrigiert: beide Catch-all-Rewrites entfernt, `public/404.html` mit `noindex`, kein Canonical, `X-Robots-Tag: noindex`.
- Der tatsächliche **HTTP-404-Status** auf Vercel sowie die Preview-Indexierungsschutz-Prüfung können erst nach einem autorisierten Preview-Deployment verifiziert werden.
- Daher: `HTTP_STATUS_ACCEPTANCE: BLOCKED`, `SEO_PREVIEW_ACCEPTANCE: PARTIAL`.

## 5. Medical Review Preparation

- Prüfliste: `docs/reports/assets/MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-02H/medical-review-checklist.md`
- Maschinenlesbar: `.../medical-review-checklist.json`
- **14 markierte Aussagen** mit DE/EN-Formulierung, Quelle/DOI, Evidenzniveau, Befund, Einschränkungen, offener Prüffrage und Status.
- **Keine medizinische Fachfreigabe durch KI.** Alle 14 Einträge bleiben `REQUIRES_MEDICAL_REVIEW`; Reviewer bleibt `PENDING_HUMAN_MEDICAL_REVIEW`.

## 6. Final Regression

| Prüfung | Ergebnis |
|---|---|
| `npm run verify` (Lint, Typecheck, 69 Unit-Tests, Build) | **PASS** |
| Chromium E2E | **97/97 PASS** |
| Firefox E2E | **93 PASS, 4 Skips** |
| WebKit E2E | **93 PASS, 4 Skips** |
| Static-HTML/SEO/JSON-LD | PASS |
| Scientific Reference Integrity | **PASS, 0 Fehler** |
| Semantic Matching Quality | **PASS** |
| Mobile/visuelle Regression | PASS (bestehende E2E-Suiten) |
| Performance | PASS (LCP/Chrome, Navigation-Timing-Fallback/WebKit) |
| Security (`npm audit --omit=dev --audit-level=high`) | **0 Schwachstellen** |

## 7. Final Acceptance Gate

| Dimension | Status |
|---|---|
| `TECHNICAL_READINESS` | **PASS** |
| `CROSS_BROWSER_ACCEPTANCE` | **PASS** |
| `HTTP_STATUS_ACCEPTANCE` | **BLOCKED** — keine autorisierte Preview |
| `SEO_PREVIEW_ACCEPTANCE` | **PARTIAL** — lokal PASS, Preview offen |
| `SCIENTIFIC_REFERENCE_INTEGRITY` | **PASS** |
| `MEDICAL_CONTENT_REVIEW` | **REQUIRES_MEDICAL_REVIEW** |
| `PRODUCTION_READINESS` | **BLOCKED** |

## 8. Verbleibende Findings / nächster Schritt

1. Autorisierte Vercel-Preview für den Feature-Branch freigeben und deployen.
2. Auf der Preview 14/14 HTTP 200, unbekannte Pfade HTTP 404, `noindex`, Canonical/hreflang/Sitemap und Preview-Schutz prüfen.
3. Menschliche medizinische Fachprüfung der 14 markierten Aussagen durchführen.
4. Keine GSC-/Suchvolumendaten verfügbar; **keine Reichweitensteigerung behauptet**.
5. Kein Main-Merge, kein Production-Deployment.

**Evidenz:**  
`docs/reports/assets/MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-02H/preview-acceptance.json`  
`docs/reports/assets/MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-02H/medical-review-checklist.json`  
`docs/reports/assets/MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-02/cross-browser-evidence.json`  
`docs/reports/assets/MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-01/seo-test-evidence.json`
