# SWE-x-AI — Production Gap Analysis

> Companion to [CODEBASE_AUDIT.md](CODEBASE_AUDIT.md) (as-found state). This document maps
> the gap between the current zero-dependency local tool and production expectations.
> Effort estimates are for one experienced engineer, excluding external waiting time.
> **External blockers** (accounts, credentials, money, legal) are flagged honestly —
> code alone cannot close them.

## 1. Two different products — pick the path first

Almost every gap below depends on which product SWE-x-AI is meant to be:

| | **Path A: Standalone local-first product** | **Path B: Hosted multi-user SaaS** |
|---|---|---|
| Who runs it | Organizer/learner on their own machine or university server | You, for many tenants |
| Identity | None needed; OS account is the boundary | Accounts, orgs, roles required |
| Data | Local files/`localStorage`; export/import | Postgres, backups, retention, privacy law |
| AI/GitHub cost | User's own keys in `.env` | Your keys → quotas, billing, abuse control |
| Ops | `node server.js` / Docker on a laptop | TLS, domain, monitoring, on-call, SLAs |
| Revenue | Free / donations / institutional license | Subscriptions → payments, tax, refunds |
| Time to "production" | **This transformation run** (hardening + tests + Docker/CI + docs) | **Months** of additional work + external accounts |

**Recommendation:** Ship Path A to production quality now (it matches the current
architecture and the university-hackathon use case), and treat Path B as a sequenced
follow-on (see [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md)). Do not expose the
current server on a public URL with real API keys — see audit F-01/F-02.

## 2. Gap table

Priority: P0 blocks the path · P1 serious risk · P2 important · P3 polish.
"Path" = which product path needs it.

| # | Area | Current state | Gap | Impact if unaddressed | Solution | Pri | Effort | External blockers |
|---|---|---|---|---|---|---|---|---|
| G-01 | Auth & sessions | None; open proxies | No identity at all | Anyone spends owner's AI/GitHub quota (F-01) | A: optional shared-secret/localhost bind. B: email+OAuth (GitHub/Google), sessions/JWT, password reset, MFA later | P0 (B), P2 (A) | A: 0.5 d · B: 1–2 wk | OAuth app registrations; email sender domain (SPF/DKIM) |
| G-02 | Authorization / tenancy | Single implicit user | No orgs, roles, tenant isolation | Cross-tenant data leak in SaaS | Org/workspace model, RBAC (owner/admin/judge/viewer), tenant-scoped queries + tests | P0 (B) | 1 wk | — |
| G-03 | Database & persistence | `localStorage` only; results in memory | Judging/analyses/portfolios lost on reload (F-08) | Lost hackathon results; no history/audit | A: export/import + autosave. B: Postgres schema (SYSTEM_ARCHITECTURE §5), migrations, backups | P0 (both, different depth) | A: 2–3 d · B: 1–2 wk | Managed Postgres account (B) |
| G-04 | Billing & quotas | None; env-key funded | No plans, metering, payment | Unbounded AI cost per user | Usage metering first (G-09), then Stripe/bKash/SSLCommerz plans + quota enforcement | P1 (B) | 1–2 wk | **Payment provider account, business/tax registration, bank account** |
| G-05 | Background jobs / queues | Browser-tab batching (concurrency 3) | Judging dies with the tab; 500 teams ≈ 5k GitHub calls from one browser | Unreliable large events; no resume | A: keep client queue + persisted progress. B: server worker + queue (Redis/BullMQ or Postgres-backed), resumable runs | P1 (B), P2 (A) | B: 1 wk | Redis/hosting (B) |
| G-06 | Observability | Boot log only; errors as client copy | No logs/metrics/traces/alerts/health | Blind in production; can't prove what happened in a disputed judging | Structured logs + request IDs, `/healthz`, error tracking (Sentry), uptime + AI-cost dashboards | P1 | 2–4 d | Sentry/hosting accounts (free tiers ok) |
| G-07 | Tests | None; syntax check only | Pure judging logic untested (F-09) | Silent regressions in marks math | `node:test` unit (hk-pure block, zip), server integration, Playwright smoke; coverage gate in CI | P1 | 3–5 d initial | — |
| G-08 | CI/CD | None | No automated check/deploy | Broken pushes; manual releases | GitHub Actions: check+test+lint; Docker build; tagged releases; (B) deploy pipeline + staging | P1 | 1–2 d | Hosting account for deploy target (B) |
| G-09 | AI service layer | Raw prompts, regex JSON, no accounting (F-11) | Fragile parsing, silent fallback, unknown cost | Wrong/unauditable verdicts; bill surprise | Provider abstraction, structured outputs + schema validation, prompt versioning, token/cost ledger, eval set | P1 | 1 wk | AI provider account + budget (already needed for AI features) |
| G-10 | Security hardening | No headers/CSP, CDN w/o SRI, URL-scheme holes (F-03/04/06) | XSS blast radius, supply-chain risk | Account/data compromise in SaaS; starter-code XSS today | Headers+CSP, SRI/vendor Tesseract, `safeUrl()`, escape generated code, rate limits, dependency/vuln scanning | P1 | 2–4 d | — |
| G-11 | Rate limiting & abuse | None (F-02) | Open relay economics | Cost abuse, token exhaustion | Per-IP (A) / per-user+plan (B) token buckets, AI concurrency caps, CAPTCHA on signup (B) | P0 (B), P1 (A-shared) | 1–2 d | CAPTCHA keys (B) |
| G-12 | Accessibility | Partial (F-14) | Tabs/progress/contrast gaps | Excludes users; institutional procurement risk | ARIA tab pattern, progressbar roles, AA contrast tokens, reduced-motion, keyboard audit | P2 | 2–3 d | — |
| G-13 | Performance | No cache/compression; giant innerHTML results | Slow repeat loads; janky 500-team render | Poor event-day experience | Cache headers+ETag+gzip, result pagination, lazy panels; CDN (B) | P2 | 2–3 d | CDN account (B, optional) |
| G-14 | i18n completeness | EN + Roman Bangla, split mechanisms | No Bengali script; untranslated dynamic strings | Audience mismatch | Single catalog, `lang` attr, optional bn-BD script locale | P3 | 2–4 d | Translator review for script Bangla |
| G-15 | Data protection / privacy | No policy; data stays local (A) | B: personal data, repo contents sent to AI provider | Legal/trust exposure | Privacy policy, DPA/subprocessor list, data export/delete, retention rules, AI-provider data terms review | P1 (B) | 3–5 d + legal | **Legal review; AI provider terms acceptance** |
| G-16 | Backups & DR | Nothing to back up (A) | B: DB/object storage loss | Catastrophic data loss | Automated backups + restore drills, export for users | P1 (B) | 1–2 d | Backup storage account |
| G-17 | Private repos / GitHub OAuth | Public repos only, optional PAT | Teams' private repos unjudgeable | Blocks real hackathons using private repos | GitHub App/OAuth with repo-scoped tokens, webhook-free polling | P2 | 1 wk | GitHub App registration |
| G-18 | Reports & sharing | On-screen only | No PDF/CSV/shareable result page | Organizers can't publish/audit results | A: CSV/JSON/Markdown export. B: signed share links, PDF reports | P1 | A: 2 d · B: 1 wk | — |
| G-19 | Human-judge workflow | Fully automated scores | No override, calibration, appeals | Fairness disputes; AI/heuristic errors are final | Judge accounts, score override with reason, calibration set vs human scores, audit log | P2 | 1 wk | Human judges' time for calibration data |
| G-20 | Support & docs | Good README; placeholder screenshots | No user guide site, changelog, status page | Adoption friction | Screenshots, CHANGELOG, docs/ (this run), support channel | P3 | 1–2 d | — |

## 3. What "production" means for Path A (this run's target)

Path A is production-ready when: security headers + rate limiting + SRI/safe-URL fixes are
in; judging results can be exported and autosaved; `node:test` suite + CI pass; Docker
image runs the app with one command; README/docs/screenshots are accurate; a release is
tagged. None of that needs external accounts. That is the scope the transformation run
targets (see roadmap phases 1–13 mapping).

## 4. Honest external blockers for Path B

Code cannot conjure these; each needs a human with accounts/money/legal standing:

1. **Domain + TLS + hosting** (VPS/PaaS) and a **managed Postgres** (+ Redis if queued).
2. **AI provider budget** — hosted judging at 500 teams/run is a real per-event cost;
   pricing must be modeled before launch.
3. **GitHub App registration** (private repos, higher rate limits) and possibly a
   **GitHub token strategy** per tenant.
4. **Payment provider** (Stripe availability in Bangladesh is limited; bKash/SSLCommerz
   merchant accounts require business documentation) + tax handling.
5. **Transactional email** (verification/reset) with domain authentication.
6. **Legal**: privacy policy, terms, AI-subprocessor disclosure, data-deletion process.
7. **Human calibration data** for judging quality claims (G-19).

Until 1–3 exist, Path B cannot launch even if all code is written. The roadmap therefore
sequences Path B work so code lands behind feature flags/local mode first.
