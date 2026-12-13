# SWE-x-AI

### Engineering Intelligence. All in One Workspace.

**The Intelligent Workspace for Software Engineers** — Build. Analyze. Evaluate. Learn.

SWE-x-AI brings five developer workflows into one premium, local-first workspace:

| Module | What it does |
|---|---|
| 🎨 **Portfolio Studio** | Generate a complete portfolio website from a form — 3 templates, accent colors, live preview (desktop/tablet/mobile), ZIP download, edit-by-instruction in Bangla or English |
| 🏆 **Hackathon Center** | Judge up to **500 team repositories** — problem-statement mode (requirement-by-requirement marking, why marks were lost, mistakes/gaps, rank explanations) or general 10-test mode; batch judging with progress, failure isolation, retry-failed, top-N winners, CSV/Markdown export |
| 🔍 **Repository Intelligence** | Understand any GitHub repo or ZIP — purpose, architecture diagram, how parts connect, Production Readiness Score, security findings, local-run guide, Bangla ⇄ English, frontend+backend fullstack analysis, side-by-side comparison, Ask-Your-Repo (AI) |
| 🎓 **AI Engineer Academy** | Master all **8 AI engineering paths** (ML, Deep Learning, Generative AI, AI Agents, Computer Vision, NLP, MLOps, Robotics) A-to-Z in Bangla/English — roadmaps, progress analytics, quizzes |
| 🧩 **Problem Statement Builder** | Upload a hackathon problem-statement **PDF** (real PDF.js extraction, OCR fallback for scans) → requirements, marking criteria, user stories, architecture, API plan, milestones, testing checklist, then **file-by-file AI code generation** with progress — completed files are saved, a timeout/failure resumes only the missing files — ZIP + generation report |

Plus a unified workspace: **Overview dashboard** with your real local activity, **My Projects**, **Reports** center, **Integrations** status, **Settings**, global search, and a **Ctrl/Cmd+K command palette**.

> **Zero dependencies.** Runs with just Node.js ≥ 18 — no `npm install`, no build step. Your data stays in your browser (localStorage); API keys stay on the server.

![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen)
![Dependencies](https://img.shields.io/badge/dependencies-0-blue)
![Tests](https://img.shields.io/badge/tests-22%20passing-brightgreen)

---

## 📸 Screenshots

<!-- Add real screenshots here after running the app, e.g. docs/screenshot-overview.png -->
| Landing | Overview | Hackathon Center | Repository Intelligence |
|---|---|---|---|
| _screenshot placeholder_ | _screenshot placeholder_ | _screenshot placeholder_ | _screenshot placeholder_ |

---

## 🚀 Quick start

```bash
git clone https://github.com/kurildo055-boop/SWE-x-AI.git
cd SWE-x-AI
node server.js
```

Open <http://localhost:3000>. That's it — no install step.

### Docker

```bash
docker compose up --build
# or: docker build -t swe-x-ai . && docker run -p 3000:3000 swe-x-ai
```

### Optional configuration (`.env`)

Copy `.env.example` to `.env`. Everything is optional:

| Variable | Purpose |
|---|---|
| `PORT` / `HOST` | Server bind (default `3000` / `0.0.0.0`) |
| `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL` | Any OpenAI-compatible API — unlocks AI judging, AI explanations, Ask-Your-Repo, AI portfolio edits. Without it, clearly-labeled heuristics/templates are used |
| `GITHUB_TOKEN` | Raises GitHub API rate limits — **recommended for 110+ team hackathons** |
| `RATE_LIMIT_*_PER_MIN`, `MAX_BODY_BYTES`, `TRUST_PROXY`, `REQUEST_LOG` | Hardening knobs (see `.env.example`) |

Keys are read server-side only and never sent to the browser. Never commit your real `.env`.

---

## ✨ Highlights

- **Premium design system** — deep midnight navy + electric cyan/violet glassmorphism in dark mode; independently designed white/lavender light mode; collapsible sidebar, command palette, toasts, skeleton/empty/error states, `prefers-reduced-motion` support, responsive from 360px to large desktop. See [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).
- **Real PDF reading** — vendored [PDF.js](https://mozilla.github.io/pdf.js/) handles embedded/subset fonts and Bangla text; scanned PDFs get an OCR fallback (Tesseract.js, English+Bangla, lazy-loaded). Garbled text is refused, never judged.
- **Explainable judging** — every requirement shows Verified / Partial / Not-found with evidence, lost-marks reasons, and why each team ranks where it does. Judging uses repository evidence only; team code is never executed.
- **Honest by design** — no fabricated analytics (dashboard shows only your real local data), heuristic vs AI output is always labeled, security findings distinguish confirmed vs potential and redact secret values.
- **Hardened server** — CSP + security headers, SSRF allowlist on the GitHub proxy, per-IP rate limiting, body size limits, structured errors, `/health` endpoint, graceful shutdown. See [docs/API.md](docs/API.md).

## 🧪 Tests

```bash
npm test        # 22 node:test tests — security helpers + server integration
npm run check   # syntax-check all JS
```

CI (`.github/workflows/ci.yml`) runs syntax checks + tests on Node 20/22 and smoke-tests the Docker image on every push/PR.

## 🏗️ Architecture

Zero-dependency Node HTTP server (`server.js`) serving a vanilla HTML/CSS/JS SPA (`public/`), proxying GitHub REST and an optional OpenAI-compatible AI API with keys kept server-side. State is local-first (localStorage).

- [docs/CODEBASE_AUDIT.md](docs/CODEBASE_AUDIT.md) — full audit with P0–P3 findings
- [docs/SYSTEM_ARCHITECTURE.md](docs/SYSTEM_ARCHITECTURE.md) — current + target architecture, DB schema design
- [docs/PRODUCTION_GAP_ANALYSIS.md](docs/PRODUCTION_GAP_ANALYSIS.md) — what's needed for hosted multi-user SaaS
- [docs/IMPLEMENTATION_ROADMAP.md](docs/IMPLEMENTATION_ROADMAP.md) — phased roadmap
- [docs/API.md](docs/API.md) — HTTP API reference
- [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md) · [FINAL_PRODUCTION_REPORT.md](FINAL_PRODUCTION_REPORT.md)

## ⚠️ Honest limitations

- **Local-first, single-user.** No accounts/multi-tenancy yet — do not expose an instance with a paid AI key or broad GitHub token to the public internet (rate limiting helps, but there is no auth). The hosted-SaaS path (auth, Postgres, queues, billing) is designed in the docs and needs external infrastructure/credentials.
- Judging/analysis is evidence-based (file tree, README, key files) — projects are not executed, so final hackathon decisions remain the organizer's.
- OCR needs internet (CDN engine + language data) and is capped at 10 pages; verify OCR output before judging.
- Generated code is a runnable starter to run locally, not a finished production app. AI generation is chunked file-by-file with per-call timeout/retry; if a file fails, its heuristic fallback ships in the ZIP and is labeled in `GENERATION-REPORT.md` — press generate again to resume only the failed files.

## 📄 License

MIT — see [LICENSE](LICENSE). Vendored PDF.js is Apache-2.0 (`public/vendor/LICENSE-pdfjs.txt`).
