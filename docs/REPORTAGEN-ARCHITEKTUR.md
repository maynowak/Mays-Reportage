# Reportagen-Architektur

Das Magazin ist datengetrieben. Die Hero-Komponente, die Startseite und die Route
`/reportagen/:slug` kennen keine Phagen-Spezifika; alles kommt aus der Registry.

## Sprachen (DE/EN)

Die Sprache wird ausschließlich aus der URL abgeleitet (`/en` und `/en/…` sind
Englisch, alle anderen Pfade Deutsch). Es gibt keinen Browser-Sprach-Redirect und
keine Persistenz. Die explizite Routentabelle steht in `src/i18n/routes.ts`;
Reportage-Slugs werden nicht automatisch übersetzt, sondern in der Registry
nachgeschlagen.

- `src/i18n/messages/{de,en}.ts` — typisierte UI-Texte (Navigation, Buttons,
  Dialoge, rechtliche Seiten, SEO-Titel).
- `src/i18n/LocaleProvider.tsx` — leitet Locale, Texte und Pfade aus `useLocation`.
- `src/i18n/LanguageSwitch.tsx` — tastaturbedienbarer Umschalter im Header.
- `src/i18n/alternate.ts` — bildet die aktuelle URL auf die andere Sprache ab und
  erhält Kapitelanker; fehlende Übersetzungen fallen aufs Archiv zurück.
- `src/i18n/RichText.tsx` — rendert rechtliche Absätze mit internen/externen Links.

### Reportagen-Registry

`ReportageEntry` existiert genau einmal pro Titelgeschichte und bündelt
sprachunabhängige Daten (`priority`, `accent`, `hero`-Medien, `sources`) sowie
`translations: Record<Locale, ReportageTranslation>`. Eine Übersetzung ist
`published`, `draft` oder `missing`. Nur `published` erscheint in Hero, Archiv,
Routing, Sitemap und statischem HTML. Beide Sprachen referenzieren dieselbe
Quellenliste (S1–S14); `Source.label` bleibt die deutsche Beschreibung,
`Source.labelEn` die englische.

`listPublishedReportagen(locale)`, `getReportage(locale, slug)` und
`getFeaturedReportage(locale)` liefern die locale-spezifische Laufzeitansicht.
`getTranslationStatus(id, locale)` macht den Übersetzungsstand zentral sichtbar.

## Neue Titelgeschichte ergänzen

1. Bildmaterial aufbereiten und unter `public/media/<thema>/` ablegen:
   `hero-640.webp`, `hero-960.webp`, `hero-1280.webp`, `hero-1672.webp` sowie
   ein OG-Bild (1200 × 630). Originale bleiben in `assets/source/`.
2. In `src/content/bakteriophagen.ts` (oder einer neuen Datei) eine `ReportageEntry`
   anlegen: sprachunabhängig `id`, `priority`, `publishedAt`, `accent`, `hero`,
   `sources`; pro Sprache `ReportageContent` mit `slug`, `title`, `headlineLead`,
   `headlineAccent`, `subheadline`, `teaser`, `heroAlt`, `facts`, `sections`,
   `medicalNote`. Die Übersetzungsstände stehen als `published`/`draft`/`missing`
   in `translations`.
3. Den Entry in `src/content/reportagen.ts` zu `reportageRegistry` hinzufügen.
   Die höchste `priority` wird automatisch zum Startseiten-Hero; alle anderen
   Reportagen bleiben über ihre locale-spezifische URL erreichbar. `draft` oder
   `missing` schließt eine Sprachversion aus Hero, Archiv, Routing, Sitemap und
   statischem HTML aus.
4. Optional `upcomingReportagen` für angekündigte Themen pflegen (nicht verlinkt).
5. Neue Route in `scripts/generate-sitemap.mjs` ergänzen und den Quellen-Audit
   aktualisieren.

## Abschnittstypen (`Section.blocks`)

| `kind` | Darstellung |
| --- | --- |
| `callout` | Hinweisbox, `tone`: `fact`, `warning`, `info` |
| `steps` | nummerierter Behandlungsablauf |
| `stats` | Kennzahlen-Karten |
| `table` | responsive Datentabelle mit Scrollcontainer |
| `quote` | Pull-Quote |
| `list` | Bullet-Liste |
| `entries` | Spuren-/Kartenraster |
| `sources` | verlinkte Quellenliste |
| `sources` (Top-Level) | `reportage.sources` für SEO/Anzahl |

## Gestaltung

Akzentfarben werden als CSS-Variablen (`--accent`, `--accent-2`, `--accent-warm`)
auf den Hero gesetzt. Bilder nutzen `srcSet`/`sizes`, feste `width`/`height` und
`fetchPriority="high"` für das LCP-Bild. `prefers-reduced-motion` deaktiviert
Partikel, Zoom, Sheen und Scroll-Reveals; ohne JavaScript bleiben alle Inhalte sichtbar.

## SEO

`useSeo` setzt Titel, Description, Canonical, `og:locale`, `og:locale:alternate`,
`html lang`, hreflang (`de`, `en`, optional `x-default` für die Startseite),
Open Graph, Twitter Cards und JSON-LD (`WebSite`, `CollectionPage`,
`NewsArticle`, `WebPage`, jeweils mit `inLanguage`). Jede
Sprachversion hat eine eigene Canonical-URL; die englische Seite wird niemals auf
die deutsche kanonisiert. Das Hero-Bild wird per `<link rel="preload">` vorgeladen.

## Veröffentlichungsstatus und Archiv

`Reportage.status` (`published`/`draft`) steuert alles: `selectPublished()` filtert
Entwürfe aus Hero, Archiv und Related-Liste; `getReportage()` liefert Entwürfe nicht aus.
Das Archiv `/reportagen` listet veröffentlichte Geschichten und getrennt die geplanten
Themen. Unbekannte Slugs rendern die 404-Seite mit `noindex`.

## Recht und SEO

`/impressum`, `/datenschutz` und `/bildnachweis` sind vorhanden. Solange
`src/content/legal.ts` Pflichtfelder als `null` enthält, zeigen die Seiten einen
Entwurfshinweis und setzen `robots: noindex,follow`. Canonical-, OG- und Twitter-URLs
werden zur Laufzeit gegen die Origin absolut aufgelöst; `vercel.json` enthält den
SPA-Rewrite, `scripts/generate-sitemap.mjs` erzeugt die Sitemap erst mit gesetzter
`SITE_URL`.

## Interaktive Reportagen

Reportagen mit Story-Daten werden über `StoryReader` gerendert, alle anderen über den
klassischen Artikelpfad. Die Engine ist inhaltsunabhängig; Kapiteltypen, Navigation,
Quellen-Chips und Dialoge sind in `docs/STORYTELLING-ENGINE.md` dokumentiert.

Story-Daten liegen unter `src/content/stories/` und müssen denselben Quellen-Audit
verwenden wie der Artikel. Die Darstellung folgt dem hellen Editorial-Design
(`docs/DESIGN-SYSTEM.md`); der Hero bleibt dunkel. `getStory(slug)` entscheidet in `ReportagePage`, ob interaktiv
oder langformig gerendert wird; die Startseite importiert keine Story-Renderer.


## Statische Metadaten und Social Preview

`npm run build` führt nach Vite den Generator `scripts/generate-static-pages.mjs` aus.
Er bündelt `src/content/static-meta.ts` mit esbuild, erzeugt für jede veröffentlichte
Route beider Sprachen eine statische HTML-Datei (`dist/<route>.html`) auf Basis von
`dist/index.html` und schreibt `html lang`, Titel, Description, Canonical,
hreflang, Open Graph, Twitter Cards und JSON-LD bereits ins HTTP-HTML. Entwürfe und
fehlende Übersetzungen werden nicht ausgegeben. `scripts/generate-sitemap.mjs`
verwendet dieselbe Quelle und erzeugt 14 URLs (7 DE + 7 EN) plus gegenseitige
hreflang-Verweise.

`vercel.json` mappt die sauberen URLs explizit auf die HTML-Dateien; der letzte Rewrite
bleibt der SPA-Fallback. `src/content/static-meta.test.ts` prüft, dass statische Seiten,
Sitemap und Vercel-Rewrites synchron sind. Eine neue Reportage benötigt daher:
einen `published`-Status in der gewünschten Sprache und einen expliziten Rewrite;
Sitemap und statische Metadaten entstehen automatisch aus der Registry.

Vite Preview simuliert diese Rewrites über `previewStaticRoutes()` in `vite.config.ts`,
damit die No-JS-/Social-Metadaten lokal auf denselben URLs getestet werden können.
