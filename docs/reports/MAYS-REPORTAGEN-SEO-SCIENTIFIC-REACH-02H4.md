# MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-02H4 — Controlled Preview Acceptance

**Zielstatus erreicht:** `TECHNICALLY VERIFIED — MEDICAL REVIEW PENDING`  
**Einmaliges Preview-Deployment:** `dpl_CYrNYww6kG9PQWBCPNknzsAt8FjG`  
**Production:** unverändert; kein Main-Merge, keine Promotion, keine Search-Console-Mutation.

## 1. Preflight

| Element | Wert |
|---|---|
| Remote-HEAD | `58f6106f5288d0e40270414163e7458aaa9290b6` |
| `origin/main` | `b19893fb13691ec4d222954588ed85c4f8baa370` |
| GitHub CI | Run `46679114562`, push, **completed / success**, exakt `58f6106` |
| Clean-Build-Evidence | PASS (77 Unit-Tests, `npm ci`/`verify`/`build`) |
| Vercel Scope / Projekt | `maymilly` / `mays-reportage` |
| Vorherige Preview für `58f6106` | keine |
| Geschützte I18N-Dateien | unverändert, nicht committet |

## 2. Preview-Deployment

Es existierte keine Preview für `58f6106`. Daher wurde genau **ein** Deployment aus dem sauberen, isolierten Worktree `mays-reportage-02h3-final` ausgeführt:

| Element | Wert |
|---|---|
| Deployment-ID | `dpl_CYrNYww6kG9PQWBCPNknzsAt8FjG` |
| URL | `https://mays-reportage-7iqipqr1r-maymilly.vercel.app` |
| Target | `preview` |
| ReadyState | `READY` |
| Production-URL | `null` |
| Aliase | keine |
| Deployment Protection | keine aktive Schutzblockade |
| Quelle | `58f6106`, sauberer Worktree |
| Retry | **kein Retry** |

## 3. HTTP- und SEO-Abnahme — PASS

| Prüfung | Ergebnis |
|---|---|
| 14 gültige DE/EN-Routen | **14/14 HTTP 200** |
| Unbekannter deutscher Pfad | **HTTP 404** |
| Unbekannter englischer Pfad | **HTTP 404** |
| 404-Fehlerseite | `noindex`, `X-Robots-Tag: noindex`, **kein Canonical** |
| Preview-Indexierungsschutz | `X-Robots-Tag: noindex` auf allen 14 Routen |
| Canonical | auf allen 14 Routen vorhanden, Host `mays-reportage.vercel.app` |
| hreflang DE/EN | vorhanden und konsistent |
| Sitemap | 14 URLs, gleicher Canonical-Host |
| JSON-LD | auf allen 14 Routen parsebar |
| Reportage-JSON-LD | `NewsArticle`, **27 Citations**, `dateModified`, `keywords`, `about`, `mentions` |
| Trailing-Slash-Redirects | 308 auf kanonische URL ohne Slash |

## 4. Statisches HTML, React & Mobile — PASS

| Prüfung | Ergebnis |
|---|---|
| 27 Referenzen im initialen HTML | **27/27** |
| `<noscript>`-Fallback | nicht vorhanden |
| `#root` im initialen HTML | 1 |
| Kapitel, Glossar, Quellen, medizinischer Hinweis ohne JS | vorhanden |
| React H1 nach Mount | **1** (keine Duplizierung) |
| Quellen / weiterführende Referenzen | 14 + 13 = **27** |
| DOI-Links | vorhanden |
| Glossar / medizinischer Hinweis | vorhanden |
| Sprachumschaltung | vorhanden |
| Console-/JavaScript-Fehler | **0** |
| Fehlgeschlagene Requests | **0** |
| Mobile 390 px | kein horizontaler Overflow |
| Englische Version | 1 H1, `lang="en"` |

**Tour/Dashboard live:** `/profil` ist keine der 14 öffentlichen statischen Routen und liefert serverseitig korrekt 404. Die React-Route wurde clientseitig über History-Navigation geprüft: Demo-Banner erscheint, zeigt die deutschen Tour-Texte, Close-Label „Schließen“, und das Einklappen wechselt auf `● DEMO [+]` inklusive lokalem Zustand. EN-Tour/Dashboard sind durch die 77 Unit-/Contract-Tests abgedeckt.

## 5. Wissenschaftliche Baseline — PASS

| Kennzahl | Wert |
|---|---:|
| Referenzen | 27 |
| Suchbegriffe | 202 |
| Entitäten | 49 |
| Suchintentionen | 13 |
| Kapitel-Matches | 117 |
| Matching-Validierungsfehler | 0 |
| Medizinisch zu prüfende Aussagen | 14 |

## 6. Production Isolation & geschützte Dateien — PASS

- Production-Deployment unverändert: `dpl_9jDboV28Q6nfZj41vGiEJDJeSGvb`, `production`, `READY`.
- Production-Aliase unverändert: `mays-reportage.vercel.app`, `mays-reportage-maymilly.vercel.app`, `mays-reportage-git-main-maymilly.vercel.app`.
- `origin/main` unverändert: `b19893f`.
- Kein Main-Merge, kein Production-Deployment, keine Promotion, keine Search-Console-Mutation.
- Preview hat keine Aliase und keine Production-URL.

Geschützte I18N-Hashes unverändert:

```text
be9217f9… de.ts
76d74e14… en.ts
be003706… types.ts
```

## 7. Acceptance Gate

| Dimension | Status |
|---|---|
| `TECHNICAL_READINESS` | **PASS** |
| `CROSS_BROWSER_ACCEPTANCE` | **PASS** |
| `HTTP_STATUS_ACCEPTANCE` | **PASS** |
| `SEO_PREVIEW_ACCEPTANCE` | **PASS** |
| `PRODUCTION_ISOLATION` | **PASS** |
| `MEDICAL_CONTENT_REVIEW` | **REQUIRES_MEDICAL_REVIEW** |
| `PRODUCTION_READINESS` | **MEDICAL REVIEW PENDING** |

## 8. Abschluss

**`TECHNICALLY VERIFIED — MEDICAL REVIEW PENDING`**

Die technische und SEO-Abnahme der kontrollierten Preview ist erfolgreich. Eine Production-Freigabe ist damit **nicht** erteilt: Die 14 medizinischen Aussagen bleiben `REQUIRES_MEDICAL_REVIEW`, und es erfolgte keine medizinische Fachfreigabe.

**Evidenz:** `docs/reports/assets/MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-02H4/preview-acceptance.json`
