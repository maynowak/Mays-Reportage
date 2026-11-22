# Mays-Reportagen

Erweiterbares Online-Reportagemagazin über Wissenschaft, Medizin und die Menschen
dahinter. Erste Titelgeschichte: **Bakteriophagen gegen resistente Bakterien** –
Teichwasser, Phagentherapie und die militärische Anwendung in Europa.

Die Startseite zeigt die aktuelle Titelgeschichte nach redaktioneller Priorität; das
Archiv unter `/reportagen` bleibt dauerhaft erreichbar. Jede Reportage bringt ihr
eigenes Titelmotiv, ihre eigene Akzentfarbe und ihre eigenen Quellen mit.

## Entwicklung

```bash
npm install
npm run dev        # http://localhost:5173
npm run verify     # ESLint + TypeScript + 53 Unit-Tests + Produktions-Build
npm run e2e        # Playwright: Chromium, Firefox, WebKit; Port 4317
npm run sitemap    # 14 URLs aus static-meta.ts, bestätigte Domain in site.config.json
```

`npm run e2e` (95 Tests pro Browser; zuletzt 277 passed / 8 skipped in
Chromium, Firefox und WebKit) schreibt Abnahme-Screenshots nach
`docs/reports/assets/MAYS-REPORTAGEN-01A/` (Hero/Reportage) und
`docs/reports/assets/MAYS-REPORTAGEN-02/` (Archiv/Rechtliches) und
`docs/reports/assets/MAYS-REPORTAGEN-03/` (Story-Kapitel, Interaktionen) sowie
`docs/reports/assets/MAYS-REPORTAGEN-DESIGN-01/` (Vorher/Nachher, Light Design) und
`docs/reports/assets/MAYS-REPORTAGEN-MARKETING-02/` (Positionierung/Trust) und
`docs/reports/assets/MAYS-REPORTAGEN-DESIGN-02/` (Living-Science-Hintergrund,
Typografie-Vorher/Nachher) und
`docs/reports/assets/MAYS-REPORTAGEN-I18N-01/` (DE/EN, Desktop/Mobile,
Phagenzyklus, Faktencheck, Footer, Dialog, Mobile-Menü) und
`docs/reports/assets/MAYS-REPORTAGEN-I18N-02/` (SEO-Audit, Testlogs).

## Seiten

| Route | Inhalt |
| --- | --- |
| `/` | Titelgeschichte, Kennzahlen, Erklärstücke, Archivteaser |
| `/reportagen` | Archiv aller veröffentlichten Reportagen + geplante Themen |
| `/reportagen/bakteriophagen` | interaktive Titelgeschichte mit 7 Kapiteln und 14 Quellen |
| `/ueber-uns` | Arbeitsweise und medizinischer Hinweis |
| `/impressum`, `/datenschutz` | Anbieterkennzeichnung und Datenschutzhinweise |
| `/bildnachweis` | Herkunft und KI-Kennzeichnung der Illustrationen |
| `/en` | englische Startseite |
| `/en/reportages` | englisches Archiv |
| `/en/reportages/bacteriophages` | englische interaktive Titelgeschichte |
| `/en/about` | englische Arbeitsweise |
| `/en/imprint`, `/en/privacy` | englische Rechtsseiten (deutsche Fassung maßgeblich) |
| `/en/image-credits` | englischer Bildnachweis |

Die Sprache wird ausschließlich aus der URL abgeleitet. Es gibt keinen
Browser-Sprach-Redirect, keine Cookies und keine Persistenz. Der Umschalter im Header
erhält vorhandene Kapitelanker.

## Interaktive Reportage

Die Titelgeschichte nutzt die Storytelling-Engine: scrollgesteuerte Kapitel, einen
manuell bedienbaren Phagen-Zyklus, Zeitleiste, Kennzahlen mit Methodik, Einrichtungs-
filter, Faktencheck, Kapitelnavigation, Quellen-Chips und Teilen ohne Tracking.
Technische Dokumentation: `docs/STORYTELLING-ENGINE.md`.

## Gestaltung

Helles Editorial-Design mit Off-White, Türkis und Lavendel, Serif-Überschriften
(Fraunces), farbigen Kapitelflächen und großzügigen journalistischen Fragen. Der
filmische Hero bleibt dunkel und bildet den bewussten Kontrast zur Lesewelt.
Designregeln: `docs/DESIGN-SYSTEM.md`.

## Release-Status

**LIVE — Production `304a6e3` / MARKETING-02 + DESIGN-02 verifiziert.**
Die Produktion läuft unter `https://mays-reportage.vercel.app`. Positionierung,
statische Social-Metadaten und das Living-Science-Redesign sind live und geprüft.
Die DE/EN-Ausgabe ist lokal **READY WITH DOCUMENTED EXCEPTIONS**, aber noch nicht
deployt. Restpunkte: englische Rechtsreview, Deployment-Freigabe, Search Console,
reale Social-Previews, Soft-404, CSP, Vercel-DPA/KI-Training. Keine Rechts- oder
Ranking-Garantie. Details: `docs/RELEASE-GATE.md`,
`docs/reports/17-01-MAYS-REPORTAGEN-I18N-02-FINAL-QUALITY-GATE.md`.

## Struktur

| Pfad | Inhalt |
| --- | --- |
| `src/content/reportagen.ts` | zweisprachige Reportage-Registry, Status, Featured-Priorität |
| `src/content/bakteriophagen.ts` | DE/EN-Inhalt, zentrale 14 Quellen, Akzentfarben |
| `src/i18n/` | Locale-Typen, explizite Routen, UI-Texte, Sprachumschalter |
| `src/content/legal.ts` | Betreiberangaben (bewusst unvollständig) |
| `src/components/hero/CinematicHero.tsx` | responsiver Hero, Partikel, CTAs |
| `src/styles/fonts.css` | selbst gehostete Fonts (preloaded, CLS-frei) |
| `public/media/phagen/` | Hero-Varianten (WebP 640–1672) + OG-Bild |
| `assets/source/` | unveränderte Originalbilder (nicht Teil des Builds) |
| `docs/` | Architektur, Quellen-Audit, Bildherkunft, Release-Checkliste |

## Bilder

Alle Titelmotive sind **KI-generierte Illustrationen**, keine Mikroskopaufnahmen.
Originale liegen unverändert unter `assets/source/`, ausgeliefert werden nur optimierte
WebP-Derivate. Herkunft und offene Rechtefragen: `docs/BILDHERKUNFT.md`.

## Lizenz

GPL-3.0 – siehe `LICENSE`.
