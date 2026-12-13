# 🧠 SWE-x-AI

**One app, four systems for software engineers and AI learners:**

1. 🎨 **Portfolio Builder** — generate a complete portfolio website (HTML/CSS/JS), preview it live, download the ZIP, and edit it by instruction.
2. 🏆 **Hackathon Judge** — score every team's repository with **10 tests**, or mark every project **requirement-by-requirement against your problem statement** (why marks were lost, mistakes/gaps, who is ahead and why), and rank the winners (you choose top N).
3. 🔍 **Repo Analysis** — understand any repository: purpose, how it was built, architecture, how parts connect, Production Readiness Score, and a local-run guide. Supports **frontend + backend** repos together, ZIP uploads, and a **Bangla ⇄ English** toggle.
4. 🎓 **AI Engineer Academy** — master all **8 AI engineering paths** A-to-Z in Bangla or English, with progress tracking, plus a **Problem Statement Builder** that turns a hackathon PDF into a requirement checklist, marking-criteria plan, and starter code.

> **Zero dependencies.** SWE-x-AI runs with just Node.js — no `npm install`, no build step.

![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen)
![Dependencies](https://img.shields.io/badge/dependencies-0-blue)

---

## 📸 Screenshots

<!-- Add screenshots here, e.g. docs/screenshot-portfolio.png -->
| Portfolio Builder | Hackathon Judge | Repo Analysis | AI Academy |
|---|---|---|---|
| _screenshot placeholder_ | _screenshot placeholder_ | _screenshot placeholder_ | _screenshot placeholder_ |

---

## ✨ Features

### 1. 🎨 Portfolio Builder
- Fill in name, role, about, skills, projects, links, and accent color
- Generates complete, responsive `index.html` + `styles.css` + `script.js` (with dark/light toggle built in)
- **Live preview** in an iframe, **ZIP download**, copy-HTML button
- **Edit by instruction** in Bangla or English (e.g. *"accent blue koro"*, *"add a blog section"*) — full AI editing when an API key is configured, simple heuristic edits otherwise

### 2. 🏆 Hackathon Judge
- Add teams one by one **or bulk-paste 110+ teams** (one per line: `Team name | GitHub URL`) — judging runs in **batches with a concurrency limit and live progress** (done/total, currently-judging teams, failure count), up to 500 teams per run
- **Duplicate-safe:** the Judge button locks while a run is in progress, so double-clicks/retries can never create duplicate results; slow judging shows progress instead of a false failure
- **Failure isolation:** one team's repo failing (bad URL, private repo, rate limit) never stops the rest — failed teams are listed with the exact reason and a **"Retry failed teams"** button that re-judges only those, merging into the same ranking
- **Rate-limit aware:** GitHub 403/429 rate limits are detected explicitly (never silently judged on truncated/empty evidence), transient failures are retried, repo evidence is cached per session for consistent results, and partial evidence (e.g. a truncated huge file tree) is labeled in the results
- Organizer chooses how many winners (**top N**)
- **Two judging modes** — pick whichever fits your event:

  **📋 With problem statement** — paste the problem statement teams built on, or upload its **PDF** — it is read by a real PDF engine (**PDF.js**, vendored in `public/vendor/`, lazy-loaded, works offline) that handles subset/embedded fonts, ToUnicode CMaps and CID fonts, so Word/Google Docs/LaTeX PDFs (Bangla included) extract as clean readable text with line breaks, shown in the statement box for you to verify before judging. Password-protected PDFs prompt for the password; corrupted/oversized files (30 MB / 200-page limits) get a clear error. **Scanned/image-only PDFs** (no text layer) offer one-click **OCR** (Tesseract.js, Bangla+English, lazy-loaded from CDN — internet required, first 10 pages) or pasted text. As a last resort, if extracted text still looks **garbled/mojibake**, the app detects it and **stops instead of marking against garbage**. Optionally add your own **marking criteria** (one per line, e.g. `User authentication: 20`), set the **total marks**, and choose the **requirement-coverage weight** (default 60% requirement coverage + 40% project quality — the formula is shown in the results). Then:
  - Requirements are extracted from the statement (AI when a key is configured, clearly-labeled heuristic otherwise; organizer criteria are used as-is when provided)
  - Every project is checked **requirement-by-requirement** against repo evidence (file structure, README, key files): **✓ Covered** (full marks), **◐ Partial** (half), **✗ Missing** (0), each with an evidence note
  - Per-team detail: marks breakdown, requirement checklist table, **why marks were deducted**, **mistakes/gaps**, strengths, and improvement suggestions (Bangla/English)
  - Ranking shows requirement marks + quality marks + total, winners (top N) highlighted, plus a **"who is ahead and why"** explanation for every adjacent pair in the ranking

  **⚖️ Without problem statement (general)** — the original general judging below, unchanged.
- **10 tests per project** (the quality score in both modes), each scored 0–10 (total /100):
  1. README & Documentation
  2. Tests
  3. CI/CD
  4. Docker / Deployment
  5. License & Open Source
  6. Lockfile & Reproducibility
  7. Project Structure
  8. Activity & Maintenance
  9. Innovation *(AI-judged with a key, heuristic otherwise — always labeled)*
  10. Impact *(AI-judged with a key, heuristic otherwise — always labeled)*
- Ranking table with medals, winner highlighting, and a per-team 10-test breakdown

### 3. 🔍 Repo Analysis
- **Single repo** (GitHub URL), **Fullstack mode** (frontend + backend as separate repos, analyzed together with a combined view), or **ZIP upload**
- Explains **purpose**, **how it was built**, **architecture**, and **connections / data flow**
- **Production Readiness Score** from 10 evidence checks (tests, CI/CD, Docker, `.env.example`, LICENSE, README, lockfile, lint, type safety, `.gitignore`)
- Tech-stack detection, language breakdown, file-structure browser
- **Local run guide** generated from the detected stack (exact commands)
- **Bangla ⇄ English** UI and explanations; optional AI deep analysis with an API key

### 4. 🎓 AI Engineer Academy
All 8 paths, each with *what it is · where it is used · future outlook · skills · A-Z roadmap · project ideas · how to integrate it into software*, in **Bangla and English**, with progress checkboxes saved in `localStorage`:

| # | Path | Core skills |
|---|------|-------------|
| 1 | Machine Learning Engineer | Python, Scikit-learn, Pandas, NumPy |
| 2 | Deep Learning Engineer | PyTorch, TensorFlow, CNN, RNN |
| 3 | Generative AI Engineer | LLM, LangChain, RAG, Vector DB |
| 4 | AI Agent Engineer | Agent frameworks, tool calling, MCP |
| 5 | Computer Vision Engineer | OpenCV, YOLO, PyTorch, CNN |
| 6 | NLP Engineer | Transformers, Hugging Face |
| 7 | MLOps Engineer | Docker, Kubernetes, AWS, MLflow, CI/CD |
| 8 | Robotics / AI Engineer | Python, C++, ROS 2, Computer Vision |

**Problem Statement Builder** (inside the Academy tab):
- Upload a hackathon problem-statement **PDF** (read by vendored PDF.js — embedded/subset fonts and Bangla text included; OCR offered for scanned PDFs) or paste the text
- Extracts a **requirement checklist** and **marking-criteria coverage** list
- Generates a build plan (AI plan with a key, heuristic otherwise), **starter code ZIP** (`index.html`, `styles.css`, `app.js`, `REQUIREMENTS.md`, `TEST-PLAN.md`), and a run/test plan
- ⚠️ Honest limitation: generated code **does not run inside the app** — download the ZIP and run it on your own machine (localhost) using the included guide

### 🌗 Experience
- Premium dark/light themes, responsive layout, Bangla/English toggle
- Works fully **without an AI key** using heuristics/templates, clearly labeled; add a key for AI judging, deep analysis, portfolio editing, and build plans

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Server | Node.js ≥ 18 built-in `http` (zero dependencies) |
| Frontend | Vanilla HTML / CSS / JavaScript (no framework, no build) |
| ZIP | Hand-written store-only ZIP writer + central-directory ZIP reader (`public/zip.js`) |
| PDF | **PDF.js 3.11.174** vendored in `public/vendor/` (Apache-2.0, ~1.4 MB, lazy-loaded, offline) + optional Tesseract.js OCR via CDN for scanned PDFs |
| Data | GitHub REST API (proxied through the server), `localStorage` for learning progress |
| AI (optional) | Any OpenAI-compatible Chat Completions API, proxied server-side |

## 🏗️ Architecture

```
Browser (public/index.html + styles.css + app.js + academy-data.js + zip.js + vendor/pdf.min.js)
   │  fetch /api/config          → is AI configured?
   │  fetch /api/github?path=…   → GitHub API proxy (optional GITHUB_TOKEN)
   │  POST  /api/ai              → AI proxy (AI_API_KEY never reaches the browser)
   ▼
server.js  (Node http server: static files + API proxy + .env loader)
   ├── api.github.com
   └── AI provider (OpenAI-compatible)
```

- The server is intentionally tiny: static file serving with path-traversal protection, a GitHub proxy, and an AI proxy.
- All analysis heuristics (stack detection, production checks, hackathon evidence tests, run-guide generation) run client-side from the repo file tree.
- Academy content is plain data in `public/academy-data.js` — easy to extend or translate.

---

## 🚀 Local Setup

**Prerequisite:** Node.js 18 or newer. That's it.

```bash
git clone https://github.com/Farhadmu/SWE-x-AI.git
cd SWE-x-AI
node server.js
# → SWE-x-AI running at http://localhost:3000
```

Or with npm scripts:

```bash
npm start        # node server.js
npm run dev      # node --watch server.js (auto-restart)
npm run check    # syntax-check all JS files
```

### Environment variables (all optional)

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `3000` | Local server port |
| `AI_API_KEY` | _(empty)_ | Enables AI judging, deep repo analysis, portfolio AI editing, and AI build plans |
| `AI_BASE_URL` | `https://api.openai.com/v1` | Any OpenAI-compatible endpoint |
| `AI_MODEL` | `gpt-4o-mini` | Model name for the AI provider |
| `GITHUB_TOKEN` | _(empty)_ | Raises GitHub API rate limits (recommended for large hackathons) |

> 🔒 Keys live only in `.env` on the server. The browser never sees them. `.env` is git-ignored — never commit it.

---

## 📖 Usage Guide

### Portfolio Builder
1. Fill in your details and click **Generate portfolio**.
2. Check the live preview; download the **ZIP** and deploy the folder anywhere (GitHub Pages, Netlify, Vercel) or open `index.html` directly.
3. Type a change request (Bangla or English) and click **Apply change**.

### Hackathon Judge
1. Choose the mode: **📋 Judge with problem statement** or **⚖️ Without problem statement (general)**.
2. *With statement:* upload the problem-statement **PDF** (it is read page by page with progress, and the extracted text appears in the box so you can verify it) or paste it; optionally add marking criteria, total marks, and the requirement-coverage weight.
3. Add each team with its repository URL (**Add team** as needed), or **bulk-paste** the whole list (one per line: `Team name | GitHub URL`) for 110+ team events.
4. Set **Winners (top N)** and click **Run 10 tests & rank**. Watch the **live progress bar** — teams are judged in batches, and the button stays locked until the run finishes (no duplicate results).
5. Winners are highlighted with medals. In statement mode, expand any team for its requirement-by-requirement marking, deductions, mistakes/gaps, and suggestions — and read **"who is ahead and why"** under the ranking. In general mode, expand any team for its 10-test breakdown.
6. If some teams fail, they are listed separately with the reason — fix the cause and click **Retry failed teams**; only those are re-judged and merged into the ranking.
   - ⚠️ **Large events (110+ teams): set `GITHUB_TOKEN` in `.env`** (and restart the server). Unauthenticated GitHub API access allows only ~60 requests/hour — a few teams — while a token raises it to ~5,000/hour. Without a token you will hit rate limits; the app will say so clearly and let you retry the failed teams after adding one.
   - Tip: set `AI_API_KEY` for AI requirement extraction/judging instead of heuristics. PDFs are read with PDF.js (vendored, offline). Scanned/image-only PDFs offer OCR (needs internet) or paste; if text still comes out garbled, the app stops rather than marking against garbage.

### Repo Analysis
1. Choose **Single repo**, **Fullstack (frontend + backend)**, or **ZIP**.
2. Paste the GitHub URL(s) or upload a ZIP, then click **Analyze**.
3. Read the purpose/architecture/connection explanation, Production Readiness Score, and the local-run commands. Toggle **বাংলা / English** anytime.

### AI Engineer Academy
1. Pick one of the 8 paths; read what/where/future/skills.
2. Follow the A-Z roadmap and tick steps off — progress is saved automatically.
3. Build the suggested projects to learn by doing.
4. For a hackathon: upload the problem-statement **PDF** (or paste it) in the **Problem Statement Builder**, review the checklist, download the starter ZIP, and run it locally per the guide.

---

## 🗺️ Roadmap

- [ ] Saved analyses & hackathon history (database)
- [ ] User accounts + shareable public portfolio hosting
- [ ] Dependency graph & architecture diagram visualization
- [ ] Private repository support (OAuth)
- [ ] More Academy languages and per-step resources/quizzes
- [ ] Export analysis & judging reports as PDF
- [ ] Multi-file AI code generation for the Problem Statement Builder

## 🤝 Contributing

Contributions are welcome!

1. Fork the repo and create a branch: `git checkout -b feature/my-feature`
2. Make your change (keep the zero-dependency spirit where possible)
3. Run `npm run check` and test locally with `node server.js`
4. Commit with a clear message and open a Pull Request

Good first contributions: Academy content improvements, new stack detectors, more hackathon tests, translations, screenshots.

## 📄 License

MIT — see [LICENSE](LICENSE).

---

Built with ❤️ for learners, hackathon organizers, and everyone shipping real software.
