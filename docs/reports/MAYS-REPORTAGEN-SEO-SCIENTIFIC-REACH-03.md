# MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-03 — Production Release

**Status:** `RELEASED TO PRODUCTION — GOOGLE INDEXING & REACH MONITORING READY`

## 1. Release-Daten

| Element | Wert |
|---|---|
| Finaler Main-Commit | `f0067928b5475edf05e6f170212b8a665c90bb67` |
| Production-Deployment | `dpl_G91Uz6PNky3imbkkgzi53hGJ5ezt` |
| Production-URL | `https://mays-reportage.vercel.app` |
| Deployment-URL | `https://mays-reportage-3prpyoeo1-maymilly.vercel.app` |
| Target | `production` |
| Status | `READY` |
| Deployment-Quelle | automatische Vercel-Git-Integration, `main` |
| Manuelles Deployment | nein |
| Rollback-Referenz | `dpl_9jDboV28Q6nfZj41vGiEJDJeSGvb` (vorherige Production) |

## 2. Preflight und Release Gate

- `origin/main` war `b19893f`; der Feature-Branch war ein direkter Nachfahre und konnte kontrolliert fast-forward integriert werden.
- `f006792` ist der finale Release-Commit; die Commits nach der abgenommenen Preview `dpl_CYrNYww6kG9PQWBCPNknzsAt8FjG` (`58f6106`) sind ausschließlich Dokumentationsänderungen.
- GitHub CI für den main-Push: Run `46699164266`, **completed / success**.
- Clean Build im frischen Worktree `mays-reportage-03rc`: `npm ci`, `npm run verify`, `npm run build` **PASS**, 77 Unit-Tests, 14 statische Routen.
- Security: keine neuen relevanten Findings; `npm audit --omit=dev` weiterhin 0.

## 3. SEO Release Scope Reconciliation

Der Owner hat die externe medizinische Fachprüfung als **allgemeines SEO-Release-Gate aufgehoben**. Das ist keine medizinische Fachfreigabe und keine Bestätigung individueller Behandlungsaussagen.

Beibehalten wurden:

- wissenschaftliche Quellenangaben und Originalpublikationen,
- DOI-Verlinkungen,
- sachliche Zusammenfassungen und Evidenzniveaus,
- Einschränkungen und bestehende medizinische Sicherheitshinweise,
- die historische Kennzeichnung der 14 Aussagen als `REQUIRES_MEDICAL_REVIEW`.

Die 14 Aussagen wurden anhand der bestehenden Evidence ausschließlich auf Quellenwiedergabe geprüft; es wurden keine neuen medizinischen Behauptungen ergänzt. Es wird keine externe medizinische Prüfung behauptet. Eine spätere unabhängige medizinische Zusammenarbeit bleibt möglich.

## 4. Wissenschaftliche SEO-Baseline

| Kennzahl | Wert |
|---|---:|
| Wissenschaftliche Referenzen | 27 |
| Suchbegriffe DE/EN | 202 |
| Wissenschaftliche Entitäten | 49 |
| Suchintentionen | 13 |
| Semantische Kapitel-Matches | 117 |
| Matching-Validierungsfehler | 0 |
| Statische DE/EN-Routen | 14 |
| Medizinisch markierte Aussagen | 14 |

## 5. Production HTTP & SEO Acceptance — PASS

| Prüfung | Ergebnis |
|---|---|
| 14 gültige DE/EN-Routen | **14/14 HTTP 200** |
| Unbekannte DE/EN-Pfade | **HTTP 404** |
| Gültige Seiten `robots` | `index,follow` |
| Fehlerseite | `noindex`, kein Canonical |
| Preview-`X-Robots-Tag: noindex` auf Production | **nicht vorhanden** |
| Canonical | Production-Domain auf allen 14 Routen |
| hreflang DE/EN | konsistent |
| Sitemap | 14 kanonische URLs |
| robots.txt | Crawling erlaubt |
| Google-Verifikationsdateien | HTTP 200 |
| Initiales HTML | 27/27 Referenzen, 1 `#root`, kein `<noscript>` |
| JSON-LD | valide auf allen 14 Routen |
| Reportage-JSON-LD | `NewsArticle`, 27 Citations |
| React-Mount | je 1 H1, 14 Quellen + 13 weiterführende Referenzen |
| Mobile 390 px | kein horizontaler Overflow |
| JavaScript | keine Console-/Page-/Request-Fehler |
| Googlebot-UA | HTTP 200, `index,follow`; 404 für unbekannte Pfade |
| Tour | Demo-Banner und Einklappen live geprüft |

## 6. Google Search Console

**Status:** `ACCESS_REQUIRED` — kein autorisierter GSC-Zugang in dieser Umgebung.

Manuelle Schritte nach Freigabe:

1. Property `https://mays-reportage.vercel.app/` öffnen.
2. Sitemaps → `https://mays-reportage.vercel.app/sitemap.xml` einreichen/aktualisieren.
3. URL-Prüfung DE: `https://mays-reportage.vercel.app/reportagen/bakteriophagen`.
4. URL-Prüfung EN: `https://mays-reportage.vercel.app/en/reportages/bacteriophages`.
5. Für beide URLs **einmalig** „Indexierung beantragen“.
6. Keine wiederholten Indexierungsanfragen und keine Property-Konfigurationsänderungen.

Es wurden keine Indexierungs-, Ranking- oder Reichweitendaten erfunden.

## 7. Offene Findings / Monitoring

- Kein autorisierter Google-Search-Console-Zugang; Sitemap-Einreichung und Indexierungsanfrage stehen aus.
- Die 14 medizinischen Aussagen bleiben historisch `REQUIRES_MEDICAL_REVIEW`; das ist kein SEO-Release-Gate mehr, aber auch keine medizinische Freigabe.
- Die frühere automatische Preview aus 02I (`dpl_8ZJA8mATeyA5QQj5uRx2Hhv5QY8z`) ist nicht Production und wurde nicht promotet.
- Monitoring: 7/28/90 Tage nach Indexierung; Suchanfragen, Impressionen, Klicks, CTR, Position, indexierte DE/EN-Seiten, technische Fehler und Quellenaktualität.

## 8. Rollback

Falls eine kritische Production-Regression auftritt:

- vorherige Production `dpl_9jDboV28Q6nfZj41vGiEJDJeSGvb` im Vercel-Dashboard als Rollback-Referenz verwenden,
- keine eigenständigen wiederholten Deployments,
- Regression mit konkreter Evidenz dokumentieren und Owner entscheiden lassen.

## 9. Final Acceptance Gate

| Dimension | Status |
|---|---|
| `CLEAN_BUILD` | **PASS** |
| `CI_ACCEPTANCE` | **PASS** |
| `SCIENTIFIC_BASELINE` | **PASS** |
| `PRODUCTION_DEPLOYMENT` | **PASS** |
| `PRODUCTION_HTTP_ACCEPTANCE` | **PASS** |
| `PRODUCTION_SEO_ACCEPTANCE` | **PASS** |
| `GOOGLE_CRAWLABILITY` | **PASS** |
| `SITEMAP_SUBMISSION` | **ACCESS_REQUIRED** |
| `GOOGLE_INDEXING` | **PENDING** |
| `ORGANIC_REACH_MONITORING` | **READY** |

**Ergebnis:** `RELEASED TO PRODUCTION — GOOGLE INDEXING & REACH MONITORING READY`

**Evidenz:** `docs/reports/assets/MAYS-REPORTAGEN-SEO-SCIENTIFIC-REACH-03/production-acceptance.json`
