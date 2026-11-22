# I18N-02 — Scientific Translation Review

**Status:** PASS
**Datum:** 22. November 2026
**Baseline:** `4a1fed0`; Korrektur-Commit `52dcf23`
**Gegenstand:** Sieben englische Story-Kapitel, Artikelabschnitte, Quellen,
Faktencheck und medizinischer Hinweis gegen die deutschen Originale.

---

## 1. Methode

1. Kapitelweise Parallellektüre von `bakteriophagen.story.ts` und
   `bakteriophagen.story.en.ts`.
2. Strukturvergleich per temporärem esbuild-Skript: Kapitelanzahl, IDs, Typen,
   Quellen-IDs, Stage-/Step-/Event-/Metric-/Place-/Fact-Referenzen.
3. Abgleich der englischen Artikelabschnitte und Quellenlabels mit
   `src/content/bakteriophagen.ts`.
4. Abgleich mit `docs/WISSENSCHAFTLICHER-QUELLEN-AUDIT.md`.
5. Prüfung der Quellen-Policy: Originaltitel, IDs, URLs, Autoren, Daten,
   Zitate, Zahlen und Bezugsgrößen.

## 2. Strukturvergleich

| Prüfung | Ergebnis |
| --- | --- |
| Kapitelanzahl | 7 = 7 |
| Kapitel-IDs | identisch |
| Kapiteltypen | identisch |
| Quellenanzahl | 14 = 14 |
| Quellen-IDs | identisch S1–S14 |
| Quellen-URLs | identisch (eine zentrale Liste) |
| Story-Quellenreferenzen | je Kapitel identisch |
| Timeline-Events | 9 = 9, gleiche IDs und Quellen |
| Evidence-Metriken | 2 = 2, Werte 77,2/61,3 unverändert |
| Einrichtungen | 7 = 7, gleiche IDs/Kategorien/Quellen |
| Faktencheck | 6 = 6, gleiche IDs/Quellen |

Die Story zitiert – wie die deutsche Fassung – 12 der 14 Quellen; S11 und S13
bleiben in der vollständigen Quellenliste, werden aber nicht im Storytext
verwendet. Das ist unverändert und kein Übersetzungsfehler.

## 3. Kapitelprüfung

| Kapitel | Ergebnis |
| --- | --- |
| 01 Bedrohung / Threat | PASS — Penicillin, Resistenzen, Forschungs-/Einzelfallverfahren unverändert |
| 02 Biologie / Bacteria eaters | PASS — lytischer Zyklus, fünf Stufen, Spezifität, keine Mikroskopaufnahme |
| 03 Teichwasser / Pond water | PASS — Probenahme, Isolierung, Matching, Qualitätskontrolle, keine Selbstanwendung |
| 04 Europa & Militär | PASS — 2005/2007, 260/15, 100 Fälle, PhagoFlow, EMA, Leitlinie 2026 |
| 05 Wissenschaft / Science | PASS — 77.2 % / 61.3 % der dokumentierten Infektionen, retrospektiv, unkontrolliert, 15 unerwünschte Ereignisse |
| 06 Zentren / Centres | PASS — Forschung, klinische Forschung, Compassionate Use, Angebot; keine Garantie |
| 07 Faktencheck | PASS — sechs Antworten, keine Therapieempfehlung |

## 4. Zahlen und Bezugsgrößen

- **77,2 % → 77.2 %**: klinische Verbesserung, Nenner „of the documented
  infections“. Keine Heilungswahrscheinlichkeit.
- **61,3 % → 61.3 %**: Erreger nicht mehr nachweisbar, gleicher Nenner.
- **15 unerwünschte Ereignisse**, darunter **sieben nicht-schwere vermutete
  Arzneimittelreaktionen**: unverändert.
- **100 konsekutive Fälle**, **35 Kliniken**, **zwölf Länder**, **2008–2022**:
  unverändert.
- **260 Therapieanfragen**, **15 Behandlungen**, **2,3 % aus Deutschland**:
  unverändert.
- **EMA-Konsultation 23.10.2025–30.04.2026**, **Leitlinie 21.09.2026**:
  unverändert.

## 5. Quellen-Policy

| Regel | Ergebnis |
| --- | --- |
| Originaltitel unverändert | PASS; S1, S9, S10, S11, S13, S14 mit Originaltiteln |
| IDs, DOI, URLs, Autoren, Daten | PASS; zentrale Liste, unveränderte URLs/Daten |
| Nur verwendete Aussagen übersetzt | PASS; keine Volltextübersetzung der Publikationen |
| Wörtliche Zitate gekennzeichnet | PASS nach Korrektur |
| Paraphrasen nicht als Zitat | PASS; „Research assessment“ ist als eigene Bewertung markiert |
| Zahlen/Bezugsgrößen erhalten | PASS |
| Keine zusätzlichen Aussagen | PASS; keine neuen Studien, Zahlen oder Heilversprechen |

## 6. Korrigierte Stellen

1. **S11** — englischer Label übersetzte den Dokumenttitel. Jetzt:
   `„Rechtliche Grundlagen der Phagentherapie“` als Originaltitel, englische
   Dokumenttyp-Angabe separat.
2. **S14** — englischer Label übersetzte den Aufsatztitel. Jetzt:
   `„Phagentherapie in Deutschland, Update 2025“` als Originaltitel.
3. **Teichwasser-Zitat** — deutsches Originalzitat bleibt stehen, englische
   Übersetzung ist ausdrücklich als „in English“ gekennzeichnet.
4. **Story-Pullquote** — Attribution ergänzt um „translated from German“.
5. **Faktencheck Zulassung** — „the EMA is consulting“ → „the EMA consulted“,
   passend zum dokumentierten Konsultationszeitraum 2025/26.

Es wurden keine wissenschaftlichen Aussagen erweitert, abgeschwächt oder neu
erfunden.

## 7. Bewertung

**PASS.** Die englische Fassung ist wissenschaftlich und strukturell deckungsgleich
mit der deutschen Ausgabe. Verbleibende Einschränkung: keine externe
medizinische/Fachübersetzer-Freigabe; der Review ist intern und quellenbasiert.

## 8. Belege

- `src/content/stories/bakteriophagen.story.ts`
- `src/content/stories/bakteriophagen.story.en.ts`
- `src/content/bakteriophagen.ts`
- `src/content/reportagen.test.ts`
- `docs/WISSENSCHAFTLICHER-QUELLEN-AUDIT.md`
- `docs/reports/17-01-MAYS-REPORTAGEN-I18N-02-FINAL-QUALITY-GATE.md`
