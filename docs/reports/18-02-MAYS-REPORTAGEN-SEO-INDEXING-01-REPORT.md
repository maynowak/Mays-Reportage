# MAYS-REPORTAGEN-SEO-INDEXING-01 — SEO-Indexierungsbericht

**Stand:** 24.11.2026
**Typ:** READ-ONLY Audit (keine Produktcode-Änderungen, kein Deployment, kein Push)
**Produktionsdomain:** https://mays-reportage.vercel.app
**Ausführungslog:** [18-01-MAYS-REPORTAGEN-SEO-INDEXING-01-EXECUTION_LOG.md](18-01-MAYS-REPORTAGEN-SEO-INDEXING-01-EXECUTION_LOG.md)

---

## 1. Executive Summary

Die Produktionsseite ist **technisch indexierbar**. Alle sieben öffentlichen Routen
liefern HTTP 200 ohne Redirect, mit selbstreferenziellem Canonical, `robots:
index,follow`, ohne `X-Robots-Tag`, mit eindeutigem Titel und eindeutiger
Meta-Description. `robots.txt` erlaubt Crawling, die Sitemap enthält exakt die
veröffentlichten Routen.

Der zentrale Befund ist ein **Rendering-Befund, kein Blocker**: Das initiale
HTTP-HTML enthält nur den `<head>` und `<div id="root"></div>`. **Ohne JavaScript
sind 0 Zeichen redaktioneller Text vorhanden.** Mit JavaScript rendert Chromium
vollständig (Startseite 3.923 Zeichen, Reportage 16.414 Zeichen, 14 Quellen,
39 interne Links, keine Konsolen- oder Netzwerkfehler). Google kann diese Seite
grundsätzlich rendern; ein technischer Ausschluss liegt nicht vor.

Zusätzlich besteht das bereits dokumentierte **Soft-404-Restrisiko**: Unbekannte
Pfade liefern HTTP 200 mit der Startseiten-HTML (`canonical: /`, `index,follow`);
erst JavaScript setzt `noindex`. Das erklärt die Nicht-Indexierung der Startseite
nicht, ist aber ein unnötiges Signalproblem.

Die wahrscheinlichste Erklärung für „Gecrawlt – zurzeit nicht indexiert" ist die
**normale Bewertungsphase einer sehr neuen, kleinen Seite** (Erstveröffentlichung
14.11.2026, Crawl 17.11.2026) in Kombination mit **JS-only-Inhalt**. Ohne
Search-Console-Einsicht ist keine einzelne Ursache belegbar; die Entscheidung wird
deshalb nicht einseitig zugeschrieben.

**Technische Indexierbarkeit: GO.** **Aussage „Seite ist indexiert": NO-GO**
(nicht belegt, GSC-Überprüfung noch offen).

---

## 2. Git-/Deployment-Baseline

| Element | Wert | Nachweis |
| --- | --- | --- |
| Lokaler Branch | `main` | `git branch --show-current` |
| Lokaler HEAD | `eafd8bf` (22.11.2026, `docs(i18n): finalize quality-gate commit hashes`) | `git rev-parse --short HEAD` |
| `origin/main` | `8dc8e13` (17.11.2026, `docs(seo): record GSC-02 verification preparation`) | `git rev-parse --short origin/main` |
| Arbeitsbaum | sauber vor Auditbeginn | `git status --porcelain` |
| Produktionsstand | `8dc8e13` | Repo-Angabe in `docs/RELEASE-GATE.md`; **byte-genau bestätigt** (siehe unten) |
| Deployment | `dpl_Er3ta4iZDbG1aFs4qdoHFza861u1`, READY | `docs/RELEASE-GATE.md` |

**Byte-genauer Produktionsnachweis:** Ein Clean-Build aus `git archive 8dc8e13`
erzeugt exakt dieselben HTML-Dateien wie die Produktion:

```
diff <(curl -sS https://mays-reportage.vercel.app/) dist/index.html
→ IDENTICAL
diff <(curl -sS https://mays-reportage.vercel.app/reportagen/bakteriophagen) dist/reportagen/bakteriophagen.html
→ IDENTICAL
diff <(curl -sS .../sitemap.xml) <(git show 8dc8e13:public/sitemap.xml)
→ SITEMAP IDENTICAL
```

Asset-Hashes stimmen ebenfalls: Produktion und `8dc8e13`-Build liefern
`/assets/index-CTgFXF8N.js` und `/assets/index-B8qKUr4B.css`.

**Wichtig — Drift:** Der lokale HEAD ist **9 Commits vor** `origin/main`. Diese
Commits (I18N-01/02) sind **nicht deployt**. Lokal entstehen 14 Routen (7 DE, 7 EN)
und eine 14-URL-Sitemap; in Produktion existieren 7 Routen und eine 7-URL-Sitemap.
Alle produktiven Befunde in diesem Bericht beziehen sich auf `8dc8e13`.

---

## 3. Search-Console-Ausgangslage

Es besteht **kein berechtigter Read-only-Zugang** zur Google Search Console. Es
wurden **keine** GSC-Daten abgefragt, keine Überprüfung ausgelöst, keine Sitemap
eingereicht und keine Einstellung geändert. Verwendet werden ausschließlich die
vom Auftraggeber bereitgestellten Angaben:

| Angabe | Wert |
| --- | --- |
| Status Startseite | Gecrawlt – zurzeit nicht indexiert |
| Letzter Crawl | 17.11.2026 |
| Indexierungsüberprüfung gestartet | 24.11.2026 |
| Überprüfungen | eine ausstehend |
| Fehlgeschlagene Überprüfungen | keine |

Einordnung: „Gecrawlt – zurzeit nicht indexiert" bedeutet, dass Google die URL
abgerufen hat und sie **nicht** in den Index aufgenommen hat. Das ist **kein**
technischer Ausschluss und **kein** Crawl-Fehler. Es ist typisch für neue Domains,
sehr kleine Seiten und Inhalte, die Google noch bewertet.

Eine Stichprobe über die Suchintegration des Audit-Werkzeugs am 24.11.2026 listete
Startseite, Bildnachweis und Reportage. Das ist **kein Google-Nachweis** (anderer
Index) und wird hier nicht als Indexierungsbeleg gewertet.

---

## 4. Technischer Crawling-Befund

Alle Abrufe am 24.11.2026, `curl` gegen `https://mays-reportage.vercel.app`,
User-Agent Standard und zusätzlich Googlebot.

| URL | Status | Redirects | Content-Type | Canonical | Meta-Robots | X-Robots-Tag | Titel | Desc-Länge | Indexierbar | Intern verlinkt |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 200 | 0 | `text/html; charset=utf-8` | `https://mays-reportage.vercel.app/` | `index,follow` | fehlt | Mays-Reportagen — Geschichten, die bewegen. | 159 | ja | ja (12 int. Links) |
| `/reportagen` | 200 | 0 | `text/html; charset=utf-8` | `…/reportagen` | `index,follow` | fehlt | Alle Reportagen — Mays-Reportagen | 89 | ja | ja (11) |
| `/reportagen/bakteriophagen` | 200 | 0 | `text/html; charset=utf-8` | `…/reportagen/bakteriophagen` | `index,follow` | fehlt | Bakteriophagen gegen resistente Bakterien — Mays-Reportagen | 88 | ja | ja (39) |
| `/ueber-uns` | 200 | 0 | `text/html; charset=utf-8` | `…/ueber-uns` | `index,follow` | fehlt | Über uns — Mays-Reportagen | 133 | ja | ja (11) |
| `/bildnachweis` | 200 | 0 | `text/html; charset=utf-8` | `…/bildnachweis` | `index,follow` | fehlt | Bildnachweis — Mays-Reportagen | 81 | ja | ja (11) |
| `/impressum` | 200 | 0 | `text/html; charset=utf-8` | `…/impressum` | `index,follow` | fehlt | Impressum — Mays-Reportagen | 99 | ja | ja (11) |
| `/datenschutz` | 200 | 0 | `text/html; charset=utf-8` | `…/datenschutz` | `index,follow` | fehlt | Datenschutz — Mays-Reportagen | 134 | ja | ja (11) |

Weitere geprüfte Punkte:

- **Googlebot-UA:** identische Antwort (kein Cloaking), HTTP 200, Rendering
  vollständig.
- **HTTP → HTTPS:** `http://mays-reportage.vercel.app/` → HTTP 308,
  `Location: https://mays-reportage.vercel.app/`.
- **Trailing Slash:** `/impressum/` und `/reportagen/bakteriophagen/` → HTTP 308
  auf die Variante ohne Slash (`trailingSlash: false`).
- **`/index.html`:** HTTP 200, Canonical `/` (konsolidiert, kein Duplikatrisiko).
- **`www.`-Host:** nicht konfiguriert (TLS-Fehler). Für `vercel.app` erwartbar,
  kein Indexierungsproblem, da keine internen Links auf `www.` zeigen.
- **`Cache-Control` HTML:** `public, max-age=0, must-revalidate` — für sich
  aktualisierende Seiten korrekt.
- **Meta-Tags nach Hydration:** genau ein `<meta name="robots">`, ein Canonical,
  eine Description, ein `og:title` pro Seite. Das zusätzliche `<title>` auf der
  Reportage sitzt in einem **Inline-SVG** (Titel der Phagenzyklus-Grafik), nicht im
  `<head>` — kein Duplikat des Dokumenttitels.

**Bewertung: NO ISSUE** für Status, Redirects, Content-Type, Canonical,
Meta-Robots, X-Robots-Tag, Titel, Descriptions und interne Verlinkung.

---

## 5. Rendering-Befund

### A. Initiales HTML ohne JavaScript

| Route | Body-Inhalt ohne JS | Head vollständig? |
| --- | --- | --- |
| `/` | 0 Zeichen, nur `<div id="root"></div>` | ja (Title, Desc, Canonical, robots, OG, Twitter, JSON-LD) |
| `/reportagen` | 0 Zeichen | ja |
| `/reportagen/bakteriophagen` | 0 Zeichen | ja |
| `/ueber-uns` | 0 Zeichen | ja |
| `/bildnachweis`, `/impressum`, `/datenschutz` | 0 Zeichen | ja |

Das initiale HTML ist 2.921–3.972 Byte groß. `scripts/generate-static-pages.mjs`
schreibt ausschließlich **Metadaten** in `dist/<route>.html`; der `<body>` bleibt
die leere React-Wurzel. Es gibt keinen Pre-Render- oder `noscript`-Fallback.

**Folge:** Crawler ohne JS-Ausführung sehen Titel, Description, Canonical,
Social-Metadaten und JSON-LD, aber **keinen redaktionellen Text, keine Überschriften,
keine Quellen und keine internen Textlinks**.

### B. Gerenderte Seite mit JavaScript (Chromium via Playwright, Desktop + Mobile 390 px)

| Route | Textzeichen | H1 | H2 | Bilder (ohne Alt) | Interne Links | JSON-LD |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 3.923 | 1 | 9 | 2 (0) | 12 | `WebSite` |
| `/reportagen` | 1.608 | 1 | 5 | 1 (0) | 11 | `CollectionPage` |
| `/reportagen/bakteriophagen` | 16.414 | 1 | 15 | 1 (0) | 39 | `NewsArticle` |
| `/ueber-uns` | 2.741 | 1 | 8 | 0 | 11 | – |
| `/bildnachweis` | 2.058 | 1 | 7 | 0 | 11 | – |
| `/impressum` | 1.439 | 1 | 7 | 0 | 11 | – |
| `/datenschutz` | 3.431 | 1 | 9 | 0 | 11 | – |

- **Keine** Konsolenfehler, **keine** fehlgeschlagenen Requests, **keine** defekten
  Bilder, **kein** horizontaler Überlauf bei 390 px.
- Alle sieben Story-Kapitel der Reportage sind im DOM **sichtbar**
  (`display:block`, `visibility:visible`, `opacity:1`), nicht in Tabs oder
  `opacity:0` versteckt. Kapiteltexte 659–3.897 Zeichen.
- Reportage: H1, 7 Kapitel-H2, 14 Quellen (`S1`–`S14`), 16 externe Links (14
  Quellen + Quellcode/Lizenz) mit `rel="noreferrer noopener"`, 39 interne Links,
  Hero-Bild mit Alt-Text und KI-Kennzeichnung („Keine Mikroskopaufnahme").
- Quellen, medizinischer Hinweis und KI-Transparenz sind im gerenderten Text
  vorhanden.

**Bewertung: IMPORTANT.** Der Inhalt ist für Google grundsätzlich renderbar, hängt
aber **vollständig** von der JavaScript-Renderingsphase ab. Das ist kein
technischer Blocker, erhöht jedoch Latenz und Unsicherheit der Indexierung und ist
der einzige strukturelle Unterschied zu einer klassisch serverseitig gerenderten
Seite. Ein Nachweis, dass Googles Renderer die Seite anders als Chromium behandelt,
liegt **nicht** vor.

---

## 6. Sitemap / Canonical / Robots

### `robots.txt`

```
User-agent: *
Allow: /

Sitemap: https://mays-reportage.vercel.app/sitemap.xml
```

HTTP 200, `text/plain`, keine `Disallow`-Regel, Sitemap absolut. Googlebot-UA:
HTTP 200. **NO ISSUE.**

### `sitemap.xml`

- HTTP 200, `application/xml`, 7 URLs.
- Enthält exakt die sieben öffentlichen Routen; keine Entwürfe, keine 404-Route,
  keine Duplikate.
- Canonical-Domain aller Einträge = Produktionsdomain; jede `<loc>` liefert 200.
- Impressum/Datenschutz sind enthalten **und** tatsächlich `index,follow`
  (`isLegalComplete === true`), also konsistent.
- `lastmod` ist für **alle** URLs `2026-11-14`.

**Befund (IMPROVEMENT):** `lastmod` ist veraltet. Die Startseite wurde
nachweislich am 15.11.2026 geändert (`65ae84f`, `8a0d354`), die Sitemap aber am
14.11.2026 erzeugt (`8156f13`). Ein pauschales, nie aktualisiertes `lastmod` ist
kein Fehler, liefert Google aber kein Frische-Signal.

### Canonical-Konsistenz

- Jede der sieben Seiten hat genau ein selbstreferenzielles Canonical auf der
  Produktionsdomain.
- Sitemap-`<loc>`, Canonical und `og:url` stimmen pro Seite überein.
- Keine widersprüchlichen Canonicals, keine relative Canonical-URL.
- **NO ISSUE.**

### Entwürfe

`src/content/reportagen.ts` filtert über `selectPublished()` nach
`status === 'published'`; `src/content/static-meta.ts` baut Sitemap und statische
Seiten aus derselben Liste. Es existiert aktuell genau eine veröffentlichte
Reportage; Entwürfe erhalten weder statische HTML-Datei noch Sitemap-Eintrag.
**NO ISSUE.**

### Deployment-Konsistenz (offen, nicht produktiv wirksam)

Im lokalen HEAD enthält `public/sitemap.xml` bereits **14 URLs** inklusive
`/en`-Routen, und der Build erzeugt 14 statische Seiten. Würde diese Sitemap ohne
den zugehörigen EN-Build deployt, würden URLs beworben, die produktiv nur die
Startseiten-HTML mit `canonical: /` ausliefern. **Sitemap und Build müssen atomar
deployt werden.** Klassifikation: **IMPORTANT (operativ)**.

---

## 7. Content- und Struktur-Befund

| Prüfpunkt | Befund | Klassifikation |
| --- | --- | --- |
| Seitentitel | 7 eindeutige Titel, 26–59 Zeichen, Marke enthalten | NO ISSUE |
| Meta-Descriptions | 7 eindeutige, 81–159 Zeichen, inhaltlich passend | NO ISSUE |
| H1 pro Seite | genau eine H1 pro Seite | NO ISSUE |
| H1-Aussagekraft Startseite | H1 lautet **„Bacteria can be fought."** (englisch) auf einer deutschen Seite; Titel/Description sind deutsch | IMPORTANT |
| H1 Über uns | H1 ist der Claim „Geschichten, die bewegen. Wissen, das bleibt.", nicht „Über uns" | IMPORTANT |
| H2-Struktur | Startseite: derselbe Slogan zweimal als H2 (Positioning + Closing-CTA); Footer nutzt H2 für Navigationsspalten | IMPROVEMENT |
| Reportage-Struktur | 1 H1, 7 Kapitel-H2, 15 H2 gesamt, klare Reihenfolge, Faktencheck + Quellen | NO ISSUE |
| Interne Navigation | Alle 7 Seiten sind von jeder Seite über Header/Footer erreichbar; 7/7 interne URLs HTTP 200 | NO ISSUE |
| Sichtbarkeit im Archiv | Reportage erscheint als Titelgeschichte mit Datum, Lesezeit, Quellenzahl und Link | NO ISSUE |
| Quellenverweise | 14 Quellen mit Label und externem Link, `rel="noreferrer noopener"` | NO ISSUE |
| Publikationsdatum | sichtbar („FORSCHUNG: 14. NOVEMBER 2026"); `article:published_time` + `datePublished` = 2026-11-14 | NO ISSUE |
| Aktualisierungsdatum | **kein** sichtbares „Aktualisiert"; `dateModified` = `datePublished`; keine `<time>`-Elemente | IMPROVEMENT |
| KI-Transparenz | Startseite („TITELMOTIV: KI-ILLUSTRATION"), Bild-Caption („Keine Mikroskopaufnahme"), Bildnachweis, Impressum | NO ISSUE |
| Medizinischer Hinweis | Reportage: „Die Phagentherapie ist … ein Forschungs- und Einzelfallverfahren … nicht als Anleitung zur Selbstbehandlung"; Über uns: vollständiger Disclaimer; Footer: „KEINE MEDIZINISCHE BERATUNG." | NO ISSUE |
| Redaktionelle Nachvollziehbarkeit | Quellen, Studienbezug, Unsicherheiten, Faktencheck, offener Quellcode | NO ISSUE |
| Strukturierte Daten | `WebSite`, `CollectionPage`, `NewsArticle` vorhanden; `NewsArticle` ohne `author`/`mainEntityOfPage`, `publisher` ohne `url`/`logo`, kein `BreadcrumbList` | IMPROVEMENT |

Inhaltlich wurde nichts geändert; wissenschaftliche Aussagen, Quellen und
Rechtstexte blieben unberührt.

---

## 8. Soft-404-Risiko

Geprüfte unbekannte Pfade (24.11.2026):

| Pfad | HTTP | Titel (initial) | Canonical (initial) | Robots (initial) | Nach JS |
| --- | --- | --- | --- | --- | --- |
| `/foobar` | 200 | Mays-Reportagen — Geschichten, die bewegen. | `/` | `index,follow` | 404-UI, `noindex,follow`, Canonical `/404` |
| `/reportagen/unbekannter-slug` | 200 | Mays-Reportagen — Geschichten, die bewegen. | `/` | `index,follow` | „Reportage nicht gefunden", `noindex,follow`, Canonical `/reportagen` |
| `/en` | 200 | Mays-Reportagen — Geschichten, die bewegen. | `/` | `index,follow` | 404-UI (EN existiert produktiv nicht) |
| `/REPORTAGEN` | 200 | Mays-Reportagen — Geschichten, die bewegen. | `/` | `index,follow` | 404-UI |
| `/reportagen/bakteriophagen/xyz` | 200 | Mays-Reportagen — Geschichten, die bewegen. | `/` | `index,follow` | 404-UI |

Ursache ist der Vercel-Rewrite in `vercel.json`: alles außer den bekannten Routen
und den zwei Google-Verifizierungsdateien wird auf `/index.html` umgeschrieben.
Es gibt keine `404.html`, keinen Status 404/410 und keinen `X-Robots-Tag`.

**Bewertung: IMPORTANT (dokumentiertes Restrisiko).**

- Für **rendernde** Crawler ist das Signal korrekt: `noindex,follow`.
- Für **nicht rendernde** Crawler entsteht eine 200-Antwort mit Startseiten-Titel
  und `canonical: /`. Das wird von Google eher als Duplikat der Startseite
  konsolidiert als als eigenständige Soft-404 gewertet — es ist aber ein
  unnötiges Signal und kann Crawl-Budget binden.
- **Nicht ursächlich** für „Startseite nicht indexiert": Die Startseite selbst hat
  ein sauberes, selbstreferenzielles Canonical.

---

## 9. Konkrete Ursachen oder begründete Hypothesen

| Mögliche Ursache | Bewertung | Begründung |
| --- | --- | --- |
| Technisch nicht indexierbar | **ausgeschlossen** | 200, `index,follow`, selbstreferenzielles Canonical, kein `X-Robots-Tag`, robots erlaubt, Sitemap listet |
| Canonical-Problem | **ausgeschlossen für die 7 kanonischen URLs** | Canonical = Sitemap-`loc` = `og:url`, keine Abweichung |
| Crawl-Blockade (robots/Header) | **ausgeschlossen** | `Allow: /`, Googlebot 200, keine Blockade |
| Rendering-Problem | **plausibel, nicht belegt** | Initial 0 Zeichen Inhalt; vollständiger Inhalt erst nach JS. Chromium rendert fehlerfrei, Google-Renderer nicht einsehbar |
| Soft-404 | **vorhanden, aber nicht ursächlich** | betrifft nur unbekannte Pfade, nicht `/` |
| Inhaltliche Qualitäts-/Duplikatsignale | **plausibel** | sehr kleine Seite (1 Reportage), neue Domain, englische H1 auf deutscher Startseite, doppelter Slogan-H2 |
| Google hat trotz Indexierbarkeit noch nicht indexiert | **wahrscheinlichste Einzelerklärung** | Erstveröffentlichung 14.11., Crawl 17.11., Stand 24.11.; „Gecrawlt – zurzeit nicht indexiert" ist bei neuen Seiten üblich |

**Fazit:** Es gibt **keinen belegten technischen Blocker**. Die Entscheidung von
Google ist mit den verfügbaren Daten **nicht auf eine einzelne Ursache**
zurückzuführen. Die Kombination aus JS-only-Inhalt, sehr kleiner Seite und junger
Domain ist die belastbarste Hypothese.

---

## 10. Priorisierte Empfehlungen

Keine Umsetzung in diesem Audit. Empfohlen als **separates Umsetzungspaket**
(z. B. `MAYS-REPORTAGEN-SEO-RENDERING-02`), mit eigener Freigabe.

### P1 — vor der nächsten Indexierungsentscheidung

1. **Body-Pre-Rendering / SSG erweitern (keine Framework-Migration).**
   `scripts/generate-static-pages.mjs` könnte neben dem `<head>` auch H1, Teaser,
   Kapitelüberschriften, Quellenliste und interne Links als statisches HTML in
   `dist/<route>.html` schreiben; React übernimmt danach die Hydration. Ziel:
   Inhalt ist ohne JS vorhanden, ohne das Framework zu wechseln.
   *Risiko:* doppelte Inhalte bei fehlerhafter Hydration → mit Diff-/No-JS-Tests
   absichern.
2. **Echte 404-Antworten am Edge.** `vercel.json`-Route oder `404.html`, die für
   unbekannte Pfade HTTP 404 mit `noindex` liefert; mindestens
   `X-Robots-Tag: noindex` für den Fallback. Soft-404 damit beseitigen.
3. **Startseiten-H1 und Über-uns-H1 schärfen.** Deutsch, suchrelevant, z. B.
   „Wissenschaftsreportagen mit nachvollziehbaren Quellen" statt
   „Bacteria can be fought."; „Über uns" statt Claim. Nur Text/Überschrift, keine
   wissenschaftlichen Aussagen ändern.

### P2 — Qualität und Signale

4. **`lastmod` korrekt pflegen.** Pro Route das tatsächliche Änderungsdatum aus der
   Content-Registry ableiten statt eines globalen Generator-Datums.
5. **Aktualisierungsdatum sichtbar machen** (`<time datetime>`), `dateModified`
   im `NewsArticle` bei inhaltlichen Änderungen setzen.
6. **JSON-LD ergänzen:** `author` (Redaktion/Person), `mainEntityOfPage`,
   `publisher.url`/`logo`; `BreadcrumbList` für die sichtbare Breadcrumb-Navigation.
7. **Doppelten Slogan-H2 auf der Startseite** in der Closing-CTA durch eine
   inhaltlich eigene Überschrift ersetzen; Footer-Navigationsspalten semantisch
   als Navigation statt H2 auszeichnen (oder bei H2 belassen, wenn bewusst).

### P3 — Betrieb

8. **I18N-Deployment atomar:** 14-URL-Sitemap und 14 statische Routen nur gemeinsam
   deployen; danach Sitemap in GSC einreichen (separate Freigabe).
9. **GSC-Überprüfung abwarten**, nicht erneut auslösen. Nach Abschluss Ergebnis
   dokumentieren (indexiert / weiterhin nicht indexiert).
10. **Keine `changefreq`/`priority`-Pflege** als Priorität behandeln — Google
    ignoriert beides; nur der Vollständigkeit halber belassen.

---

## 11. Nachweise und Testausgaben

Alle Befehle am 24.11.2026, Arbeitsverzeichnis
`/home/dci-student/projects/Mays-Reportage`. Rohbelege unter
`/tmp/opencode/seo-audit/`.

### Git / Deployment

```
$ git rev-parse --short HEAD
eafd8bf
$ git rev-parse --short origin/main
8dc8e13
$ git log --oneline 8dc8e13..HEAD | wc -l
9
$ git status --porcelain
(leer vor Auditbeginn)
```

Byte-Vergleich Produktion ↔ Clean-Build `8dc8e13`:

```
$ git archive 8dc8e13 | tar -x -C /tmp/opencode/mays-8dc8e13
$ (cd /tmp/opencode/mays-8dc8e13 && npm run build)
Statische Metadaten geschrieben: 7 Routen.
$ diff <(curl -sS https://mays-reportage.vercel.app/) dist/index.html
(keine Ausgabe → IDENTICAL)
$ diff <(curl -sS https://mays-reportage.vercel.app/sitemap.xml) <(git show 8dc8e13:public/sitemap.xml)
(keine Ausgabe → IDENTICAL)
```

### HTTP

```
$ curl -sS -o /dev/null -w '%{http_code} %{content_type} %{num_redirects}\n' \
    https://mays-reportage.vercel.app/reportagen/bakteriophagen
200 text/html; charset=utf-8 0
```

Header-Stichprobe (`/`): HTTP/2 200, `cache-control: public, max-age=0,
must-revalidate`, `content-type: text/html; charset=utf-8`,
`x-frame-options: DENY`, `strict-transport-security: max-age=63072000; …`,
**kein** `x-robots-tag`.

```
$ grep -il "x-robots-tag" hdr_*.txt
(keine Treffer — 7/7 ohne X-Robots-Tag)
```

### No-JS / Rendering

```
$ grep -A3 '<body' body__.html
  <body>
    <div id="root"></div>
  </body>
```

Playwright (Chromium, Produktion, `networkidle`):

```
/                     textLength=3923   h1=1 h2=9  imgs=2 missingAlt=0 links=12
/reportagen           textLength=1608   h1=1 h2=5  imgs=1 missingAlt=0 links=11
/reportagen/bakteriophagen textLength=16414 h1=1 h2=15 imgs=1 missingAlt=0 links=39
/ueber-uns            textLength=2741   h1=1 h2=8  links=11
/impressum            textLength=1439   h1=1 h2=7  links=11
/datenschutz          textLength=3431   h1=1 h2=9  links=11
Mobile 390 px: overflow=false; consoleErrors=0; failedRequests=0
```

### Sitemap / Robots

```
$ curl -sS https://mays-reportage.vercel.app/robots.txt
User-agent: *
Allow: /

Sitemap: https://mays-reportage.vercel.app/sitemap.xml

$ curl -sS https://mays-reportage.vercel.app/sitemap.xml | grep -c '<url>'
7
```

### Tests und Build (lokaler HEAD)

```
$ npm run build
Statische Metadaten geschrieben: 14 Routen (7 DE, 7 EN).

$ npm test
Test Files  8 passed (8)
     Tests  53 passed (53)

$ npx playwright test e2e/seo.spec.ts e2e/static-html.spec.ts --project=chromium
27 passed (11.0s)
```

`npm run build` verändert keine getrackten Dateien (`git status` danach nur der
neue Report).

### Soft-404

```
$ curl -sS -o /dev/null -w '%{http_code}\n' https://mays-reportage.vercel.app/foobar
200
$ grep -oE '<meta name="robots"[^>]*>|<link rel="canonical"[^>]*>' soft__foobar.html
<meta name="robots" content="index,follow">
<link rel="canonical" href="https://mays-reportage.vercel.app/">
```

---

## 12. Abschließende GO/NO-GO-Bewertung

| Frage | Bewertung |
| --- | --- |
| Technische Indexierbarkeit der 7 Routen | **GO** |
| Robots/Sitemap/Canonical konsistent | **GO** |
| Inhalt ohne JavaScript verfügbar | **NO-GO** (Rendering-Abhängigkeit) |
| Soft-404 sauber gelöst | **NO-GO** (200 + Home-Canonical; JS-`noindex`) |
| GSC-Indexierung abgeschlossen | **NO-GO / offen** (Überprüfung ausstehend) |
| Einzelne Ursache für „zurzeit nicht indexiert" belegt | **NO-GO** (keine GSC-Einsicht) |

**Gesamtbewertung:** **YELLOW.**

Es besteht **kein technischer Blocker**, der eine Indexierung verhindern würde.
Die Seite ist crawlbar, kanonisch sauber, mit Sitemap und robots korrekt
ausgestattet und in Chromium vollständig renderbar. Der offene Status ist am
plausibelsten durch die junge, kleine Seite und die JS-only-Inhalte erklärt; ein
Nachweis einer einzelnen Ursache ist ohne Search-Console-Daten nicht möglich.

**Empfehlung:** Die ausstehende GSC-Überprüfung abwarten. Unabhängig davon ein
separates Umsetzungspaket für Pre-Rendering, echte 404-Antworten, H1-Schärfung,
`lastmod`/`dateModified` und JSON-LD-Ergänzungen freigeben. Keine erneute
Indexierungsanfrage, kein Deployment und kein Push im Rahmen dieses Audits.

---

## Grenzen des Audits

- Kein GSC-Zugang; GSC-Angaben ausschließlich aus der Nutzervorgabe.
- Kein Nachweis über das tatsächliche Verhalten des Google-Renderers; geprüft
  wurde Chromium (Playwright).
- Lighthouse wurde nicht neu gemessen; die 100/100/100/100-Werte in
  `docs/RELEASE-GATE.md` sind Repo-Belege, keine neue Messung.
- Keine Aussage über Ranking, Rich-Result-Eignung oder Indexierungszeitpunkt.
