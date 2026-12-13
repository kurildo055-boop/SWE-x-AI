# SWE-x-AI — System Architecture

> Current architecture is described as found (pre-transformation); target architecture is
> **design only** where marked ⏳ — it does not exist in code yet. See
> [CODEBASE_AUDIT.md](CODEBASE_AUDIT.md) for evidence and
> [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md) for sequencing.

## 1. Current architecture (as found)

Single Node process (`server.js`, built-in `http`) serving a vanilla-JS single page and
two key-hiding proxies. All domain logic runs in the browser (`public/app.js`); the only
persistence is `localStorage` (language, theme, academy progress).

```mermaid
flowchart TB
  subgraph Client["Browser"]
    SHELL["index.html — 4 tab panels"]
    APP["app.js — i18n, GitHub client, heuristics,<br/>portfolio gen, judging, analysis, PDF/OCR"]
    DATA["academy-data.js — 8 paths EN/BN"]
    ZIPW["zip.js — store-only ZIP writer"]
    PDFJS["vendor/pdf.min.js — lazy"]
    LS[("localStorage")]
  end
  subgraph Server["server.js (Node ≥18, zero deps)"]
    STATIC["static: public/"]
    CFG["GET /api/config"]
    AIP["POST /api/ai"]
    GHP["GET /api/github?path="]
  end
  APP --> STATIC & CFG & AIP & GHP
  GHP --> GH["api.github.com"]
  AIP --> LLM["OpenAI-compatible provider"]
  APP -. "OCR on demand" .-> CDN["Tesseract.js CDN"]
```

**Request flows today**

- *Repo evidence:* browser → `/api/github?path=/repos/{o}/{r}` (+`/git/trees/{branch}?recursive=1`,
  `/languages`, `/readme`, `/contents/{path}`) → normalized "project" object → heuristics.
- *AI:* browser builds full `{system,prompt}` → `/api/ai` → provider chat completions →
  raw text back → regex-JSON parse or plain-text render; any failure ⇒ labeled heuristic.
- *PDF:* file never leaves the browser; PDF.js extracts text locally; OCR (if requested)
  loads Tesseract from CDN and processes locally. **Privacy strength worth preserving.**
- *ZIP:* generated/downloaded locally; uploaded ZIP parsed locally (README only).

## 2. Target architecture (⏳ design)

Two deployment shapes share one codebase core:

- **Standalone (Path A):** same single-process shape, hardened (headers, rate limits,
  export/autosave, Docker). No DB, no auth (optional shared secret), user's own keys.
- **Hosted (Path B):** API server + worker + Postgres + Redis + object storage; browser
  becomes a thin client; judging/analysis run server-side as jobs.

```mermaid
flowchart TB
  subgraph Client["Web client (vanilla → modular ES)"]
    UI["Shell · Overview · 5 modules · command palette"]
  end
  subgraph API["API server (Node)"]
    AUTH["Auth & sessions"]
    REST["REST API (versioned /api/v1)"]
    RL["Rate limit + quotas"]
    AISVC["AI service layer (§4)"]
    GHINT["GitHub integration"]
  end
  subgraph Workers["Background workers"]
    JUDGE["Judging pipeline"]
    ANALYZE["Repo analysis pipeline"]
    REPORT["Report/export generation"]
  end
  PG[("PostgreSQL")]
  REDIS[("Redis — queue/cache")]
  OBJ[("Object storage — PDFs, ZIPs, exports")]
  LLM["AI providers"]
  GH["GitHub API / GitHub App"]
  UI --> REST
  REST --> AUTH & RL & AISVC & GHINT
  REST --> PG & REDIS & OBJ
  REDIS --> JUDGE & ANALYZE & REPORT
  JUDGE & ANALYZE --> AISVC & GHINT & PG
  AISVC --> LLM
  GHINT --> GH
```

## 3. Module boundaries (target)

| Module | Responsibility | Today |
|---|---|---|
| `auth` | Identity, sessions, OAuth, password reset | ⏳ none |
| `users` / `orgs` | Profiles, workspaces, memberships, RBAC | ⏳ none |
| `projects` | Saved repos/portfolios/analyses as owned entities | ⏳ in-memory only |
| `portfolio` | Template generation, AI edits, versions, hosting | ✅ client-side generation |
| `hackathons` | Events, teams, submissions, problem statements, criteria | ✅ client-side run config |
| `judging` | Evidence fetch, 10 tests, requirement verdicts, marks, rankings, human override, audit | ✅ client-side pipeline |
| `repo-analysis` | Stack/readiness/explanation/run-guide, comparison | ✅ client-side heuristics |
| `academy` | Paths, roadmaps, progress, (later) quizzes/resources | ✅ static data + localStorage |
| `problem-statements` | PDF/OCR intake, requirement extraction, starter generation | ✅ client-side |
| `ai-service` | Provider abstraction, prompts, structured output, usage ledger (§4) | ⚠️ raw proxy |
| `reports` | CSV/JSON/Markdown/PDF export, share links | ⏳ on-screen only |
| `integrations` | GitHub (REST/App), AI providers, email, payments, OCR | ⚠️ GitHub+AI proxies; OCR via CDN |

Boundary rule: modules talk through typed service interfaces/events, never by reaching
into another module's tables or DOM. The current `[hk-pure]` block in `app.js` is the
seed of the `judging` domain core — it is already DOM/fetch-free and should move first.

## 4. AI service layer (⏳ design)

**Goals:** replace raw-prompt proxying (audit F-11) with auditable, costed, validated AI.

- **Provider abstraction:** `AiProvider` interface (`complete(req) → {text|json, usage}`),
  first implementation OpenAI-compatible (covers OpenAI/OpenRouter/local gateways via
  `AI_BASE_URL`); model routing per task (extraction = cheap/fast, judging = stronger).
- **Task API, not prompt API:** clients call tasks — `extractRequirements`,
  `judgeTeam`, `scoreInnovationImpact`, `explainRepo`, `editPortfolio`, `buildPlan` —
  server owns prompt construction, so hosted users can't spend quota on arbitrary prompts.
- **Structured outputs:** JSON-schema-constrained responses (provider JSON mode /
  `response_format` where available) + server-side schema validation + one repair retry;
  on final failure, explicit typed error → UI falls back to heuristics *with the reason*.
- **Prompt versioning:** prompt registry in repo (`prompts/{task}/v{n}.md` + changelog);
  every result records `prompt_version`, model, and evidence snapshot hash so a judging
  run is reproducible/auditable.
- **Token & cost tracking:** usage ledger row per call (tenant, task, model, input/output
  tokens, estimated cost, latency, status); quota checks before dispatch; per-event cost
  report for organizers.
- **Reliability:** per-task timeout, bounded retries with backoff on 429/5xx, circuit
  breaker per provider, concurrency cap; deterministic settings for judging
  (temperature 0) vs creative settings for portfolio edits.
- **Evaluation:** golden fixtures (statements + repos with human verdicts) run in CI
  against prompt changes; agreement metrics tracked before any prompt version ships.
- **Privacy:** repo/README/statement content sent to the provider is disclosed in-product;
  no training-use providers for tenant data; PII minimization in prompts.

## 5. Database schema (⏳ design only — not implemented)

PostgreSQL, normalized, UUID PKs, `created_at/updated_at` everywhere, soft-delete where
user content. **Tenant isolation:** every tenant-owned table carries `org_id`; all queries
scoped by it (enforced in repository layer + isolation tests; Postgres RLS as defense in
depth). Indexes listed are the non-obvious ones.

```mermaid
erDiagram
  ORG ||--o{ MEMBERSHIP : has
  USER ||--o{ MEMBERSHIP : joins
  ORG ||--o{ HACKATHON : owns
  HACKATHON ||--o{ TEAM : has
  TEAM ||--o{ SUBMISSION : submits
  HACKATHON ||--o| PROBLEM_STATEMENT : defines
  PROBLEM_STATEMENT ||--o{ REQUIREMENT : contains
  HACKATHON ||--o{ JUDGING_RUN : runs
  JUDGING_RUN ||--o{ TEAM_RESULT : produces
  TEAM_RESULT ||--o{ REQUIREMENT_VERDICT : details
  ORG ||--o{ REPO_ANALYSIS : owns
  ORG ||--o{ PORTFOLIO : owns
  PORTFOLIO ||--o{ PORTFOLIO_VERSION : versions
  USER ||--o{ ACADEMY_PROGRESS : tracks
  ORG ||--o{ AI_USAGE : consumes
  ORG ||--o{ AUDIT_LOG : records
```

| Table | Key columns (beyond id/timestamps) | Notes / indexes |
|---|---|---|
| `users` | email (unique, citext), password_hash (nullable for OAuth-only), name, locale | `unique(email)` |
| `oauth_identities` | user_id FK, provider, provider_user_id | `unique(provider, provider_user_id)` |
| `orgs` | name, slug (unique), plan | tenant root |
| `memberships` | org_id FK, user_id FK, role (`owner/admin/judge/viewer`) | `unique(org_id,user_id)` |
| `hackathons` | org_id FK, name, status, top_n, total_marks, req_weight | `index(org_id,status)` |
| `problem_statements` | hackathon_id FK, source (`pdf/ocr/paste`), raw_text, file_object_key, extraction_source | one per hackathon (versioned later) |
| `requirements` | statement_id FK, position, text, marks (nullable), keywords jsonb | `index(statement_id,position)` |
| `teams` | hackathon_id FK, name | `index(hackathon_id)` |
| `submissions` | team_id FK, repo_url, owner, repo, branch, evidence_snapshot jsonb, fetched_at | snapshot makes runs reproducible |
| `judging_runs` | hackathon_id FK, mode (`general/statement`), status, config jsonb (weights, model, prompt versions), started_by FK, started_at/finished_at | `index(hackathon_id,created_at)` |
| `team_results` | run_id FK, team_id FK, status (`ok/failed`), error, quality_total, req_earned, quality_earned, total, tests jsonb, insights jsonb, judge_mode | `unique(run_id,team_id)`, `index(run_id,total desc)` |
| `requirement_verdicts` | team_result_id FK, requirement_id FK, status (`covered/partial/missing`), earned, max, evidence, source (`heuristic/ai/human`) | `unique(team_result_id,requirement_id)` |
| `human_overrides` | team_result_id FK, judge_user_id FK, field, old_value, new_value, reason | auditability of manual changes |
| `repo_analyses` | org_id FK, user_id FK, mode (`single/fullstack/zip`), inputs jsonb, result jsonb, readiness_score | `index(org_id,created_at)` |
| `portfolios` | org_id FK, user_id FK, title, slug (unique, for hosting), published bool | |
| `portfolio_versions` | portfolio_id FK, html, css, js, instruction, source (`template/ai/heuristic`) | enables undo/diff |
| `academy_paths` / `academy_steps` | slug, localized content jsonb, position | content as data, versioned |
| `academy_progress` | user_id FK, step_id FK, done_at | `unique(user_id,step_id)` — replaces positional localStorage keys |
| `ai_usage` | org_id FK, user_id FK, task, provider, model, prompt_version, input_tokens, output_tokens, cost_usd, latency_ms, status | `index(org_id,created_at)`; quota + billing source |
| `api_keys` / `github_installations` | org_id FK, hashed key / installation_id, scopes | secrets hashed, never plaintext |
| `audit_log` | org_id FK, actor_user_id FK, action, entity, entity_id, metadata jsonb | judging overrides, exports, membership changes |
| `subscriptions` / `invoices` | org_id FK, provider, plan, status, period | only with billing (gap G-04) |

## 6. Security architecture (target)

- **Transport/headers:** TLS everywhere (hosted), HSTS, CSP (`script-src 'self'` + pinned
  CDN or vendored OCR), `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`.
- **AuthN/Z:** hashed passwords (argon2id) or OAuth; HttpOnly+Secure+SameSite session
  cookies; RBAC checks in service layer; tenant scoping on every query.
- **Abuse/cost:** per-IP + per-user + per-org rate limits; AI quota pre-checks; CAPTCHA
  on signup; GitHub proxy replaced by allowlisted integration endpoints.
- **Input handling:** URL scheme allowlist, ZIP/PDF size+entry caps, schema validation on
  all API inputs, escaped rendering (keep current `esc()` discipline), sandboxed previews.
- **Secrets:** env/secret-manager only; keys never to browser (preserve current design);
  fine-grained GitHub tokens / GitHub App installation tokens.
- **Audit:** append-only `audit_log` for judging overrides, exports, role changes.

## 7. Deployment topology options

| | Standalone (Path A) | Hosted (Path B) |
|---|---|---|
| Topology | One container/process; `docker run -p 3000:3000` or `node server.js` | Reverse proxy (TLS) → API (≥2 replicas) + worker(s) → Postgres, Redis, object storage |
| State | Browser localStorage + exported files | Postgres (backed up), Redis queue, S3-compatible storage |
| Secrets | User's `.env` | Secret manager; per-tenant quotas |
| Scaling | One organizer; ≤500 teams/run client-side | Horizontal API/workers; judging as jobs |
| Ops burden | Near zero | Monitoring, backups, on-call, cost management |

**Data-flow (hosted judging):** organizer creates hackathon → uploads statement (PDF stored
in object storage, text extracted) → adds teams → starts run → job queued → workers fetch
GitHub evidence (snapshot stored) → heuristic tests + AI verdicts via AI service (usage
ledgered) → results persisted → ranking + exports + share link → human overrides audited.
