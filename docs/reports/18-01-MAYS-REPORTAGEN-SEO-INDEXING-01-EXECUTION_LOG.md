# MAYS-REPORTAGEN-SEO-INDEXING-01 — Execution Log

**Status:** COMPLETE (READ-ONLY Audit abgeschlossen)
**Auditdatum:** 24.11.2026, 10:51–12:05 UTC
**Bericht:** [18-02-MAYS-REPORTAGEN-SEO-INDEXING-01-REPORT.md](18-02-MAYS-REPORTAGEN-SEO-INDEXING-01-REPORT.md)

---

## 1. Current status

COMPLETE. Alle geplanten Auditabschnitte sind abgeschlossen. Es wurden **keine
Produktcode-Änderungen**, kein Deployment, kein Push, keine neue
Indexierungsanfrage und keine Sitemap-Einreichung durchgeführt.

## 2. Audit date/time

24.11.2026. Erster produktiver Abruf 10:51 UTC, letzte Prüfung ca. 12:05 UTC.

## 3. Current Git branch and HEAD

- Branch: `main`
- Lokaler HEAD: `eafd8bfedf29ae8a05677f43f517bcf419ac1117`
  (`docs(i18n): finalize quality-gate commit hashes`, 22.11.2026)
- `origin/main`: `8dc8e13f0ef7c6115113abb7860cbf8191fab5c2`
  (`docs(seo): record GSC-02 verification preparation`, 17.11.2026)
- Produktionsstand: `8dc8e13`, byte-genau gegen Clean-Build geprüft
- Lokaler HEAD ist 9 Commits vor `origin/main` (I18N-01/02, nicht deployt)

## 4. Audit scope

Produktive URLs `/`, `/reportagen`, `/reportagen/bakteriophagen`, `/ueber-uns`,
`/bildnachweis`, `/impressum`, `/datenschutz`; `robots.txt`, `sitemap.xml`,
statischer HTML-Generator, Canonicals, initiales HTML vs. JS-Rendering,
Soft-404, Content-/Struktur-Signale, GSC-Angaben (nur Nutzervorgabe).

Nicht im Scope: Produktcode-Änderungen, Deployment, GSC-Schreibzugriffe,
wissenschaftliche Inhalte, Rechtstexte.

## 5. Completed audit sections

- [x] Pflichtdokumente gelesen: `AGENTS.md`, `AI_AUDITLOG.md`,
      `AI_AUDITINDEX.md`, `docs/RELEASE-GATE.md`, `docs/RELEASE-CHECKLIST.md`,
      `docs/SEO-AUDIT-MARKETING-01.md`
- [x] Git-/Deployment-Baseline inkl. Byte-Vergleich Produktion ↔ `8dc8e13`
- [x] HTTP-Status, Redirects, Content-Type, Header aller 7 URLs
- [x] Canonical, Meta-Robots, X-Robots-Tag, Titel, Description pro URL
- [x] `robots.txt` und `sitemap.xml` inkl. Abgleich mit veröffentlichten Routen
- [x] Initiales HTML ohne JavaScript (Head + Body) aller 7 URLs
- [x] Browser-Rendering mit JavaScript (Desktop, Mobile 390 px, Googlebot-UA)
- [x] H1/H2-Struktur, Quellen, interne Links, Bilder/Alt-Texte
- [x] Soft-404-Stichproben (5 unbekannte Pfade)
- [x] Content-/Struktur-Befund (Titel, Descriptions, Datum, KI-/Medizinhinweise)
- [x] Build, Unit-Tests, SEO-/Static-HTML-E2E-Tests
- [x] Priorisierte Empfehlungen und GO/NO-GO

## 6. Actual findings

1. **Kein technischer Indexierungsblocker.** Alle 7 Routen HTTP 200, kein
   Redirect, `text/html; charset=utf-8`, selbstreferenzielles Canonical,
   `index,follow`, kein `X-Robots-Tag`.
2. **Initiales HTML enthält 0 Zeichen redaktionellen Inhalt.** `<body>` ist
   `<div id="root"></div>`; nur Head-Metadaten sind statisch. Mit JS rendert
   Chromium vollständig (Reportage 16.414 Zeichen, 7 Kapitel, 14 Quellen,
   39 interne Links, 0 Konsolen-/Netzwerkfehler).
3. **Soft-404 vorhanden:** unbekannte Pfade liefern 200 mit Startseiten-HTML
   (`canonical: /`, `index,follow`); erst JS setzt `noindex`. Kein
   `X-Robots-Tag`, keine echte 404-Antwort.
4. **Sitemap konsistent, aber `lastmod` veraltet:** 7 URLs, alle 200, keine
   Entwürfe; `lastmod` durchgängig 2026-11-14, Startseite jedoch am 15.11.2026
   geändert.
5. **H1-Schwächen:** Startseiten-H1 „Bacteria can be fought." (englisch auf
   deutscher Seite); Über-uns-H1 ist der Claim statt „Über uns".
6. **Aktualisierungsdatum fehlt:** kein sichtbares „Aktualisiert", keine
   `<time>`-Elemente, `dateModified` = `datePublished` (2026-11-14).
7. **JSON-LD ausbaufähig:** `NewsArticle` ohne `author`/`mainEntityOfPage`,
   `publisher` ohne `url`/`logo`, kein `BreadcrumbList`.
8. **Kein Google-Nachweis zur Ursache:** GSC-Status „Gecrawlt – zurzeit nicht
   indexiert" ist ohne GSC-Zugang nicht auf eine Einzelursache zurückführbar.
9. **Deployment-Drift:** lokaler HEAD erzeugt 14 Routen und 14-URL-Sitemap;
   Produktion hat 7. Sitemap und Build müssen atomar deployt werden.
10. Positive Befunde: eindeutige Titel/Descriptions, korrekte Canonicals,
    funktionierende interne Verlinkung, 14 Quellen, KI-Kennzeichnung,
    medizinischer Hinweis, mobile Nutzung ohne Überlauf.

## 7. Evidence / file references

- Rohbelege: `/tmp/opencode/seo-audit/` (`hdr_*.txt`, `body_*.html`,
  `soft_*.html`, `sitemap.xml`, `render-out.json`, `render-check.mjs`).
- Repo: `vercel.json`, `scripts/generate-static-pages.mjs`,
  `scripts/generate-sitemap.mjs`, `src/content/static-meta.ts`,
  `src/content/reportagen.ts`, `src/lib/seo.ts`,
  `src/pages/NotFoundPage.tsx`, `e2e/seo.spec.ts`, `e2e/static-html.spec.ts`.
- Produktions-Gegenprobe: `git archive 8dc8e13` + `npm run build` → HTML und
  Sitemap byte-identisch zur Produktion.

## 8. Classification

**YELLOW.**

- Technische Indexierbarkeit: GREEN.
- Rendering ohne JS: ORANGE (Inhalt vollständig JS-abhängig).
- Soft-404: ORANGE (dokumentiertes Restrisiko).
- GSC-Indexierung: GRAY (offen, keine Einsicht).
- Gesamt: YELLOW — kein Blocker, aber offene Qualitäts- und Signalpunkte.

## 9. Terraform checks

Nicht anwendbar. Das Repository enthält kein Terraform. Es wurden **keine**
Terraform-Kommandos ausgeführt.

## 10. Git status

Vor Auditbeginn sauber. Nach Audit:

```
?? docs/reports/18-01-MAYS-REPORTAGEN-SEO-INDEXING-01-EXECUTION_LOG.md
?? docs/reports/18-02-MAYS-REPORTAGEN-SEO-INDEXING-01-REPORT.md
 M AI_AUDITINDEX.md
```

(`dist/` ist gitignored; der Build hat keine getrackten Dateien verändert.)

## 11. Files changed

- `docs/reports/18-01-MAYS-REPORTAGEN-SEO-INDEXING-01-EXECUTION_LOG.md` (neu)
- `docs/reports/18-02-MAYS-REPORTAGEN-SEO-INDEXING-01-REPORT.md` (neu)
- `AI_AUDITINDEX.md` (eine Tabellenzeile + Workstream-Link)

## 12. No-change confirmation

**Bestätigt:** Keine Änderungen an `src/`, `public/` (`robots.txt`,
`sitemap.xml`), `scripts/`, `vercel.json`, Meta-Tags, Canonicals,
wissenschaftlichen Inhalten oder Rechtstexten. Kein Deployment, kein Push,
kein Merge, keine GSC-Überprüfung und keine Sitemap-Einreichung.

## 13. Open questions

- Rendert der Google-Renderer die Seite identisch zu Chromium, und zu welchem
  Zeitpunkt? Ohne GSC-/URL-Inspection-Einsicht nicht belegbar.
- Welches Ergebnis liefert die am 24.11.2026 gestartete GSC-Überprüfung?
- Wird die I18N-Version (14 Routen) atomar deployt, bevor die Sitemap mit
  `/en`-URLs veröffentlicht wird?

## 14. Risks

- JS-only-Inhalt: Indexierung hängt vollständig an der Rendering-Phase.
- Soft-404: 200 + Home-Canonical für unbekannte Pfade; unnötiges Crawl-Signal.
- Veraltetes `lastmod` und fehlendes `dateModified`: schwächere Frische-Signale.
- Deployment-Drift: 14-URL-Sitemap darf nicht ohne EN-Build live gehen.
- GSC-Überprüfung könnte ohne weitere Maßnahmen erneut „nicht indexiert"
  ergeben; das ist kein technischer Fehler, aber ein offener Status.

## 15. Recommended next actions

1. GSC-Überprüfung abwarten; Ergebnis dokumentieren; nicht erneut auslösen.
2. Separates Umsetzungspaket freigeben für: Pre-Rendering des Body-Inhalts,
   echte 404-Antworten, H1-Schärfung, `lastmod`/`dateModified`, JSON-LD
   (`author`, `mainEntityOfPage`, `BreadcrumbList`).
3. I18N-Deployment nur atomar mit 14-URL-Sitemap; danach separate
   Sitemap-Einreichung nach Freigabe.
4. Nach Umsetzung Produktions-Retest mit denselben HTTP-/Rendering-Checks.

## 16. Current resume point

Audit abgeschlossen. Resume-Punkt für ein Folgepaket: Abschnitt 10 des Berichts
(`docs/reports/18-02-MAYS-REPORTAGEN-SEO-INDEXING-01-REPORT.md`), P1-Maßnahmen.
