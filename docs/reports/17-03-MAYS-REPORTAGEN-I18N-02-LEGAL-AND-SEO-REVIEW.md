# I18N-02 — Legal Text and International SEO Review

**Status:** PASS (Recht: PASS mit dokumentierter juristischer Einschränkung)
**Datum:** 22. November 2026
**Baseline:** `4a1fed0`; SEO-Fix `fd8ccbc`
**Gegenstand:** `/impressum`, `/datenschutz`, `/bildnachweis` gegen die englischen
Fassungen; alle 14 veröffentlichten URLs.

---

## 1. Rechtstexte

### Paarvergleich

| Deutsch | Englisch | Struktur | Betreiberdaten | Gesetzesverweise |
| --- | --- | --- | --- | --- |
| `/impressum` | `/en/imprint` | vollständig | unverändert | § 5 DDG, § 18 Abs. 1/2 MStV erhalten |
| `/datenschutz` | `/en/privacy` | vollständig | unverändert | DSGVO, Vercel-Hinweise erhalten |
| `/bildnachweis` | `/en/image-credits` | vollständig | unverändert | KI-Kennzeichnung, Rechtehinweise erhalten |

### Geprüfte Punkte

- Operator, Anschrift, E-Mail und verantwortliche Person sind identisch.
- Die englische Fassung nennt die deutsche Fassung ausdrücklich als maßgebliche
  Originalfassung („courtesy translation“).
- Impressum: Anbieterkennzeichnung, Verantwortlichkeit, Bildherkunft und
  KI-Kennzeichnung vollständig.
- Datenschutz: Verantwortlicher, Hosting/Auslieferung, vier Vercel-Hinweise,
  Cookies/Tracking, Schriftarten/externe Inhalte, Betroffenenrechte und
  Kontaktweg vollständig.
- Bildnachweis: Titelgeschichte, Dateien/Derivate, Designreferenzen und
  Grundsatz vollständig.
- Keine erfundenen Register-, Steuer- oder Aufsichtsangaben.
- Keine eigenständige juristische Freigabe behauptet.

### Offene juristische Fragen

1. Die englischen Rechtstexte sind eine sinngemäße Übersetzung, keine
   juristische Prüfung. Verbindlich bleibt die deutsche Fassung.
2. Vercel-Tarif, DPA-Abschluss, Aufbewahrungsfristen und
   Übermittlungsgrundlage sind weiterhin im Vercel-Konto zu prüfen.
3. Die Nutzungsrechte der KI-Illustrationen sind unverändert offen.

**Ergebnis Recht:** PASS mit dokumentierter juristischer Einschränkung.

## 2. International SEO

### Geprüfte Anforderungen (14/14 URLs)

| Anforderung | Ergebnis |
| --- | --- |
| Eigene Canonical-URL | PASS, 14 eindeutige Canonicals |
| Gegenseitige hreflang-Verweise | PASS, `de`/`en` je Seite |
| `x-default` | PASS, nur Startseiten, Ziel `/` |
| `html lang="de"` / `"en"` | PASS |
| `og:locale` / `og:locale:alternate` | PASS, `de_DE`/`en_US` |
| Open Graph DE/EN | PASS |
| Twitter Cards DE/EN | PASS |
| JSON-LD mit `inLanguage` | PASS, inkl. neuer `WebPage`-Daten für About/Recht |
| Statische Metadaten ohne JavaScript | PASS, 14 HTML-Dateien |
| Sitemap | PASS, 14 eindeutige URLs mit hreflang |
| Keine doppelten Canonicals | PASS |
| Keine Indexierung unveröffentlichter Übersetzungen | PASS, keine Draft-Dateien; 404 `noindex` |
| Google-Verifizierungsdateien | PASS, beide unverändert erreichbar |
| Deutsche URLs unverändert | PASS |

### Festgestellte und behobene Lücke

Die Seiten `/ueber-uns`, `/impressum`, `/datenschutz`, `/bildnachweis` und ihre
englischen Gegenstücke hatten Canonical, hreflang, OG und Twitter Cards, aber
kein JSON-LD. Ergänzt wurde ein minimales `WebPage`-JSON-LD mit `name`,
`description`, `url`, `inLanguage` und `isPartOf` (Commit `fd8ccbc`).
Damit erfüllen alle 14 URLs die Anforderung.

### Belege

- Vollständiger Audit: `docs/reports/assets/MAYS-REPORTAGEN-I18N-02/seo-audit.txt`
- `src/content/static-meta.ts`
- `src/lib/structured-data.ts`
- `scripts/generate-static-pages.mjs`
- `scripts/generate-sitemap.mjs`
- `public/sitemap.xml`
- `vercel.json`

**Ergebnis SEO:** PASS.
