# MAYS-REPORTAGE-DEPENDENCY-SECURITY-01 — Controlled Dependency Security Analysis and Remediation

## Mandatory metadata

| Field | Value |
| --- | --- |
| Task ID | `MAYS-REPORTAGE-DEPENDENCY-SECURITY-01` |
| Subtask ID | `NOT_APPLICABLE — Einzelauftrag Dependency Security Remediation` |
| Work branch | `feature/mays-reportage-dependency-security-01` |
| Worktree | `/tmp/opencode/mays-reportage-dependency-security-01` |
| Base commit | `f0067928b5475edf05e6f170212b8a665c90bb67` (verifizierter `origin/main` / lokaler `main`, `git ls-remote` am 2026-12-21) |
| Agent role | Native Commander (`NATIVE_COMMANDER`) |
| Actual model | `opencode-go/deepseek-v4.1-flash` |
| Session / run ID | `ses_d8689b48bffe7KZ7v9GXFREnGm` |
| Execution mode | `NATIVE_COMMANDER` (`NATIVE_UNMANAGED`, kein Managed-Controller-Run) |
| Cost status | `quota-included (OpenCode Go Plus), ALLOW_EXTRA_BILLING=false, ALLOW_PAID=true — keine Extra-Abrechnung, kein bezahlter Reviewer-/Eskalationscall` |
| Review verdict | `NOT_REVIEWED — P5 INDEPENDENT_REVIEW=NOT_AVAILABLE (bevorzugter Reviewer opencode-go/claude-haiku-5-5 in Native-Commander-Umgebung nicht verfügbar); Commander-Selbstverifikation` |
| Checkpoint and resume point | Signierter lokaler Checkpoint auf `feature/mays-reportage-dependency-security-01` (Report-/Remediation-Commit; `git log -1`); Resume über dieses Report und `docs/reports/assets/MAYS-REPORTAGE-DEPENDENCY-SECURITY-01/` |

## Test evidence

| # | Command | Exit code | Result |
| --- | --- | --- | --- |
| 1 | P0 read-only: `git status/branch/tag/worktree/ls-remote`, GitHub PR API, hashes, guard-state, `df`, `node -v`, `npm -v`, Production-HTTP | 0 | PASS — Main/Version/PRs/Ownership/Slots/Produktion/SEO-Report erfasst |
| 2 | `npm ci` im isolierten Worktree auf Basis `f006792` | 0 | PASS — 235 Pakete, Lockfile konsistent; Baseline-Warnung `esbuild`-Postinstall und 8 Findings |
| 3 | `npm audit --json` (Baseline) | 1 | `FINDINGS — 1 critical, 7 moderate, 0 high, 0 low, total 8` |
| 4 | `npm audit --omit=dev --json` (Baseline) | 0 | PASS — `0` Runtime-Findings |
| 5 | `npm ls --all` / `npm explain` / Lockfile-Reverse-Edges | 0 | PASS — Pfade und Versionen vollständig identifiziert |
| 6 | Gezielte Remediation: `typescript-eslint ^8.72.2 -> ^8.76.0` + `npm update typescript-eslint cross-spawn minimatch --package-lock-only --ignore-scripts`; unnötige `ignore`-Transitivänderung zurückgesetzt | 0 | PASS — 14 erwartete Lockfile-Paketänderungen, 1 entferntes nested Paket, 0 neue Pakete |
| 7 | Frisches `rm -rf node_modules && npm ci` mit remediiertem Lockfile | 0 | PASS — 234 Pakete, 0 Vulnerabilities |
| 8 | `npm audit --json` (After) | 0 | PASS — **0 critical, 0 high, 0 moderate, 0 low, total 0** |
| 9 | `npm audit --omit=dev --json` (After) | 0 | PASS — 0 Findings |
| 10 | `npm run verify` (ESLint, `tsc --noEmit`, Vitest, Build) | 0 | PASS — Lint 0, Typecheck 0, **77/77 Unit-Tests**, Build, 14 statische Routen |
| 11 | SEO-/Production-Abgleich Clean Build vs. Produktion, Sitemap/robots/404/14 Routen | 0 | PASS — 14/14 byteidentisch, Sitemap XML 14 Unique, `application/xml`, robots 79 Bytes, 404 noindex |
| 12 | `npx playwright test --project=chromium --project=firefox` | 0 | PASS — **190 passed, 4 skipped, 0 failed** |
| 13 | `npx playwright test` (alle drei Projekte) | 1 | `FAIL_NON_PRODUCT — 218 passed, 4 skipped, 69 WebKit-Launch-Fehler (libavif.so.16 fehlt, exitCode 127); 0 Chromium-/Firefox-Fehler` |
| 14 | Produktions-Browsercheck Chromium + Firefox, `/` und `/reportagen/bakteriophagen`, Breiten 320/390/768/1024/1440 | 0 | PASS — 20/20 Checks, 0 Overflow, 0 Console-Errors, H1=1, Reportage 14 Quellen/13 Further-Reading |
| 15 | Unabhängige P6-Review | n/a | `INDEPENDENT_REVIEW=NOT_AVAILABLE` — kein Reviewer-Tool/Session; keine Selbstprüfung als unabhängige Review ausgegeben |
| 16 | GitHub Security Alerts / Rulesets / Dismissals / GSC / IndexNow | n/a | `NOT_RUN — nicht autorisiert / nicht Teil des Auftrags; keine Remote-Mutation` |

## Mandatory audit points

### 1. current status

`COMPLETE — ACCEPTANCE PASS (lokal): 1 critical + 7 moderate remediiert, 0 Findings nach Remediation, 77/77 Unit-Tests, Chromium/Firefox 190 passed/4 skipped, SEO 14/14 preserved; P5 Independent Review NOT_AVAILABLE; Produktion unverändert; signierter lokaler Checkpoint.`

### 2. audit date/time

`2026-12-21 09:55 CET`

### 3. current Git branch and HEAD

`feature/mays-reportage-dependency-security-01 @ f0067928b5475edf05e6f170212b8a665c90bb67` (Basis; signierter Reporting-/Remediation-Commit folgt auf diesem Branch). `origin/main` und lokaler `main`: `f0067928b5475edf05e6f170212b8a665c90bb67` (kein Main-Drift).

### 4. audit scope

In Scope: P0 read-only Preflight, P1 Dependency-Security-Discovery, P2 Critical-Root-Cause, P3 Moderate-Findings + Remediation-Plan, P4 minimale lokale Dependency-Remediation, P5 Qualitäts-/SEO-/Browser-Acceptance, P6 unabhängige Review (nicht verfügbar), P7 Report/Auditlog/Index/signierter lokaler Checkpoint. Out of Scope: Produktcode-/Content-/SEO-Änderungen, Security-Gate-/Scanner-/Ruleset-Änderungen, Alert-Dismissal/Suppression, Major-Upgrades, Overrides, Version/Tag/Release, Push/PR/Merge/Deployment/Preview, GSC/IndexNow, andere Mays-Projekte, Systembibliotheken/sudo.

### 5. completed audit sections

- P0 — Controlled Preflight — done
- P1 — Dependency Security Discovery — done
- P2 — Critical Finding Root Cause — done
- P3 — Moderate Findings and Remediation Plan — done
- P4 — Controlled Local Remediation — done
- P5 — Quality and SEO Acceptance — done (WebKit umgebungsblockiert)
- P6 — Independent Security Review — `NOT_AVAILABLE`
- P7 — Governance and Local Checkpoint — done (signierter lokaler Commit)

### 6. actual findings

- `[CRITICAL → REMEDIATED]` `cross-spawn@7.0.6` (dev/transitiv via `eslint@10.15.0`): 1 critical Advisory (`GHSA-ghv9-86vm-4v8m` / CVE-2026-137199, patched `>7.1.0`) und 2 high Advisories (`GHSA-m6qr-m48x-3xhh` / CVE-2026-137198 patched `>7.1.0`; `GHSA-w3gc-668g-rf8f` / CVE-2026-137197 patched `>7.1.1`). Nicht im Runtime-Bundle; nur Dev-Lint/CI (`npm run verify`). Alle drei Advisories erfordern Windows-Kontexte (Batch-/Argument-Injection); Host und CI sind Linux. Behoben durch Lockfile-Update auf `cross-spawn@7.1.2` innerhalb `eslint`-Range `^7.0.6`; kein Architektur-/Major-Eingriff.
- `[MODERATE → REMEDIATED]` `minimatch` 11.0.8 (root, via `eslint@10.15.0` + `@eslint/config-array`) und 10.2.6 (nested, via `@typescript-eslint/typescript-estree@8.72.2`): Advisories `GHSA-g3hv-75wg-m249` / CVE-2026-118764 (moderate, patched `>11.0.1`), `GHSA-c859-jr93-m5j4` / CVE-2026-140006 (moderate), `GHSA-3924-r96c-gp9w` / CVE-2026-141514 (low, patched `>11.0.10`). Behoben durch Update von `typescript-eslint` auf `8.76.0` (dessen `typescript-estree` `minimatch ^11.0.1` nutzt) + Lockfile `minimatch@11.0.20`; nested 10.2.6 entfernt.
- `[MODERATE → REMEDIATED]` `@typescript-eslint/eslint-plugin`, `parser`, `type-utils`, `typescript-estree`, `utils`, `typescript-eslint` (jeweils 8.72.2, dev/transitiv/direkt) — aufgelöst durch gezieltes Minor-Update der direkten Parent-Dependency `typescript-eslint` auf `8.76.0`; alle sechs Paket-Findings verschwinden.
- `[INFO]` Historische Baseline bestätigt: `npm audit` vorher `1 critical, 7 moderate, 0 high, 0 low, total 8`; `npm audit --omit=dev` vorher/nachher `0`. Keine Mehrfachzählung: 8 Package-Level-Einträge, dahinter 6 GHSAs (3× cross-spawn, 3× minimatch); 2 high + 1 low Advisory sind in npm-Package-Severities enthalten.
- `[INFO]` Remediation minimal: `package.json` nur `typescript-eslint: ^8.72.2 -> ^8.76.0`; Lockfile 14 geänderte Pakete, 1 entferntes nested Paket, 0 neue Pakete; eine unnötige `ignore`-Transitivänderung (7.0.14→7.0.18) zurückgenommen. Keine Overrides, keine Suppressions, keine Scanner-/Gate-Änderungen.
- `[INFO]` Qualität/SEO unverändert: `npm run verify` PASS (77/77); Clean Build 14/14 Produktionsrouten byteidentisch, `/sitemap.xml` XML 200 `application/xml` 14 eindeutige URLs, `/robots.txt` 200, `/reportagen/bakteriophagen` 200/kanonisch/indexierbar, Entwürfe/404/kein SPA-Fallback erhalten.
- `[INFO]` Browser: Chromium+Firefox 190 passed/4 skipped/0 failed; Produktion 320/390/768/1024/1440 auf `/` und `/reportagen/bakteriophagen` ohne Overflow/Console-Errors. WebKit `NOT_AVAILABLE` wegen fehlender `libavif.so.16` (69 Launch-Fehler, keine Assertionsfehler; keine Systembibliothek installiert).
- `[WARN]` P6 unabhängige Review nicht verfügbar (`opencode-go/claude-haiku-5-5` in dieser Native-Commander-Umgebung nicht aufrufbar); keine kostenpflichtige Eskalation.
- `[WARN]` Produktion unverändert; Remediation wirkt erst nach separater Owner-Integration/Release. Keine Aussage zu GitHub Security Alerts/Dependabot (nicht abgefragt/geändert).

### 7. evidence / file references

- `docs/reports/assets/MAYS-REPORTAGE-DEPENDENCY-SECURITY-01/verification.json` — Gesamt-evidenz inkl. Finding-Matrix, Agent-/Kosten-/Release-Status; SHA-256 `141be37575b1fe66eea7eea99aa8182ef8fad7619e674142d114d61a6f46bb6c`.
- `.../audit-before.json`, `.../audit-before-prod.json` — npm-audit-Rohdaten vor Remediation (1 critical/7 moderate; omit-dev 0).
- `.../audit-after.json`, `.../audit-after-prod.json` — npm-audit-Rohdaten nach Remediation (0/0).
- `.../dependency-diff.json` — Before-/After-Lockfile-Diff (14 changed, 1 removed, 0 added, Package-Hashes, `ignore`-Rücknahme).
- `.../seo-after.json` — 14-Routen-Metadaten-/Canonical-/Robots-/JSON-LD-Abgleich.
- `package.json` vorher SHA-256 `c9c19031…8048105`, nachher `7fe89d54…1235f2`; `package-lock.json` vorher `f6f02810…f49b`, nachher `ab85f3c0…53aa6e`.
- Bestehende Verträge: `AGENTS.md`, `docs/RELEASE-GATE.md`, `docs/RELEASE-CHECKLIST.md`, `.github/workflows/ci.yml`, `docs/reports/18-02-MAYS-REPORTAGEN-SEO-INDEXING-01-REPORT.md`, historischer SEO-Recovery-Baselinewert aus `MAYS-REPORTAGE-SEO-SITEMAP-RECOVERY-01` (1 critical/7 moderate).

### 8. GREEN / YELLOW / ORANGE / RED / GRAY classification

`CLASSIFICATION: YELLOW — Remediation vollständig wirksam und lokal verifiziert (0 Findings), aber P5 Independent Review NOT_AVAILABLE und WebKit-Umgebungsblockade; Produktion bewusst unverändert bis Owner-Integration.`

### 9. Terraform checks actually executed and their results

`NOT_APPLICABLE — dieses Repository enthält kein Terraform; kein terraform init/plan/apply/validate ausgeführt.`

### 10. git status

- Basis `f006792`; neuer Branch/Worktree `feature/mays-reportage-dependency-security-01` / `/tmp/opencode/mays-reportage-dependency-security-01`.
- Geändert: `package.json`, `package-lock.json` (Dependency-Remediation); neu: Report + Evidenzdateien; aktualisiert: `AI_AUDITLOG.md`, `AI_AUDITINDEX.md`.
- Unverändert: Produktcode (`src/`, `public/`, `scripts/`, `vercel.json`, `e2e/`, CI, `vite.config.ts`, `tsconfig.json`, `eslint.config.js`), Version `0.1.0`, Security-Gates, Scanner-Konfiguration. Kein Push/PR/Merge/Tag/Release/Deployment/Preview.
- Lokaler SEO-Recovery-Branch `feature/mays-reportage-seo-sitemap-recovery-01` @ `3158425` und sein Worktree wurden nicht übernommen, verändert oder gelöscht.

### 11. files changed

- `package.json` (`typescript-eslint ^8.72.2 -> ^8.76.0`), `package-lock.json` (konsistente remediierte Auflösung).
- Neu: `docs/reports/MAYS-REPORTAGE-DEPENDENCY-SECURITY-01.md`, `docs/reports/assets/MAYS-REPORTAGE-DEPENDENCY-SECURITY-01/{verification,audit-before,audit-before-prod,audit-after,audit-after-prod,dependency-diff,seo-after}.json`.
- Aktualisiert: `AI_AUDITLOG.md`, `AI_AUDITINDEX.md`.
- Keine weiteren Dateien; Screenshot-Änderungen aus Browserläufen im Worktree zurückgesetzt.

### 12. confirmation when nothing changed

- Keine Änderung an Produkt-/SEO-Dateien, Sitemap/robots/Canonical, Reportagen-Inhalten, `src/`, `public/`, `scripts/`, `vercel.json`, Tests, CI/Security-Gates, Scanner-Konfiguration, Version, Release-Metadaten.
- Keine Änderung an Mays-Jobsearch, RIS, Orders oder Guard-/Controller-Konfiguration; SEO-Recovery-Branch unberührt.
- Produktion read-only geprüft; keine Remote-Mutation/GSC/IndexNow/Deployment/Preview.

### 13. open questions

- P5 unabhängige Review steht aus; bevorzugter Reviewer war nicht verfügbar.
- WebKit bleibt umgebungsblockiert (`libavif.so.16` fehlt); keine Systeminstallation ohne separate Freigabe.
- Produktion erhält die Remediation erst nach Owner-Freigabe für Integration/Merge/Release/Deployment; Push/Merge/Release sind `PENDING`.
- GitHub Security Alerts/Dependabot/Rulesets wurden nicht abgefragt oder verändert; lokale npm-audit-Evidenz ersetzt keine Remote-Alert-Schließung.

### 14. risks

- Remediation betrifft ausschließlich Dev-Tooling (`eslint`/`typescript-eslint`/`minimatch`/`cross-spawn`); Runtime-Bundle und Produkt funktional unverändert und getestet.
- Restrisiko Critical/Cross-spawn nach Patch 7.1.2: gering; Windows-spezifische Angriffsvektoren sind im Linux-Host/CI nicht reproduziert, aber Patch beseitigt alle drei Advisories im Graph.
- Produktion bleibt bis zur Owner-Freigabe auf dem alten Lockfile-Stand; kein Produktionsrisiko durch diesen lokalen Lauf, aber auch noch keine produktive Wirkung.
- Unabhängige Zweitreview fehlt; erhöhte Sorgfalt bei Owner-Integration angeraten.
- Keine Systembibliotheken installiert; WebKit-Nichtverfügbarkeit dokumentiert.

### 15. next actions

1. Owner-Entscheidung über Review/Freigabe der lokalen Änderungen (`package.json`, `package-lock.json`, Report/Audit).
2. Separat Push/PR/Merge/Release/Deployment freigeben; aktuell alle `PENDING`/verboten.
3. Optional unabhängige P5-Review nachholen und WebKit in Umgebung mit `libavif16` ausführen.
4. Keine GitHub-Alert-Dismissals oder Suppressions; lokale npm-audit-Evidenz bei Integration dokumentieren.

### 16. resume point

`STOP — ACCEPTANCE PASS lokal; signierter lokaler Checkpoint auf feature/mays-reportage-dependency-security-01; Owner-Integration/Review ausstehend; keine Remote-Operationen.`

---

## P0 — Controlled Preflight

| Punkt | Ergebnis |
| --- | --- |
| Repository | `/home/dci-student/projects/Mays-Reportage` |
| Verträge gelesen | `AGENTS.md`, `.github/workflows/ci.yml`, `package.json`, `docs/RELEASE-GATE.md`, `docs/RELEASE-CHECKLIST.md`, `AI_AUDITLOG.md`, `AI_AUDITINDEX.md` |
| Main/Version/Tags/PRs | `origin/main` = `main` = `f0067928b5475edf05e6f170212b8a665c90bb67` (ls-remote bestätigt); Version `0.1.0`; Tags leer; GitHub PR-API `[]` (keine offenen PRs) |
| Lokale Branches/Worktrees | `feature/mays-reportagen-seo-scientific-reach-01` @ `24b0bca` (bestehender Checkout, unverändert); `feature/mays-reportage-seo-sitemap-recovery-01` @ `3158425` (bestehender Worktree, unverändert/nicht adoptiert); neu: `feature/mays-reportage-dependency-security-01` @ `f006792` in `/tmp/opencode/mays-reportage-dependency-security-01` |
| Signaturen/Claims/Slots | `guard-state.json`: `slots {}`, `leases {}` → 0 aktive Leases; keine offenen Claims in Mays-Reportage; keine Prozesse mit cwd in Mays-Reportage; max. 3 Parallel-Workgroups, genutzt 1; keine Guard-/Controller-Änderung |
| Speicher/Node/npm | avail ≈ 15 GiB auf `/`; Node `v22.23.1`; npm `12.2.2`; LockfileVersion 3 |
| CI/Security/Release | CI: `npm ci`, `npm run verify`, Playwright Chromium/Firefox/WebKit; kein dediziertes Scanner-/Dependabot-/CodeQL-/Audit-Threshold-File vorhanden → unverändert belassen |
| Hashes | `package.json` `c9c1903173568368c9df7a1a303cdd26f12d8e6805c5b156882e478085048105`; `package-lock.json` `f6f02810a8fbc83ded80a6e7126f0d7f13376d2a999096a05d744cb6f1c7f49b` |
| Produktionsidentität read-only | `/` 200 4088 Bytes `5eb114b90a6178be…`; `/sitemap.xml` 200 `application/xml` 5694 Bytes `bb69134a…f161ebf`; `/robots.txt` 200 79 Bytes `e292687b…ec4b6`; `/reportagen/bakteriophagen` 200 49284 Bytes `f76fce25e2df81c0…`; Asset `/assets/index-qGwKez7q.js`; Deployment-Referenz laut akzeptierter Release-Evidenz `dpl_G91Uz6PNky3imbkkgzi53hGJ5ezt`; keine Produktionsänderung |
| Vorheriger SEO-Report | Historische Evidenz `1 critical + 7 moderate`; aktuelle Neuerhebung bestätigt identische Baseline |

## P1 — Dependency Security Discovery

- **Baseline `npm audit --json`:** `prod=8, dev=285, optional=60, peer=8, peerOptional=0, total=292`; Vulnerabilities: **critical 1, high 0, moderate 7, low 0, total 8**.
- **Baseline `npm audit --omit=dev --json`:** **0 vulnerabilities** (alle Findings Dev-Tooling/transitiv).
- **Installierte Kernversionen:** `eslint@10.15.0`, `typescript-eslint@8.72.2`, `@typescript-eslint/parser|eslint-plugin|type-utils|typescript-estree|utils@8.72.2`, `cross-spawn@7.0.6`, `minimatch@11.0.8` (root) + `minimatch@10.2.6` (nested unter `@typescript-eslint/typescript-estree`).
- **Exposure-Klassifikation:** DEV_DEPENDENCY, TRANSITIVE_DEPENDENCY (außer `typescript-eslint` direkt), CONFIRMED_BUILD_EXPOSURE + CONFIRMED_CI_EXPOSURE (Lint in `npm run verify`/CI), FIX_AVAILABLE; **kein Runtime-Bundle** (`grep` findet `cross-spawn`/`minimatch` nur in `package-lock.json`, nicht in `src/`/`dist`; omit-dev audit 0). Fehlende Windows-Ausführung wurde nicht als „nicht betroffen“ gewertet — die Advisories werden als real patched behandelt.
- **Mehrfachzählung:** 8 npm-Package-Level-Findings; Advisory-Ebene 6 GHSAs (3× cross-spawn: critical + 2 high; 3× minimatch: 2 moderate + 1 low). Die 2 high- und 1 low-Advisories sind in npm-Package-Severities aggregiert und werden hier separat ausgewiesen.

## P2 — Critical Finding Root Cause

| Frage | Antwort |
| --- | --- |
| Paket | `cross-spawn` |
| Advisory | `GHSA-ghv9-86vm-4v8m` / CVE-2026-137199 (critical, patched `>7.1.0`); zusätzlich `GHSA-m6qr-m48x-3xhh` / CVE-2026-137198 (high, `>7.1.0`) und `GHSA-w3gc-668g-rf8f` / CVE-2026-137197 (high, `>7.1.1`) |
| Installiert | `7.0.6` |
| Dependency-Pfad | `root (devDeps) -> eslint@10.15.0 -> cross-spawn@^7.0.6` (transitiv, dev) |
| Runtime-Bundle? | **Nein** (nur Lint-Tooling; nicht in `src/`/`dist`; omit-dev audit 0) |
| Build/Test/CI? | Wird bei `npm run verify` (ESLint) und CI-Lint-Schritt geladen/ausgeführt; bestätigte Dev-/Build-/CI-Exposure |
| Voraussetzungen | Command-/Argument-Injection auf **Windows** beim Spawnen von Batch-Dateien bzw. Argumenten mit Backslashes/Quoting; Host und CI (`ubuntu-latest`) sind Linux; keine Windows-Läufe im Projekt nachgewiesen → Ausnutzung im Projektkontext nicht belegt, aber nicht ausgeschlossen für Windows-Entwickler |
| Minimale Korrektur | `cross-spawn` `7.0.6 -> 7.1.2` (gleiche Major-Linie, erfüllt `eslint`-Range `^7.0.6`; patched alle drei Advisories) |
| Kompatibilität/Restrisiko | gleiche Major-Version, keine API-/Architektur-Änderung; Patch-Update; Restrisiko gering, dev-only; keine Exploit-Ausführung gegen Produktion |

## P3 — Moderate Findings und Finding-Matrix

| ID | Advisory | Package | Installed Version | Dependency Path | Severity | Exposure | Fixed Version | Proposed Action | Evidence | Status | Residual Risk |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F1 | GHSA-ghv9-86vm-4v8m / CVE-2026-137199; GHSA-m6qr-m48x-3xhh / CVE-2026-137198; GHSA-w3gc-668g-rf8f / CVE-2026-137197 | `cross-spawn` | `7.0.6` | root → `eslint@10.15.0` → `cross-spawn@^7.0.6` | `critical` (mit 2× `high` Advisories) | DEV_DEPENDENCY, TRANSITIVE_DEPENDENCY, CONFIRMED_BUILD_EXPOSURE, CONFIRMED_CI_EXPOSURE | `7.1.2` | Lockfile-Update `7.0.6 -> 7.1.2` (gleiche Major) | `audit-before.json`, `dependency-diff.json`, `audit-after.json` | `REMEDIATED` | low — Windows-spezifisch, dev-only, gepatcht |
| F2 | GHSA-g3hv-75wg-m249 / CVE-2026-118764 (moderate); GHSA-c859-jr93-m5j4 / CVE-2026-140006 (moderate); GHSA-3924-r96c-gp9w / CVE-2026-141514 (low) | `minimatch` | `11.0.8` + nested `10.2.6` | root → `eslint@10.15.0`/`@eslint/config-array`; nested via `@typescript-eslint/typescript-estree@8.72.2` | `moderate` (mit low Advisory) | DEV_DEPENDENCY, TRANSITIVE_DEPENDENCY, CONFIRMED_BUILD_EXPOSURE, CONFIRMED_CI_EXPOSURE | `11.0.20` | `typescript-eslint -> 8.76.0` (fordert `minimatch ^11.0.1`) + Lockfile `minimatch 11.0.20`; nested entfernt | `audit-before.json`, `dependency-diff.json`, `audit-after.json` | `REMEDIATED` | low — dev lint tooling, gepatcht |
| F3 | @typescript-eslint-Kette (via minimatch/estree) | `@typescript-eslint/eslint-plugin` | `8.72.2` | root → `typescript-eslint@8.72.2` → plugin | `moderate` | DEV_DEPENDENCY, TRANSITIVE_DEPENDENCY, CONFIRMED_BUILD_EXPOSURE, CONFIRMED_CI_EXPOSURE | `8.76.0` | Parent-Update `typescript-eslint -> 8.76.0` | `audit-before.json`, `dependency-diff.json` | `REMEDIATED` | low |
| F4 | @typescript-eslint-Kette (via typescript-estree) | `@typescript-eslint/parser` | `8.72.2` | root → `typescript-eslint@8.72.2` → parser | `moderate` | DEV_DEPENDENCY, TRANSITIVE_DEPENDENCY, CONFIRMED_BUILD_EXPOSURE, CONFIRMED_CI_EXPOSURE | `8.76.0` | Parent-Update `typescript-eslint -> 8.76.0` | `audit-before.json`, `dependency-diff.json` | `REMEDIATED` | low |
| F5 | @typescript-eslint-Kette (via utils/estree) | `@typescript-eslint/type-utils` | `8.72.2` | root → `typescript-eslint@8.72.2` → plugin → type-utils | `moderate` | DEV_DEPENDENCY, TRANSITIVE_DEPENDENCY, CONFIRMED_BUILD_EXPOSURE, CONFIRMED_CI_EXPOSURE | `8.76.0` | Parent-Update `typescript-eslint -> 8.76.0` | `audit-before.json`, `dependency-diff.json` | `REMEDIATED` | low |
| F6 | @typescript-eslint-Kette (via minimatch) | `@typescript-eslint/typescript-estree` | `8.72.2` | root → `typescript-eslint@8.72.2` → parser/type-utils/typescript-estree | `moderate` | DEV_DEPENDENCY, TRANSITIVE_DEPENDENCY, CONFIRMED_BUILD_EXPOSURE, CONFIRMED_CI_EXPOSURE | `8.76.0` | Parent-Update `typescript-eslint -> 8.76.0` | `audit-before.json`, `dependency-diff.json` | `REMEDIATED` | low |
| F7 | @typescript-eslint-Kette (via estree) | `@typescript-eslint/utils` | `8.72.2` | root → `typescript-eslint@8.72.2` → utils | `moderate` | DEV_DEPENDENCY, TRANSITIVE_DEPENDENCY, CONFIRMED_BUILD_EXPOSURE, CONFIRMED_CI_EXPOSURE | `8.76.0` | Parent-Update `typescript-eslint -> 8.76.0` | `audit-before.json`, `dependency-diff.json` | `REMEDIATED` | low |
| F8 | @typescript-eslint-Kette (direkt) | `typescript-eslint` | `8.72.2` | root `devDependencies` | `moderate` | DEV_DEPENDENCY, CONFIRMED_BUILD_EXPOSURE, CONFIRMED_CI_EXPOSURE | `8.76.0` | Direktes kompatibles Minor-Update `^8.72.2 -> ^8.76.0` + Lockfile | `package.json`, `dependency-diff.json` | `REMEDIATED` | low |

## P4 — Controlled Local Remediation

- **Minimaländerung:** `package.json` `typescript-eslint: ^8.72.2 -> ^8.76.0`; danach gezieltes `npm update typescript-eslint cross-spawn minimatch --package-lock-only --ignore-scripts`. Kein `npm audit fix --force`, kein pauschales `npm update`, kein Lockfile-Löschen, keine Overrides, keine neuen Dependencies, keine Suppression, keine Major-Upgrades.
- **Transitive Änderungen:** 14 geänderte Pakete (11× `@typescript-eslint/*` 8.72.2→8.76.0, `typescript-eslint` 8.72.2→8.76.0, `cross-spawn` 7.0.6→7.1.2, `minimatch` 11.0.8→11.0.20), 1 entferntes nested `minimatch@10.2.6`, 0 neue Pakete, `@isaacs/nonrecursive-glob-match` 1.1.0→1.1.9 als notwendige `minimatch@11.0.20`-Abhängigkeit (`^1.1.8`). Unnötige Änderung `ignore` 7.0.14→7.0.18 wurde zurückgenommen; End-Lockfile hat wieder `ignore@7.0.14`.
- **Frischer Nachweis:** `rm -rf node_modules && npm ci` exit 0 (234 Pakete); anschließend `npm audit` exit 0 (0 Findings), `npm audit --omit=dev` exit 0 (0 Findings).

## P5 — Quality and SEO Acceptance

| Bereich | Nachweis | Ergebnis |
| --- | --- | --- |
| Dependency Security | `npm audit --json` / `--omit=dev --json` after | **PASS — 0/0/0/0** |
| ESLint | `npm run verify` | PASS |
| TypeScript | `tsc --noEmit` | PASS |
| Unit Tests | Vitest | **PASS — 77/77, 11 Dateien** |
| Production Build | `tsc && vite build && generate-static-pages` | PASS — 14 Routen, `/assets/index-qGwKez7q.js`, `/assets/index-DLNQ8lCq.css` |
| Browser Chromium/Firefox | `npx playwright test --project=chromium --project=firefox` | **PASS — 190 passed, 4 skipped, 0 failed** |
| Browser WebKit | `npx playwright test` | `NOT_AVAILABLE` — 69 Launch-Fehler `libavif.so.16`, 0 Assertion-Fehler; 218 passed/4 skipped insgesamt |
| Produktion Browser | Chromium+Firefox, `/` + `/reportagen/bakteriophagen`, 320/390/768/1024/1440 | **PASS — 20/20 Checks**, 0 Overflow, 0 Console-Errors |
| SEO 14 Routen | lokaler Clean Build vs. Produktion | **PASS — 14/14 byteidentisch**, Canonical self, `index,follow`, Title/Description/OG/JSON-LD erhalten |
| Sitemap | XML-Parser + SHA | PASS — 14 eindeutige URLs, gültiges XML, `application/xml`, 200, SHA `bb69134a…f161ebf` |
| robots.txt | SHA/Vergleich | PASS — 79 Bytes, SHA `e292687b…ec4b6`, Sitemap-Zeile |
| 404/Private/Drafts | Produktions-HTTP | PASS — Entwürfe nicht in dist/Sitemap; `/404.html` noindex; unbekannte `.xml`/`/reportagen/entwurf` 404; kein SPA-Catch-all |
| Produktion unverändert | Read-only-Vergleich | PASS — Home/Sitemap/robots/Reportage-Hashes identisch; kein Deployment |

## P6 — Independent Security Review

`INDEPENDENT_REVIEW=NOT_AVAILABLE` — bevorzugter Reviewer `opencode-go/claude-haiku-5-5` stand in der Native-Commander-Umgebung nicht zur Verfügung. Es wurde keine Selbstprüfung als unabhängige Review ausgegeben, keine kostenpflichtige Modell-Eskalation durchgeführt und keine Korrekturrunde ausgelöst. Offene Punkte für Owner-Review: Finding-Vollständigkeit, Minimalität des Lockfile-Diffs, Advisory-Bindungen, Dev-/CI-Exposure, SEO-Preservation.

## P7 — Governance, Release Impact, Kosten, Agent-/Modellmatrix

- **Report:** `docs/reports/MAYS-REPORTAGE-DEPENDENCY-SECURITY-01.md`; Evidenz unter `docs/reports/assets/MAYS-REPORTAGE-DEPENDENCY-SECURITY-01/`; `AI_AUDITLOG.md` und `AI_AUDITINDEX.md` ergänzt; historische Evidenz nicht überschrieben.
- **Signierter lokaler Checkpoint:** SSH-signierter lokaler Commit auf `feature/mays-reportage-dependency-security-01` nach bestandenen lokalen Gates (Key `/home/dci-student/.ssh/id_ed25519.pub`, Signatur im Commit-Objekt); keine Remote-Operation. Verifikation mit `git -c gpg.ssh.allowedSignersFile=/home/dci-student/projects/mays-opencode-agents/state/evidence/JM-GIT-COMMIT-SIGNING-02/allowed_signers log -1 --format='%H %G?'` → `G` (ohne konfigurierte allowedSignersFile zeigt Git `%G?` als `N`, die SSH-Signatur ist dennoch vorhanden und mit der Datei gültig verifiziert).
- **Release Impact:** `LOCAL_DEPENDENCY_SECURITY_PATCH_ONLY` — nur Dev-Tooling-Dependencies geändert; kein Runtime-/Produktcode, keine SEO-/Content-Änderung, Version `0.1.0` unverändert, `TARGET_VERSION=UNASSIGNED`. Produktion bleibt bis Owner-Integration/Release unverändert; Aktivierung erfordert separaten Merge/Release/Deployment.
- **Agent-/Modellmatrix:** Native Commander: `opencode-go/deepseek-v4.1-flash` (Session `ses_d8689b48bffe7KZ7v9GXFREnGm`), 1 Workgroup, Single Writer; Reviewer: `opencode-go/claude-haiku-5-5` — nicht aufgerufen/NOT_AVAILABLE; keine Subagenten, keine Managed-Loops.
- **Kosten:** `ALLOW_PAID=true`, `ALLOW_EXTRA_BILLING=false`; keine Extra-Abrechnung beobachtet, keine bezahlten Reviewer/Modelle; Quota-Metrik lokal nicht verfügbar (`UNKNOWN`), Abrechnung quota-included OpenCode Go Plus.

## FINDINGS BEFORE / AFTER

| Severity | Before | After |
| --- | ---: | ---: |
| CRITICAL | 1 | **0** |
| HIGH | 0 (2 high Advisories in critical Package aggregiert) | **0** |
| MODERATE | 7 | **0** |
| LOW | 0 (1 low Advisory in moderate Package aggregiert) | **0** |
| **Total** | **8** | **0** |
| `npm audit --omit=dev` | 0 | **0** |

## FINAL REPORT — DID / DONE / OPEN / BLOCKED

- **DID:** P0 Preflight; Baseline-Audits; `npm ls`/`npm explain`; P2 Critical-Root-Cause; vollständige Finding-Matrix; minimale Parent-/Lockfile-Remediation; frische `npm ci`; After-Audits; `npm run verify`; Clean-Build-/SEO-/Produktionsabgleich; Chromium/Firefox/WebKit-Browserläufe; Evidenz, Report, Auditlog/Index; signierter lokaler Commit.
- **DONE:** alle 8 Findings reconciled und remediiert (0/0/0/0); 77/77 Unit-Tests; 190/4/0 Chromium+Firefox; SEO 14/14 byteidentisch; Produktionsverträge und Security-Gates unverändert; lokaler Checkpoint bereit.
- **OPEN:** P5 Independent Review (NOT_AVAILABLE); WebKit `libavif.so.16` (NOT_AVAILABLE); Owner-Freigaben für Push/Merge/Release/Deployment (`PENDING`); GitHub Security Alerts/Benachrichtigungen nicht abgefragt/geändert.
- **BLOCKED:** unabhängige Zweitreview und WebKit-Umgebungsbibliothek; kein Critical/High-Finding mehr offen.
- **OWNER NEXT ACTION:** lokalen Branch/Report/Remediation reviewen; danach separate Freigabe für Integration/Release; keine Remote-Operation durch Agent.

**FINAL TARGET:** `DEPENDENCY SECURITY FINDINGS RECONCILED — TARGETED REMEDIATION VERIFIED — EXISTING SECURITY AND SEO CONTRACTS PRESERVED — SIGNED LOCAL CHECKPOINT READY — AWAITING OWNER INTEGRATION APPROVAL`

**STOP.**
