# Release-Checkliste — Mays-Reportagen

Stand: 17. November 2026. **PRODUCTION 8dc8e13 VERIFIED / GSC-01 + GSC-02 LIVE.**
Details: `docs/RELEASE-GATE.md`, `docs/SEO-AUDIT-MARKETING-01.md`.

## 1. Vercel

- [x] Plan Hobby, Projekt `mays-reportage`, Production-Branch `main`.
- [x] Nicht-kommerzielle Nutzung von der Betreiberin bestätigt.
- [x] Auto-Deployment nach `main` verifiziert.
- [x] Produktionsdeployment `dpl_Er3ta4iZDbG1aFs4qdoHFza861u1` / `8dc8e13` READY; Domain verifiziert.
- [x] Runtime-Logs Hobby (1 h), Region `iad1`, Edge-Auslieferung dokumentiert.
- [ ] KI-Modelltraining durch Betreiberin prüfen.
- [ ] DPA-Status für Hobby klären (Enterprise/Pro-DPA).
- [ ] CSP-Entscheidung; HSTS/Header vorhanden.

## 2. Recht

- [x] Betreiberangaben, Anschrift, E-Mail, verantwortliche Person, Hoster.
- [x] Anschrift-Schreibweise bestätigt; nur einmal öffentlich.
- [x] Impressum § 5 DDG, § 18 Abs. 1/2 MStV.
- [x] Datenschutz gegen statische Vercel-Konfiguration.
- [x] Keine Register-/Steuer-/Aufsichtsangaben erfunden.
- [x] Betreiberin hat Veröffentlichung freigegeben.
- [ ] Externe rechtliche Beratung optional entscheiden.
- [ ] Verbraucherstreitbeilegung/übrige Unsicherheiten bewerten.

## 3. Bilder

- [x] OpenAI-Herkunft dokumentiert, Rechte gegenüber OpenAI eingeordnet.
- [x] KI-Kennzeichnung vorhanden; keine Lizenzgarantie.
- [x] Betreiberin hat Bildnutzung mit dem Release freigegeben.
- [ ] Mögliche Ähnlichkeiten/Rechte Dritter redaktionell prüfen.

## 3b. MARKETING-02

- [x] Claim/Positionierung, Startseiten-Vertrauenselemente, Archivzugang.
- [x] Statische HTML-Metadaten für 7 öffentliche Routen; No-JS-/Social-Tests.
- [x] OG-Bild/Canonical/Twitter/JSON-LD im initialen HTML.
- [x] Deployment der Marketing-02-Änderungen.
- [ ] Social-Preview auf der Zielplattform prüfen (externer Cache).

## 3c. DESIGN-02

- [x] Kräftigere Typografie, dunklere Fließ-/Sekundärtexte, größere Lesegrade.
- [x] Living-Science-Hintergrund (SVG/CSS, drei Ebenen, Reduced-Motion-statisch).
- [x] Integration im Hero-Übergang und in ausgewählten Story-Bereichen.
- [x] Kontrastmessungen und axe ohne Violations; 192 E2E / 6 Skips.
- [x] Deployment und Produktions-Smoke (Lighthouse 100/100/100/100).

## 4. Domain/SEO

- [x] Domain, Canonical, OG, Twitter, JSON-LD.
- [x] Sitemap 7 URLs, robots.txt.
- [x] Produktionsrouten, Statuscodes, Canonical, Metadaten geprüft.
- [x] Lighthouse mobil 100/100/100/100; axe 0.
- [ ] Search Console verifizieren, Sitemap einreichen.
- [x] GSC-01-Verifizierungsdatei bytegenau eingebunden und live ausgeliefert.
- [x] GSC-02-Verifizierungsdatei bytegenau eingebunden und live ausgeliefert.
- [ ] Search-Console-Property bestätigen, Sitemap einreichen, URL-Prüfung.
- [x] Statische Social-/No-JS-Metadaten für 7 Routen; Live-Test 0 Fehler.
- [ ] Soft-404-Entscheidung.
- [ ] Reportagespezifische Social-Cards.

## 5. CI/Qualität

- [x] GitHub-Actions-Workflow; CI-Läufe nach Fix erfolgreich.
- [x] 39 Unit-Tests, 192 E2E / 6 Skips lokal; CI-Lauf `43735767466` erfolgreich.
- [x] Responsive 320–1440, Reduced Motion, Tastatur/Touch.
- [x] Externe Quellenlinks im Audit geprüft; periodisch wiederholen.

## 6. Marketing

- [x] MARKETING-01 SEO-/Discoverability-Audit.
- [x] MARKETING-02/03-Fahrplan dokumentiert.
- [x] MARKETING-02 Positioning/Landing-Page-Umsetzung live.
- [ ] MARKETING-03 Organic-Launch-Umsetzung (separate Phase).
