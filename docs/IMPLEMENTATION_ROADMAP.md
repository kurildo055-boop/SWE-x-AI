# SWE-x-AI — Implementation Roadmap

> Adapted from the master prompt's 13 phases to this codebase's reality (see
> [CODEBASE_AUDIT.md](CODEBASE_AUDIT.md) and
> [PRODUCTION_GAP_ANALYSIS.md](PRODUCTION_GAP_ANALYSIS.md)).
> Status legend: ✅ done before this run · 🔄 in progress / done in this transformation
> run (per parent brief; verify in `PROJECT_PROGRESS.md` / git log) · ⏳ remaining.
> Strategy: **Path A (standalone local-first) to production quality now; Path B (hosted
> SaaS) sequenced after, gated on external accounts.**

## Phase map

| # | Phase | Status | Depends on |
|---|---|---|---|
| 1 | Codebase audit & gap analysis | 🔄 this run (`docs/CODEBASE_AUDIT.md`, `PRODUCTION_GAP_ANALYSIS.md`) | — |
| 2 | Design system | 🔄 this run (`docs/DESIGN_SYSTEM.md` + tokens in CSS) | 1 |
| 3 | App shell, navigation, dashboard/overview, command palette | 🔄 this run | 2 |
| 4 | Portfolio Builder upgrade | 🔄 polish this run; templates/hosting ⏳ | 3 |
| 5 | Hackathon Judge upgrade | ✅ core (both modes, batching, retry); 🔄 polish/export; human-judge workflow ⏳ | 3 |
| 6 | Repo Analysis upgrade | ✅ core (single/fullstack/ZIP); 🔄 polish; graphs/history ⏳ | 3 |
| 7 | AI Academy + Problem Statement Builder | ✅ core (8 paths, PDF/OCR, starter ZIP); 🔄 polish; quizzes/resources ⏳ | 3 |
| 8 | AI service layer | ⏳ (design in SYSTEM_ARCHITECTURE §4) | 1 |
| 9 | Backend: auth, DB, multi-tenancy | ⏳ Path B | 8, external accounts |
| 10 | Security hardening | 🔄 this run (headers, rate limit, SRI/safe-URL); pen-test ⏳ | 1 |
| 11 | Tests & CI/CD | 🔄 this run (`node:test` + GitHub Actions) | 1 |
| 12 | Deployment: Docker, release process | 🔄 Docker/CI this run; hosted deploy ⏳ | 11 |
| 13 | Documentation & production report | 🔄 this run (`docs/*`, README, progress/final report) | all |

## Phase details & acceptance criteria

### Phase 1 — Audit ✅/🔄
Deliverables: the five `docs/` files. **Accept:** every claim traceable to a file/function;
P0–P3 findings; Path A/B decision recorded. *(This document set.)*

### Phase 2 — Design system 🔄
Tokens (dark midnight/cyan/violet, light white/lavender), typography, spacing, radius,
elevation, motion, breakpoints, component states, WCAG 2.2 AA rules — specified in
`DESIGN_SYSTEM.md`, implemented as CSS custom properties.
**Accept:** both themes pass AA contrast pairs listed in the design doc; no hard-coded
colors outside tokens; `prefers-reduced-motion` respected.

### Phase 3 — Shell & dashboard 🔄
Sidebar/topbar shell, Overview dashboard (module cards, AI/GitHub status, recent activity
from local state), command palette (keyboard), routing via hash so panels are linkable
and back-button works, responsive collapse.
**Accept:** all 5 modules reachable by mouse, keyboard, and deep link; no feature
regression vs audit §2; palette opens with Ctrl/Cmd-K, Esc closes, focus trapped/restored.

### Phase 4 — Portfolio Builder 🔄/⏳
This run: premium UI, safe-URL validation, export reliability. Later: multiple templates,
section editor, version history/undo for AI edits, one-click deploy guides, (Path B)
hosted portfolio pages.
**Accept (this run):** generated ZIP opens standalone; `javascript:` links neutralized;
preview sandbox unchanged.

### Phase 5 — Hackathon Judge ✅/🔄/⏳
Already done: general + statement modes, 10 tests, requirement marking, deductions/gaps,
batching to 500, progress, failure isolation, retry-failed, rate-limit handling, PDF/OCR.
This run: results export (CSV/JSON/Markdown), autosave last run, UI polish.
Later: human-judge override + calibration, tie-break rules, shareable results, server-side
queue (Path B).
**Accept (this run):** a finished run survives reload (autosave) and exports files that
open in Excel/a text editor with correct totals.

### Phase 6 — Repo Analysis ✅/🔄/⏳
Already done: single/fullstack/ZIP, stack detection, production checks, run guide, AI deep
analysis, EN/BN. This run: polish, clearer confidence labeling. Later: dependency/
architecture diagram, two-repo comparison, saved history, private repos via GitHub App.
**Accept:** heuristic claims labeled as guesses; no regression on ZIP/fullstack modes.

### Phase 7 — Academy + Problem Statement Builder ✅/🔄/⏳
Already done: 8 paths EN/BN with progress, PDF/OCR statement intake, starter ZIP.
This run: polish, escape requirement strings in generated starter (audit F-04c).
Later: per-step resources/quizzes, Bengali-script locale, multi-file AI starter generation.
**Accept:** generated starter contains no unescaped statement HTML; progress persists.

### Phase 8 — AI service layer ⏳
Implement SYSTEM_ARCHITECTURE §4: provider abstraction (OpenAI-compatible first),
structured outputs with JSON-schema validation + one repair retry, prompt registry with
versions, per-call usage/cost ledger, timeouts/retries/circuit breaker, eval fixtures for
judging/extraction prompts. Client sends intents; server builds prompts.
**Accept:** malformed AI JSON no longer silently degrades (validated or explicit error);
every AI call logged with model, tokens, cost, prompt version; heuristic fallback still
works with no key. **Effort:** ~1 week. **Blocker:** AI key for live eval (heuristics path
needs none).

### Phase 9 — Backend & multi-tenancy (Path B) ⏳
Auth (email + GitHub/Google OAuth), orgs/workspaces, RBAC, Postgres schema per
SYSTEM_ARCHITECTURE §5, migrations, tenant isolation tests, background judging queue,
object storage for PDFs/ZIPs, billing + quotas after metering exists.
**Accept:** tenant A cannot read tenant B's data (automated tests); judging run survives
browser close; quota exhaustion degrades gracefully with clear copy.
**Effort:** 4–8 weeks. **Blockers:** hosting, Postgres/Redis, domain/TLS, OAuth apps,
email sender, payment merchant account (see gap analysis §4).

### Phase 10 — Security hardening 🔄/⏳
This run: security headers + CSP, rate limiting on `/api/ai` + `/api/github`, GitHub proxy
path allowlist, SRI or vendoring for Tesseract, `safeUrl()`, ZIP size/entry caps, generic
500s, `PUBLIC + path.sep` traversal check. Later: dependency/vuln scanning in CI, pen-test
before Path B launch, audit log.
**Accept:** header scan clean; proxy rejects non-allowlisted paths; abuse test shows 429s
instead of unbounded AI spend.

### Phase 11 — Tests & CI 🔄
`node:test` units for the `[hk-pure]` block (`hkExtractItems`, `hkCheckRequirements`,
`hkComputeMarks`, `hkIsGarbled`, `hkRunBatch`), `zip.js` round-trip, server route tests
(config, proxy validation, traversal, body limit); Playwright smoke for the 4 tabs.
GitHub Actions on push/PR.
**Accept:** CI green on main; marks-math and garbled-detection regressions would fail CI.

### Phase 12 — Deployment 🔄/⏳
This run: `Dockerfile` (+ compose for local), `.dockerignore`, health endpoint, tagged
release process, README run instructions for Docker. Later (Path B): staging + production
deploys, backups/restore drill, status page.
**Accept:** `docker build` + `docker run -p 3000:3000` serves the app; container runs as
non-root; secrets via env only.

### Phase 13 — Docs & production report 🔄
`docs/` set, README refresh (accurate links/screenshots), `PROJECT_PROGRESS.md`,
`FINAL_PRODUCTION_REPORT.md` stating honestly what is production-ready (Path A) and what
is not (Path B items above).
**Accept:** no doc claims an unimplemented feature exists.

## Exact next steps for a resuming session

1. Read `docs/CODEBASE_AUDIT.md` §5 + `PROJECT_PROGRESS.md`; run `npm run check` and the
   test suite; confirm CI status on the latest commit.
2. If Path A polish remains: finish export/autosave (Phase 5), header/CSP verification
   (Phase 10), screenshots + README links (Phase 13). Tag a release.
3. Start Phase 8 (AI service layer) — it unblocks trustworthy judging and Path B metering;
   it needs no external accounts beyond an AI key for eval.
4. Decide Path B go/no-go with the owner; if go, provision blockers in gap-analysis §4
   order (domain/hosting/Postgres → OAuth/email → payments/legal) before writing auth code.
5. Human-judge calibration (Phase 5 later): collect ≥30 human-scored repos, measure
   heuristic/AI agreement, tune `HK_SYNONYMS`/weights, publish the methodology note.
