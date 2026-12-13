# SWE-x-AI — Codebase Audit (as found, pre-transformation)

> **Scope & method.** This audit describes the repository exactly as found before the
> production-transformation run (2026-12-13): every file was read in full
> (`server.js`, `public/index.html`, `public/styles.css`, `public/app.js` — 1,854 lines,
> `public/academy-data.js`, `public/zip.js`, `README.md`, `package.json`, `.env.example`).
> Nothing here describes planned/target state; that lives in
> [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md) and
> [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md).
> Verdict up front: this is a **working, honest, zero-dependency local-first tool**, not a
> SaaS. Its feature logic is unusually complete for its size; its production posture
> (auth, persistence, tests, hardening, observability) is essentially absent — by design
> for a local tool, but a hard blocker for any hosted multi-user deployment.

## 1. Inventory

### 1.1 Files

| File | LOC / size | Role |
|---|---|---|
| `server.js` | 140 LOC, 6.7 KB | Zero-dependency Node `http` server: static file serving from `public/`, hand-rolled `.env` loader, `GET /api/config`, `POST /api/ai` (OpenAI-compatible proxy), `GET /api/github?path=…` (GitHub REST proxy). |
| `public/index.html` | 211 LOC, 16 KB | Single page, 4 tab panels (Portfolio, Hackathon, Analysis, Academy + Problem Statement Builder inside Academy). All markup static; results rendered by JS. |
| `public/styles.css` | 113 LOC (minified-ish, ~1 rule/line), 12 KB | Dark default + light theme via CSS custom properties on `[data-theme]`. No framework, no build. |
| `public/app.js` | 1,854 LOC, 108 KB | **All** application logic: i18n (EN/Roman-Bangla), theme, tabs, GitHub fetching, heuristics, Portfolio Builder, Hackathon Judge (general + problem-statement modes), Repo Analysis, Academy rendering/progress, PDF extraction (PDF.js), OCR fallback (Tesseract CDN), Problem Statement Builder. One global script, no modules. |
| `public/academy-data.js` | 221 LOC, 28 KB | `window.ACADEMY`: 8 paths (`ml, dl, genai, agent, cv, nlp, mlops, robotics`), each `{id, icon, title{en,bn}, what, where, future, skills[], roadmap[{phase,steps[]}], projects[], integration}`. |
| `public/zip.js` | 88 LOC, 4 KB | Hand-written store-only ZIP **writer** (`window.SweZip.createZip/downloadZip`, also `module.exports` for Node). CRC32 table implementation. No compression. |
| `public/vendor/pdf.min.js` | 320 KB | Vendored PDF.js 3.11.174 (Apache-2.0), lazy-loaded on first PDF upload. |
| `public/vendor/pdf.worker.min.js` | 1.09 MB | PDF.js worker. |
| `public/vendor/LICENSE-pdfjs.txt` | 10 KB | PDF.js license. |
| `README.md` | 223 LOC, 14.5 KB | Thorough, honest docs; screenshot placeholders; roadmap checklist. |
| `package.json` | 13 LOC | `name/version/scripts{start,dev,check}`, `engines.node>=18`. **Zero dependencies, no lockfile.** |
| `.env.example` | 15 LOC | Documents all 5 env vars. |
| `.gitignore` | 6 lines | `node_modules/ .env *.log .DS_Store dist/ coverage/` |
| `LICENSE` | MIT | — |

Not present: tests, CI config (`.github/`), Dockerfile, lockfile, linter/formatter config,
`docs/` (before this run), database, migrations, auth, any server-side state.

### 1.2 Runtime shape

- **Server:** one Node ≥18 process, built-in `http`/`fs`/`path` only. Binds `PORT`
  (default 3000) on all interfaces. No TLS, no compression, no caching headers, no
  keep-alive tuning, no graceful shutdown.
- **Client:** vanilla JS, three classic scripts (`zip.js`, `academy-data.js`, `app.js`)
  loaded at end of `<body>`; PDF.js lazy-injected by `loadPdfJs()`; Tesseract.js
  lazy-injected from CDN by `loadTesseract()` only on explicit OCR request.
- **Storage:** `localStorage` only — keys `swe-lang`, `swe-theme`, `swe-academy-progress`.
  Everything else (portfolio, judging results, analyses) is in-memory and lost on reload.
- **Auth:** none. Anyone who can reach the port can use every feature, including spending
  the owner's AI/GitHub quota through the proxies.
- **Env vars:** `PORT`, `AI_API_KEY`, `AI_BASE_URL` (default `https://api.openai.com/v1`),
  `AI_MODEL` (default `gpt-4o-mini`), `GITHUB_TOKEN`. Loaded once at boot from `.env`
  (real environment wins over `.env`); changing them requires a restart.

### 1.3 External integrations

| Integration | Where | How | Failure behaviour |
|---|---|---|---|
| GitHub REST API | `server.js:handleGithub` → `api.github.com` | `GET /api/github?path=…`, optional server-side `GITHUB_TOKEN`, 30 s timeout, forwards `x-ratelimit-*`/`retry-after` | Client `gh()` retries transient/5xx (≤2), treats 403/429 rate-limit as explicit retryable error, never judges on truncated evidence |
| OpenAI-compatible Chat Completions | `server.js:handleAi` → `$AI_BASE_URL/chat/completions` | `POST /api/ai {system,prompt}`, key server-side, `temperature:0.4`, 120 s timeout, prompt truncated to 60k chars, system to 4k | Returns `{configured:false}` with HTTP 200 when no key; client `askAI()` returns `null` on any failure → labeled heuristic fallback |
| PDF.js 3.11.174 (vendored) | `loadPdfJs()`, `openPdf()`, `extractPdfText()` | Lazy `<script>` injection, worker from `vendor/`; 30 MB / 200-page caps; password prompt (≤3 tries) | Typed errors (`too-large`, `password`, `corrupt`) with user guidance |
| Tesseract.js 5.1.0 (CDN) | `loadTesseract()`, `ocrPdfText()` | jsDelivr → unpkg fallback, `eng+ben`, lang data from `tessdata.projectnaptha.com`, first 10 pages, scale-2 canvas render | Only on user click; clear "internet required" error |
| Browser APIs | throughout | `localStorage`, `DecompressionStream('deflate-raw')` (ZIP read), `navigator.clipboard`, `Blob`/`URL.createObjectURL` (ZIP download), sandboxed `iframe srcdoc` (portfolio preview) | Mostly unguarded (see findings) |

### 1.4 Architecture as-is

```mermaid
flowchart LR
  subgraph Browser["Browser (single page, 4 tabs)"]
    UI["index.html + styles.css"]
    APP["app.js (1,854 LOC)<br/>i18n · heuristics · judging · analysis"]
    ACAD["academy-data.js<br/>8 paths, EN/BN"]
    ZIP["zip.js<br/>store-only ZIP writer"]
    PDF["vendor/pdf.min.js<br/>lazy-loaded"]
    LS[("localStorage<br/>lang · theme · progress")]
    APP --- UI & ACAD & ZIP & PDF & LS
  end
  subgraph Server["server.js (Node http, 140 LOC)"]
    STATIC["static files (public/)"]
    CFG["GET /api/config"]
    AIP["POST /api/ai"]
    GHP["GET /api/github?path="]
    ENV[".env loader"]
  end
  GH["api.github.com"]
  AI["OpenAI-compatible provider"]
  CDN["jsDelivr/unpkg<br/>Tesseract.js + tessdata"]
  APP -->|"fetch"| STATIC & CFG & AIP & GHP
  GHP --> GH
  AIP --> AI
  APP -.->|"OCR only, on click"| CDN
```

All intelligence is client-side. The server is a static host plus two key-hiding proxies;
it holds no state and knows nothing about users, teams, or results.

## 2. Feature-by-feature verified status

Status key: **Working** = implemented end-to-end as described · **Partial** = works with
material caveats · **Missing** = claimed/expected but absent.

### 2.1 Shell: tabs, theme, i18n — Working (with gaps)
Four tabs (`data-tab` → `panel-*`), dark/light via `data-theme` + `swe-theme`, EN/Roman-Bangla
via `I18N` dict + `[data-i18n]` + `swe-lang` (default **Bangla**). Caveats: no URL routing
(refresh/deep-link/back-button lose place; panels not linkable); tab widget lacks
`aria-selected`/`aria-controls`/keyboard arrow handling despite `role="tablist"`;
dynamic result text is re-rendered only in the language active at run time; Bangla is
Roman Bangla (Banglish), not Bengali script, except the toggle label.

### 2.2 Portfolio Builder — Working
`generatePortfolio(d)` builds a complete responsive `index.html`/`styles.css`/`script.js`
(hero/about/skills/projects/contact, own dark/light toggle) from form fields; all user
input passed through `esc()`. Live preview via `iframe#pfFrame` `srcdoc` with
`sandbox="allow-scripts"`; code tabs; ZIP download via `SweZip.downloadZip`
(+ generated README); copy-HTML via clipboard. Edit-by-instruction (`pfEditBtn`):
heuristic accent-color change without AI (named colors/hex regex); with AI, sends all
three files + instruction and parses three fenced code blocks back (`grab()`), replacing
whichever blocks parse. Caveats: single template, no template choice; project links are
escaped but scheme not validated (`javascript:` hrefs survive into generated portfolio);
AI edit is all-or-nothing per file with no diff/undo/version history; nothing persists.

### 2.3 Hackathon Judge — Working (the deepest module, ~800 LOC)
- **General mode:** `evidenceTests(p)` — 8 deterministic 0–10 tests from file tree/README
  (README length, test-file count, CI, Docker/deploy config, LICENSE, lockfile, structure,
  recency of `pushed_at`) + Innovation/Impact from AI JSON or `heuristicInnovationImpact()`
  (buzzword/stars/topics heuristics), always labeled. Ranking, medals, top-N highlight.
- **Problem-statement mode:** statement via paste or PDF upload; items from organizer
  criteria (`hkExtractItems`, marks parsed per line) else AI extraction
  (`hkExtractItemsAI`, JSON) else heuristic extraction (bullets → requirement sentences,
  ≤15 items). Per team: `hkFetchKeyFiles()` (≤6 files, 4k chars each) as extra evidence;
  verdicts from `hkCheckRequirements()` — keyword-group/synonym matching
  (`HK_SYNONYMS`, ~38 canonical concepts incl. bKash/Nagad/SSLCommerz) weighted by
  evidence strength (path/key-file = strong, README mention = weak) → covered/partial/
  missing; AI verdicts (`hkJudgeTeamAI`, one combined call/team) override heuristic
  verdicts when available. `hkComputeMarks()` blends requirement coverage (default 60%)
  with 10-test quality (40%) against configurable total marks; `hkTeamInsights()` derives
  deductions/mistakes/strengths/suggestions; `hkGapExplanation()` explains each adjacent
  pair. Garbled-statement guard (`hkIsGarbled`) refuses to judge on mojibake.
- **Scale/reliability:** bulk paste import, `HK_MAX_TEAMS=500`, `hkRunBatch()` concurrency
  limit 3 with live progress, duplicate-run lock (`HK_JUDGING`), per-team failure isolation,
  "Retry failed teams" merging into the same ranking (`HK_LAST_RUN`), session repo cache
  (`GH_PROJECT_CACHE`), rate-limit-aware `gh()`.
- Caveats: judging is **evidence-presence**, not execution — code is never run, tests never
  executed, demo never visited; keyword matching can be gamed (file named `payment.js`
  containing nothing) and can miss unconventional naming; Innovation/Impact heuristics are
  crude by construction; results are not saved/exportable (no CSV/PDF/share link — closing
  the tab destroys a 110-team judging run); no human-judge override, tie-break rule, or
  audit trail; AI verdicts are unversioned prompts with regex JSON extraction.

### 2.4 Repo Analysis — Working
Modes: single GitHub repo, fullstack (two repos + synthetic combined project), ZIP upload.
`fetchGithubProjectUncached()` pulls meta + recursive tree + languages + README (base64,
UTF-8 decoded). `detectStack()` (~20 filename heuristics), `productionChecks()` (10 binary
checks) → `readinessScore`, `topLanguages()`, `entryPoints()`, `heuristicExplanation()`
(purpose/how-built/architecture/connections templates in EN/BN), `runGuide()` (stack-specific
commands), file-structure browser (first 300 paths). Optional AI deep analysis per project
(`askAI`, plain-text sections, escaped before render). ZIP mode: `readZipProject()` parses
central directory, strips common root folder, extracts README only (store/deflate).
Caveats: analysis is filename/README-level — no AST, dependency graph, or code reading
(except README); stack detection false-positives exist (e.g. any `server.js`+`package.json`
⇒ "Express"; `app.py` ⇒ "Flask/FastAPI"); fullstack "combined" card is a concatenation, not
a real cross-repo connection analysis; no comparison view, history, or export in this
standalone version; ZIP reader ignores ZIP64/encryption and reads only the README's content.

### 2.5 AI Engineer Academy — Working
8 paths × (what/where/future/skills/roadmap phases+steps/projects/integration), EN+BN,
per-path and overall progress, checkboxes persisted to `swe-academy-progress`.
Caveats: content is static data with no resources/links/quizzes per step; progress keys are
positional (`pathId:phaseIdx:stepIdx`) so editing roadmap content silently reassigns
progress; no search, streaks, certificates, or sync.

### 2.6 Problem Statement Builder — Partial (honestly labeled)
`parseStatement()` extracts requirements/marking lines by regex; optional AI build plan;
generates starter ZIP (`index.html`, `styles.css`, `app.js`, `README.md`,
`REQUIREMENTS.md`, `TEST-PLAN.md`) via `SweZip`. The UI and README explicitly state the
generated code does not run inside the app. Caveats: starter is a static skeleton listing
requirements (its `app.js` injects requirement strings via `innerHTML` unescaped — in the
*generated* code); no stack choice, no backend, no requirement→feature implementation;
heuristic extraction quality depends heavily on statement formatting.

### 2.7 PDF reading + OCR — Working
Vendored PDF.js handles subset fonts/ToUnicode/CID (the earlier hand-rolled extractor's
mojibake failure is documented in code comments); `pdfPageText()` reconstructs lines from
`hasEOL` + x/y positions; extracted text is shown in the textarea for verification before
use; garbled guard + OCR offer for scanned PDFs; password/corrupt/oversize handling.
Caveats: OCR depends on two CDNs + a third-party tessdata host, with **no SRI hashes**;
OCR capped at 10 pages; PDF.js 3.11.174 is pinned by vendoring with no update mechanism
or vulnerability tracking.

### 2.8 Claimed vs actual (README cross-check)
README is unusually accurate. Verified true: zero dependencies, 10 tests, both judging
modes, 500-team cap, batching/progress/retry, rate-limit handling, PDF/OCR behaviour,
heuristic labeling, ZIP contents. Soft spots: "Premium dark/light themes" (functional,
basic); screenshots are placeholders; footer/README link to `github.com/Farhadmu/SWE-x-AI`
while the live repo is `kurildo055-boop/SWE-x-AI`; roadmap items (accounts, DB, PDF export,
private repos) correctly shown as not done.

## 3. Findings

Priority: **P0** = blocks safe hosted deployment / data loss · **P1** = serious quality,
security, or scale risk · **P2** = meaningful improvement · **P3** = polish.

### F-01 · No authentication or authorization; proxies are open relays — P0 (hosted) / P2 (local)
- **Current:** `server.js` serves everything to anyone who can reach the port.
  `POST /api/ai` spends the owner's AI key on arbitrary `{system,prompt}` (60k chars);
  `GET /api/github?path=…` spends the owner's GitHub token quota on any allowed path.
- **Problem:** If this is ever deployed on a public URL as-is, strangers get free AI
  completions billed to the owner and can exhaust/flag the GitHub token. This is the
  single biggest gap between "local tool" and "hosted product".
- **Business impact:** Direct cost abuse, quota exhaustion during a live hackathon,
  token revocation risk.
- **Recommended solution:** Keep local-first mode as-is but bind/document accordingly;
  for hosted mode add auth + per-user quotas + server-side prompt construction (clients
  send structured intents, not raw prompts). Minimum interim: optional shared-secret /
  localhost-only bind flag + rate limiting (F-02).

### F-02 · No rate limiting, no request accounting — P0 (hosted) / P1 (local-shared)
- **Current:** No per-IP/per-client limits on `/api/ai` or `/api/github`; no logging of
  who called what; AI timeout 120 s means a handful of concurrent calls can pin the
  single process's outbound sockets.
- **Problem:** Cost/DoS surface; no way to diagnose abuse or even usage.
- **Impact:** Bill shock; hackathon-day outage with no evidence trail.
- **Solution:** Token-bucket limiter per IP (and per user once auth exists), concurrency
  cap on AI calls, structured request logs with token/cost accounting (see
  SYSTEM_ARCHITECTURE §AI service).

### F-03 · No security headers; no CSP — P1
- **Current:** Static and API responses set only `Content-Type` (+`Content-Length` for
  JSON). No `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`,
  `X-Frame-Options`/`frame-ancestors`, `Permissions-Policy`, HSTS.
- **Problem:** Any future XSS bug has no defense-in-depth; MIME sniffing possible;
  clickjacking of a future authenticated UI.
- **Impact:** Raises severity of F-04 and of CDN script compromise (F-06).
- **Solution:** Add a header middleware-equivalent in `server.js`; CSP must allow
  `script-src 'self'` + the two Tesseract CDNs (or vendor Tesseract), `worker-src 'self'
  blob:`, `frame-src` for the `srcdoc` preview, `connect-src 'self'` + tessdata host.

### F-04 · XSS posture: mostly escaped, with specific holes — P1
- **Current:** `esc()` is applied consistently to repo/team/AI/README-derived strings
  before `innerHTML` (14 `innerHTML` sites audited; AI replies, verdicts, evidence,
  file lists all escaped). Holes: (a) URL scheme never validated — `esc()` does not stop
  `javascript:` hrefs in generated portfolios (`generatePortfolio` project/github/linkedin
  links) or in `hkRender*` project links if `project.url` were ever attacker-controlled
  (today it comes from GitHub API `html_url`, so low risk); (b) `path.icon` injected
  unescaped in Academy (trusted local data today); (c) generated starter `app.js`
  (Problem Statement Builder) writes requirement strings via `innerHTML` unescaped —
  a crafted problem statement becomes stored XSS in the downloaded starter; (d) portfolio
  preview iframe is `sandbox="allow-scripts"` without `allow-same-origin` — correct, keep.
- **Problem/impact:** (c) is the real one: organizer-supplied PDF text → code a student
  runs. (a) matters once portfolios are hosted/shared.
- **Solution:** `safeUrl()` allowlist (`https:`, `http:`, `mailto:`) for every href;
  escape in generated code (use `textContent`); keep sandbox; add CSP (F-03).

### F-05 · GitHub proxy path validation: good, but broader than needed — P2
- **Current:** Regex `^\/[A-Za-z0-9_\-./]+(\?[A-Za-z0-9_\-./=&%]+)?$` + `..` rejection,
  host hard-coded to `api.github.com`. No SSRF to internal/metadata endpoints is possible
  (host fixed, no `@`, no `//`, no scheme). But any GitHub API GET path is allowed
  (e.g. `/user`, `/rate_limit`, search endpoints) using the owner's token.
- **Problem:** Token-scope abuse / information disclosure about the token owner if hosted.
- **Solution:** Allowlist path shapes actually used (`/repos/{o}/{r}`, `…/git/trees/…`,
  `…/languages`, `…/readme`, `…/contents/…`); prefer fine-grained read-only token docs.

### F-06 · Third-party script execution without SRI (Tesseract CDN) — P1
- **Current:** `loadTesseract()` injects scripts from jsDelivr/unpkg and language data
  from `tessdata.projectnaptha.com`, no `integrity` attribute.
- **Problem:** CDN/host compromise ⇒ arbitrary JS in the app origin (can call `/api/ai`,
  read localStorage). OCR is opt-in per upload, which limits but does not remove exposure.
- **Solution:** Add SRI hashes for the pinned 5.1.0 files; longer term vendor Tesseract
  core+data or move OCR server-side. CSP (F-03) bounds the blast radius.

### F-07 · ZIP handling: reader trusts central directory; writer is store-only — P2
- **Current:** `readZipProject()` reads the whole file into memory, walks the central
  directory without bounds-checking offsets/sizes, decompresses only the README via
  `DecompressionStream`. No file-size cap, no entry-count cap, no decompression-bomb
  guard (README slice capped at 20k chars *after* full decompression). `zip.js` writer:
  store-only (no compression), no ZIP64, filenames not sanitized for `../` (names are
  app-generated today).
- **Problem:** A malicious/huge ZIP can hang or OOM the tab; malformed offsets throw
  generic errors. Impact is client-side DoS only (nothing is extracted to disk/server).
- **Solution:** Size/entry caps before parsing, offset bounds checks, stream-cap README
  decompression; document store-only limitation.

### F-08 · No persistence of work product — P0 for hackathon use, P1 overall
- **Current:** Judging runs, analyses, portfolios exist only in page memory
  (`HK_LAST_RUN`, `portfolio`). No save, export (CSV/JSON/PDF), share link, or history.
- **Problem:** A browser crash/refresh after judging 110 teams loses everything; results
  can't be published, audited, or disputed.
- **Impact:** This is the feature gap most likely to hurt a real event.
- **Solution:** Immediate: client-side export (JSON/CSV/Markdown) + `localStorage`
  autosave of last run. Proper: server persistence (see gap analysis).

### F-09 · Zero automated tests; `npm run check` is syntax-only — P1
- **Current:** No test files, no test runner, no CI. The `[hk-pure-start]…[hk-pure-end]`
  block is explicitly designed for Node extraction testing, and `zip.js` exports for
  Node — but no tests exist in the repo. `package.json:check` only runs `node --check`.
- **Problem:** The most intricate logic (marks math, garbled detection, requirement
  matching, batch queue) can regress silently — and has, historically (rate-limit and
  PDF-encoding incidents were found by users, per README/code comments).
- **Solution:** `node:test` suite over the pure block + `zip.js` + server route tests;
  CI on push. Zero-dependency spirit is compatible (`node --test`).

### F-10 · Single 1,854-line global script; duplicated logic — P2
- **Current:** `app.js` mixes i18n, transport, domain logic, rendering, and event wiring
  in one scope with ~70 top-level functions and mutable globals (`LANG`, `portfolio`,
  `HK_LAST_RUN`, `AI_CONFIGURED`…). Duplication: `parseStatement()` vs `hkExtractItems()`
  (two requirement extractors with different rules); AI JSON extraction regex repeated in
  4 places; EN/BN ternaries inline everywhere alongside the `I18N` dict; medal/render
  table code duplicated between general/statement renderers.
- **Problem:** Change risk, inconsistent behaviour between modules (e.g. Problem Builder
  and Judge extract different requirements from the same statement).
- **Solution:** Split into ES modules by boundary (see SYSTEM_ARCHITECTURE) while keeping
  no-build delivery; single `parseJsonReply()` and shared statement parser.

### F-11 · AI integration: raw prompts, regex JSON, no accounting — P1
- **Current:** Every call site hand-builds system+user strings; structured replies parsed
  by `/\{[\s\S]*\}/` + `JSON.parse` with silent heuristic fallback; `temperature:0.4`
  fixed server-side; no `response_format`/JSON mode, no schema validation, no retries on
  malformed JSON, no token/cost tracking, no prompt versioning, model fixed by env.
  `askAI()` collapses all failures to `null`, so UI cannot distinguish "no key" from
  "provider down" from "timeout" (it guesses in copy).
- **Problem:** Silent quality degradation; un-auditable judging; unpredictable cost at
  500-team scale (1 AI call/team + extraction).
- **Solution:** AI service layer with provider abstraction, structured outputs + schema
  validation + repair retry, prompt registry with versions, per-call usage logging
  (design in SYSTEM_ARCHITECTURE).

### F-12 · Error handling & observability: good UX copy, no telemetry — P2
- **Current:** Client error messages are specific and bilingual (rate limits, garbled PDF,
  password, retry guidance) — a genuine strength. Server: `console.log` on boot only;
  500s return `e.message` to the client; no request IDs, metrics, health endpoint, or
  error reporting. `readBody` destroys the socket on >2 MB without a response.
- **Solution:** `/healthz`, structured logs, generic 500 body + logged detail, 413 response
  instead of socket destroy.

### F-13 · Performance: fine locally, fragile at event scale — P2
- **Current:** Static files read from disk per request (`fs.readFile`, no cache headers/
  ETag/compression) — the 1.4 MB PDF.js vendor files re-download every load until browser
  heuristics cache them. Judging concurrency 3 × (4 GitHub calls + ≤6 key-file calls +
  1 AI call) per team; 500 teams ⇒ ~5,000 GitHub calls (at/over the 5,000/hr token limit)
  and up to 500 AI calls from one browser tab. Rendering builds one giant `innerHTML`
  string for all teams (500 `<details>` blocks) — works, but janky; no virtualization.
  Academy re-renders whole grid+detail on every checkbox.
- **Solution:** Cache headers + gzip for static; server-side judging queue for hosted mode;
  paginate/collapse results; keep client mode for ≤~150 teams.

### F-14 · Accessibility gaps — P2
- **Current:** Semantic-ish markup, labels wrap inputs, `aria-live` on judging progress/
  status, focus outline on inputs. Gaps: tabs not keyboard-operable per ARIA pattern;
  emoji-only icon buttons rely on `title`; progress bars are plain divs (no
  `role="progressbar"`/`aria-valuenow`); score ring conveys value visually (text present,
  ok); color-only status (pass/fail) mitigated by ✓/✗ glyphs (good); white text on
  `--accent #7c5cff` is 4.35:1 — below WCAG AA 4.5:1 for normal text (primary buttons,
  active tab); no `prefers-reduced-motion` handling; no skip link; heading order jumps
  in rendered cards.
- **Solution:** See DESIGN_SYSTEM.md accessibility rules; darken accent for text-bearing
  surfaces or use the `#5a3df0` end of the gradient (6.25:1).

### F-15 · i18n is Roman Bangla only; strings split across three mechanisms — P3
- **Current:** `I18N` dict for static labels, inline `bn ? … : …` ternaries for dynamic
  copy, `{en,bn}` objects in academy data. No Bengali-script UI, no pluralization, `lang`
  attribute never updated.
- **Solution:** Consolidate into one catalog; set `document.documentElement.lang`;
  consider Bengali script as a third locale.

### F-16 · Supply-chain / maintenance posture — P2
- **Current:** Zero npm deps (excellent attack-surface story) but vendored PDF.js is a
  frozen binary blob with no version manifest beyond README/comments, no update cadence,
  no checksum. No lockfile (nothing to lock). Node version floor ≥18 (uses global
  `fetch`, `AbortController`, `--watch` in dev script).
- **Solution:** `vendor/VERSIONS.md` with source URL + SHA-256 + update procedure;
  scheduled review.

### F-17 · Misleading/incomplete surface details — P3
- README screenshot placeholders; footer GitHub link points at the empty
  `Farhadmu/SWE-x-AI` repo; "Production Readiness Score" name overstates 10 binary
  filename checks (UI does show the checks, mitigating); heuristic Innovation/Impact can
  look precise (one decimal) despite being buzzword counting — labeling exists but the
  number's precision implies more rigour than it has; `detectStack` guesses presented as
  fact tags.
- **Solution:** Fix links, add screenshots, label scores as "evidence checklist" with
  confidence notes.

### F-18 · Server robustness details — P3
- `decodeURIComponent` on malformed URL throws → caught → 500 with message. Static
  handler: `file.startsWith(PUBLIC)` is correct (PUBLIC has no trailing separator issue
  here because `path.join` normalizes; a sibling `public-evil` would need
  `PUBLIC` prefix match — `path.join(PUBLIC,'../public-evil/x')` starts with the
  `…/public` string, so the check is technically bypassable to sibling dirs whose names
  share the prefix; none exist in this repo, but fix with `PUBLIC + path.sep`).
  No `server.timeout`/header timeout tuning; no `SIGTERM` handling; `.env` parser doesn't
  handle `export KEY=`, multiline values, or inline comments (documented behaviour is
  adequate for the 5 vars).

## 4. What is genuinely strong (keep)

1. **Honesty engineering:** heuristic vs AI always labeled; garbled-PDF refusal;
   partial-evidence warnings; "generated code doesn't run here" disclosure.
2. **Failure isolation in judging:** batch queue, per-team errors, retry-failed,
   duplicate-run lock, rate-limit never silently treated as empty evidence.
3. **Key hygiene:** AI/GitHub secrets server-side only; `/api/config` exposes booleans +
   model name, never keys; `.env` git-ignored.
4. **Zero-dependency deployability:** `node server.js` anywhere; offline-capable except
   GitHub/AI/OCR.
5. **Bilingual UX** for its actual audience, including error paths.

## 5. Priority summary

| Priority | Findings |
|---|---|
| P0 (hosted) | F-01 open proxies/no auth, F-02 no rate limiting, F-08 no persistence of judging results |
| P1 | F-03 security headers, F-04 XSS holes (generated starter, URL schemes), F-06 CDN without SRI, F-09 no tests/CI, F-11 AI layer fragility/no accounting |
| P2 | F-05 proxy allowlist, F-07 ZIP bounds, F-10 monolith/duplication, F-12 observability, F-13 performance at scale, F-14 a11y, F-16 vendored-dep maintenance |
| P3 | F-15 i18n consolidation, F-17 misleading details, F-18 server robustness |
