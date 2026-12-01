# MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-02H2 — Controlled Preview Deployment & Acceptance

**Gesamtstatus:** `BLOCKED` — STOP vor dem genehmigten Preview-Deployment, weil der freigegebene Commit `5fe58c8` im sauberen Worktree nicht baut.

## 1. Freigabe und Preflight

Die Freigabe für **ein einmaliges Preview-Deployment** von `5fe58c8` wurde berücksichtigt. Es wurde **kein** Production-Deployment, **kein** Main-Merge und **keine** Domain-/Promotion-Änderung ausgeführt.

| Element | Wert |
|---|---|
| Branch | `feature/mays-reportagen-seo-scientific-reach-01` |
| Freigegebener Commit | `5fe58c876437f40c7100d56ed69705d2cd8ea9be` |
| Remote-HEAD | `5fe58c8` |
| `origin/main` | `b19893fb13691ec4d222954588ed85c4f8baa370` — unverändert |
| Vercel Scope | `maymilly` |
| Vercel Projekt | `mays-reportage` |
| Projekt-ID | `prj_ffLDjZN3jnvpKADLoAVn18feQRqz` |
| Production-Deployment vorher | `dpl_9jDboV28Q6nfZj41vGiEJDJeSGvb` |
| Production-Aliase vorher | `mays-reportage.vercel.app`, `mays-reportage-maymilly.vercel.app`, `mays-reportage-git-main-maymilly.vercel.app` |
| Isolierter Worktree | `/tmp/opencode/mays-reportage-02h2` @ `5fe58c8`, detached, sauber ausgecheckt |
| Geschützte I18N-Dateien | nicht übernommen, nicht verändert, nicht deployt |

## 2. STOP-Blocker: sauberer Build schlägt fehl

Im isolierten Worktree wurde vor dem Deployment `npm ci && npm run build` ausgeführt:

```text
src/i18n/messages/de.ts(446,5): error TS2353:
'tour' does not exist in type '{ home: ... }'
src/i18n/messages/en.ts(451,5): error TS2353:
'tour' does not exist in type '{ home: ... }'
Error: Command "npm run build" exited with 2
```

**Ursache:** Die committeten Sprachdateien enthalten `tour` und `dashboard` innerhalb des `seo`-Objekts; der committete Typ deklariert `tour`/`dashboard` jedoch auf Root-Ebene. Der lokale Arbeitsbaum baut nur, weil vorbestehende uncommittete Änderungen (`@ts-expect-error` in `de.ts`/`en.ts`, optionale Root-Typen in `types.ts`) diese Lücke verdecken. Diese Änderungen sind ausdrücklich **nicht** Teil des freigegebenen Commits und durften nicht übernommen werden.

Damit ist der freigegebene Commit aus einem sauberen Checkout **nicht buildbar**. Das ist eine Abweichung im Sinne der Vorgabe „Bei Abweichungen STOP“.

## 3. Vercel-Automatic-Preview-Status

Read-only-Prüfung der Vercel-Deployments ergab bereits fehlgeschlagene automatische Preview-Builds für den Branch:

| Deployment-ID | URL | Commit | Target | Status |
|---|---|---|---|---|
| `dpl_APcdgdWkmW3b5ifpEryotq2FD8tS` | `mays-reportage-4mfxpdt82-maymilly.vercel.app` | `5fe58c8` | preview | **ERROR** |
| `dpl_HBmPKEyaYr9oNb4ryBnXpi2vFNFw` | `mays-reportage-hx381435t-maymilly.vercel.app` | `2fdc38f` | preview | **ERROR** |

Das Vercel-Build-Log für `5fe58c8` bestätigt denselben Fehler:

```text
src/i18n/messages/de.ts(446,5): error TS2353: ... 'tour' does not exist ...
src/i18n/messages/en.ts(451,5): error TS2353: ... 'tour' does not exist ...
Error: [BUILD_UTILS_SPAWN_2] Command "npm run build" exited with 2
```

Es existiert daher **keine erfolgreiche Preview-URL** für die Live-Abnahme.

## 4. Controlled Deployment

- **Kein** `vercel deploy` des freigegebenen Commits ausgeführt.
- **Kein** Retry nach dem fehlgeschlagenen Build.
- **Kein** `--prod`, keine Production-Aliase, keine Domainänderung, keine Projekt-/Secret-Änderung.
- Der Link-/Dry-Run diente nur der Preflight; es wurde kein Preview-Deployment erzeugt.

## 5. Production Isolation — PASS

Read-only nach dem STOP geprüft:

- Production-Deployment-ID unverändert: `dpl_9jDboV28Q6nfZj41vGiEJDJeSGvb`.
- Production-Aliase unverändert.
- `origin/main` unverändert: `b19893f`.
- Keine Production-Promotion, kein Main-Merge, keine Search-Console-Mutation.
- Beide fehlgeschlagenen Preview-Deployments sind Preview-Targets und haben keine Production-Aliase.

## 6. Live Preview Acceptance

**Nicht durchgeführt.** Ohne erfolgreiche Preview-URL sind HTTP-Status, 404-Verhalten, Preview-SEO, Crawlability und React-Interaktivität auf der Preview nicht prüfbar.

Die vorhandenen lokalen PASS-Evidence bleiben gültig, ersetzen aber keinen Preview-Nachweis:

- 14/14 gültige Routen lokal HTTP 200.
- 27/27 Referenzen im initialen Reportage-HTML.
- Chromium 97/97, Firefox 93/4 Skips, WebKit 93/4 Skips (offizieller Playwright-Container).
- 69 Unit-Tests, 0 Scientific-Validation-Fehler.

## 7. Final Acceptance Gate

| Dimension | Status |
|---|---|
| `TECHNICAL_READINESS` | **BLOCKED** — freigegebener Commit baut clean nicht |
| `CROSS_BROWSER_ACCEPTANCE` | **PASS** — bestehende Evidence |
| `HTTP_STATUS_ACCEPTANCE` | **BLOCKED** — keine erfolgreiche Preview |
| `SEO_PREVIEW_ACCEPTANCE` | **BLOCKED** — keine erfolgreiche Preview |
| `PRODUCTION_ISOLATION` | **PASS** — Production-ID/Aliase/main unverändert |
| `MEDICAL_CONTENT_REVIEW` | **REQUIRES_MEDICAL_REVIEW** — 14 Aussagen unverändert |
| `PRODUCTION_READINESS` | **BLOCKED** |

## 8. Nächster erforderlicher Schritt

Der Owner muss entscheiden, ob die vorbestehende I18N-`tour`/`dashboard`-Typinkonsistenz in einem **neuen, separat freigegebenen Commit** korrekt behoben wird (z. B. `tour`/`dashboard` aus `seo` herauslösen oder Typstruktur anpassen). Danach ist ein neuer Commit und eine neue Preview-Freigabe erforderlich.

**Keine eigenständige Wiederholung, kein Main-Merge, kein Production-Deployment, keine Promotion.**

**Evidenz:** `docs/reports/assets/MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-02H2/preflight-blocker.json`
