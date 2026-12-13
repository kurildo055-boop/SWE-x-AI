'use strict';
/* SWE-x-AI frontend — vanilla JS, no dependencies.
   AI features are optional: when the server has no AI_API_KEY, everything
   still works with heuristics/templates and is labeled as such. */

// ---------- i18n (Bangla / English) ----------
const I18N = {
  en: { tagline:'Portfolio · Hackathon Judge · Repo Analysis · AI Academy',
    tabPortfolio:'Portfolio Builder', tabHackathon:'Hackathon Judge', tabAnalysis:'Repo Analysis', tabAcademy:'AI Engineer Academy',
    pfTitle:'Your details', pfName:'Full name', pfRole:'Role / headline', pfAbout:'About you', pfSkills:'Skills (comma separated)',
    pfProjects:'Projects (one per line: Name | description | link)', pfColor:'Accent color', pfGenerate:'Generate portfolio',
    pfHint:'Generates complete HTML/CSS/JS. Preview it live, download the ZIP, then ask for changes below.',
    pfPreview:'Live preview', copyHtml:'Copy HTML', pfEdit:'Ask for a change (Bangla or English)', pfApply:'Apply change', pfCode:'Generated code',
    hkTitle:'Judge a hackathon', hkHint:'Add every team\'s repository. Each project is scored with 10 tests — 8 deterministic evidence checks from the repo itself, plus Innovation and Impact (AI-judged when an API key is configured, otherwise a clearly-labeled heuristic).',
    hkAddTeam:'Add team', hkTopN:'Winners (top N)', hkJudge:'Run 10 tests & rank',
    hkModeStatement:'Judge with problem statement', hkModeGeneral:'Without problem statement (general)',
    hkStatementHint:'Give the problem statement all teams built on. Every project is then marked requirement-by-requirement against it: what is covered, what is missing, why marks were deducted, and who is ahead and why.',
    hkStatement:'…or paste the problem statement',
    hkCriteria:'Marking criteria (optional, one per line — e.g. "User authentication: 20")',
    hkTotalMarks:'Total marks', hkReqWeight:'Requirement coverage weight %',
    hkBulkHint:'paste one team per line: Team name | GitHub URL (or just the URL)', hkBulkAdd:'Add all pasted teams',
    hkScaleHint:'110+ teams are judged in batches with live progress — one team failing does not stop the rest. For large events set GITHUB_TOKEN in .env to avoid GitHub rate limits.',
    raTitle:'Analyze a repository', raSingle:'Single repo', raFullstack:'Fullstack (frontend + backend)', raRepoUrl:'GitHub repository URL',
    raZip:'Project ZIP file', raAnalyze:'Analyze',
    acTitle:'AI Engineer — 8 career paths, A to Z',
    acHint:'Pick a path: what it is, where it is used, its future, skills, a step-by-step roadmap with progress checkboxes (saved in your browser), project ideas, and how to integrate it into software.',
    acOverall:'Overall progress',
    pbTitle:'Problem Statement Builder',
    pbHint:'Upload a hackathon problem-statement PDF or paste the text. You get a requirement checklist, marking-criteria coverage and a build plan — then code is generated file by file with progress (completed files are saved, failures resume without regenerating), downloadable as a ZIP with a run/test plan.',
    pbPaste:'…or paste the problem statement', pbBuild:'Check requirements & build starter',
    pbHonest:'Honest note: generated code does not run inside this app. Download the ZIP and run it on your own machine (localhost) using the included run guide.',
    footer:'Built for learning, hackathons and shipping real software.' },
  bn: { tagline:'Portfolio · Hackathon Judge · Repo Analysis · AI Academy',
    tabPortfolio:'Portfolio Builder', tabHackathon:'Hackathon Judge', tabAnalysis:'Repo Analysis', tabAcademy:'AI Engineer Academy',
    pfTitle:'Tomar details', pfName:'Puro naam', pfRole:'Role / headline', pfAbout:'Nijer somporke', pfSkills:'Skills (comma diye alada koro)',
    pfProjects:'Projects (proti line e: Naam | description | link)', pfColor:'Accent color', pfGenerate:'Portfolio banao',
    pfHint:'Complete HTML/CSS/JS generate hobe. Live preview dekho, ZIP download koro, tarpor niche change chaite paro.',
    pfPreview:'Live preview', copyHtml:'HTML copy', pfEdit:'Change chao (Bangla ba English e)', pfApply:'Change apply koro', pfCode:'Generated code',
    hkTitle:'Hackathon judge koro', hkHint:'Prottek team er repository add koro. Prottek project 10ta test e score pabe — repo theke 8ta deterministic evidence check, plus Innovation ar Impact (API key thakle AI judge, na thakle clearly-labeled heuristic).',
    hkAddTeam:'Team add koro', hkTopN:'Winner (top N)', hkJudge:'10 test chalao & rank koro',
    hkModeStatement:'Problem statement diye judge koro', hkModeGeneral:'Problem statement chara (general)',
    hkStatementHint:'Team gula je problem statement er upor project korse seta dao. Tokhon prottek project requirement-by-requirement marking hobe: konta cover hoise, konta miss, keno mark kom pelo, ar ke keno agay ache — sob details shoho.',
    hkStatement:'…ba problem statement paste koro',
    hkCriteria:'Marking criteria (optional, proti line e ekta — jemon "User authentication: 20")',
    hkTotalMarks:'Total marks', hkReqWeight:'Requirement coverage weight %',
    hkBulkHint:'proti line e ekta team paste koro: Team er naam | GitHub URL (ba shudhu URL)', hkBulkAdd:'Paste kora sob team add koro',
    hkScaleHint:'110+ team batch e batch e judge hobe live progress shoho — ekta team fail korle baki gula thambe na. Boro event er jonno .env e GITHUB_TOKEN dao, GitHub rate limit e atkabe na.',
    raTitle:'Repository analyze koro', raSingle:'Single repo', raFullstack:'Fullstack (frontend + backend)', raRepoUrl:'GitHub repository URL',
    raZip:'Project ZIP file', raAnalyze:'Analyze koro',
    acTitle:'AI Engineer — 8ta career path, A to Z',
    acHint:'Ekta path bachai koro: ki jinish, kothay kaje lage, future ki, skills, step-by-step roadmap progress checkbox shoho (browser e save thake), project idea, ar software e kivabe integrate korte hoy.',
    acOverall:'Overall progress',
    pbTitle:'Problem Statement Builder',
    pbHint:'Hackathon problem statement er PDF upload koro ba text paste koro. Requirement checklist, marking-criteria coverage ar build plan paba — tarpor code file by file progress shoho generate hobe (completed file save thakbe, fail hole shudhu baki gula resume hobe), ZIP + run/test plan shoho.',
    pbPaste:'…ba problem statement paste koro', pbBuild:'Requirement check kore starter banao',
    pbHonest:'Honest note: generated code ei app er vitore run hoy na. ZIP download kore nijer machine e (localhost) run guide onujayi chalate hobe.',
    footer:'Learning, hackathon ar real software ship korar jonno banano.' }
};
let LANG = localStorage.getItem('swe-lang') || 'bn';
const t = (k) => (I18N[LANG] && I18N[LANG][k]) || I18N.en[k] || k;
const L = (obj) => (obj && (obj[LANG] || obj.en)) || '';
function applyLang() {
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.getElementById('langToggle').textContent = LANG === 'bn' ? 'English' : 'বাংলা';
  localStorage.setItem('swe-lang', LANG);
  if (window.__swexRerender) window.__swexRerender();
}
document.getElementById('langToggle').addEventListener('click', () => {
  LANG = LANG === 'bn' ? 'en' : 'bn'; applyLang(); renderAcademy(); hkSyncMode();
});

// ---------- theme ----------
const themeBtn = document.getElementById('themeToggle');
function setTheme(th) {
  document.documentElement.dataset.theme = th;
  themeBtn.textContent = th === 'dark' ? '☀️' : '🌙';
  themeBtn.setAttribute('aria-label', th === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  localStorage.setItem('swe-theme', th);
  const sel = document.getElementById('setTheme');
  if (sel) sel.value = th;
}
themeBtn.addEventListener('click', () =>
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
setTheme(localStorage.getItem('swe-theme') || 'dark');

// ---------- navigation ----------
/* View routing (sidebar / bottom nav / command palette) lives in the
   premium shell section at the bottom of this file: showView(view). */

// ---------- helpers ----------
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
  ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const busy = (el, msg) => { el.innerHTML = '<span class="spinner"></span>' + esc(msg); };

let AI_CONFIGURED = false;
let GH_TOKEN_CONFIGURED = false;
fetch('/api/config').then(r => r.json()).then(cfg => {
  AI_CONFIGURED = !!cfg.aiConfigured;
  GH_TOKEN_CONFIGURED = !!cfg.githubToken;
  const badge = $('aiBadge');
  badge.textContent = AI_CONFIGURED ? 'AI: ON (' + cfg.aiModel + ')' : 'AI: OFF (heuristics)';
  badge.classList.toggle('on', AI_CONFIGURED);
  badge.classList.toggle('off', !AI_CONFIGURED);
  window.__swexConfig = cfg;
  if (window.__swexConfigReady) window.__swexConfigReady();
}).catch(() => { $('aiBadge').textContent = 'AI: unknown'; window.__swexConfig = null;
  if (window.__swexConfigReady) window.__swexConfigReady(); });

const sleep = (ms) => new Promise(r => setTimeout(r, ms));
// Ask the server-side AI proxy with a per-call timeout and bounded retry
// (exponential backoff + jitter) for TRANSIENT failures only: client
// timeout/abort, network errors, HTTP 429 and 5xx (incl. the proxy's
// ai_timeout / ai_unreachable / ai_provider_error with provider 429/5xx).
// Non-transient failures (no AI key, bad request, provider 4xx) fail fast
// so callers can fall back immediately instead of hanging. Long work must
// be split into small calls by the caller (see Problem Builder code
// generation, portfolio edit) — one giant call is what used to time out
// with "could not confirm the result" and lose everything.
// Returns { ok, text, error, code, attempts, retryable }.
async function askAIResult(system, prompt, opts = {}) {
  const timeoutMs = opts.timeoutMs || 60000;
  const retries = opts.retries == null ? 1 : opts.retries;
  let last = { ok: false, text: null, error: 'AI request failed', code: 'ai_failed', retryable: false };
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt > 0) {
      const wait = Math.min(8000, 900 * Math.pow(2, attempt - 1)) + Math.random() * 400;
      if (opts.onRetry) opts.onRetry(attempt, Math.round(wait / 1000), last);
      await sleep(wait);
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const r = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ system, prompt }), signal: ctrl.signal });
      const data = await r.json().catch(() => ({}));
      if (r.ok && data.configured && data.text) {
        return { ok: true, text: data.text, error: null, code: null, attempts: attempt + 1, retryable: false };
      }
      const code = (data.error && data.error.code) || (data.configured ? 'ai_empty' : 'ai_not_configured');
      const providerStatus = data.error && data.error.providerStatus;
      const retryable = r.status === 429 || r.status >= 500 && code !== 'ai_provider_error'
        ? true
        : code === 'ai_timeout' || code === 'ai_unreachable' || code === 'ai_empty' ||
          (code === 'ai_provider_error' && (providerStatus === 429 || providerStatus >= 500));
      last = { ok: false, text: null, code, retryable,
        error: (data.error && data.error.message) || data.message ||
          (code === 'ai_empty' ? 'AI returned an empty response' : 'AI request failed (HTTP ' + r.status + ')') };
    } catch (e) {
      const timedOut = e && e.name === 'AbortError';
      last = { ok: false, text: null, retryable: true,
        code: timedOut ? 'ai_timeout' : 'ai_unreachable',
        error: timedOut ? 'AI call timed out after ' + Math.round(timeoutMs / 1000) + 's'
                        : 'Could not reach the AI proxy: ' + (e && e.message ? e.message : e) };
    } finally { clearTimeout(timer); }
    if (!last.retryable) break;
  }
  last.attempts = retries + 1;
  return last;
}
// Back-compat wrapper: text, or null when not configured/failed.
async function askAI(system, prompt, opts = {}) {
  const r = await askAIResult(system, prompt, opts);
  return r.ok ? r.text : null;
}

// ---------- GitHub fetching (via server proxy) ----------
function parseRepoUrl(url) {
  const m = String(url || '').trim().match(/github\.com[/:]([^/\s]+)\/([^/\s#?]+)/i);
  if (!m) return null;
  return { owner: m[1], repo: m[2].replace(/\.git$/, '') };
}
// GitHub fetch with timeout, transient retry and explicit rate-limit errors.
// A rate limit must never be silently treated as "empty repo / no evidence".
async function gh(path, attempt = 0) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 25000);
  let r;
  try {
    r = await fetch('/api/github?path=' + encodeURIComponent(path), { signal: ctrl.signal });
  } catch (e) {
    clearTimeout(timer);
    if (attempt < 2) { await sleep(700 * (attempt + 1)); return gh(path, attempt + 1); }
    const err = new Error('GitHub request failed (network/timeout): ' + e.message +
      '. Check your connection and retry — already-judged teams are kept.');
    err.transient = true;
    throw err;
  }
  clearTimeout(timer);
  const data = await r.json().catch(() => ({}));
  if (r.ok) return data;
  const remaining = r.headers.get('x-ratelimit-remaining');
  const reset = Number(r.headers.get('x-ratelimit-reset') || 0);
  const retryAfter = Number(r.headers.get('retry-after') || 0);
  const msg = String(data.message || data.error || '');
  const rateLimited = r.status === 429 ||
    (r.status === 403 && (remaining === '0' || /rate limit/i.test(msg)));
  if (rateLimited) {
    // Short secondary-limit pause: wait once. Long primary limit: fail this
    // team clearly (retryable) instead of judging on truncated evidence.
    if (retryAfter > 0 && retryAfter <= 5 && attempt < 1) {
      await sleep(retryAfter * 1000);
      return gh(path, attempt + 1);
    }
    const resetTxt = reset ? ' Resets around ' + new Date(reset * 1000).toLocaleTimeString() + '.' : '';
    const err = new Error('GitHub API rate limit hit.' + resetTxt +
      (GH_TOKEN_CONFIGURED
        ? ' Wait for the reset, then use "Retry failed teams".'
        : ' Set GITHUB_TOKEN in .env (raises the limit a lot — strongly recommended for 110+ teams), restart the server, then use "Retry failed teams".'));
    err.rateLimited = true; err.status = r.status;
    throw err;
  }
  if (r.status >= 500 && attempt < 2) { await sleep(800 * (attempt + 1)); return gh(path, attempt + 1); }
  const err = new Error(msg || ('GitHub API error ' + r.status));
  err.status = r.status;
  throw err;
}
// Session cache: same repo is fetched once, even across retries / duplicate
// team entries, so evidence is consistent between runs.
const GH_PROJECT_CACHE = new Map();
async function fetchGithubProject(url) {
  const parsed = parseRepoUrl(url);
  if (!parsed) throw new Error('Invalid GitHub URL: ' + url);
  const key = (parsed.owner + '/' + parsed.repo).toLowerCase();
  if (GH_PROJECT_CACHE.has(key)) return GH_PROJECT_CACHE.get(key);
  const promise = fetchGithubProjectUncached(parsed);
  GH_PROJECT_CACHE.set(key, promise);
  try {
    const project = await promise;
    GH_PROJECT_CACHE.set(key, project);
    return project;
  } catch (e) {
    GH_PROJECT_CACHE.delete(key); // failed fetches stay retryable
    throw e;
  }
}
// Returns a normalized "project" object used by analysis + judging.
async function fetchGithubProjectUncached({ owner, repo }) {
  const warnings = [];
  const meta = await gh('/repos/' + owner + '/' + repo);
  const branch = meta.default_branch || 'main';
  let tree = [], treeTruncated = false;
  try {
    const treeData = await gh('/repos/' + owner + '/' + repo + '/git/trees/' + encodeURIComponent(branch) + '?recursive=1');
    tree = (treeData.tree || []).filter(x => x.type === 'blob').map(x => x.path);
    treeTruncated = !!treeData.truncated;
    if (treeTruncated) warnings.push('GitHub truncated this very large file tree — evidence is partial and labeled as such.');
  } catch (e) {
    if (e.rateLimited) throw e; // never judge on silently-truncated evidence
    if (e.status === 409 || /empty/i.test(e.message)) {
      warnings.push('Repository is empty (no commits) — judged on that basis.');
    } else {
      throw new Error('Could not fetch file tree for ' + owner + '/' + repo + ': ' + e.message);
    }
  }
  let languages = {};
  try { languages = await gh('/repos/' + owner + '/' + repo + '/languages'); }
  catch (e) {
    if (e.rateLimited) throw e;
    warnings.push('Language breakdown unavailable: ' + e.message);
  }
  let readme = '';
  try {
    const rd = await gh('/repos/' + owner + '/' + repo + '/readme');
    if (rd.content) {
      const binary = atob(rd.content.replace(/\n/g, ''));
      readme = new TextDecoder().decode(Uint8Array.from(binary, c => c.charCodeAt(0)));
    }
  } catch (e) {
    if (e.rateLimited) throw e;
    if (e.status !== 404) warnings.push('README fetch failed: ' + e.message);
  }
  return {
    name: meta.full_name, owner, repo, branch,
    description: meta.description || '', url: meta.html_url,
    stars: meta.stargazers_count || 0, forks: meta.forks_count || 0,
    topics: meta.topics || [], createdAt: meta.created_at, pushedAt: meta.pushed_at,
    files: tree, languages, readme, source: 'github',
    evidenceWarnings: warnings, evidenceTruncated: treeTruncated,
  };
}

// ---------- heuristics: stack, checks, readiness ----------
const has = (files, re) => files.some(f => re.test(f));
function detectStack(p) {
  const f = p.files, stack = [];
  const add = (name, cond) => { if (cond) stack.push(name); };
  add('Next.js', has(f, /(^|\/)next\.config\./));
  add('React', has(f, /\.(jsx|tsx)$/) || has(f, /src\/App\./));
  add('Vue', has(f, /\.vue$/)); add('Angular', has(f, /angular\.json$/));
  add('Node.js', has(f, /(^|\/)package\.json$/));
  add('Express', has(f, /(^|\/)(server|app|index)\.js$/) && has(f, /package\.json$/));
  add('TypeScript', has(f, /\.tsx?$/));
  add('Python', has(f, /\.py$/));
  add('Django', has(f, /manage\.py$/)); add('Flask/FastAPI', has(f, /(^|\/)(app|main)\.py$/));
  add('Java / Spring', has(f, /\.java$/) || has(f, /pom\.xml$/));
  add('PHP / Laravel', has(f, /\.php$/) || has(f, /artisan$/));
  add('Go', has(f, /\.go$/)); add('Rust', has(f, /Cargo\.toml$/));
  add('Flutter', has(f, /pubspec\.yaml$/)); add('Docker', has(f, /(^|\/)Dockerfile/));
  add('MongoDB', has(f, /mongoose|mongodb/i)); add('PostgreSQL/MySQL', has(f, /prisma|sequelize|typeorm/i));
  if (!stack.length) {
    const exts = {};
    f.forEach(x => { const e = (x.split('.').pop() || '').toLowerCase(); exts[e] = (exts[e] || 0) + 1; });
    const top = Object.entries(exts).sort((a, b) => b[1] - a[1])[0];
    if (top) stack.push(top[0].toUpperCase() + ' project');
  }
  return stack;
}
function productionChecks(p) {
  const f = p.files;
  return [
    { key:'readme', label:'README', pass: has(f, /(^|\/)readme\.md$/i), detail:'Project documentation exists' },
    { key:'tests', label:'Tests', pass: has(f, /(test|spec|__tests__)/i), detail:'Automated tests present' },
    { key:'ci', label:'CI/CD', pass: has(f, /\.github\/workflows\//), detail:'GitHub Actions workflow' },
    { key:'docker', label:'Docker', pass: has(f, /(^|\/)(Dockerfile|docker-compose\.ya?ml)$/), detail:'Container setup' },
    { key:'env', label:'.env.example', pass: has(f, /\.env\.example$/), detail:'Environment template' },
    { key:'license', label:'LICENSE', pass: has(f, /(^|\/)licen[cs]e/i), detail:'License file' },
    { key:'lockfile', label:'Lockfile', pass: has(f, /(package-lock\.json|yarn\.lock|pnpm-lock\.yaml|Pipfile\.lock|poetry\.lock|Cargo\.lock|composer\.lock)$/), detail:'Reproducible dependencies' },
    { key:'lint', label:'Lint / format', pass: has(f, /(eslint|prettier|\.flake8|ruff|golangci)/i), detail:'Code style tooling' },
    { key:'types', label:'Type safety', pass: has(f, /(tsconfig\.json$|\.tsx?$|mypy|pyright)/), detail:'TypeScript or type checking' },
    { key:'gitignore', label:'.gitignore', pass: has(f, /(^|\/)\.gitignore$/), detail:'Ignored files configured' },
  ];
}
const readinessScore = (checks) => Math.round(checks.filter(c => c.pass).length / checks.length * 100);

function topLanguages(p) {
  const langs = Object.entries(p.languages || {});
  if (langs.length) {
    const total = langs.reduce((s, [, v]) => s + v, 0) || 1;
    return langs.sort((a, b) => b[1] - a[1]).slice(0, 6)
      .map(([name, v]) => ({ name, pct: Math.round(v / total * 100) }));
  }
  const extMap = { js:'JavaScript', ts:'TypeScript', py:'Python', java:'Java', php:'PHP', go:'Go', rs:'Rust', html:'HTML', css:'CSS', dart:'Dart', c:'C', cpp:'C++' };
  const counts = {};
  p.files.forEach(f => { const e = (f.split('.').pop() || '').toLowerCase(); if (extMap[e]) counts[extMap[e]] = (counts[extMap[e]] || 0) + 1; });
  const total = Object.values(counts).reduce((s, v) => s + v, 0) || 1;
  return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6)
    .map(([name, v]) => ({ name, pct: Math.round(v / total * 100) }));
}
function entryPoints(p) {
  return p.files.filter(f => /(^|\/)(index|main|app|server|manage)\.(js|ts|tsx|jsx|py|php|go|java)$/.test(f)).slice(0, 8);
}
function heuristicExplanation(p, stack, lang) {
  const bn = lang === 'bn';
  const purpose = p.description ||
    (bn ? 'README/description theke purpose clear na; file structure dekhe bojha jay eta ekta ' + stack.join(', ') + ' project.'
        : 'Purpose is not explicit in the description; the file structure suggests a ' + stack.join(', ') + ' project.');
  const dirs = [...new Set(p.files.map(f => f.split('/')[0]))].slice(0, 10).join(', ');
  const entries = entryPoints(p);
  return {
    purpose,
    howBuilt: (bn ? 'Tech stack: ' : 'Tech stack: ') + (stack.join(', ') || 'unknown') +
      (bn ? '. Mot ' : '. Total ') + p.files.length + (bn ? ' ta file. Entry point: ' : ' files. Entry points: ') +
      (entries.join(', ') || (bn ? 'pawa jay nai' : 'none detected')) + '.',
    architecture: (bn ? 'Top-level structure: ' : 'Top-level structure: ') + dirs + '. ' +
      (has(p.files, /^src\//) ? (bn ? 'Source code src/ folder e organized. ' : 'Source code is organized under src/. ') : '') +
      (has(p.files, /(api|routes|controllers)\//i) ? (bn ? 'API/routes layer alada ache. ' : 'There is a separate API/routes layer. ') : '') +
      (has(p.files, /(components|pages|views)\//i) ? (bn ? 'UI components/pages alada folder e. ' : 'UI components/pages live in their own folders. ') : ''),
    connections: bn
      ? 'User → UI/entry point (' + (entries[0] || 'main file') + ') → business logic/API layer → database/external services (jodi thake). Exact connection map er jonno AI key configure korle aro deep analysis paba.'
      : 'User → UI/entry point (' + (entries[0] || 'main file') + ') → business logic/API layer → database/external services (if present). Configure an AI key for a deeper connection map.'
  };
}
function runGuide(p, stack) {
  const f = p.files, steps = [];
  const clone = p.url && p.source === 'github' ? 'git clone ' + p.url + '.git' : null;
  if (clone) steps.push(clone, 'cd ' + p.name.split('/').pop());
  if (has(f, /docker-compose\.ya?ml$/)) steps.push('docker compose up --build', '# then open the port mentioned in docker-compose.yml / README');
  else if (has(f, /(^|\/)package\.json$/)) {
    steps.push('npm install');
    steps.push(has(f, /\.env\.example$/) ? 'cp .env.example .env   # then fill in the values' : '# create a .env file if the README asks for one');
    steps.push('npm run dev    # or: npm start  (check "scripts" in package.json)');
  } else if (has(f, /requirements\.txt$/)) {
    steps.push('python -m venv .venv', 'source .venv/bin/activate   # Windows: .venv\\Scripts\\activate',
      'pip install -r requirements.txt',
      has(f, /manage\.py$/) ? 'python manage.py migrate && python manage.py runserver' : 'python main.py   # or: uvicorn main:app --reload / flask run');
  } else if (has(f, /pom\.xml$/)) steps.push('./mvnw spring-boot:run   # or: mvn spring-boot:run');
  else if (has(f, /go\.mod$/)) steps.push('go mod download', 'go run .');
  else if (has(f, /Cargo\.toml$/)) steps.push('cargo run');
  else if (has(f, /pubspec\.yaml$/)) steps.push('flutter pub get', 'flutter run');
  else if (has(f, /index\.html$/)) steps.push('# Static site — open index.html, or serve it:', 'npx serve .');
  else steps.push('# Check the README for run instructions for this stack: ' + (stack.join(', ') || 'unknown'));
  return steps;
}

// ---------- 1. Portfolio Builder ----------
let portfolio = null; // { html, css, js }
function generatePortfolio(d) {
  const skills = d.skills.split(',').map(s => s.trim()).filter(Boolean);
  const projects = d.projects.split('\n').map(line => {
    const [name, desc, link] = line.split('|').map(s => (s || '').trim());
    return name ? { name, desc, link } : null;
  }).filter(Boolean);
  const color = /^#[0-9a-f]{6}$/i.test(d.color) ? d.color : '#7c5cff';
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(d.name)} — ${esc(d.role || 'Portfolio')}</title>
<link rel="stylesheet" href="styles.css">
</head>
<body>
<header class="nav">
  <a class="brand" href="#">${esc(d.name)}</a>
  <nav><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav>
  <button id="themeBtn" aria-label="Toggle theme">🌙</button>
</header>
<section class="hero">
  <h1>Hi, I'm <span class="accent">${esc(d.name)}</span></h1>
  <p class="role">${esc(d.role || '')}</p>
  <p class="about">${esc(d.about || '')}</p>
  <div class="cta"><a class="btn" href="#projects">View my work</a><a class="btn ghost" href="#contact">Contact me</a></div>
</section>
<section id="about"><h2>About</h2><p>${esc(d.about || '')}</p></section>
<section id="skills"><h2>Skills</h2><div class="tags">${skills.map(s => '<span>' + esc(s) + '</span>').join('')}</div></section>
<section id="projects"><h2>Projects</h2><div class="grid">
${projects.map(p => `  <article class="card"><h3>${esc(p.name)}</h3><p>${esc(p.desc || '')}</p>${p.link ? '<a href="' + esc(p.link) + '" target="_blank" rel="noopener">View project →</a>' : ''}</article>`).join('\n')}
</div></section>
<section id="contact"><h2>Contact</h2>
  ${d.email ? '<p>Email: <a href="mailto:' + esc(d.email) + '">' + esc(d.email) + '</a></p>' : ''}
  ${d.github ? '<p>GitHub: <a href="' + esc(d.github) + '" target="_blank" rel="noopener">' + esc(d.github) + '</a></p>' : ''}
  ${d.linkedin ? '<p>LinkedIn: <a href="' + esc(d.linkedin) + '" target="_blank" rel="noopener">' + esc(d.linkedin) + '</a></p>' : ''}
</section>
<footer>© <span id="year"></span> ${esc(d.name)} · Built with SWE-x-AI Portfolio Builder</footer>
<script src="script.js"><\/script>
</body>
</html>`;
  const css = `:root{--accent:${color};--bg:#0b0e17;--surface:#151b30;--text:#e8ebf5;--muted:#9aa3c0}
body.light{--bg:#f6f7fc;--surface:#ffffff;--text:#161c30;--muted:#5b6480}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--text);line-height:1.6}
.nav{position:sticky;top:0;display:flex;gap:24px;align-items:center;padding:14px 6vw;background:var(--surface);border-bottom:1px solid rgba(128,128,180,.2)}
.nav .brand{font-weight:800;color:var(--text);text-decoration:none;margin-right:auto}
.nav nav a{color:var(--muted);text-decoration:none;margin:0 10px}.nav nav a:hover{color:var(--accent)}
#themeBtn{background:none;border:1px solid var(--muted);border-radius:999px;cursor:pointer;padding:4px 10px}
section{padding:64px 6vw;max-width:1100px;margin:0 auto}
.hero{text-align:center;padding-top:96px}
.hero h1{font-size:clamp(34px,6vw,58px);margin:0}.accent{color:var(--accent)}
.role{font-size:20px;color:var(--muted)}.about{max-width:640px;margin:16px auto}
.btn{display:inline-block;background:var(--accent);color:#fff;padding:12px 24px;border-radius:999px;text-decoration:none;font-weight:700;margin:6px}
.btn.ghost{background:transparent;border:1px solid var(--accent);color:var(--accent)}
.tags span{display:inline-block;border:1px solid var(--accent);color:var(--accent);border-radius:999px;padding:5px 14px;margin:4px;font-size:14px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px}
.card{background:var(--surface);border-radius:16px;padding:22px;transition:transform .2s}
.card:hover{transform:translateY(-4px)}.card a{color:var(--accent);font-weight:700;text-decoration:none}
footer{text-align:center;color:var(--muted);padding:28px}`;
  const js = `document.getElementById('year').textContent = new Date().getFullYear();
const btn = document.getElementById('themeBtn');
if (localStorage.getItem('theme') === 'light') document.body.classList.add('light');
btn.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
});`;
  return { html, css, js };
}
function renderPortfolio() {
  if (!portfolio) return;
  const combined = portfolio.html
    .replace('<link rel="stylesheet" href="styles.css">', '<style>' + portfolio.css + '</style>')
    .replace('<script src="script.js"><\/script>', '<script>' + portfolio.js + '<\/script>');
  $('pfFrame').srcdoc = combined;
  const active = document.querySelector('.chip.active').dataset.code;
  $('pfCodeView').textContent = portfolio[active];
  $('pfDownload').disabled = $('pfCopy').disabled = $('pfEditBtn').disabled = false;
}
document.querySelectorAll('.chip').forEach(chip => chip.addEventListener('click', () => {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active'); renderPortfolio();
}));
$('portfolioForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target).entries());
  portfolio = generatePortfolio(d);
  pfApplyTemplate(d); // template variants override the generated CSS
  renderPortfolio();
  savePortfolioHistory(d);
  $('pfEditStatus').textContent = LANG === 'bn'
    ? 'Portfolio ready! Preview dekho, ZIP download koro, ba niche change chao.'
    : 'Portfolio ready! Check the preview, download the ZIP, or ask for a change below.';
});
$('pfDownload').addEventListener('click', () => {
  if (!portfolio) return;
  logActivity(tx('Portfolio ZIP download korecho', 'Downloaded a portfolio ZIP'));
  toast(tx('Portfolio ZIP download hocche', 'Portfolio ZIP downloading'), 'success');
  SweZip.downloadZip('portfolio.zip', [
    { name: 'index.html', content: portfolio.html },
    { name: 'styles.css', content: portfolio.css },
    { name: 'script.js', content: portfolio.js },
    { name: 'README.md', content: '# Portfolio\n\nGenerated with SWE-x-AI Portfolio Builder.\nOpen `index.html` in a browser, or deploy the folder to GitHub Pages / Netlify / Vercel.\n' },
  ]);
});
$('pfCopy').addEventListener('click', async () => {
  if (portfolio) { await navigator.clipboard.writeText(portfolio.html); $('pfEditStatus').textContent = 'HTML copied.';
    toast(tx('HTML clipboard e copy hoyeche', 'HTML copied to clipboard'), 'success'); }
});
$('pfEditBtn').addEventListener('click', async () => {
  const instruction = $('pfInstruction').value.trim();
  if (!portfolio || !instruction) return;
  const status = $('pfEditStatus');
  // Simple heuristic edits that work without AI
  const colorMatch = instruction.match(/#[0-9a-f]{6}/i) ||
    ({ blue:'#2563eb', red:'#dc2626', green:'#16a34a', purple:'#7c5cff', orange:'#ea580c', pink:'#db2777', teal:'#0d9488', black:'#111827' })[
      (instruction.toLowerCase().match(/blue|red|green|purple|orange|pink|teal|black/) || [])[0]];
  if (!AI_CONFIGURED && colorMatch) {
    portfolio.css = portfolio.css.replace(/--accent:#[0-9a-f]{6}/i, '--accent:' + (colorMatch[0] || colorMatch));
    renderPortfolio(); updatePortfolioHistory();
    toast(tx('Accent color change hoyeche', 'Accent color updated'), 'success');
    status.textContent = (LANG === 'bn' ? 'Accent color change hoyeche (heuristic edit). Boro change er jonno .env e AI_API_KEY dao.'
      : 'Accent color changed (heuristic edit). For bigger changes, set AI_API_KEY in .env.');
    return;
  }
  if (!AI_CONFIGURED) {
    status.textContent = LANG === 'bn'
      ? 'AI edit er jonno server er .env file e AI_API_KEY configure korte hobe (README dekho). Color change er moto chhoto edit ekhonoi kaj kore — jemon "accent blue koro".'
      : 'AI editing needs AI_API_KEY configured in the server .env file (see README). Small edits like "make the accent blue" already work.';
    return;
  }
  // File-by-file AI edit (was one giant 3-file call that timed out and
  // lost everything): each file is its own call with timeout + retry,
  // succeeded files apply immediately, and re-pressing Apply with the
  // same instruction retries ONLY the failed files.
  const bn = LANG === 'bn';
  const files = [
    { key: 'html', name: 'index.html' },
    { key: 'css', name: 'styles.css' },
    { key: 'js', name: 'script.js' },
  ];
  if (!window._pfEditPending || window._pfEditPending.instruction !== instruction) {
    window._pfEditPending = { instruction, done: {}, originals: { ...portfolio } };
  }
  const pending = window._pfEditPending;
  const todo = files.filter(f => !pending.done[f.key]);
  $('pfEditBtn').disabled = true;
  const applied = files.filter(f => pending.done[f.key]).map(f => f.name);
  const failed = [];
  try {
    for (const f of todo) {
      busy(status, bn
        ? 'AI edit ' + (applied.length + failed.length + 1) + '/3: ' + f.name + '…'
        : 'AI edit ' + (applied.length + failed.length + 1) + '/3: ' + f.name + '…');
      const res = await askAIResult(
        'You edit ONE file of a portfolio website. Reply with ONLY the complete updated ' +
        f.name + ' content — no markdown fences, no explanation. If the instruction does ' +
        'not affect this file, return it unchanged.',
        'Instruction: ' + instruction +
        '\n\n--- current ' + f.name + ' (edit this) ---\n' + pending.originals[f.key] +
        '\n\n--- other files for context (do not return these) ---\n' +
        files.filter(x => x.key !== f.key)
          .map(x => '--- ' + x.name + ' ---\n' + String(pending.originals[x.key]).slice(0, 4000)).join('\n'),
        { timeoutMs: 60000, retries: 2,
          onRetry: (attempt, waitSec) => busy(status, bn
            ? f.name + ' — AI call fail/timeout, ' + waitSec + 's por retry ' + attempt + '…'
            : f.name + ' — AI call failed/timed out, retry ' + attempt + ' in ' + waitSec + 's…') });
      const content = res.ok ? pbStripFences(res.text) : null;
      const invalid = !res.ok ? res.error
        : content.length < 30 ? 'response too short'
        : f.key === 'html' && !/</.test(content) ? 'not HTML'
        : f.key === 'js' ? (() => { try { new Function(content); return null; } catch (e) { return 'JS syntax error: ' + e.message; } })()
        : null;
      if (invalid) { failed.push(f.name + ' (' + invalid + ')'); continue; }
      portfolio[f.key] = content;
      pending.done[f.key] = true;
      applied.push(f.name);
      renderPortfolio(); updatePortfolioHistory();
    }
  } finally {
    $('pfEditBtn').disabled = false;
  }
  if (failed.length) {
    status.textContent = bn
      ? '⚠️ Partial apply hoyeche. ✅ ' + (applied.join(', ') || 'ektao na') + ' · ⚠️ Fail: ' +
        failed.join(', ') + '. Abar Apply chaple shudhu fail file gula retry hobe (hoye jawa gula na).'
      : '⚠️ Partially applied. ✅ ' + (applied.join(', ') || 'none') + ' · ⚠️ Failed: ' +
        failed.join(', ') + '. Press Apply again to retry only the failed files.';
    toast(status.textContent, 'error');
  } else {
    window._pfEditPending = null;
    toast(tx('AI change apply hoyeche', 'AI change applied'), 'success');
    status.textContent = bn ? '✅ Change apply hoyeche (3/3 file)!' : '✅ Change applied (3/3 files)!';
  }
});

// ---------- 2. Hackathon Judge (10 tests) ----------
function addTeamRow(name = '', url = '') {
  const row = document.createElement('div');
  row.className = 'team-row';
  row.innerHTML = `<label><span>${LANG === 'bn' ? 'Team er naam' : 'Team name'}</span>
      <input class="team-name" value="${esc(name)}" placeholder="Team Alpha"></label>
    <label><span>GitHub repo URL</span>
      <input class="team-url" value="${esc(url)}" placeholder="https://github.com/team/project"></label>
    <button type="button" class="btn ghost remove-team" title="Remove">✕</button>`;
  row.querySelector('.remove-team').addEventListener('click', () => { row.remove(); hkUpdateTeamCount(); });
  $('teamRows').appendChild(row);
  hkUpdateTeamCount();
}
function hkUpdateTeamCount() {
  const n = [...document.querySelectorAll('.team-row')]
    .filter(r => r.querySelector('.team-url').value.trim()).length;
  const el = $('hkTeamCount');
  if (el) el.textContent = n ? (LANG === 'bn' ? n + 'ta team ready' : n + ' team(s) ready') : '';
}
addTeamRow(); addTeamRow(); addTeamRow();
$('addTeam').addEventListener('click', () => addTeamRow());
$('teamRows').addEventListener('input', hkUpdateTeamCount);
// Bulk import for large events: "Team name | URL" or bare URL, one per line.
$('hkBulkAdd').addEventListener('click', () => {
  const lines = $('hkBulk').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  let added = 0;
  // Drop still-empty starter rows so pasted teams do not leave blanks behind.
  [...document.querySelectorAll('.team-row')]
    .filter(r => !r.querySelector('.team-url').value.trim() && !r.querySelector('.team-name').value.trim())
    .forEach(r => r.remove());
  for (const line of lines) {
    const urlMatch = line.match(/https?:\/\/[^\s|]+|github\.com\/[^\s|]+/i);
    if (!urlMatch) continue;
    let url = urlMatch[0];
    if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
    const name = line.replace(urlMatch[0], '').replace(/[|\-–—:]+\s*$/, '').trim();
    addTeamRow(name, url);
    added++;
  }
  hkUpdateTeamCount();
  $('hkStatus').textContent = added
    ? (LANG === 'bn' ? added + 'ta team add hoyeche. Ekhon Judge chap dao.' : added + ' team(s) added. Now run judging.')
    : (LANG === 'bn' ? 'Paste kora text e kono GitHub URL pawa gelo na. Proti line e: Team er naam | GitHub URL' : 'No GitHub URLs found in the pasted text. One per line: Team name | GitHub URL');
  if (added) $('hkBulk').value = '';
});

// 8 deterministic evidence tests (each 0–10) + innovation & impact (0–10 each).
function evidenceTests(p) {
  const f = p.files;
  const codeFiles = f.filter(x => /\.(js|ts|tsx|jsx|py|java|php|go|rs|dart|c|cpp|html|css|vue)$/.test(x)).length;
  const dirs = new Set(f.map(x => x.split('/')[0])).size;
  const recentDays = p.pushedAt ? (Date.now() - new Date(p.pushedAt)) / 86400000 : 9999;
  const readmeLen = (p.readme || '').length;
  return [
    { name:'README & Documentation', score: readmeLen > 1500 ? 10 : readmeLen > 500 ? 8 : readmeLen > 100 ? 5 : has(f, /readme\.md$/i) ? 3 : 0,
      note: readmeLen ? 'README ' + readmeLen + ' chars' : 'No README found' },
    { name:'Tests', score: has(f, /(test|spec|__tests__)/i) ? (f.filter(x => /(test|spec)/i.test(x)).length >= 5 ? 10 : 7) : 0,
      note: f.filter(x => /(test|spec)/i.test(x)).length + ' test files' },
    { name:'CI/CD', score: has(f, /\.github\/workflows\//) ? 10 : 0, note: has(f, /\.github\/workflows\//) ? 'GitHub Actions present' : 'No CI workflow' },
    { name:'Docker / Deployment', score: has(f, /docker-compose\.ya?ml$/) ? 10 : has(f, /Dockerfile/) ? 8 : has(f, /(vercel\.json|netlify\.toml|render\.yaml|Procfile)$/) ? 6 : 0,
      note: 'Container / deploy config check' },
    { name:'License & Open Source', score: has(f, /(^|\/)licen[cs]e/i) ? 10 : 0, note: has(f, /(^|\/)licen[cs]e/i) ? 'LICENSE present' : 'No LICENSE' },
    { name:'Lockfile & Reproducibility', score: has(f, /(package-lock\.json|yarn\.lock|pnpm-lock\.yaml|poetry\.lock|Cargo\.lock|composer\.lock)$/) ? 10 : has(f, /(package\.json|requirements\.txt|pom\.xml|go\.mod)$/) ? 5 : 0,
      note: 'Dependency pinning check' },
    { name:'Project Structure', score: Math.min(10, Math.round(dirs * 1.2) + (codeFiles > 20 ? 3 : codeFiles > 5 ? 2 : 0)),
      note: dirs + ' top-level folders, ' + codeFiles + ' code files' },
    { name:'Activity & Maintenance', score: recentDays < 30 ? 10 : recentDays < 180 ? 7 : recentDays < 365 ? 4 : 1,
      note: p.pushedAt ? 'Last push ' + new Date(p.pushedAt).toLocaleDateString() : 'Unknown' },
  ];
}
function heuristicInnovationImpact(p) {
  const text = ((p.description || '') + ' ' + (p.topics || []).join(' ') + ' ' + (p.readme || '').slice(0, 2000)).toLowerCase();
  const buzz = ['ai', 'machine learning', 'ml', 'blockchain', 'iot', 'real-time', 'realtime', 'automation', 'vision', 'nlp', 'agent', 'health', 'education', 'climate', 'accessibility'];
  const hits = buzz.filter(w => text.includes(w)).length;
  const innovation = Math.min(10, 4 + hits * 1.5 + (p.files.length > 50 ? 1 : 0));
  const impact = Math.min(10, 3 + Math.min(4, Math.log10((p.stars || 0) + 1) * 2) + (p.description ? 1.5 : 0) + ((p.topics || []).length ? 1 : 0));
  return { innovation: Math.round(innovation * 10) / 10, impact: Math.round(impact * 10) / 10 };
}
// ---------- Hackathon Judge: problem-statement mode (pure logic) ----------
// [hk-pure-start] Self-contained helpers (also unit-tested in Node by
// extracting this block). No DOM / fetch access in here.
const HK_STOPWORDS = new Set(('the a an and or of to in for with on by is are be will should must shall can ' +
  'system application app project user users feature features build develop create implement using use used ' +
  'that this from into their they them then than also each any all one two per via etc including include includes ' +
  'korte hobe lagbe thakte hobe jeno jate ar ebong ba diye theke jonno hobe ache thakbe korte parbe based online shopping').split(' '));
const HK_SYNONYMS = {
  login: ['login', 'signin', 'sign-in', 'authentication', 'auth'],
  registration: ['registration', 'register', 'signup', 'sign-up'],
  password: ['password', 'forgot', 'reset-password'],
  profile: ['profile', 'account'],
  dashboard: ['dashboard', 'admin-panel'],
  admin: ['admin'],
  payment: ['payment', 'checkout', 'stripe', 'bkash', 'nagad', 'sslcommerz'],
  cart: ['cart', 'basket'],
  order: ['order', 'orders'],
  booking: ['booking', 'reservation', 'appointment', 'schedule'],
  search: ['search'],
  filter: ['filter', 'filtering'],
  notification: ['notification', 'notify', 'alert'],
  chat: ['chat', 'messaging', 'message'],
  email: ['email', 'mail', 'nodemailer', 'smtp'],
  sms: ['sms', 'twilio'],
  map: ['map', 'location', 'geolocation', 'leaflet', 'google-maps'],
  upload: ['upload', 'file-upload', 'multer', 'cloudinary'],
  image: ['image', 'photo', 'picture', 'gallery'],
  video: ['video', 'streaming'],
  voice: ['voice', 'speech', 'audio'],
  report: ['report', 'analytics', 'statistics', 'chart'],
  recommendation: ['recommendation', 'recommend', 'suggestion'],
  rating: ['rating', 'review', 'feedback'],
  comment: ['comment'],
  blog: ['blog', 'post', 'article'],
  attendance: ['attendance'],
  inventory: ['inventory', 'stock'],
  qr: ['qr', 'qrcode', 'barcode'],
  api: ['api', 'rest', 'endpoint', 'routes'],
  database: ['database', 'mongodb', 'mysql', 'postgres', 'sqlite', 'prisma', 'mongoose'],
  realtime: ['realtime', 'real-time', 'websocket', 'socket.io', 'socket'],
  ai: ['ai', 'machine-learning', 'ml-model', 'prediction', 'chatbot', 'llm', 'openai'],
  translation: ['translation', 'translate', 'i18n', 'language'],
  security: ['security', 'secure', 'jwt', 'encryption', 'hash', 'bcrypt'],
  test: ['test', 'testing', 'jest', 'pytest'],
  deploy: ['deploy', 'docker', 'vercel', 'netlify', 'render'],
  responsive: ['responsive', 'mobile', 'tailwind', 'bootstrap'],
};
function hkEscapeRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function hkTermIn(term, corpus) {
  if (!term || !corpus) return false;
  if (term.length <= 4) return new RegExp('(^|[^a-z0-9])' + hkEscapeRe(term) + '([^a-z0-9]|$)').test(corpus);
  return corpus.includes(term);
}
// Keyword groups for a requirement: each group is [canonical, ...synonyms].
// A group counts as matched when ANY of its terms appears in the evidence.
function hkKeywordGroups(text) {
  const lower = ' ' + String(text || '').toLowerCase() + ' ';
  const groups = [];
  const used = new Set();
  for (const [canonical, terms] of Object.entries(HK_SYNONYMS)) {
    if (terms.some(term => hkTermIn(term, lower))) {
      groups.push(terms.slice());
      terms.forEach(term => used.add(term));
    }
  }
  const tokens = lower.replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/)
    .filter(w => w.length >= 3 && !HK_STOPWORDS.has(w) && !used.has(w));
  for (const token of [...new Set(tokens)]) {
    if (groups.length >= 8) break;
    groups.push([token]);
  }
  return groups.slice(0, 8);
}
function hkCleanItem(line) {
  return String(line || '').replace(/^\s*(?:[-*•·]|\d+[.)])\s*/, '').trim().slice(0, 220);
}
// Extract scored items: organizer marking criteria win when provided,
// otherwise requirements are extracted from the problem statement.
function hkExtractItems(statement, criteriaText) {
  const criteriaLines = String(criteriaText || '').split('\n').map(s => s.trim()).filter(Boolean);
  if (criteriaLines.length) {
    const items = criteriaLines.map(line => {
      const m = line.match(/^(.*?)[\s:–—(-]*(\d+(?:\.\d+)?)\s*(?:marks?|points?|%)?\s*\)?\s*$/i);
      const hasMarks = m && m[1].trim().length >= 3 && /\d/.test(line);
      const text = hkCleanItem(hasMarks ? m[1] : line);
      return { text, marks: hasMarks ? Number(m[2]) : null, groups: hkKeywordGroups(text) };
    }).filter(x => x.text.length >= 3);
    if (items.length) return { items: items.slice(0, 20), source: 'criteria' };
  }
  const text = String(statement || '');
  const markRe = /(mark|score|point|criteria|evaluation|judg|weight|%)/i;
  const bulletLines = text.split('\n')
    .filter(l => /^\s*(?:[-*•·]|\d+[.)])\s+/.test(l))
    .map(hkCleanItem)
    .filter(l => l.length >= 15 && !markRe.test(l));
  let reqs = [...new Set(bulletLines)];
  if (reqs.length < 3) {
    const reqRe = /(must|should|required|requirement|feature|implement|build|develop|create|support|allow|user can|system shall|lagbe|korte hobe|thakte hobe)/i;
    const sentences = text.split(/\n|(?<=[.;])\s+/).map(hkCleanItem).filter(s => s.length > 15);
    reqs = [...new Set(sentences.filter(s => reqRe.test(s) && !markRe.test(s)))];
    if (reqs.length < 3) reqs = [...new Set(sentences)].slice(0, 8);
  }
  const items = reqs.slice(0, 15).map(t => ({ text: t, marks: null, groups: hkKeywordGroups(t) }));
  return { items, source: 'heuristic' };
}
// Check every item against repo evidence: file paths (strong), key-file
// contents (strong), README/description/topics (claimed, weaker).
function hkCheckRequirements(project, items, bn) {
  const files = project.files || [];
  const pathCorpus = files.join('\n').toLowerCase();
  const keyText = (project.keyFiles || []).map(f => f.path + '\n' + f.content).join('\n').toLowerCase();
  const textCorpus = ((project.description || '') + ' ' + (project.topics || []).join(' ') + ' ' +
    (project.readme || '')).toLowerCase();
  return items.map(item => {
    const groups = item.groups && item.groups.length ? item.groups : hkKeywordGroups(item.text);
    const matchedTerms = [], evidenceFiles = [];
    let strong = 0, matchedWeight = 0, strongWeight = 0;
    const totalWeight = groups.reduce((sum, g) => sum + (g.length > 1 ? 2 : 1), 0) || 1;
    for (const group of groups) {
      const weight = group.length > 1 ? 2 : 1;
      const pathTerm = group.find(term => hkTermIn(term, pathCorpus));
      const keyTerm = group.find(term => hkTermIn(term, keyText));
      const textTerm = group.find(term => hkTermIn(term, textCorpus));
      const term = pathTerm || keyTerm || textTerm;
      if (!term) continue;
      matchedTerms.push(term);
      matchedWeight += weight;
      if (pathTerm || keyTerm) {
        strong++; strongWeight += weight;
        const file = files.find(f => term.length > 2 && f.toLowerCase().includes(term));
        if (file && evidenceFiles.length < 2 && !evidenceFiles.includes(file)) evidenceFiles.push(file);
      }
    }
    const ratio = groups.length ? matchedWeight / totalWeight : 0;
    const strongRatio = groups.length ? strongWeight / totalWeight : 0;
    let status = 'missing';
    if (ratio >= 0.6 && strongRatio >= 0.34) status = 'covered';
    else if (ratio >= 0.25) status = 'partial';
    const value = status === 'covered' ? 1 : status === 'partial' ? 0.5 : 0;
    let evidence;
    if (!matchedTerms.length) {
      evidence = bn ? 'Repo te ei requirement er kono evidence pawa jay nai (file, README, code — kothao na).'
                    : 'No evidence of this requirement anywhere in the repo (files, README, or code).';
    } else if (evidenceFiles.length) {
      evidence = (bn ? 'Evidence: ' : 'Evidence: ') + evidenceFiles.join(', ') +
        ' · ' + (bn ? 'matched keyword: ' : 'matched keywords: ') + matchedTerms.join(', ');
    } else if (strong > 0) {
      evidence = (bn ? 'Code/config file e matched keyword: ' : 'Matched in code/config files: ') + matchedTerms.join(', ');
    } else if (status === 'missing') {
      evidence = bn ? 'Shudhu halka ullekh ache (' + matchedTerms.join(', ') + ') — requirement cover korar moto evidence na.'
                    : 'Only a weak mention (' + matchedTerms.join(', ') + ') — not enough evidence of coverage.';
    } else {
      evidence = bn ? 'Shudhu README/description e ullekh ache (' + matchedTerms.join(', ') + '), kintu code/file evidence durbol.'
                    : 'Only mentioned in README/description (' + matchedTerms.join(', ') + '); code/file evidence is weak.';
    }
    return { text: item.text, marks: item.marks == null ? null : item.marks,
             status, value, evidence, matchedTerms };
  });
}
const hkRound1 = (n) => Math.round(n * 10) / 10;
// Transparent weighted total: requirement coverage vs 10-test quality.
function hkComputeMarks(verdicts, qualityTotal100, totalMarks, reqWeight) {
  const reqMax = totalMarks * reqWeight / 100;
  const qualityMax = totalMarks - reqMax;
  const weights = verdicts.map(v => (v.marks != null && v.marks > 0 ? v.marks : 1));
  const weightSum = weights.reduce((s, w) => s + w, 0) || 1;
  const scored = verdicts.map((v, i) => {
    const max = reqMax * weights[i] / weightSum;
    return { ...v, max: hkRound1(max), earned: hkRound1(max * v.value), lost: hkRound1(max * (1 - v.value)) };
  });
  const reqEarned = hkRound1(scored.reduce((s, v) => s + v.earned, 0));
  const qualityEarned = hkRound1(qualityMax * Math.max(0, qualityTotal100) / 100);
  return { verdicts: scored, reqMax: hkRound1(reqMax), reqEarned,
           qualityMax: hkRound1(qualityMax), qualityEarned,
           total: hkRound1(reqEarned + qualityEarned), totalMarks, reqWeight };
}
function hkTeamInsights(scored, tests, bn) {
  const deductions = [], mistakes = [], strengths = [], suggestions = [];
  const covered = scored.verdicts.filter(v => v.status === 'covered');
  const partial = scored.verdicts.filter(v => v.status === 'partial');
  const missing = scored.verdicts.filter(v => v.status === 'missing');
  missing.forEach(v => {
    deductions.push((bn ? 'Requirement miss: "' : 'Missing requirement: "') + v.text + '" → −' + v.lost +
      (bn ? ' marks' : ' marks'));
    mistakes.push((bn ? 'Ei requirement ta implement kora hoy nai / evidence nai: ' : 'Not implemented / no evidence: ') + v.text);
    suggestions.push((bn ? 'Implement kore README te document koro: ' : 'Implement and document in the README: ') + v.text);
  });
  partial.forEach(v => {
    deductions.push((bn ? 'Requirement partial: "' : 'Partial requirement: "') + v.text + '" → −' + v.lost +
      (bn ? ' marks' : ' marks'));
    mistakes.push((bn ? 'Partial / durbol evidence: ' : 'Partial / weak evidence: ') + v.text);
    suggestions.push((bn ? 'Complete kore code + README evidence strong koro: ' : 'Complete it and strengthen code + README evidence: ') + v.text);
  });
  (tests || []).filter(x => x.score <= 4).forEach(x => {
    const lost = hkRound1(scored.qualityMax * (10 - x.score) / 100);
    deductions.push((bn ? 'Quality test durbol: ' : 'Weak quality test: ') + x.name + ' (' + x.score + '/10) → −' + lost +
      (bn ? ' marks' : ' marks'));
    mistakes.push(x.name + ': ' + x.note);
    suggestions.push((bn ? 'Improve koro: ' : 'Improve: ') + x.name + ' — ' + x.note);
  });
  if (covered.length) strengths.push((bn ? covered.length + '/' + scored.verdicts.length +
    ' requirement fully cover koreche.' : 'Fully covers ' + covered.length + '/' + scored.verdicts.length + ' requirements.'));
  (tests || []).filter(x => x.score >= 8).forEach(x =>
    strengths.push(x.name + ' strong (' + x.score + '/10).'));
  if (!deductions.length) deductions.push(bn ? 'Boro kono deduction nai — pray sob requirement cover.' :
    'No major deductions — nearly everything is covered.');
  return { deductions, mistakes, strengths, suggestions };
}
// Why the team ahead is ahead of the next team.
function hkGapExplanation(ahead, behind, bn) {
  const diff = hkRound1(ahead.total - behind.total);
  const reqDiff = hkRound1(ahead.reqEarned - behind.reqEarned);
  const qualityDiff = hkRound1(ahead.qualityEarned - behind.qualityEarned);
  const drivers = [];
  (ahead.verdicts || []).forEach((v, i) => {
    const other = (behind.verdicts || [])[i];
    if (other && v.value > other.value) drivers.push(v.text);
  });
  let why;
  if (diff === 0) why = bn ? 'Score soman — requirement coverage ar quality mile tie.'
                            : 'Scores are tied across requirement coverage and quality.';
  else if (Math.abs(reqDiff) >= Math.abs(qualityDiff)) {
    why = bn ? 'Main karon requirement coverage: ' + ahead.team + ' ' + Math.abs(reqDiff) +
      ' marks beshi peyeche requirement e' + (drivers.length ? ' (jemon: ' + drivers.slice(0, 3).join('; ') + ')' : '') + '.'
             : 'Mainly requirement coverage: ' + ahead.team + ' earned ' + Math.abs(reqDiff) +
      ' more requirement marks' + (drivers.length ? ' (e.g. ' + drivers.slice(0, 3).join('; ') + ')' : '') + '.';
  } else {
    why = bn ? 'Main karon project quality (10 test): ' + ahead.team + ' ' + Math.abs(qualityDiff) +
      ' marks beshi peyeche quality te, requirement coverage pray kachakachi.'
             : 'Mainly project quality (10 tests): ' + ahead.team + ' earned ' + Math.abs(qualityDiff) +
      ' more quality marks, with similar requirement coverage.';
  }
  return (bn ? ahead.team + ' agay ache ' + behind.team + ' er cheye ' + diff + ' marks e. '
             : ahead.team + ' is ahead of ' + behind.team + ' by ' + diff + ' marks. ') + why;
}

// Detect garbled/mojibake PDF extraction. Judging on garbage text produces
// garbage marks, so callers must STOP and ask for pasted readable text.
// Legitimate English and Bangla (Bengali script) must pass.
function hkGarbledStats(text) {
  const str = String(text || '');
  const chars = [...str];
  const nonSpace = chars.filter(c => !/\s/.test(c));
  if (!nonSpace.length) return { total: 0, badRatio: 1, mojibake: 0, readableRatio: 0 };
  let bad = 0, readable = 0;
  for (const c of nonSpace) {
    const code = c.codePointAt(0);
    const isControl = code < 32 || (code >= 127 && code <= 159);
    const isReplacement = code === 0xFFFD;
    const isPrivateUse = code >= 0xE000 && code <= 0xF8FF;
    const isLetterOrNumber = /[\p{L}\p{M}\p{N}]/u.test(c);
    const isCommonPunct = ".,;:!?()[]{}'\"-_/&%+@#*=<>\|~`$^•–—‘’“”".includes(c);
    if (isControl || isReplacement || isPrivateUse) bad++;
    else if (isLetterOrNumber || isCommonPunct) readable++;
    else bad++; // stray symbols from broken font encoding
  }
  // Classic UTF-8-as-Latin1 mojibake sequences.
  const mojibake = (str.match(/Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]|â€|Ð[\u0080-\u00BF]|Ñ[\u0080-\u00BF]|æ|ç|ï¿½/g) || []).length;
  return {
    total: nonSpace.length,
    badRatio: bad / nonSpace.length,
    readableRatio: readable / nonSpace.length,
    mojibake,
    mojibakeRatio: mojibake / Math.max(1, nonSpace.length),
  };
}
function hkIsGarbled(text) {
  const str = String(text || '').trim();
  if (str.length < 40) return false; // too short to judge; length checks handle it
  const st = hkGarbledStats(str);
  return st.badRatio > 0.08 || st.readableRatio < 0.82 || st.mojibakeRatio > 0.01;
}
// Batch queue with a concurrency limit: 110+ teams are processed in chunks,
// progress is reported after every team, and one failure never kills the run.
// Returns results in input order: {status:'ok',value} | {status:'error',error}.
async function hkRunBatch(items, worker, opts = {}) {
  const concurrency = Math.max(1, Math.min(opts.concurrency || 3, items.length || 1));
  const results = new Array(items.length);
  let next = 0, done = 0, failed = 0;
  const active = new Set();
  async function runner() {
    while (next < items.length) {
      const i = next++;
      active.add(i);
      if (opts.onProgress) opts.onProgress({ done, failed, total: items.length, active: [...active], started: i });
      try {
        results[i] = { status: 'ok', value: await worker(items[i], i) };
      } catch (e) {
        failed++;
        results[i] = { status: 'error', error: e && e.message ? e.message : String(e) };
      } finally {
        active.delete(i);
        done++;
        if (opts.onProgress) opts.onProgress({ done, failed, total: items.length, active: [...active], finished: i });
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, runner));
  return results;
}
// [hk-pure-end]

// Fetch a few key files as extra requirement evidence (statement mode only,
// bounded so 100-team events stay within GitHub rate limits).
async function hkFetchKeyFiles(p, items) {
  if (!p.owner || !p.repo) return [];
  const terms = [...new Set(items.flatMap(i => (i.groups || []).flat()))].filter(x => x.length > 3);
  const preferred = p.files.filter(f =>
    /(^|\/)(package\.json|requirements\.txt|pyproject\.toml|composer\.json|pom\.xml|go\.mod)$/.test(f));
  const matching = p.files.filter(f => /\.(js|ts|tsx|jsx|py|java|php|go|html|md)$/.test(f) &&
    !/(lock|node_modules)/.test(f) && terms.some(term => f.toLowerCase().includes(term)));
  const candidates = [...new Set([...preferred, ...matching])].slice(0, 6);
  const out = [];
  for (const path of candidates) {
    try {
      const data = await gh('/repos/' + p.owner + '/' + p.repo + '/contents/' +
        path.split('/').map(encodeURIComponent).join('/') + '?ref=' + encodeURIComponent(p.branch || 'main'));
      if (!data.content) continue;
      const binary = atob(data.content.replace(/\n/g, ''));
      const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
      out.push({ path, content: new TextDecoder().decode(bytes).slice(0, 4000) });
    } catch (e) {
      if (e.rateLimited) throw e; // retryable, do not judge on partial evidence silently
      p.evidenceWarnings = p.evidenceWarnings || [];
      p.evidenceWarnings.push('Key file could not be fetched (' + path + '): ' + e.message);
    }
  }
  return out;
}
// AI requirement extraction (only when no organizer criteria were given).
async function hkExtractItemsAI(statement) {
  const reply = await askAI(
    'Extract the concrete, checkable requirements from this hackathon problem statement. ' +
    'Reply ONLY with JSON: {"requirements":[{"text":"short requirement","keywords":["keyword1","keyword2"]}]}. Max 15 requirements.',
    statement.slice(0, 12000), { timeoutMs: 45000, retries: 1 });
  if (!reply) return null;
  try {
    const j = JSON.parse(reply.match(/\{[\s\S]*\}/)[0]);
    const items = (j.requirements || []).map(r => {
      const text = hkCleanItem(r.text || '');
      const keywords = (r.keywords || []).map(k => String(k).toLowerCase().trim()).filter(Boolean);
      return { text, marks: null,
               groups: keywords.length ? keywords.slice(0, 8).map(k => [k]) : hkKeywordGroups(text) };
    }).filter(x => x.text.length >= 5);
    return items.length ? { items: items.slice(0, 15), source: 'ai' } : null;
  } catch (_) { return null; }
}
// One combined AI call per team: innovation/impact + requirement verdicts.
async function hkJudgeTeamAI(p, items, bn) {
  const reply = await askAI(
    'You are a strict hackathon judge. Judge ONLY from the evidence given. Reply ONLY with JSON: ' +
    '{"innovation":0-10,"impact":0-10,"reason":"one sentence",' +
    '"verdicts":[{"i":0,"status":"covered|partial|missing","evidence":"short evidence note"}],' +
    '"mistakes":["..."],"strengths":["..."],"suggestions":["..."]}. ' +
    'Write evidence/mistakes/strengths/suggestions in ' + (bn ? 'Roman Bangla (Banglish)' : 'English') + '.',
    'Project: ' + p.name + '\nDescription: ' + p.description + '\nTopics: ' + (p.topics || []).join(', ') +
    '\nRequirements:\n' + items.map((x, i) => i + '. ' + x.text).join('\n') +
    '\nFiles (' + p.files.length + '): ' + p.files.slice(0, 150).join(', ') +
    '\nREADME excerpt: ' + (p.readme || '').slice(0, 3000) +
    '\nKey files:\n' + (p.keyFiles || []).map(f => '--- ' + f.path + ' ---\n' + f.content.slice(0, 1500)).join('\n').slice(0, 6000), { timeoutMs: 45000, retries: 1 });
  if (!reply) return null;
  try {
    const j = JSON.parse(reply.match(/\{[\s\S]*\}/)[0]);
    if (!Array.isArray(j.verdicts)) return null;
    return j;
  } catch (_) { return null; }
}

// Mode toggle + PDF upload for the problem statement.
function hkSyncMode() {
  const mode = document.querySelector('input[name=hkMode]:checked').value;
  $('hkStatementBox').classList.toggle('hidden', mode !== 'statement');
  const w = Math.max(0, Math.min(100, parseInt($('hkReqWeight').value, 10) || 0));
  $('hkWeightNote').textContent = LANG === 'bn'
    ? '= Requirement coverage ' + w + '% + Quality (10 test) ' + (100 - w) + '%'
    : '= Requirement coverage ' + w + '% + Quality (10 tests) ' + (100 - w) + '%';
}
document.querySelectorAll('input[name=hkMode]').forEach(r => r.addEventListener('change', hkSyncMode));
$('hkReqWeight').addEventListener('input', hkSyncMode);
hkSyncMode();
$('hkPdf').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  handlePdfUpload(file, e.target, { textarea: 'hkStatement', status: $('hkPdfStatus'),
    actionBn: 'judge', actionEn: 'run judging' });
});

function hkStatusBadge(status, bn) {
  if (status === 'covered') return '<span class="req-status verified">✓ ' + (bn ? 'Verified' : 'Verified') + '</span>';
  if (status === 'partial') return '<span class="req-status partial-st">◐ Partial</span>';
  return '<span class="req-status not-found">✗ ' + (bn ? 'Not found' : 'Not found') + '</span>';
}

function hkWarningsHtml(r, bn) {
  const w = (r.project && r.project.evidenceWarnings) || [];
  if (!w.length) return '';
  return '<p class="hint warn">⚠️ ' + (bn ? 'Evidence note: ' : 'Evidence note: ') +
    w.map(esc).join(' ') + '</p>';
}
function hkFailedHtml(results, bn) {
  const failed = results.filter(r => r.error);
  if (!failed.length) return '';
  return `<div class="failed-box"><h3>⚠️ ${bn ? 'Je team gula judge kora gelo na' : 'Teams that could not be judged'} (${failed.length})</h3>
    <ul class="tight">${failed.map(r => '<li><b>' + esc(r.team) + '</b> — ' + esc(r.error) + '</li>').join('')}</ul>
    <p class="hint">${bn
      ? 'Baki team gulor result thik ache — ranking shudhu successfully judged team der moddhe. Problem fix kore (jemon .env e GITHUB_TOKEN diye server restart) shudhu failed gula abar judge koro, duplicate hobe na.'
      : 'Other teams were judged fine — ranking covers successfully judged teams only. Fix the cause (e.g. set GITHUB_TOKEN in .env and restart), then retry only the failed teams — no duplicates.'}</p>
    <button class="btn" id="hkRetryFailed" type="button">↻ ${bn ? 'Failed team gula abar judge koro' : 'Retry failed teams'}</button></div>`;
}
function hkBindRetry() {
  const btn = $('hkRetryFailed');
  if (btn) btn.addEventListener('click', () => hkRetryFailedTeams());
  hkInjectExportBar(); // CSV + Markdown report export for the leaderboard
}
function hkRenderStatementResults(results, meta) {
  const bn = LANG === 'bn';
  const medals = ['🥇', '🥈', '🥉'];
  const valid = results.filter(r => r.scored);
  const sourceLabel = meta.source === 'criteria'
    ? (bn ? 'organizer er marking criteria' : 'organizer marking criteria')
    : meta.source === 'ai' ? (bn ? 'AI-extracted requirement' : 'AI-extracted requirements')
    : (bn ? 'heuristic-extracted requirement (AI key nai)' : 'heuristic-extracted requirements (no AI key)');
  const gaps = [];
  for (let i = 0; i + 1 < valid.length; i++) {
    gaps.push('<li><b>#' + (i + 1) + ' vs #' + (i + 2) + ':</b> ' +
      esc(hkGapExplanation(
        { team: valid[i].team, ...valid[i].scored },
        { team: valid[i + 1].team, ...valid[i + 1].scored }, bn)) + '</li>');
  }
  $('hkResults').innerHTML = `<div class="card">
    <h2>🏆 ${bn ? 'Result — Problem Statement onujayi marking (Top ' + meta.topN + ')' :
      'Results — Marked against the problem statement (Top ' + meta.topN + ')'}</h2>
    <p class="hint">${bn
      ? 'Marking formula: Requirement coverage ' + meta.reqWeight + '% (' + meta.reqMax + '/' + meta.totalMarks +
        ' marks, ' + sourceLabel + ') + Project quality 10 test ' + (100 - meta.reqWeight) + '% (' +
        meta.qualityMax + '/' + meta.totalMarks + ' marks). Covered = full marks, Partial = half, Missing = 0.'
      : 'Marking formula: Requirement coverage ' + meta.reqWeight + '% (' + meta.reqMax + '/' + meta.totalMarks +
        ' marks, ' + sourceLabel + ') + Project quality 10 tests ' + (100 - meta.reqWeight) + '% (' +
        meta.qualityMax + '/' + meta.totalMarks + ' marks). Covered = full marks, Partial = half, Missing = 0.'}</p>
    <details><summary><b>${bn ? 'Requirement / marking criteria list' : 'Requirement / marking criteria list'} (${meta.items.length})</b></summary>
      <ol class="tight">${meta.items.map(x => '<li>' + esc(x.text) +
        (x.marks != null ? ' <span class="tag">' + x.marks + ' marks</span>' : '') + '</li>').join('')}</ol></details>
    <div class="table-scroll"><table class="leaderboard"><thead><tr><th>#</th><th>Team</th><th>Project</th>
      <th>${bn ? 'Requirement marks' : 'Requirement marks'}</th>
      <th>${bn ? 'Quality marks' : 'Quality marks'}</th>
      <th>${bn ? 'Total' : 'Total'} (/${meta.totalMarks})</th><th></th></tr></thead>
    <tbody>${results.map((r, i) => `<tr class="${i < meta.topN && r.scored ? 'winner' : ''}">
      <td>${i < meta.topN && r.scored ? '<span class="medal">' + (medals[i] || '🏅') + '</span>' : i + 1}</td>
      <td><b>${esc(r.team)}</b></td>
      <td>${r.project ? '<a href="' + esc(r.project.url) + '" target="_blank" rel="noopener">' + esc(r.project.name) + '</a>'
                       : '<span class="fail">' + esc(r.error || '') + '</span>'}</td>
      <td>${r.scored ? r.scored.reqEarned + ' / ' + r.scored.reqMax : '—'}</td>
      <td>${r.scored ? r.scored.qualityEarned + ' / ' + r.scored.qualityMax : '—'}</td>
      <td><b>${r.scored ? r.scored.total : '—'}</b></td>
      <td>${i < meta.topN && r.scored ? '<span class="tag">🏆 Winner</span>' : ''}</td></tr>`).join('')}
    </tbody></table></div>
    ${gaps.length ? '<h3>' + (bn ? '📈 Ke keno agay ache?' : '📈 Who is ahead, and why?') +
      '</h3><ul class="tight">' + gaps.join('') + '</ul>' : ''}
    ${valid.map((r, i) => `<details ${i === 0 ? 'open' : ''}>
      <summary><b>#${i + 1} ${esc(r.team)}</b> — ${r.scored.total}/${meta.totalMarks}
        (${bn ? 'requirement' : 'requirements'} ${r.scored.reqEarned}/${r.scored.reqMax} +
         quality ${r.scored.qualityEarned}/${r.scored.qualityMax})</summary>
      ${hkWarningsHtml(r, bn)}
      <div class="progress-wrap"><span>${bn ? 'Requirement coverage' : 'Requirement coverage'}</span>
        <div class="bar"><div style="width:${r.scored.reqMax ? r.scored.reqEarned / r.scored.reqMax * 100 : 0}%"></div></div>
        <strong>${r.scored.reqEarned}/${r.scored.reqMax}</strong></div>
      <div class="progress-wrap"><span>${bn ? 'Project quality (10 test)' : 'Project quality (10 tests)'}</span>
        <div class="bar"><div style="width:${r.total}%"></div></div>
        <strong>${r.total}/100</strong></div>
      <h4>${bn ? '📋 Requirement-by-requirement marking' : '📋 Requirement-by-requirement marking'}</h4>
      <div class="table-scroll"><table><thead><tr><th>#</th><th>Requirement</th><th>Status</th>
        <th>${bn ? 'Marks' : 'Marks'}</th><th>Evidence</th></tr></thead>
      <tbody>${r.scored.verdicts.map((v, vi) => `<tr><td>${vi + 1}</td><td>${esc(v.text)}</td>
        <td>${hkStatusBadge(v.status, bn)}</td><td><b>${v.earned}</b> / ${v.max}${v.lost > 0 ? ' <span class="lost-marks">(−' + v.lost + ')</span>' : ''}</td>
        <td><small>${esc(v.evidence)}</small></td></tr>`).join('')}</tbody></table></div>
      <h4>${bn ? '📉 Keno mark kom pelo (deductions)' : '📉 Why marks were deducted'}</h4>
      <ul class="tight">${r.insights.deductions.map(d => '<li>' + esc(d) + '</li>').join('')}</ul>
      <h4>${bn ? '⚠️ Vul / gap' : '⚠️ Mistakes / gaps'}</h4>
      <ul class="tight">${(r.insights.mistakes.length ? r.insights.mistakes : [bn ? 'Boro kono vul pawa jay nai.' : 'No major mistakes found.'])
        .map(d => '<li>' + esc(d) + '</li>').join('')}</ul>
      <h4>${bn ? '💪 Strengths' : '💪 Strengths'}</h4>
      <ul class="tight">${(r.insights.strengths.length ? r.insights.strengths : ['—'])
        .map(d => '<li>' + esc(d) + '</li>').join('')}</ul>
      <h4>${bn ? '🛠️ Improvement suggestion' : '🛠️ Improvement suggestions'}</h4>
      <ul class="tight">${(r.insights.suggestions.length ? r.insights.suggestions : ['—'])
        .map(d => '<li>' + esc(d) + '</li>').join('')}</ul>
      <details><summary>${bn ? '10 test breakdown' : '10-test breakdown'} (${r.total}/100)</summary>
        <div class="checks">${r.tests.map(x => `<div class="check"><b>${esc(x.name)}: ${x.score}/10</b>
          <small>${esc(x.note)}</small><div class="bar"><div style="width:${x.score * 10}%"></div></div></div>`).join('')}</div>
      </details>
    </details>`).join('')}
    ${hkFailedHtml(results, bn)}
    <p class="hint">${bn
      ? 'Note: requirement check repo evidence (file structure, README, key file) theke kora hoy — ' +
        (AI_CONFIGURED ? 'AI judge evidence pore verdict diyeche.' :
          'AI key nai bole heuristic keyword/evidence matching, tai kichu khetre partial/missing vul hote pare. .env e AI_API_KEY dile AI judge hobe.') +
        ' Final decision organizer er.'
      : 'Note: requirements are checked from repo evidence (file structure, README, key files) — ' +
        (AI_CONFIGURED ? 'the AI judge read the evidence and gave the verdicts.' :
          'without an AI key this is heuristic keyword/evidence matching, so some partial/missing verdicts can be wrong. Set AI_API_KEY in .env for AI judging.') +
        ' The final decision stays with the organizer.'}</p>
  </div>`;
  hkBindRetry();
}

// ---------- Hackathon judging run: batched, guarded, retryable ----------
// One run at a time (duplicate clicks can never create duplicate results),
// 110+ teams go through a concurrency-limited queue with live progress, and
// failed teams can be retried alone without re-judging everyone else.
let HK_JUDGING = false;
let HK_LAST_RUN = null; // { ctx, results } results aligned with ctx.allTeams
const HK_MAX_TEAMS = 500; // sane safety cap, well above 110

function hkSetJudgingUI(running, bn) {
  $('judgeBtn').disabled = running;
  $('addTeam').disabled = running;
  const bulk = $('hkBulkAdd'); if (bulk) bulk.disabled = running;
  document.querySelectorAll('input[name=hkMode]').forEach(r => { r.disabled = running; });
  $('judgeBtn').innerHTML = running
    ? '⏳ ' + (bn ? 'Judge hocche… opekkha koro' : 'Judging… please wait')
    : '⚖️ ' + esc(t('hkJudge'));
  $('hkProgress').classList.toggle('hidden', !running);
}
function hkShowProgress(done, total, failed, activeNames, bn) {
  $('hkProgressBar').style.width = (total ? Math.round(done / total * 100) : 0) + '%';
  $('hkProgressText').textContent = done + '/' + total;
  $('hkProgressLabel').textContent = bn ? 'Judge hocche (batch e)' : 'Judging (in batches)';
  $('hkProgressDetail').textContent =
    (activeNames.length ? (bn ? 'Ekhon cholche: ' : 'Now judging: ') + activeNames.join(', ') + ' · ' : '') +
    (bn ? done + '/' + total + ' team shesh' : done + '/' + total + ' teams done') +
    (failed ? (bn ? ' · ' + failed + 'ta fail (pore retry kora jabe)' : ' · ' + failed + ' failed (retryable)') : '');
}

async function hkJudgeOneTeam(team, ctx) {
  const bn = LANG === 'bn';
  const p = await fetchGithubProject(team.url);
  const tests = evidenceTests(p);
  let { innovation, impact } = heuristicInnovationImpact(p);
  let judgeMode = bn ? 'heuristic (AI key nai)' : 'heuristic (no AI key)';
  let aiVerdicts = null, aiInsights = null;
  if (ctx.mode === 'statement') {
    p.keyFiles = await hkFetchKeyFiles(p, ctx.items);
    if (AI_CONFIGURED) {
      const ai = await hkJudgeTeamAI(p, ctx.items, bn);
      if (ai) {
        innovation = Math.max(0, Math.min(10, Number(ai.innovation) || innovation));
        impact = Math.max(0, Math.min(10, Number(ai.impact) || impact));
        judgeMode = 'AI judge — ' + (ai.reason || '');
        aiVerdicts = ai.verdicts;
        aiInsights = { mistakes: ai.mistakes || [], strengths: ai.strengths || [],
                       suggestions: ai.suggestions || [] };
      } else {
        judgeMode = bn ? 'heuristic (AI judge timeout/fail, tai fallback)' : 'heuristic (AI judge timed out/failed, fallback used)';
      }
    }
  } else if (AI_CONFIGURED) {
    const reply = await askAI('You are a hackathon judge. Reply ONLY with JSON: {"innovation":0-10,"impact":0-10,"reason":"one sentence"}',
      'Project: ' + p.name + '\nDescription: ' + p.description + '\nTopics: ' + p.topics.join(', ') +
      '\nFiles (' + p.files.length + '): ' + p.files.slice(0, 60).join(', ') +
      '\nREADME excerpt: ' + (p.readme || '').slice(0, 2500), { timeoutMs: 30000, retries: 1 });
    try {
      const j = JSON.parse(reply.match(/\{[\s\S]*\}/)[0]);
      innovation = Math.max(0, Math.min(10, Number(j.innovation)));
      impact = Math.max(0, Math.min(10, Number(j.impact)));
      judgeMode = 'AI judge — ' + (j.reason || '');
    } catch (_) {
      judgeMode = bn ? 'heuristic (AI judge timeout/fail, tai fallback)' : 'heuristic (AI judge timed out/failed, fallback used)';
    }
  }
  tests.push({ name:'Innovation', score: innovation, note: judgeMode });
  tests.push({ name:'Impact', score: impact, note: judgeMode });
  const total = Math.round(tests.reduce((sum, x) => sum + x.score, 0));
  const result = { team: team.name || p.name, url: team.url, project: p, tests, total };
  if (ctx.mode === 'statement') {
    let verdicts = hkCheckRequirements(p, ctx.items, bn);
    if (aiVerdicts) {
      verdicts = verdicts.map((v, i) => {
        const ai = aiVerdicts.find(x => Number(x.i) === i);
        if (!ai || !['covered', 'partial', 'missing'].includes(ai.status)) return v;
        return { ...v, status: ai.status,
                 value: ai.status === 'covered' ? 1 : ai.status === 'partial' ? 0.5 : 0,
                 evidence: 'AI judge: ' + (ai.evidence || v.evidence) };
      });
    }
    result.scored = hkComputeMarks(verdicts, total, ctx.totalMarks, ctx.reqWeight);
    result.insights = hkTeamInsights(result.scored, tests, bn);
    if (aiInsights) {
      result.insights.mistakes = [...new Set([...aiInsights.mistakes, ...result.insights.mistakes])].slice(0, 10);
      result.insights.strengths = [...new Set([...aiInsights.strengths, ...result.insights.strengths])].slice(0, 10);
      result.insights.suggestions = [...new Set([...aiInsights.suggestions, ...result.insights.suggestions])].slice(0, 10);
    }
  }
  return result;
}

function hkRenderGeneralResults(results, topN) {
  const bn = LANG === 'bn';
  const medals = ['🥇', '🥈', '🥉'];
  $('hkResults').innerHTML = `<div class="card"><h2>🏆 ${bn ? 'Result — Top ' + topN : 'Results — Top ' + topN}</h2>
    <div class="table-scroll"><table class="leaderboard"><thead><tr><th>#</th><th>Team</th><th>Project</th><th>Score (/100)</th><th></th></tr></thead>
    <tbody>${results.map((r, i) => `<tr class="${i < topN && r.total >= 0 ? 'winner' : ''}">
      <td>${i < topN && r.total >= 0 ? '<span class="medal">' + (medals[i] || '🏅') + '</span>' : i + 1}</td>
      <td><b>${esc(r.team)}</b></td>
      <td>${r.project ? '<a href="' + esc(r.project.url) + '" target="_blank" rel="noopener">' + esc(r.project.name) + '</a>' : '<span class="fail">' + esc(r.error || '') + '</span>'}</td>
      <td><b>${r.total >= 0 ? r.total : '—'}</b></td>
      <td>${i < topN && r.total >= 0 ? '<span class="tag">🏆 Winner</span>' : ''}</td></tr>`).join('')}
    </tbody></table></div>
    ${results.filter(r => r.tests.length).map(r => `<details><summary><b>${esc(r.team)}</b> — 10 test breakdown (${r.total}/100)</summary>
      ${hkWarningsHtml(r, bn)}
      <div class="checks">${r.tests.map(x => `<div class="check"><b>${esc(x.name)}: ${x.score}/10</b><small>${esc(x.note)}</small>
        <div class="bar"><div style="width:${x.score * 10}%"></div></div></div>`).join('')}</div></details>`).join('')}
    ${hkFailedHtml(results, bn)}
    <p class="hint">${bn
      ? '8ta test repo evidence theke deterministic; Innovation + Impact ' + (AI_CONFIGURED ? 'AI judge diyeche.' : 'heuristic — .env e AI_API_KEY dile AI judge hobe.')
      : '8 tests are deterministic from repo evidence; Innovation + Impact are ' + (AI_CONFIGURED ? 'AI-judged.' : 'heuristic — set AI_API_KEY in .env for AI judging.')}</p>
  </div>`;
  hkBindRetry();
}

function hkRenderAllResults() {
  const { ctx, results } = HK_LAST_RUN;
  const sorted = [...results].sort((a, b) => ctx.mode === 'statement'
    ? (b.scored ? b.scored.total : -1) - (a.scored ? a.scored.total : -1)
    : b.total - a.total);
  if (ctx.mode === 'statement') {
    const first = sorted.find(r => r.scored);
    hkRenderStatementResults(sorted, {
      topN: ctx.topN, items: ctx.items, source: ctx.itemSource,
      totalMarks: ctx.totalMarks, reqWeight: ctx.reqWeight,
      reqMax: first ? first.scored.reqMax : hkRound1(ctx.totalMarks * ctx.reqWeight / 100),
      qualityMax: first ? first.scored.qualityMax : hkRound1(ctx.totalMarks * (100 - ctx.reqWeight) / 100),
    });
  } else {
    hkRenderGeneralResults(sorted, ctx.topN);
  }
}

// Judge the given team indices in batches; merge into HK_LAST_RUN.results.
async function hkJudgeIndices(indices) {
  const bn = LANG === 'bn';
  const { ctx, results } = HK_LAST_RUN;
  const batch = indices.map(i => ctx.allTeams[i]);
  hkShowProgress(0, batch.length, 0, [], bn);
  const settled = await hkRunBatch(batch,
    (team) => hkJudgeOneTeam(team, ctx),
    { concurrency: 3,
      onProgress: ({ done, failed, total, active }) =>
        hkShowProgress(done, total, failed,
          active.map(i => batch[i].name || batch[i].url), bn) });
  settled.forEach((outcome, k) => {
    const i = indices[k];
    const team = ctx.allTeams[i];
    results[i] = outcome.status === 'ok'
      ? outcome.value
      : { team: team.name || team.url, url: team.url, error: outcome.error, tests: [], total: -1, scored: null };
  });
  const failedCount = results.filter(r => r && r.error).length;
  const okCount = results.filter(r => r && !r.error).length;
  $('hkStatus').textContent = bn
    ? 'Judge shesh: ' + okCount + '/' + ctx.allTeams.length + ' team successfully judged' +
      (failedCount ? ', ' + failedCount + 'ta fail koreche (niche karon + retry button ache).' : '.')
    : 'Judging finished: ' + okCount + '/' + ctx.allTeams.length + ' teams judged successfully' +
      (failedCount ? ', ' + failedCount + ' failed (reason + retry button below).' : '.');
  hkRenderAllResults();
  saveHackathonHistory();
}

async function hkRetryFailedTeams() {
  if (HK_JUDGING || !HK_LAST_RUN) return;
  const bn = LANG === 'bn';
  const indices = HK_LAST_RUN.results
    .map((r, i) => (r && r.error ? i : -1)).filter(i => i >= 0);
  if (!indices.length) return;
  HK_JUDGING = true;
  hkSetJudgingUI(true, bn);
  try {
    await hkJudgeIndices(indices);
  } catch (e) {
    $('hkStatus').textContent = '⚠️ ' + e.message + (bn
      ? ' — ager result thik ache, abar retry korte paro.'
      : ' — previous results are intact, you can retry again.');
  } finally {
    HK_JUDGING = false;
    hkSetJudgingUI(false, bn);
  }
}

$('judgeBtn').addEventListener('click', async () => {
  const bn = LANG === 'bn';
  const status = $('hkStatus');
  if (HK_JUDGING) { // duplicate submission guard
    status.textContent = bn
      ? '⏳ Judge ekhono cholche — duplicate result erate abar chap deya bondho ache. Progress upore dekho.'
      : '⏳ Judging is already running — duplicate submission is blocked. Watch the progress above.';
    return;
  }
  const teams = [...document.querySelectorAll('.team-row')].map(row => ({
    name: row.querySelector('.team-name').value.trim(),
    url: row.querySelector('.team-url').value.trim(),
  })).filter(x => x.url);
  if (teams.length < 2) { status.textContent = bn ? 'Kom pokkhe 2ta team er repo URL dao.' : 'Add at least 2 team repository URLs.'; return; }
  if (teams.length > HK_MAX_TEAMS) {
    status.textContent = bn
      ? 'Ekbare sorbochcho ' + HK_MAX_TEAMS + ' team judge kora jabe — baki gula porer batch e dao.'
      : 'At most ' + HK_MAX_TEAMS + ' teams per run — judge the rest in a second run.';
    return;
  }
  const topN = Math.max(1, parseInt($('topN').value, 10) || 1);
  const mode = document.querySelector('input[name=hkMode]:checked').value;
  const statement = $('hkStatement').value.trim();
  const criteriaText = $('hkCriteria').value.trim();
  const totalMarks = Math.max(1, parseInt($('hkTotalMarks').value, 10) || 100);
  const reqWeight = Math.max(0, Math.min(100, parseInt($('hkReqWeight').value, 10) || 0));
  if (mode === 'statement') {
    if (statement.length < 40 && !criteriaText) {
      status.textContent = bn
        ? 'Problem statement mode e age statement paste/PDF upload koro, ba marking criteria dao. Na hole "Problem statement chara (general)" mode select koro.'
        : 'In problem-statement mode, paste/upload the statement or give marking criteria first — or switch to the general mode.';
      return;
    }
    if (statement && hkIsGarbled(statement)) {
      status.textContent = bn
        ? '⚠️ Problem statement er text garbled/noshto (PDF font encoding problem mone hocche) — ei text diye judge korle vul marking hobe, tai theme gelam. Readable statement paste kore abar try koro.'
        : '⚠️ The problem statement text is garbled/corrupted (likely a PDF font-encoding problem) — judging on it would give wrong marks, so I stopped. Paste a readable statement and try again.';
      return;
    }
  }
  HK_JUDGING = true;
  hkSetJudgingUI(true, bn);
  try {
    let items = [], itemSource = null;
    if (mode === 'statement') {
      busy(status, bn ? 'Problem statement theke requirement ber kora hocche…' : 'Extracting requirements from the problem statement…');
      const extracted = hkExtractItems(statement, criteriaText);
      items = extracted.items; itemSource = extracted.source;
      if (itemSource === 'heuristic' && AI_CONFIGURED) {
        const aiItems = await hkExtractItemsAI(statement);
        if (aiItems) { items = aiItems.items; itemSource = 'ai'; }
      }
      if (!items.length) {
        status.textContent = bn ? 'Statement theke requirement ber kora gelo na. Aro details shoho statement dao ba marking criteria likhe dao.'
                                : 'No requirements could be extracted. Give a more detailed statement or write marking criteria.';
        return;
      }
    }
    HK_LAST_RUN = {
      ctx: { mode, items, itemSource, totalMarks, reqWeight, topN, allTeams: teams, runId: 'hk-' + Date.now() },
      results: new Array(teams.length).fill(null),
    };
    $('hkResults').innerHTML = '';
    await hkJudgeIndices(teams.map((_, i) => i));
  } catch (e) {
    // Whole-run failure (not per-team): say exactly what happened, keep any
    // previous results on screen, and allow a safe retry.
    status.textContent = '⚠️ ' + (bn ? 'Judge run ta shesh kora gelo na: ' : 'The judging run could not finish: ') +
      e.message + (bn ? ' Kichu noshto hoy nai — abar Judge chap diye safe vabe retry korte paro.'
                      : ' Nothing was corrupted — press Judge again to retry safely.');
  } finally {
    HK_JUDGING = false;
    hkSetJudgingUI(false, bn);
  }
});

// ---------- 3. Repo Analysis ----------
document.querySelectorAll('input[name=raMode]').forEach(r => r.addEventListener('change', () => {
  $('raSingleBox').classList.toggle('hidden', r.value !== 'single' || !r.checked);
  if (r.checked) {
    $('raSingleBox').classList.toggle('hidden', r.value !== 'single');
    $('raFullstackBox').classList.toggle('hidden', r.value !== 'fullstack');
    $('raCompareBox').classList.toggle('hidden', r.value !== 'compare');
    $('raZipBox').classList.toggle('hidden', r.value !== 'zip');
  }
}));

// Minimal ZIP reader: central directory + deflate via DecompressionStream.
async function readZipProject(file) {
  const buf = new Uint8Array(await file.arrayBuffer());
  const view = new DataView(buf.buffer);
  let eocd = -1;
  for (let i = buf.length - 22; i >= 0; i--) if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error('Not a valid ZIP file.');
  const count = view.getUint16(eocd + 10, true);
  let off = view.getUint32(eocd + 16, true);
  const entries = [];
  for (let n = 0; n < count; n++) {
    const method = view.getUint16(off + 10, true);
    const compSize = view.getUint32(off + 20, true);
    const nameLen = view.getUint16(off + 28, true);
    const extraLen = view.getUint16(off + 30, true);
    const commentLen = view.getUint16(off + 32, true);
    const localOff = view.getUint32(off + 42, true);
    const name = new TextDecoder().decode(buf.slice(off + 46, off + 46 + nameLen));
    entries.push({ name, method, compSize, localOff });
    off += 46 + nameLen + extraLen + commentLen;
  }
  const files = entries.filter(e => !e.name.endsWith('/')).map(e => e.name);
  // Strip a single common root folder (typical GitHub ZIP)
  const roots = new Set(files.map(f => f.split('/')[0]));
  const strip = roots.size === 1 && files.every(f => f.includes('/')) ? [...roots][0] + '/' : '';
  let readme = '';
  const readmeEntry = entries.find(e => /(^|\/)readme\.md$/i.test(e.name));
  if (readmeEntry) {
    try {
      const lo = readmeEntry.localOff;
      const lnLen = view.getUint16(lo + 26, true), leLen = view.getUint16(lo + 28, true);
      const start = lo + 30 + lnLen + leLen;
      const comp = buf.slice(start, start + readmeEntry.compSize);
      let bytes = comp;
      if (readmeEntry.method === 8) {
        const stream = new Blob([comp]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        bytes = new Uint8Array(await new Response(stream).arrayBuffer());
      }
      readme = new TextDecoder().decode(bytes).slice(0, 20000);
    } catch (_) { /* readme optional */ }
  }
  return {
    name: file.name.replace(/\.zip$/i, ''), description: '', url: '', stars: 0, forks: 0,
    topics: [], files: files.map(f => f.slice(strip.length)), languages: {}, readme, source: 'zip'
  };
}

function projectCard(p, label) {
  const stack = detectStack(p);
  const checks = productionChecks(p);
  const score = readinessScore(checks);
  const ex = heuristicExplanation(p, stack, LANG);
  const langs = topLanguages(p);
  const bn = LANG === 'bn';
  const raIdx = raRegister(p);
  return `<div class="card">
    <div class="card-head"><h2>${label ? esc(label) + ' — ' : ''}${esc(p.name)}</h2>
      <div class="score-ring" style="--p:${score}"><span>${score}</span></div></div>
    <p class="hint">${bn ? 'Production Readiness Score' : 'Production Readiness Score'} · ${p.files.length} files
      ${p.source === 'github' ? '· ⭐ ' + p.stars + ' · 🍴 ' + p.forks : '· ZIP upload'}</p>
    <div class="tags">${stack.map(s => '<span class="tag">' + esc(s) + '</span>').join('')}
      ${langs.map(l => '<span class="tag">' + esc(l.name) + ' ' + l.pct + '%</span>').join('')}</div>
    <h3>${bn ? '🎯 Purpose' : '🎯 Purpose'}</h3><p>${esc(ex.purpose)}</p>
    <h3>${bn ? '🛠️ Kivabe banano hoise' : '🛠️ How it was built'}</h3><p>${esc(ex.howBuilt)}</p>
    <h3>${bn ? '🏗️ Architecture' : '🏗️ Architecture'}</h3><p>${esc(ex.architecture)}</p>
    <h3>${bn ? '🔗 Connection / data flow' : '🔗 Connections / data flow'}</h3><p>${esc(ex.connections)}</p>
    <div class="lang-bars">${langs.map(l => `<div class="lang-bar-row"><span class="lb-name">${esc(l.name)}</span><div class="bar"><div style="width:${l.pct}%"></div></div><strong>${l.pct}%</strong></div>`).join('')}</div>
    <div class="ai-slot" data-project="${esc(p.name)}"></div>
    <h3>${bn ? '🗺️ Architecture diagram (detected evidence theke)' : '🗺️ Architecture diagram (from detected evidence)'}</h3>
    ${archDiagramHtml(p)}
    <h3>${bn ? '🛡️ Security findings' : '🛡️ Security findings'}</h3>
    <div class="security-slot" data-ra-idx="${raIdx}">${securityHtml(p)}</div>
    ${askRepoHtml(raIdx)}
    <h3>${bn ? '✅ Production checks (10)' : '✅ Production checks (10)'}</h3>
    <div class="checks">${checks.map(c => `<div class="check"><b class="${c.pass ? 'pass' : 'fail'}">${c.pass ? '✓' : '✗'} ${esc(c.label)}</b><small>${esc(c.detail)}</small></div>`).join('')}</div>
    <h3>${bn ? '▶️ Local e run korar way' : '▶️ How to run locally'}</h3>
    <pre class="code">${esc(runGuide(p, stack).join('\n'))}</pre>
    <details><summary>${bn ? 'File structure (' + p.files.length + ' files)' : 'File structure (' + p.files.length + ' files)'}</summary>
      <pre class="code">${esc(p.files.slice(0, 300).join('\n'))}${p.files.length > 300 ? '\n… +' + (p.files.length - 300) + ' more' : ''}</pre></details>
  </div>`;
}

$('raBtn').addEventListener('click', async () => {
  const mode = document.querySelector('input[name=raMode]:checked').value;
  const status = $('raStatus');
  $('raBtn').disabled = true;
  try {
    let projects = [];
    if (mode === 'single') {
      busy(status, LANG === 'bn' ? 'Repo fetch hocche…' : 'Fetching repository…');
      projects = [{ p: await fetchGithubProject($('raUrl').value), label: '' }];
    } else if (mode === 'fullstack') {
      busy(status, LANG === 'bn' ? 'Frontend + backend fetch hocche…' : 'Fetching frontend + backend…');
      const front = await fetchGithubProject($('raFrontUrl').value);
      const back = await fetchGithubProject($('raBackUrl').value);
      projects = [{ p: front, label: 'Frontend' }, { p: back, label: 'Backend' }];
      const combined = {
        name: front.name + ' + ' + back.name, description: [front.description, back.description].filter(Boolean).join(' · '),
        url: '', stars: front.stars + back.stars, forks: front.forks + back.forks, topics: [],
        files: [...front.files.map(f => 'frontend/' + f), ...back.files.map(f => 'backend/' + f)],
        languages: {}, readme: (front.readme || '') + '\n' + (back.readme || ''), source: 'fullstack'
      };
      projects.push({ p: combined, label: LANG === 'bn' ? 'Combined fullstack' : 'Combined fullstack' });
    } else if (mode === 'compare') {
      busy(status, LANG === 'bn' ? 'Dui repo fetch hocche…' : 'Fetching both repositories…');
      const a = await fetchGithubProject($('raCompareA').value);
      const b = await fetchGithubProject($('raCompareB').value);
      projects = [{ p: a, label: 'Repo A' }, { p: b, label: 'Repo B' }];
    } else {
      const file = $('raZipFile').files[0];
      if (!file) throw new Error(LANG === 'bn' ? 'Age ZIP file select koro.' : 'Select a ZIP file first.');
      busy(status, LANG === 'bn' ? 'ZIP pora hocche…' : 'Reading ZIP…');
      projects = [{ p: await readZipProject(file), label: '' }];
    }
    $('raResults').innerHTML =
      (mode === 'compare' ? compareSummaryHtml(projects[0].p, projects[1].p) : '') +
      (mode === 'compare' || mode === 'fullstack'
        ? '<div class="compare-grid">' + projects.map(x => projectCard(x.p, x.label)).join('') + '</div>'
        : projects.map(x => projectCard(x.p, x.label)).join(''));
    raAfterRender(projects, mode);
    status.textContent = AI_CONFIGURED ? '' :
      (LANG === 'bn' ? 'Heuristic analysis (AI key nai). .env e AI_API_KEY dile deep AI explanation ashbe.'
                     : 'Heuristic analysis (no AI key). Set AI_API_KEY in .env for a deep AI explanation.');
    if (AI_CONFIGURED) {
      const slots = document.querySelectorAll('.ai-slot');
      for (let i = 0; i < projects.length; i++) {
        const p = projects[i].p;
        slots[i].innerHTML = '<p class="hint"><span class="spinner"></span>AI deep analysis ' + (i + 1) + '/' + projects.length + '…</p>';
        const reply = await askAI(
          'You explain software repositories clearly. Answer in ' + (LANG === 'bn' ? 'Roman Bangla (Banglish)' : 'English') +
          ' with sections: Purpose, How it was built, Architecture, How parts connect (data flow), Strengths, Risks/next steps. Be specific and grounded in the evidence.',
          'Project: ' + p.name + '\nDescription: ' + p.description + '\nStack guess: ' + detectStack(p).join(', ') +
          '\nFiles (' + p.files.length + '): ' + p.files.slice(0, 200).join(', ') +
          '\nREADME excerpt: ' + (p.readme || '').slice(0, 4000), { timeoutMs: 60000, retries: 1, onRetry: () => { slots[i].innerHTML = '<p class="hint"><span class="spinner"></span>' + (LANG === 'bn' ? 'AI analysis timeout/fail — retry hocche…' : 'AI analysis timed out/failed — retrying…') + '</p>'; } });
        slots[i].innerHTML = reply
          ? '<h3>🤖 AI deep analysis</h3><div style="white-space:pre-wrap">' + esc(reply) + '</div>'
          : '<p class="hint">' + (LANG === 'bn' ? '⚠️ AI deep analysis ashe nai (timeout/provider error) — uporer heuristic analysis thik ache. Abar analyze chaple retry hobe.' : '⚠️ AI deep analysis did not arrive (timeout/provider error) — the heuristic analysis above is intact. Run analyze again to retry.') + '</p>';
      }
    }
  } catch (e) {
    status.textContent = '⚠️ ' + e.message;
    toast(e.message, 'error');
  }
  $('raBtn').disabled = false;
});

// ---------- 4. AI Engineer Academy ----------
const PROGRESS_KEY = 'swe-academy-progress';
const getProgress = () => { try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}'); } catch (_) { return {}; } };
let openPath = null;
function pathStats(path) {
  const progress = getProgress();
  let total = 0, done = 0;
  path.roadmap.forEach((phase, pi) => phase.steps.forEach((_, si) => {
    total++; if (progress[path.id + ':' + pi + ':' + si]) done++;
  }));
  return { total, done, pct: total ? Math.round(done / total * 100) : 0 };
}
function renderAcademy() {
  const grid = $('academyGrid');
  if (!grid || !window.ACADEMY) return;
  grid.innerHTML = window.ACADEMY.map(path => {
    const s = pathStats(path);
    return `<button class="path-card" data-path="${path.id}">
      <div class="icon">${path.icon}</div><h3>${esc(L(path.title))}</h3>
      <p>${esc(L(path.what))}</p>
      <div class="progress-wrap"><div class="bar"><div style="width:${s.pct}%"></div></div><strong>${s.done}/${s.total}</strong></div>
    </button>`;
  }).join('');
  grid.querySelectorAll('.path-card').forEach(card =>
    card.addEventListener('click', () => { openPath = card.dataset.path; renderAcademyDetail(); }));
  const all = window.ACADEMY.map(pathStats);
  const total = all.reduce((s, x) => s + x.total, 0), done = all.reduce((s, x) => s + x.done, 0);
  $('acOverallBar').style.width = (total ? done / total * 100 : 0) + '%';
  $('acOverallText').textContent = done + '/' + total + ' (' + (total ? Math.round(done / total * 100) : 0) + '%)';
  renderAcademyAnalytics();
  if (openPath) renderAcademyDetail();
}
function renderAcademyDetail() {
  const path = window.ACADEMY.find(p => p.id === openPath);
  if (!path) return;
  const bn = LANG === 'bn';
  const progress = getProgress();
  $('academyDetail').innerHTML = `<div class="card">
    <h2>${path.icon} ${esc(L(path.title))}</h2>
    <h3>${bn ? 'Ki jinish?' : 'What is it?'}</h3><p>${esc(L(path.what))}</p>
    <h3>${bn ? 'Kothay kaje lage?' : 'Where is it used?'}</h3><p>${esc(L(path.where))}</p>
    <h3>${bn ? 'Future ki?' : 'Future outlook'}</h3><p>${esc(L(path.future))}</p>
    <h3>Skills</h3><div class="tags">${path.skills.map(s => '<span class="tag">' + esc(s) + '</span>').join('')}</div>
    <h3>${bn ? 'A-Z Roadmap (progress check koro)' : 'A-Z Roadmap (check your progress)'}</h3>
    ${path.roadmap.map((phase, pi) => `<h4>${esc(L(phase.phase))}</h4>` +
      phase.steps.map((step, si) => {
        const key = path.id + ':' + pi + ':' + si;
        return `<label class="step ${progress[key] ? 'done' : ''}">
          <input type="checkbox" data-key="${key}" ${progress[key] ? 'checked' : ''}><span>${esc(L(step))}</span></label>`;
      }).join('')).join('')}
    <h3>${bn ? 'Project idea (baniye shikho)' : 'Project ideas (learn by building)'}</h3>
    <ul class="tight">${path.projects.map(p => '<li>' + esc(L(p)) + '</li>').join('')}</ul>
    <h3>${bn ? 'Software e kivabe integrate korba' : 'How to integrate it into software'}</h3>
    <p>${esc(L(path.integration))}</p>
    ${quizHtml(path)}
  </div>`;
  $('academyDetail').querySelectorAll('input[type=checkbox]').forEach(cb =>
    cb.addEventListener('change', () => {
      const progress2 = getProgress();
      progress2[cb.dataset.key] = cb.checked;
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress2));
      renderAcademy();
    }));
  bindQuiz(path);
  $('academyDetail').scrollIntoView({ behavior: motionReduced() ? 'auto' : 'smooth', block: 'start' });
}

// ---------- Problem Statement Builder ----------
// ---------- PDF reading (real engine: PDF.js, vendored) ----------
// The old hand-written FlateDecode + Tj/TJ extractor could not read PDFs
// with subset/embedded fonts, ToUnicode CMaps or CID fonts (exactly what
// Word / Google Docs / LaTeX produce, Bangla statements included) and
// returned mojibake. PDF.js 3.11.174 (Mozilla, Apache-2.0) is vendored in
// public/vendor/ and lazy-loaded only when a PDF is uploaded, so the app
// still runs with `node server.js`, no build step, and PDF reading works
// offline. Scanned/image-only PDFs fall back to lazy-loaded OCR
// (Tesseract.js via CDN, internet required) or pasted text.
const PDF_MAX_BYTES = 30 * 1024 * 1024; // 30 MB
const PDF_MAX_PAGES = 200;
const OCR_MAX_PAGES = 10;
let _pdfJsPromise = null;
function loadPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (_pdfJsPromise) return _pdfJsPromise;
  _pdfJsPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'vendor/pdf.min.js';
    s.onload = () => {
      if (!window.pdfjsLib) { _pdfJsPromise = null; return reject(new Error('PDF engine loaded but unavailable.')); }
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdf.worker.min.js';
      resolve(window.pdfjsLib);
    };
    s.onerror = () => { _pdfJsPromise = null; reject(new Error('Could not load the PDF engine (vendor/pdf.min.js).')); };
    document.head.appendChild(s);
  });
  return _pdfJsPromise;
}
function pdfError(code, message) { const e = new Error(message); e.code = code; return e; }
// Join one page's text items into lines, preserving line breaks (hasEOL)
// and word spacing (x-position gaps), so requirements stay readable.
function pdfPageText(items) {
  const lines = [];
  let line = '', lastEndX = null, lastY = null;
  for (const it of items) {
    if (!it || typeof it.str !== 'string') continue; // marked-content items
    const x = it.transform ? it.transform[4] : null;
    const y = it.transform ? it.transform[5] : null;
    if (lastY !== null && y !== null && Math.abs(y - lastY) > 2 && line.trim()) {
      lines.push(line.replace(/\s+$/g, '')); line = ''; lastEndX = null;
    }
    if (line && !/\s$/.test(line) && it.str && !/^\s/.test(it.str) &&
        !/^[,.;:!?%)\]]/.test(it.str)) {
      // Add a space only when there is a visible gap (or positions unknown
      // and the join would fuse two words).
      if (lastEndX === null || x === null || x - lastEndX > 1) line += ' ';
    }
    line += it.str;
    if (x !== null) lastEndX = x + (it.width || 0);
    if (y !== null) lastY = y;
    if (it.hasEOL) { lines.push(line.replace(/\s+$/g, '')); line = ''; lastEndX = null; lastY = null; }
  }
  if (line.trim()) lines.push(line.replace(/\s+$/g, ''));
  return lines.join('\n');
}
async function openPdf(file) {
  if (file.size > PDF_MAX_BYTES) {
    throw pdfError('too-large', 'PDF is ' + (file.size / 1048576).toFixed(1) +
      ' MB — the limit is ' + (PDF_MAX_BYTES / 1048576) + ' MB. Split/compress it or paste the text.');
  }
  const pdfjsLib = await loadPdfJs();
  const data = new Uint8Array(await file.arrayBuffer());
  const task = pdfjsLib.getDocument({ data, verbosity: 0 });
  let passwordCancelled = false;
  let passwordAttempts = 0;
  task.onPassword = (updatePassword, reason) => {
    // NOTE: updatePassword('') re-triggers onPassword forever, so on
    // cancel / too many wrong tries we destroy the loading task instead.
    if (++passwordAttempts > 3) { task.destroy(); return; }
    const bn = LANG === 'bn';
    const pw = window.prompt(bn
      ? 'Ei PDF ta password-protected. Password dao (na dile cancel koro):'
      : 'This PDF is password-protected. Enter the password (or cancel):');
    if (pw) updatePassword(pw);
    else { passwordCancelled = true; task.destroy(); }
  };
  try {
    return await task.promise;
  } catch (e) {
    if (passwordCancelled || passwordAttempts > 3 || (e && e.name === 'PasswordException')) {
      throw pdfError('password', passwordCancelled
        ? 'Password-protected PDF — no password was given, so it could not be opened.'
        : 'Wrong PDF password — the PDF could not be opened.');
    }
    if (e && (e.name === 'InvalidPDFException' || e.name === 'MissingPDFException')) {
      throw pdfError('corrupt', 'This file is not a readable PDF (corrupted or not a PDF at all).');
    }
    throw pdfError('open', 'Could not open this PDF: ' + (e && e.message ? e.message : e));
  }
}
// Returns {text, pageCount, pagesRead, truncated, emptyPages}.
async function extractPdfText(file, onProgress) {
  const doc = await openPdf(file);
  try {
    const pageCount = doc.numPages;
    const pagesRead = Math.min(pageCount, PDF_MAX_PAGES);
    const pageTexts = [];
    let emptyPages = 0;
    for (let i = 1; i <= pagesRead; i++) {
      if (onProgress) onProgress(i, pagesRead, pageCount);
      const page = await doc.getPage(i);
      const tc = await page.getTextContent();
      const t = pdfPageText(tc.items).trim();
      if (!t) emptyPages++;
      pageTexts.push(t);
      page.cleanup();
    }
    const text = pageTexts.join('\n\n').replace(/\n{3,}/g, '\n\n').trim();
    return { text, pageCount, pagesRead, truncated: pageCount > pagesRead, emptyPages };
  } finally {
    doc.destroy();
  }
}
// OCR fallback for scanned/image-only PDFs. Tesseract.js is lazy-loaded
// from a pinned CDN only when the user asks for OCR (internet required);
// vendoring its WASM core + language data would bloat the repo by tens of
// MB of binary files. Renders each page with PDF.js, OCRs Bangla+English.
let _tesseractPromise = null;
function loadTesseract() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  if (_tesseractPromise) return _tesseractPromise;
  const cdns = [
    'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.0/dist/tesseract.min.js',
    'https://unpkg.com/tesseract.js@5.1.0/dist/tesseract.min.js',
  ];
  _tesseractPromise = new Promise((resolve, reject) => {
    const tryLoad = (i) => {
      if (i >= cdns.length) {
        _tesseractPromise = null;
        return reject(new Error('Could not load the OCR engine — internet connection required for OCR.'));
      }
      const s = document.createElement('script');
      s.src = cdns[i];
      s.onload = () => window.Tesseract ? resolve(window.Tesseract) : tryLoad(i + 1);
      s.onerror = () => tryLoad(i + 1);
      document.head.appendChild(s);
    };
    tryLoad(0);
  });
  return _tesseractPromise;
}
async function ocrPdfText(file, onProgress) {
  const [doc, Tesseract] = await Promise.all([openPdf(file), loadTesseract()]);
  try {
    const pagesRead = Math.min(doc.numPages, OCR_MAX_PAGES);
    const worker = await Tesseract.createWorker('eng+ben', 1, {
      // Language data host verified working for eng+ben; the default
      // jsdelivr data path timed out in testing.
      langPath: 'https://tessdata.projectnaptha.com/4.0.0',
      errorHandler: () => {},
    });
    try {
      const pageTexts = [];
      for (let i = 1; i <= pagesRead; i++) {
        if (onProgress) onProgress(i, pagesRead, doc.numPages);
        const page = await doc.getPage(i);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement('canvas');
        canvas.width = viewport.width; canvas.height = viewport.height;
        await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
        const { data } = await worker.recognize(canvas);
        pageTexts.push((data.text || '').trim());
        page.cleanup();
      }
      return { text: pageTexts.join('\n\n').replace(/\n{3,}/g, '\n\n').trim(),
               pageCount: doc.numPages, pagesRead, truncated: doc.numPages > pagesRead };
    } finally {
      await worker.terminate();
    }
  } finally {
    doc.destroy();
  }
}
// Shared upload handler for both PDF inputs (Hackathon Judge + Problem
// Statement Builder): extract with PDF.js, show clean text in the textarea
// for verification, keep the garbled guard as a last resort, and offer OCR
// when there is no usable text layer.
async function handlePdfUpload(file, inputEl, opts) {
  const bn = LANG === 'bn';
  const status = opts.status;
  const fill = (result, viaOcr) => {
    $(opts.textarea).value = result.text;
    let msg = bn
      ? '✅ PDF theke problem statement pora hoyeche (' + result.pagesRead + ' page, ' + result.text.length + ' chars' + (viaOcr ? ', OCR diye' : '') + '). Niche text ta check kore nao, tarpor ' + opts.actionBn + ' chap dao.'
      : '✅ Problem statement read from PDF (' + result.pagesRead + ' page(s), ' + result.text.length + ' chars' + (viaOcr ? ', via OCR' : '') + '). Review the text below, then ' + opts.actionEn + '.';
    if (result.truncated) msg += bn
      ? ' ⚠️ PDF ta boro bole prothom ' + result.pagesRead + '/' + result.pageCount + ' page pora hoyeche.'
      : ' ⚠️ Large PDF: only the first ' + result.pagesRead + '/' + result.pageCount + ' pages were read.';
    if (viaOcr) msg += bn ? ' OCR e vul thakte pare — requirement/marks gula miliye nao.' : ' OCR can make mistakes — verify requirements/marks.';
    status.textContent = msg;
  };
  const offerOcr = (reasonBn, reasonEn) => {
    status.innerHTML = '';
    const span = document.createElement('span');
    span.textContent = '⚠️ ' + (bn ? reasonBn : reasonEn) + ' ';
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'btn';
    btn.textContent = bn ? '🔎 OCR diye PDF ta poro (internet lagbe)' : '🔎 Read it with OCR (needs internet)';
    btn.addEventListener('click', async () => {
      btn.disabled = true;
      busy(status, bn ? 'OCR engine load hocche…' : 'Loading OCR engine…');
      try {
        const result = await ocrPdfText(file, (i, n) =>
          busy(status, bn ? 'OCR cholche — page ' + i + '/' + n + '…' : 'OCR running — page ' + i + '/' + n + '…'));
        if (result.text.length >= 20 && !hkIsGarbled(result.text)) fill(result, true);
        else status.textContent = bn
          ? '⚠️ OCR diyeo readable text pawa gelo na. Problem statement ta paste kore dao.'
          : '⚠️ OCR could not read this PDF either. Please paste the problem statement.';
      } catch (err) {
        status.textContent = '⚠️ ' + err.message + (bn ? ' Problem statement ta paste kore dao.' : ' Please paste the problem statement.');
      }
    });
    status.append(span, btn);
  };
  busy(status, bn ? 'PDF pora hocche…' : 'Reading PDF…');
  try {
    const result = await extractPdfText(file, (i, n) =>
      busy(status, bn ? 'PDF pora hocche — page ' + i + '/' + n + '…' : 'Reading PDF — page ' + i + '/' + n + '…'));
    if (result.text.length >= 20 && hkIsGarbled(result.text)) {
      // Last-resort guard: never judge/build on garbage.
      offerOcr(
        'PDF theke ber kora text ekhono garbled/noshto mone hocche, tai ei text diye kaj korle vul result ashbe. OCR diye pore dekhte paro, ba readable text paste kore dao.',
        'The extracted text still looks garbled/corrupted, so using it would give wrong results. Try OCR, or paste readable text.');
    } else if (result.text.length >= 20) {
      fill(result, false);
    } else {
      offerOcr(
        'Ei PDF te kono text layer nai (scanned/image-only mone hocche), tai sorasori pora gelo na. OCR diye pora jete pare, ba problem statement ta paste kore dao.',
        'This PDF has no text layer (looks scanned/image-only), so it cannot be read directly. Try OCR, or paste the problem statement.');
    }
  } catch (err) {
    inputEl.value = '';
    const hints = {
      password: bn ? 'Password chara ei PDF khola jabe na. Password diye abar upload koro, ba text paste kore dao.'
                   : 'This PDF cannot be opened without its password. Upload again with the password, or paste the text.',
      corrupt: bn ? 'File ta readable PDF na (noshto hote pare). Thik PDF upload koro, ba text paste kore dao.'
                  : 'This is not a readable PDF (it may be corrupted). Upload a valid PDF, or paste the text.',
      'too-large': bn ? 'PDF ta onek boro. Chhoto kore upload koro, ba text paste kore dao.'
                      : 'This PDF is too large. Upload a smaller one, or paste the text.',
    };
    status.textContent = '⚠️ ' + err.message + ' ' + (hints[err.code] || (bn ? 'Text paste kore dao.' : 'Please paste the text.'));
  }
}
$('pbPdf').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  handlePdfUpload(file, e.target, { textarea: 'pbText', status: $('pbStatus'),
    actionBn: 'build', actionEn: 'build the starter' });
});

function parseStatement(text) {
  const lines = text.split(/\n|(?<=[.;])\s+/).map(s => s.trim()).filter(s => s.length > 12);
  const reqRe = /(must|should|required|requirement|feature|implement|build|develop|create|support|allow|user can|system shall|lagbe|korte hobe|thakte hobe)/i;
  const markRe = /(mark|score|point|%|criteria|evaluation|judg|weight)/i;
  const requirements = [...new Set(lines.filter(l => reqRe.test(l) && !markRe.test(l)))].slice(0, 20);
  const marking = [...new Set(lines.filter(l => markRe.test(l)))].slice(0, 12);
  return {
    requirements: requirements.length ? requirements : lines.slice(0, 8),
    marking: marking.length ? marking : [
      'Functionality — does it work end-to-end?',
      'Code quality & architecture',
      'UI/UX and usability',
      'Documentation & presentation',
      'Innovation / extra features'
    ]
  };
}
// ---------- Problem Builder: chunked, resumable AI generation ----------
// Previously ONE long AI call produced the whole plan and code generation
// had no chunking at all — a single timeout ("could not confirm the
// result") lost everything. Now: the plan is 2 small calls, code is
// generated FILE BY FILE (index.html -> styles.css -> app.js -> README.md)
// with per-file timeout + retry/backoff, live progress (file x/y), and
// every completed file is preserved (in memory + localStorage) so a
// failure or reload resumes only the missing/failed files — completed
// files are never regenerated. The heuristic scaffold is built instantly
// first, so the ZIP is downloadable even before/without AI, and a failed
// AI file falls back to its heuristic version (labeled, never silent).
// [pb-pure-start]
function pbHash(text) {
  let h = 5381;
  const s = String(text || '');
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return 'pb' + h.toString(36) + '-' + s.length;
}
function pbStripFences(text) {
  let t = String(text || '').trim();
  const m = t.match(/^```[a-zA-Z0-9_-]*\s*\n([\s\S]*?)\n?```$/);
  if (m) t = m[1].trim();
  return t;
}
// Returns null when usable, else a short reason. Generated code is never
// executed here — app.js is only syntax-checked via the Function parser.
function pbValidateFile(name, content) {
  const c = String(content || '');
  if (c.trim().length < 60) return 'response too short / empty';
  if (c.length > 80000) return 'response too large';
  if (name === 'index.html') {
    if (!/<(!doctype|html)[\s>]/i.test(c)) return 'not a complete HTML document';
    if (!/styles\.css/.test(c) || !/app\.js/.test(c)) return 'missing styles.css / app.js link';
  }
  if (name === 'styles.css' && !/[{}]/.test(c)) return 'not valid CSS';
  if (name === 'app.js') {
    try { new Function(c); } catch (e) { return 'JS syntax error: ' + e.message; }
  }
  if (name === 'README.md' && !/^#\s/m.test(c)) return 'missing markdown heading';
  return null;
}
const PB_AI_FILE_NAMES = ['index.html', 'styles.css', 'app.js', 'README.md'];
function pbGenSummary(files) {
  const done = [], failed = [], pending = [];
  for (const name of PB_AI_FILE_NAMES) {
    const f = files && files[name];
    if (f && f.status === 'ai-done') done.push(name);
    else if (f && f.status === 'failed') failed.push(name);
    else pending.push(name);
  }
  return { done, failed, pending, total: PB_AI_FILE_NAMES.length };
}
// ZIP contents: every file that has content (AI-generated, or the labeled
// heuristic fallback) plus a generation report saying which is which.
function pbZipFiles(gen) {
  const order = ['index.html', 'styles.css', 'app.js', 'README.md', 'REQUIREMENTS.md', 'TEST-PLAN.md'];
  const out = [];
  const report = ['# Generation report', '',
    'Generated by SWE-x-AI Problem Statement Builder (file-by-file, resumable).', ''];
  for (const name of order) {
    const f = gen.files[name];
    if (f && f.content) {
      out.push({ name, content: f.content });
      report.push('- ' + name + ': ' + (f.status === 'ai-done' ? 'AI-generated ✓'
        : f.status === 'failed' ? 'heuristic fallback (AI failed: ' + (f.error || 'unknown') + ')'
        : 'heuristic scaffold'));
    } else {
      report.push('- ' + name + ': MISSING (not generated yet)');
    }
  }
  report.push('', '## Run locally', '',
    'Open index.html in a browser, or run `npx serve .` and open http://localhost:3000.');
  out.push({ name: 'GENERATION-REPORT.md', content: report.join('\n') + '\n' });
  return out;
}
// [pb-pure-end]

const PB_GEN_KEY = 'swexai.pbgen.v1';
const PB_CONTRACT =
  'Shared file contract (every file MUST agree): index.html links styles.css and app.js; ' +
  'element IDs: #app, #reqList, #featureGrid, #statusMsg; classes: .card .btn .hero .grid .tag .hint; ' +
  'app.js renders the requirements into #reqList, builds the interactive feature demo into ' +
  '#featureGrid, persists demo state in localStorage, and reports actions in #statusMsg. ' +
  'Vanilla HTML/CSS/JS only — no frameworks, no CDN, no ES modules, no fetch() to local files; ' +
  'it must work by opening index.html directly (file://) as well as via a static server.';
const PB_FILE_ROLES = {
  'index.html': 'Complete semantic HTML page: hero with the project title + one-line pitch, ' +
    'a section per major requirement area (with the contract IDs), requirement checklist ' +
    'section, and demo area. Link styles.css in <head> and app.js before </body>.',
  'styles.css': 'Complete premium dark stylesheet for the contract classes/IDs: layout, hero, ' +
    'cards, grid, buttons, tags, forms, responsive mobile rules, focus-visible states.',
  'app.js': 'Complete vanilla JS implementing the core interactive demo of the requirements ' +
    '(real working logic with sample data + localStorage persistence, not TODO stubs): render ' +
    'requirements, feature interactions, input validation, status messages. No external calls.',
  'README.md': 'Complete README: title, what it does, requirement coverage table, how to run ' +
    'locally (open index.html or npx serve .), project structure, test checklist, demo script.',
};
let pbGen = null; // {key,title,statement,requirements,marking,aiPlan,planNote,files,running}

function pbHeuristicFiles(title, requirements, marking) {
  const checklistMd = '# Requirement Checklist\n\n' + requirements.map(r => '- [ ] ' + r).join('\n') +
    '\n\n# Marking Criteria Coverage\n\n' + marking.map(m => '- [ ] ' + m).join('\n') + '\n';
  const mk = (content) => ({ content, source: 'heuristic', status: 'heuristic', error: null });
  return {
    'README.md': mk('# ' + title + '\n\nGenerated starter by SWE-x-AI Problem Statement Builder.\n\n## Run locally\n\n```bash\n# Option A: just open index.html in a browser\n# Option B: serve it\nnpx serve .\n# then open http://localhost:3000\n```\n\n## Requirements\n\n' + requirements.map(r => '- ' + r).join('\n') + '\n\n## Marking criteria\n\n' + marking.map(m => '- ' + m).join('\n') + '\n'),
    'index.html': mk('<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>' + esc(title) + '</title>\n<link rel="stylesheet" href="styles.css">\n</head>\n<body>\n<header class="hero"><h1>' + esc(title) + '</h1></header>\n<main id="app">\n  <section class="card"><h2>Requirements</h2><ul id="reqList"></ul></section>\n  <section class="card"><h2>Demo</h2><div id="featureGrid" class="grid"></div><p id="statusMsg" class="hint"></p></section>\n</main>\n<script src="app.js"><\/script>\n</body>\n</html>\n'),
    'styles.css': mk('body{font-family:system-ui,sans-serif;margin:0;background:#0b0e17;color:#e8ebf5}\n.hero{padding:32px 6vw}main{padding:0 6vw 48px;display:grid;gap:18px}\n.card{background:#151b30;border-radius:16px;padding:22px}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}\n.btn{background:#7c5cff;color:#fff;border:0;border-radius:10px;padding:10px 16px;cursor:pointer}\n.tag{display:inline-block;padding:3px 10px;border-radius:999px;background:#232b4d}\n.hint{color:#9aa3c0}\n'),
    'app.js': mk('// Starter logic — implement each requirement step by step.\nconst requirements = ' + JSON.stringify(requirements, null, 2) + ';\ndocument.getElementById("reqList").innerHTML =\n  requirements.map(r => "<li>" + r + "</li>").join("");\ndocument.getElementById("statusMsg").textContent = "Starter ready — build each requirement from REQUIREMENTS.md.";\n'),
    'REQUIREMENTS.md': mk(checklistMd),
    'TEST-PLAN.md': mk('# Test Plan\n\n' + requirements.map((r, i) => (i + 1) + '. Verify: ' + r + '\n   - Steps: …\n   - Expected: …').join('\n') + '\n\n## Demo script\n\n1. Problem in one sentence\n2. Live demo of the main flow\n3. How each marking criterion is covered\n4. Future work\n'),
  };
}
function pbPersist() {
  if (!pbGen) return;
  try {
    const { running, ...save } = pbGen;
    const json = JSON.stringify(save);
    if (json.length < 900000) localStorage.setItem(PB_GEN_KEY, json);
  } catch (_) { /* storage full/blocked: in-memory state still resumable this session */ }
}
function pbLoadSaved(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(PB_GEN_KEY) || 'null');
    return saved && saved.key === key ? saved : null;
  } catch (_) { return null; }
}
function pbSyncZip() { window._pbFiles = pbGen ? pbZipFiles(pbGen) : []; }

function pbGenPanelHtml() {
  const bn = LANG === 'bn';
  const sum = pbGenSummary(pbGen.files);
  const pct = Math.round(sum.done.length / sum.total * 100);
  const rows = PB_AI_FILE_NAMES.map(name => {
    const f = pbGen.files[name];
    const badge = !f ? '⏳'
      : f.status === 'ai-done' ? '✅ AI'
      : f.status === 'running' ? '<span class="spinner"></span>' + (bn ? 'banacche…' : 'generating…')
      : f.status === 'failed' ? '⚠️ ' + (bn ? 'fail (heuristic fallback ache)' : 'failed (heuristic fallback kept)')
      : '⏳ ' + (bn ? 'baki' : 'pending');
    return '<li><code>' + esc(name) + '</code> — ' + badge +
      (f && f.status === 'failed' && f.error ? ' <span class="hint">(' + esc(f.error) + ')</span>' : '') + '</li>';
  }).join('');
  let summary = '';
  if (sum.failed.length && !pbGen.running) {
    summary = '<p class="hint warn">⚠️ ' + (bn
      ? 'Kichu file generate hoy nai. ✅ Hoyeche: ' + (sum.done.join(', ') || 'ektao na') +
        ' · ⚠️ Fail: ' + sum.failed.join(', ') +
        '. Completed file gula save ache — "Baki file gula generate koro" chaple shudhu fail/baki gula abar try hobe, hoye jawa gula notun kore banabe na. ZIP ekhonoi download kora jabe (fail file e heuristic fallback thakbe, GENERATION-REPORT.md te lekha thakbe konta ki).'
      : 'Some files did not generate. ✅ Done: ' + (sum.done.join(', ') || 'none') +
        ' · ⚠️ Failed: ' + sum.failed.join(', ') +
        '. Completed files are saved — "Generate remaining files" retries only failed/pending ones, never regenerating finished files. The ZIP can be downloaded now (failed files keep their heuristic fallback, labeled in GENERATION-REPORT.md).') + '</p>';
  } else if (sum.done.length === sum.total) {
    summary = '<p class="hint">✅ ' + (bn
      ? 'Sob file AI diye generate hoyeche. ZIP download kore localhost e run koro.'
      : 'All files AI-generated. Download the ZIP and run it locally.') + '</p>';
  }
  const allDone = sum.done.length === sum.total;
  const btnLabel = allDone ? (bn ? '✅ Sob file generate hoyeche' : '✅ All files generated')
    : sum.done.length || sum.failed.length
      ? (bn ? '↻ Baki file gula generate koro (' + (sum.failed.length + sum.pending.length) + 'ta baki)'
            : '↻ Generate remaining files (' + (sum.failed.length + sum.pending.length) + ' left)')
      : (bn ? '🤖 Code Generate Koro (file by file)' : '🤖 Generate code (file by file)');
  return '<div class="pb-gen" id="pbGenPanel">' +
    '<h3>🛠️ ' + (bn ? 'Code generation' : 'Code generation') + ' — ' +
      sum.done.length + '/' + sum.total + ' ' + (bn ? 'file shesh' : 'files done') + '</h3>' +
    '<div class="progress-wrap" style="margin-top:6px"><div class="bar"><div style="width:' + pct + '%"></div></div>' +
      '<strong>' + pct + '%</strong></div>' +
    '<ul class="tight pb-file-list">' + rows + '</ul>' + summary +
    (AI_CONFIGURED
      ? '<p class="hint">' + (bn
          ? 'Protek file alada AI call e bane — ekta timeout hole baki gula nosto hobe na, completed file save thakbe.'
          : 'Each file is a separate AI call — one timeout never loses the rest; completed files stay saved.') + '</p>'
      : '<p class="hint warn">' + (bn
          ? 'AI key nai — heuristic scaffold ready ache, ZIP ekhonoi download kora jabe. AI code generation er jonno .env e AI_API_KEY dao.'
          : 'No AI key — the heuristic scaffold is ready and the ZIP can be downloaded now. Set AI_API_KEY in .env for AI code generation.') + '</p>') +
    '<div class="row wrap">' +
      '<button class="btn primary" id="pbGenBtn" type="button"' +
        (pbGen.running || allDone || !AI_CONFIGURED ? ' disabled' : '') + '>' +
        (pbGen.running ? '<span class="spinner"></span>' + (bn ? 'Generate hocche…' : 'Generating…') : btnLabel) + '</button>' +
      '<button class="btn" id="pbDownload" type="button">⬇ ' +
        (bn ? 'Code ZIP download' : 'Download code ZIP') + '</button>' +
      '<button class="btn" id="pbMdBtn" type="button">⬇ ' +
        (bn ? 'Plan Markdown download' : 'Download plan (Markdown)') + '</button>' +
    '</div></div>';
}
function pbBindGenPanel() {
  const genBtn = $('pbGenBtn');
  if (genBtn) genBtn.addEventListener('click', pbGenerateCode);
  const dl = $('pbDownload');
  if (dl) dl.addEventListener('click', () => { pbSyncZip(); SweZip.downloadZip('hackathon-starter.zip', window._pbFiles); });
  const md = $('pbMdBtn');
  if (md) md.addEventListener('click', () =>
    downloadText('problem-statement-plan.md',
      pbPlanMarkdown(pbGen.title, pbGen.requirements, pbGen.marking, pbGen.aiPlan)));
}
function pbRefreshGenPanel() {
  const panel = $('pbGenPanel');
  if (!panel || !pbGen) return;
  panel.outerHTML = pbGenPanelHtml();
  pbBindGenPanel();
  pbSyncZip();
}
function pbRenderResults() {
  const bn = LANG === 'bn';
  $('pbResults').innerHTML = `<div class="card">
    <h2>🧩 ${esc(pbGen.title)}</h2>
    <h3>✅ Requirement checklist (${pbGen.requirements.length})</h3>
    <ul class="tight">${pbGen.requirements.map(r => '<li>' + esc(r) + '</li>').join('')}</ul>
    <h3>🎯 Marking criteria coverage</h3>
    <ul class="tight">${pbGen.marking.map(m => '<li>' + esc(m) + '</li>').join('')}</ul>
    ${pbGen.aiPlan ? '<h3>🤖 AI build plan</h3><div style="white-space:pre-wrap">' + esc(pbGen.aiPlan) + '</div>'
             : '<p class="hint">' + (bn ? 'Heuristic plan (AI key nai ba plan call fail koreche). Nicher structured plan ta kaj korbe; .env e AI_API_KEY dile AI plan + code generation ashbe.' : 'Heuristic plan (no AI key, or the plan call failed). The structured plan below still works; set AI_API_KEY in .env for the AI plan + code generation.') + '</p>'}
    ${pbGen.planNote ? '<p class="hint warn">⚠️ ' + esc(pbGen.planNote) + '</p>' : ''}
    ${pbStructuredHtml(pbGen.requirements, pbGen.marking)}
    <h3>▶️ Run / test plan</h3>
    <pre class="code">1. Download the ZIP and unzip it
2. Open index.html in your browser — or run:  npx serve .
3. Open http://localhost:3000
4. Work through REQUIREMENTS.md top to bottom
5. Test each item with TEST-PLAN.md before the demo</pre>
    <p class="hint warn">${esc(t('pbHonest'))}</p>
    ${pbGenPanelHtml()}
  </div>`;
  pbBindGenPanel();
  pbSyncZip();
}

async function pbGenerateCode() {
  const bn = LANG === 'bn';
  const status = $('pbStatus');
  if (!pbGen || pbGen.running) return;
  if (!AI_CONFIGURED) {
    status.textContent = bn
      ? 'AI code generation er jonno .env e AI_API_KEY lagbe. Heuristic scaffold ZIP ekhonoi download kora jabe.'
      : 'AI code generation needs AI_API_KEY in .env. The heuristic scaffold ZIP is downloadable now.';
    return;
  }
  pbGen.running = true;
  const todo = PB_AI_FILE_NAMES.filter(n => pbGen.files[n].status !== 'ai-done');
  const total = PB_AI_FILE_NAMES.length;
  try {
    for (const name of todo) {
      const doneSoFar = pbGenSummary(pbGen.files).done.length;
      pbGen.files[name].status = 'running';
      pbGen.files[name].error = null;
      pbRefreshGenPanel();
      busy(status, bn
        ? 'File ' + (doneSoFar + 1) + '/' + total + ' banacche: ' + name + '…'
        : 'Generating file ' + (doneSoFar + 1) + '/' + total + ': ' + name + '…');
      const system = 'You are a senior hackathon developer generating ONE file of a small vanilla ' +
        'HTML/CSS/JS project. Reply with ONLY the raw content of ' + name + ' — no markdown ' +
        'fences, no explanation. Keep it complete, runnable and under ~350 lines.';
      const prompt = 'Project: ' + pbGen.title + '\n\nProblem statement:\n' +
        pbGen.statement.slice(0, 6000) +
        '\n\nRequirements:\n' + pbGen.requirements.map((r, i) => (i + 1) + '. ' + r).join('\n') +
        '\n\nMarking criteria:\n' + pbGen.marking.map(m => '- ' + m).join('\n') +
        (pbGen.aiPlan ? '\n\nBuild plan (excerpt):\n' + pbGen.aiPlan.slice(0, 2500) : '') +
        '\n\n' + PB_CONTRACT +
        '\n\nGenerate ONLY ' + name + '. Role: ' + PB_FILE_ROLES[name];
      let content = null, lastError = null;
      // One correction round if the reply is unusable (fences/short/syntax).
      for (let round = 0; round < 2 && !content; round++) {
        const res = await askAIResult(system,
          round === 0 ? prompt
            : prompt + '\n\nYour previous reply was unusable (' + lastError +
              '). Reply again with ONLY the complete raw ' + name + ' content.',
          { timeoutMs: 60000, retries: 2,
            onRetry: (attempt, waitSec) => busy(status, bn
              ? name + ' — AI call fail/timeout, ' + waitSec + 's por retry ' + attempt + '… (completed file gula save ache)'
              : name + ' — AI call failed/timed out, retry ' + attempt + ' in ' + waitSec + 's… (completed files are saved)') });
        if (!res.ok) { lastError = res.error; break; }
        const cleaned = pbStripFences(res.text);
        const invalid = pbValidateFile(name, cleaned);
        if (invalid) { lastError = invalid; continue; }
        content = cleaned;
      }
      if (content) {
        pbGen.files[name] = { content, source: 'ai', status: 'ai-done', error: null };
      } else {
        // Keep the heuristic version so the ZIP stays complete + runnable.
        pbGen.files[name].status = 'failed';
        pbGen.files[name].error = lastError || 'AI generation failed';
      }
      pbPersist();
      pbRefreshGenPanel();
    }
  } finally {
    pbGen.running = false;
    pbPersist();
    pbRefreshGenPanel();
  }
  const sum = pbGenSummary(pbGen.files);
  status.textContent = sum.failed.length
    ? (bn ? '⚠️ ' + sum.done.length + '/' + sum.total + ' file hoyeche (' + sum.done.join(', ') +
            '), fail: ' + sum.failed.join(', ') + '. Completed gula save ache — baki gula abar try korte paro, ZIP-o ekhon download hobe.'
          : '⚠️ ' + sum.done.length + '/' + sum.total + ' files done (' + sum.done.join(', ') +
            '), failed: ' + sum.failed.join(', ') + '. Completed files are saved — retry the rest anytime; the ZIP downloads now too.')
    : (bn ? '✅ Sob ' + sum.total + 'ta file generate hoyeche! ZIP download koro.'
          : '✅ All ' + sum.total + ' files generated! Download the ZIP.');
  if (typeof toast === 'function') {
    toast(status.textContent, sum.failed.length ? 'error' : 'success');
  }
}

$('pbBtn').addEventListener('click', async () => {
  const text = $('pbText').value.trim();
  const status = $('pbStatus');
  const bn = LANG === 'bn';
  if (pbGen && pbGen.running) {
    status.textContent = bn ? 'Code generation cholche — shesh howa porjonto wait koro (completed file save hocche).'
                            : 'Code generation is running — wait for it to finish (completed files are being saved).';
    return;
  }
  if (text.length < 40) {
    status.textContent = bn ? 'Age problem statement PDF upload ba paste koro.' : 'Upload or paste a problem statement first.';
    return;
  }
  if (hkIsGarbled(text)) {
    status.textContent = bn
      ? '⚠️ Statement er text garbled/noshto mone hocche — ei text diye build korle vul result ashbe. Readable problem statement paste kore abar try koro.'
      : '⚠️ This statement text looks garbled/corrupted — building from it would give wrong results. Paste a readable problem statement and try again.';
    return;
  }
  $('pbBtn').disabled = true;
  try {
    const { requirements, marking } = parseStatement(text);
    const title = (text.split('\n')[0] || 'Hackathon Project').slice(0, 80);
    const key = pbHash(text);
    // Same statement as before -> restore completed AI files (resume),
    // never regenerate them. New statement -> fresh heuristic scaffold.
    const saved = pbLoadSaved(key) || (pbGen && pbGen.key === key ? pbGen : null);
    pbGen = {
      key, title, statement: text, requirements, marking,
      aiPlan: saved ? saved.aiPlan : null, planNote: null,
      files: saved && saved.files ? saved.files : pbHeuristicFiles(title, requirements, marking),
      running: false,
    };
    // Heuristic scaffold + requirements render instantly, before any AI call.
    pbRenderResults();
    pbPersist();
    if (!AI_CONFIGURED) {
      status.textContent = bn
        ? '✅ Plan + heuristic starter ready (AI key nai). ZIP ekhonoi download kora jabe.'
        : '✅ Plan + heuristic starter ready (no AI key). The ZIP can be downloaded now.';
      saveBuilderHistory(title, requirements, marking, pbZipFiles(pbGen), text);
      return;
    }
    // AI plan in 2 small chunks; a failed chunk never loses the other,
    // the requirements, or the scaffold.
    const langNote = 'Reply in ' + (bn ? 'Roman Bangla (Banglish)' : 'English') + '. Be concrete and brief.';
    const chunks = [
      { label: bn ? 'Plan 1/2: requirement + marking coverage…' : 'Plan 1/2: requirements + marking coverage…',
        system: 'You are a hackathon mentor. ' + langNote +
          ' Give: 1) Requirement checklist mapped to features, 2) Marking-criteria coverage plan (how to earn each mark).',
        prompt: 'Problem statement:\n' + text.slice(0, 10000) },
      { label: bn ? 'Plan 2/2: architecture + build/test plan…' : 'Plan 2/2: architecture + build/test plan…',
        system: 'You are a hackathon mentor. ' + langNote +
          ' Give: 1) Architecture (vanilla HTML/CSS/JS starter), 2) Step-by-step build plan, 3) Test plan, 4) Demo script.',
        prompt: 'Problem statement:\n' + text.slice(0, 10000) +
          '\n\nRequirements:\n' + requirements.map(r => '- ' + r).join('\n') },
    ];
    const parts = [], planErrors = [];
    for (const chunk of chunks) {
      busy(status, chunk.label);
      const res = await askAIResult(chunk.system, chunk.prompt,
        { timeoutMs: 45000, retries: 1,
          onRetry: () => busy(status, chunk.label + (bn ? ' (retry hocche…)' : ' (retrying…)')) });
      if (res.ok) parts.push(res.text.trim());
      else planErrors.push(res.error);
    }
    if (parts.length) pbGen.aiPlan = parts.join('\n\n');
    pbGen.planNote = planErrors.length
      ? (bn ? 'AI plan er ' + planErrors.length + 'ta ongsho ashe nai (' + planErrors.join('; ') +
              ') — baki plan + starter thik ache, code generation-o cholbe.'
            : planErrors.length + ' AI plan section(s) did not arrive (' + planErrors.join('; ') +
              ') — the rest of the plan + starter are fine, and code generation still works.')
      : null;
    pbRenderResults();
    pbPersist();
    saveBuilderHistory(title, requirements, marking, pbZipFiles(pbGen), text);
    const sum = pbGenSummary(pbGen.files);
    status.textContent = bn
      ? '✅ Plan ready — ekhon "Code Generate Koro" chap dao (file by file banabe' +
        (sum.done.length ? '; age theke ' + sum.done.length + 'ta file save ache, ogula notun kore banabe na' : '') + ').'
      : '✅ Plan ready — now press "Generate code" (builds file by file' +
        (sum.done.length ? '; ' + sum.done.length + ' file(s) already saved and will not be regenerated' : '') + ').';
  } finally {
    $('pbBtn').disabled = false;
  }
});
// Reload-resume: restore an unfinished generation exactly where it stopped.
setTimeout(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(PB_GEN_KEY) || 'null');
    if (!saved || !saved.statement || pbGen) return;
    if ($('pbText').value.trim()) return; // user already typed something new
    pbGen = { ...saved, running: false };
    $('pbText').value = saved.statement;
    pbRenderResults();
    const sum = pbGenSummary(pbGen.files);
    if (sum.done.length || sum.failed.length) {
      $('pbStatus').textContent = LANG === 'bn'
        ? '↻ Ager generation restore hoyeche: ' + sum.done.length + '/' + sum.total +
          ' file shesh. Baki gula generate korte button chap dao — completed gula notun kore banabe na.'
        : '↻ Previous generation restored: ' + sum.done.length + '/' + sum.total +
          ' files done. Press the button to generate the rest — completed files will not be regenerated.';
    }
  } catch (_) { /* corrupted saved state: start clean */ }
}, 0);


// ============================================================
// Premium shell: router, local persistence, overview/library,
// search + command palette, module polish. All data shown here
// is real local data (localStorage) or live /api/config status.
// ============================================================
const tx = (bn, en) => (LANG === 'bn' ? bn : en);
const HISTORY_KEY = 'swexai.history.v1';
const ACTIVITY_KEY = 'swexai.activity.v1';
const SETTINGS_KEY = 'swexai.settings.v1';
const QUIZ_KEY = 'swexai.quiz.v1';
function lsGet(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; }
  catch (_) { return fallback; }
}
function lsSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch (_) { toast(tx('Local storage full — purano project delete koro (My Projects)', 'Local storage is full — delete old items in My Projects'), 'error'); return false; }
}
const getHistory = () => lsGet(HISTORY_KEY, []);
const getActivity = () => lsGet(ACTIVITY_KEY, []);
const getSettings = () => lsGet(SETTINGS_KEY, {});
function setSetting(k, v) { const s = getSettings(); s[k] = v; lsSet(SETTINGS_KEY, s); }
function motionReduced() {
  return getSettings().motion === 'reduce' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function logActivity(text) {
  const items = getActivity();
  items.unshift({ ts: Date.now(), text });
  lsSet(ACTIVITY_KEY, items.slice(0, 100));
  updateNavCounts();
}
function saveHistoryItem(item) {
  const items = getHistory();
  const i = items.findIndex(x => x.id === item.id);
  if (i >= 0) items[i] = { ...items[i], ...item, ts: items[i].ts };
  else items.unshift(item);
  items.sort((a, b) => b.ts - a.ts);
  lsSet(HISTORY_KEY, items.slice(0, 100));
  updateNavCounts();
}
function toast(msg, type = 'info') {
  const root = $('toastRoot'); if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.innerHTML = '<span aria-hidden="true">' + (type === 'success' ? '✓' : type === 'error' ? '⚠️' : 'ℹ️') +
    '</span><span>' + esc(msg) + '</span>';
  root.appendChild(el);
  setTimeout(() => { el.classList.add('leaving'); setTimeout(() => el.remove(), 280); }, 4200);
}
function downloadText(name, text, mime = 'text/markdown;charset=utf-8') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: mime }));
  a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const fmtDate = (ts) => new Date(ts).toLocaleString(LANG === 'bn' ? 'en-GB' : undefined,
  { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const TYPE_META = {
  portfolio: { icon: '🎨', label: () => tx('Portfolio', 'Portfolio'), view: 'portfolio' },
  hackathon: { icon: '🏆', label: () => tx('Hackathon judging', 'Hackathon judging'), view: 'hackathon' },
  analysis: { icon: '🔍', label: () => tx('Repo analysis', 'Repo analysis'), view: 'analysis' },
  builder: { icon: '🧩', label: () => tx('Problem builder', 'Problem builder'), view: 'builder' },
};

// ---------- router ----------
const VIEWS = {
  home: () => tx('Home', 'Home'), overview: () => tx('Overview', 'Overview'),
  portfolio: () => tx('Portfolio Studio', 'Portfolio Studio'),
  hackathon: () => tx('Hackathon Center', 'Hackathon Center'),
  analysis: () => tx('Repository Intelligence', 'Repository Intelligence'),
  academy: () => tx('AI Engineer Academy', 'AI Engineer Academy'),
  builder: () => tx('Problem Statement Builder', 'Problem Statement Builder'),
  projects: () => tx('My Projects', 'My Projects'), reports: () => tx('Reports', 'Reports'),
  integrations: () => tx('Integrations', 'Integrations'), settings: () => tx('Settings', 'Settings'),
};
let CURRENT_VIEW = 'overview';
function showView(view, opts = {}) {
  if (!VIEWS[view]) view = 'overview';
  CURRENT_VIEW = view;
  document.querySelectorAll('.panel').forEach(p =>
    p.classList.toggle('active', p.id === 'panel-' + view));
  document.querySelectorAll('[data-view]').forEach(b => {
    const on = b.dataset.view === view;
    b.classList.toggle('active', on);
    if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  $('viewTitle').textContent = VIEWS[view]();
  document.title = VIEWS[view]() + ' · SWE-x-AI';
  closeMobileNav();
  try { history.replaceState(null, '', '#' + view); } catch (_) {}
  if (view === 'home') { renderHeroStats(); startHeroCanvas(); } else stopHeroCanvas();
  if (view === 'overview') renderOverview();
  if (view === 'projects') renderProjects();
  if (view === 'reports') renderReports();
  if (view === 'integrations') renderIntegrations();
  if (view === 'settings') renderSettings();
  if (view === 'academy') renderAcademyAnalytics();
  window.scrollTo({ top: 0, behavior: motionReduced() ? 'auto' : 'smooth' });
  if (opts.focus) { const el = $(opts.focus); if (el) setTimeout(() => el.focus(), 60); }
}
function closeMobileNav() {
  $('appShell').classList.remove('nav-open');
  $('navScrim').hidden = true;
}
function updateNavCounts() {
  const el = $('navProjectCount');
  if (el) el.textContent = getHistory().length || '';
}

// ---------- hero canvas (pauses when hidden / reduced motion) ----------
let heroRaf = null, heroParticles = [], heroCtx = null;
function startHeroCanvas() {
  const canvas = $('heroCanvas');
  if (!canvas || !canvas.getContext || motionReduced() || heroRaf) return;
  heroCtx = canvas.getContext('2d');
  if (!heroCtx) return;
  const resize = () => {
    canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
    const n = Math.min(90, Math.floor(canvas.width / 14));
    heroParticles = Array.from({ length: n }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
      r: Math.random() * 1.8 + .6, hue: Math.random() < .5 ? '34,211,238' : '167,139,250',
    }));
  };
  resize();
  canvas._resize = resize;
  window.addEventListener('resize', resize);
  const step = () => {
    heroRaf = requestAnimationFrame(step);
    if (document.hidden || CURRENT_VIEW !== 'home') return;
    const { width: w, height: h } = canvas;
    heroCtx.clearRect(0, 0, w, h);
    for (const p of heroParticles) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      heroCtx.beginPath();
      heroCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      heroCtx.fillStyle = 'rgba(' + p.hue + ',.75)';
      heroCtx.fill();
    }
    for (let i = 0; i < heroParticles.length; i++) for (let j = i + 1; j < heroParticles.length; j++) {
      const a = heroParticles[i], b = heroParticles[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 110) {
        heroCtx.beginPath(); heroCtx.moveTo(a.x, a.y); heroCtx.lineTo(b.x, b.y);
        heroCtx.strokeStyle = 'rgba(129,140,248,' + (0.16 * (1 - d / 110)) + ')';
        heroCtx.stroke();
      }
    }
  };
  step();
}
function stopHeroCanvas() {
  if (heroRaf) cancelAnimationFrame(heroRaf);
  heroRaf = null;
  const canvas = $('heroCanvas');
  if (canvas && canvas._resize) window.removeEventListener('resize', canvas._resize);
}
function academyOverall() {
  if (!window.ACADEMY) return { done: 0, total: 0, pct: 0 };
  const all = window.ACADEMY.map(pathStats);
  const total = all.reduce((s, x) => s + x.total, 0);
  const done = all.reduce((s, x) => s + x.done, 0);
  return { done, total, pct: total ? Math.round(done / total * 100) : 0 };
}
function renderHeroStats() {
  const el = $('heroStats'); if (!el) return;
  const h = getHistory(), ac = academyOverall();
  const stat = (v, l) => '<div class="hero-stat"><b>' + v + '</b><small>' + l + '</small></div>';
  el.innerHTML =
    stat(h.filter(x => x.type === 'hackathon').length, tx('Hackathon judged', 'Hackathons judged')) +
    stat(h.filter(x => x.type === 'analysis').length, tx('Repo analyzed', 'Repos analyzed')) +
    stat(h.filter(x => x.type === 'portfolio').length, tx('Portfolio banano', 'Portfolios built')) +
    stat(ac.pct + '%', tx('Academy progress', 'Academy progress'));
}

// ---------- overview (real local data only) ----------
function emptyState(icon, title, text, view, cta) {
  return '<div class="empty-state"><span class="empty-ico" aria-hidden="true">' + icon + '</span>' +
    '<strong>' + esc(title) + '</strong><span>' + esc(text) + '</span><br>' +
    '<button class="btn primary" data-goto="' + view + '">' + esc(cta) + '</button></div>';
}
function projectItemHtml(item, withActions) {
  const meta = TYPE_META[item.type] || TYPE_META.analysis;
  return '<li class="project-item"><span class="p-ico" aria-hidden="true">' + meta.icon + '</span>' +
    '<div class="p-main"><strong>' + esc(item.title) + '</strong>' +
    '<small>' + esc(meta.label()) + ' · ' + fmtDate(item.ts) +
    (item.summary ? ' · ' + esc(item.summary) : '') + '</small></div>' +
    (withActions
      ? '<div class="p-actions"><button class="btn ghost" data-open-item="' + item.id + '">' + tx('Khulo', 'Open') + '</button>' +
        '<button class="btn ghost" data-export-item="' + item.id + '">⬇ MD</button>' +
        '<button class="btn ghost danger" data-delete-item="' + item.id + '">' + tx('Delete', 'Delete') + '</button></div>'
      : '<button class="btn ghost" data-open-item="' + item.id + '">' + tx('Khulo', 'Open') + '</button>') +
    '</li>';
}
function renderOverview() {
  const root = $('overviewRoot'); if (!root) return;
  const h = getHistory(), act = getActivity(), ac = academyOverall();
  const count = (type) => h.filter(x => x.type === type).length;
  const scores = [];
  h.forEach(x => {
    if (x.type === 'hackathon' && x.data && x.data.scores) scores.push(...x.data.scores);
    if (x.type === 'analysis' && typeof x.score === 'number') scores.push(x.score);
  });
  const buckets = Array.from({ length: 10 }, (_, i) =>
    scores.filter(s => s >= i * 10 && (i === 9 ? s <= 100 : s < (i + 1) * 10)).length);
  const maxBucket = Math.max(1, ...buckets);
  const statCard = (icon, value, label, view) =>
    '<button class="stat-card" data-goto="' + view + '" style="text-align:left;font:inherit;color:var(--text);cursor:pointer">' +
    '<span class="stat-ico" aria-hidden="true">' + icon + '</span><b>' + value + '</b><small>' + label + '</small></button>';
  root.innerHTML =
    '<h2 class="section-title" style="margin-top:0">' + tx('Overview — tomar workspace', 'Overview — your workspace') + '</h2>' +
    '<div class="stat-grid">' +
      statCard('🎨', count('portfolio'), tx('Portfolio banano', 'Portfolios built'), 'portfolio') +
      statCard('🏆', count('hackathon'), tx('Hackathon judged', 'Hackathons judged'), 'hackathon') +
      statCard('🔍', count('analysis'), tx('Repo analysis', 'Repo analyses'), 'analysis') +
      statCard('🧩', count('builder'), tx('Problem plan', 'Problem plans'), 'builder') +
      '<div class="stat-card"><span class="stat-ico" aria-hidden="true">🎓</span><b>' + ac.pct + '%</b>' +
        '<small>' + tx('Academy progress', 'Academy progress') + ' (' + ac.done + '/' + ac.total + ')</small>' +
        '<div class="bar"><div style="width:' + ac.pct + '%"></div></div></div>' +
    '</div>' +
    '<div class="card"><h3 style="margin-top:0">' + tx('Quick actions', 'Quick actions') + '</h3>' +
      '<div class="quick-actions">' +
        '<button class="btn primary" data-goto="portfolio">🎨 ' + tx('Notun portfolio', 'New portfolio') + '</button>' +
        '<button class="btn" data-goto="hackathon">🏆 ' + tx('Hackathon judge koro', 'Judge a hackathon') + '</button>' +
        '<button class="btn" data-goto="analysis">🔍 ' + tx('Repo analyze koro', 'Analyze a repo') + '</button>' +
        '<button class="btn" data-goto="builder">🧩 ' + tx('Problem statement theke build', 'Build from a statement') + '</button>' +
        '<button class="btn" data-goto="academy">🎓 ' + tx('Academy te shikho', 'Learn in the Academy') + '</button>' +
      '</div></div>' +
    '<div class="dash-grid"><div>' +
      '<div class="card"><h3 style="margin-top:0">' + tx('Recent projects', 'Recent projects') + '</h3>' +
        (h.length
          ? '<ul class="project-list">' + h.slice(0, 5).map(x => projectItemHtml(x, false)).join('') + '</ul>' +
            '<button class="btn ghost" data-goto="projects">' + tx('Sob project dekho →', 'See all projects →') + '</button>'
          : emptyState('▦', tx('Ekhono kichu save hoy nai', 'Nothing saved yet'),
              tx('Portfolio, judging, analysis ba problem plan banale ekhane auto-save hobe.',
                 'Portfolios, judging runs, analyses and problem plans auto-save here.'),
              'portfolio', tx('Prothom portfolio banao', 'Build your first portfolio'))) +
      '</div>' +
      '<div class="card"><h3 style="margin-top:0">' + tx('Score distribution (saved result theke)', 'Score distribution (from saved results)') + '</h3>' +
        (scores.length
          ? '<div class="dist-bars">' + buckets.map((n, i) =>
              '<div class="dist-col"><b>' + (n || '') + '</b><div class="dist-bar" style="height:' +
              Math.max(3, n / maxBucket * 78) + '%"></div><small>' + (i * 10) + '–' + (i * 10 + 9) + '</small></div>').join('') +
            '</div><p class="hint">' + scores.length + ' ' + tx('ta saved score (hackathon team + repo readiness)', 'saved scores (hackathon teams + repo readiness)') + '</p>'
          : '<p class="hint">' + tx('Hackathon judge ba repo analyze korle ekhane real score distribution dekhabe — kono banano data na.',
              'Judge a hackathon or analyze a repo and the real score distribution appears here — no fabricated data.') + '</p>') +
      '</div></div><div>' +
      '<div class="card"><h3 style="margin-top:0">🎓 ' + tx('Academy progress', 'Academy progress') + '</h3>' +
        (window.ACADEMY ? window.ACADEMY.map(path => {
            const s = pathStats(path);
            return '<div class="path-progress-row"><span class="pp-name">' + path.icon + ' ' + esc(L(path.title)) + '</span>' +
              '<div class="bar"><div style="width:' + s.pct + '%"></div></div><strong>' + s.pct + '%</strong></div>';
          }).join('') : '') +
        '<button class="btn ghost" data-goto="academy">' + tx('Academy khulo →', 'Open Academy →') + '</button></div>' +
      '<div class="card"><h3 style="margin-top:0">' + tx('Recent activity', 'Recent activity') + '</h3>' +
        (act.length
          ? '<ul class="activity-list">' + act.slice(0, 8).map(a =>
              '<li><span>' + esc(a.text) + '</span><time>' + fmtDate(a.ts) + '</time></li>').join('') + '</ul>'
          : '<p class="hint">' + tx('Ekhono activity nai. Kichu ekta banao, ekhane log hobe.', 'No activity yet. Build something and it will be logged here.') + '</p>') +
      '</div></div></div>';
  bindGoto(root); bindItemActions(root);
}
function bindGoto(root) {
  (root || document).querySelectorAll('[data-goto]').forEach(b => {
    if (b._gotoBound) return; b._gotoBound = true;
    b.addEventListener('click', () => showView(b.dataset.goto));
  });
}
function bindItemActions(root) {
  (root || document).querySelectorAll('[data-open-item]').forEach(b => {
    if (b._bound) return; b._bound = true;
    b.addEventListener('click', () => openHistoryItem(b.dataset.openItem));
  });
  (root || document).querySelectorAll('[data-export-item]').forEach(b => {
    if (b._bound) return; b._bound = true;
    b.addEventListener('click', () => {
      const item = getHistory().find(x => x.id === b.dataset.exportItem);
      if (item) { downloadText(reportFileName(item), reportMarkdown(item));
        toast(tx('Report download hocche', 'Report downloading'), 'success'); }
    });
  });
  (root || document).querySelectorAll('[data-delete-item]').forEach(b => {
    if (b._bound) return; b._bound = true;
    b.addEventListener('click', () => {
      if (!confirm(tx('Ei saved item ta delete korba?', 'Delete this saved item?'))) return;
      lsSet(HISTORY_KEY, getHistory().filter(x => x.id !== b.dataset.deleteItem));
      updateNavCounts(); renderProjects(); renderReports(); renderOverview();
      toast(tx('Delete hoyeche', 'Deleted'), 'success');
    });
  });
}

// ---------- My Projects / Reports ----------
function renderProjects() {
  const root = $('projectsRoot'); if (!root) return;
  const h = getHistory();
  root.innerHTML = '<h2 class="section-title" style="margin-top:0">' + tx('My Projects', 'My Projects') + '</h2>' +
    '<div id="projectDetail"></div>' +
    (h.length
      ? '<div class="card"><p class="hint">' + h.length + ' ' +
          tx('ta saved item (browser localStorage e). Khulo, export koro, ba delete koro.',
             'saved items (in browser localStorage). Open, export, or delete.') + '</p>' +
          '<ul class="project-list">' + h.map(x => projectItemHtml(x, true)).join('') + '</ul></div>'
      : emptyState('▦', tx('Ekhono kono project nai', 'No projects yet'),
          tx('Jekono module e kaj korlei result ekhane save hobe.', 'Work in any module and results save here automatically.'),
          'overview', tx('Overview te jao', 'Go to Overview')));
  bindGoto(root); bindItemActions(root);
}
function openHistoryItem(id) {
  const item = getHistory().find(x => x.id === id);
  if (!item) return;
  if (item.type === 'portfolio' && item.data && item.data.files) {
    portfolio = { ...item.data.files };
    PF_CURRENT_ID = item.id;
    showView('portfolio'); renderPortfolio();
    $('pfEditStatus').textContent = tx('Saved portfolio restore hoyeche: ', 'Restored saved portfolio: ') + item.title;
    toast(tx('Portfolio restore hoyeche', 'Portfolio restored'), 'success');
    return;
  }
  if (item.type === 'analysis' && item.data && item.data.projects && item.data.projects[0] &&
      item.data.projects[0].url) {
    showView('analysis');
    $('raUrl').value = item.data.projects[0].url;
    document.querySelector('input[name=raMode][value=single]').checked = true;
    $('raSingleBox').classList.remove('hidden');
    $('raFullstackBox').classList.add('hidden');
    $('raCompareBox').classList.add('hidden');
    $('raZipBox').classList.add('hidden');
    $('raStatus').textContent = tx('Saved analysis: ' + item.summary + ' — fresh evidence er jonno abar Analyze chap dao.',
      'Saved analysis: ' + item.summary + ' — press Analyze for fresh evidence.');
    return;
  }
  // hackathon / builder / others: detail view inside My Projects
  showView('projects');
  const detail = $('projectDetail');
  let body = '';
  if (item.type === 'hackathon' && item.data && item.data.rankings) {
    body = '<div class="table-scroll"><table class="leaderboard"><thead><tr><th>#</th><th>Team</th><th>Project</th><th>' +
      tx('Score', 'Score') + '</th></tr></thead><tbody>' +
      item.data.rankings.map(r => '<tr class="' + (r.rank <= (item.data.topN || 3) && !r.error ? 'winner' : '') + '">' +
        '<td>' + r.rank + '</td><td><b>' + esc(r.team) + '</b></td><td>' +
        (r.url ? '<a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.project || r.url) + '</a>' : esc(r.project || '—')) +
        (r.error ? ' <span class="fail">' + esc(r.error) + '</span>' : '') + '</td>' +
        '<td><b>' + (r.total == null ? '—' : r.total) + '</b>' +
        (r.req != null ? ' <small class="hint">(req ' + r.req + ' + quality ' + r.quality + ')</small>' : '') +
        '</td></tr>').join('') + '</tbody></table></div>' +
      '<div class="row wrap"><button class="btn" id="detailCsv">⬇ CSV</button>' +
      '<button class="btn ghost" data-goto="hackathon">' + tx('Hackathon Center khulo', 'Open Hackathon Center') + '</button></div>';
  } else if (item.type === 'builder' && item.data) {
    body = pbStructuredHtml(item.data.requirements || [], item.data.marking || []) +
      '<div class="row wrap">' +
      (item.data.files ? '<button class="btn primary" id="detailZip">⬇ ' + tx('Starter ZIP', 'Starter ZIP') + '</button>' : '') +
      '<button class="btn ghost" data-goto="builder">' + tx('Problem Builder khulo', 'Open Problem Builder') + '</button></div>';
  } else {
    body = '<p>' + esc(item.summary || '') + '</p>';
  }
  detail.innerHTML = '<div class="card"><div class="card-head"><h3 style="margin:0">' +
    (TYPE_META[item.type] || {}).icon + ' ' + esc(item.title) + '</h3>' +
    '<button class="btn ghost" id="detailClose">✕ ' + tx('Bondho', 'Close') + '</button></div>' +
    '<p class="hint">' + fmtDate(item.ts) + (item.summary ? ' · ' + esc(item.summary) : '') + '</p>' + body + '</div>';
  bindGoto(detail);
  $('detailClose').addEventListener('click', () => { detail.innerHTML = ''; });
  const csv = $('detailCsv');
  if (csv) csv.addEventListener('click', () =>
    downloadText('hackathon-leaderboard.csv', rankingsCsv(item.data.rankings), 'text/csv;charset=utf-8'));
  const zip = $('detailZip');
  if (zip) zip.addEventListener('click', () => SweZip.downloadZip('hackathon-starter.zip', item.data.files));
  detail.scrollIntoView({ behavior: motionReduced() ? 'auto' : 'smooth' });
}
function reportFileName(item) {
  return item.type + '-' + item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 48) + '.md';
}
function reportMarkdown(item) {
  const lines = ['# ' + item.title, '',
    '- Type: ' + item.type, '- Saved: ' + new Date(item.ts).toISOString(),
    item.summary ? '- Summary: ' + item.summary : '', ''];
  const d = item.data || {};
  if (item.type === 'hackathon' && d.rankings) {
    lines.push('## Leaderboard', '', '| # | Team | Project | Score |', '|---|---|---|---|');
    d.rankings.forEach(r => lines.push('| ' + r.rank + ' | ' + r.team + ' | ' +
      (r.project || r.url || '') + ' | ' + (r.total == null ? 'failed: ' + (r.error || '') : r.total) + ' |'));
    lines.push('', 'Mode: ' + (d.mode || 'general') + ' · Top ' + (d.topN || 3) +
      (d.totalMarks ? ' · Total marks ' + d.totalMarks : ''));
  } else if (item.type === 'analysis' && d.projects) {
    d.projects.forEach(p => lines.push('## ' + p.name, '',
      '- URL: ' + (p.url || '(ZIP upload)'),
      '- Production Readiness Score: ' + p.score + '/100',
      '- Stack: ' + (p.stack || []).join(', '),
      '- Files: ' + p.files, ''));
  } else if (item.type === 'builder') {
    lines.push(pbPlanMarkdown(item.title, d.requirements || [], d.marking || [], null));
  } else if (item.type === 'portfolio') {
    lines.push('Portfolio for **' + (d.name || item.title) + '**' +
      (d.role ? ' — ' + d.role : '') + '.', '',
      '- Template: ' + (d.template || 'aurora'), '- Accent: ' + (d.color || ''),
      '', 'Generated HTML/CSS/JS is stored in the app (My Projects → Open) and downloadable as ZIP from Portfolio Studio.');
  }
  lines.push('', '---', 'Generated by SWE-x-AI from real local history.');
  return lines.join('\n');
}
function rankingsCsv(rankings) {
  const cell = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  return ['rank,team,project,url,total,requirement_marks,quality_marks,error']
    .concat(rankings.map(r => [r.rank, r.team, r.project || '', r.url || '',
      r.total == null ? '' : r.total, r.req == null ? '' : r.req,
      r.quality == null ? '' : r.quality, r.error || ''].map(cell).join(',')))
    .join('\n');
}
function renderReports() {
  const root = $('reportsRoot'); if (!root) return;
  const h = getHistory();
  root.innerHTML = '<h2 class="section-title" style="margin-top:0">' + tx('Reports', 'Reports') + '</h2>' +
    (h.length
      ? '<div class="card"><p class="hint">' +
          tx('Prottek saved result theke Markdown report download koro; hackathon er jonno CSV leaderboard o ache.',
             'Download a Markdown report for every saved result; hackathons also export a CSV leaderboard.') + '</p>' +
          '<ul class="project-list">' + h.map(item => {
            const meta = TYPE_META[item.type] || TYPE_META.analysis;
            return '<li class="project-item"><span class="p-ico" aria-hidden="true">' + meta.icon + '</span>' +
              '<div class="p-main"><strong>' + esc(item.title) + '</strong><small>' + esc(meta.label()) +
              ' · ' + fmtDate(item.ts) + '</small></div><div class="p-actions">' +
              '<button class="btn ghost" data-export-item="' + item.id + '">⬇ Markdown</button>' +
              (item.type === 'hackathon'
                ? '<button class="btn ghost" data-csv-item="' + item.id + '">⬇ CSV</button>' : '') +
              '</div></li>';
          }).join('') + '</ul></div>'
      : emptyState('▤', tx('Ekhono report nai', 'No reports yet'),
          tx('Kichu generate/judge/analyze korlei report ekhane ashbe.', 'Generate, judge or analyze something and its report appears here.'),
          'overview', tx('Overview te jao', 'Go to Overview')));
  bindGoto(root); bindItemActions(root);
  root.querySelectorAll('[data-csv-item]').forEach(b => b.addEventListener('click', () => {
    const item = getHistory().find(x => x.id === b.dataset.csvItem);
    if (item && item.data.rankings) {
      downloadText('hackathon-leaderboard.csv', rankingsCsv(item.data.rankings), 'text/csv;charset=utf-8');
      toast(tx('CSV download hocche', 'CSV downloading'), 'success');
    }
  }));
}

// ---------- Integrations (honest /api/config status) ----------
function renderIntegrations() {
  const root = $('integrationsRoot'); if (!root) return;
  const cfg = window.__swexConfig;
  const statusBadge = (on, onText, offText) =>
    '<span class="badge ' + (on ? 'on' : 'off') + '">' + (on ? '● ' + onText : '○ ' + offText) + '</span>';
  root.innerHTML = '<h2 class="section-title" style="margin-top:0">' + tx('Integrations', 'Integrations') + '</h2>' +
    (cfg === undefined
      ? '<div class="card"><div class="skeleton" style="height:22px;width:45%"></div>' +
        '<div class="skeleton" style="height:16px;margin-top:12px"></div></div>'
      : cfg === null
        ? '<div class="card"><h3 style="margin-top:0">⚠️ ' + tx('Server config pora gelo na', 'Could not read server config') + '</h3>' +
          '<p class="hint">' + tx('App ta ki `node server.js` diye cholche? Static file hishebe khulle /api/config kaj korbe na.',
            'Is the app running via `node server.js`? Opening it as a static file breaks /api/config.') + '</p>' +
          '<button class="btn" id="cfgRefresh">↻ ' + tx('Abar check koro', 'Check again') + '</button></div>'
        : '<div class="card integration-card"><span class="p-ico" style="font-size:26px" aria-hidden="true">🤖</span>' +
            '<div class="i-main"><h3 style="margin:0">AI provider ' +
              statusBadge(cfg.aiConfigured, tx('Configured', 'Configured') + (cfg.aiModel ? ' · ' + cfg.aiModel : ''), tx('Not configured', 'Not configured')) + '</h3>' +
            '<p>' + (cfg.aiConfigured
              ? tx('AI judge, deep repo analysis, Ask-Your-Repo ar AI portfolio edit chalu ache. Key server ei thake, browser e ashe na.',
                   'AI judging, deep repo analysis, Ask-Your-Repo and AI portfolio edits are on. The key stays on the server, never in the browser.')
              : tx('AI charai sob module heuristic/template diye chole (label kora thake). AI chalu korte server er .env e AI_API_KEY dao.',
                   'Every module still works with labeled heuristics/templates. Add AI_API_KEY to the server .env to enable AI.')) + '</p></div></div>' +
          '<div class="card integration-card"><span class="p-ico" style="font-size:26px" aria-hidden="true">🐙</span>' +
            '<div class="i-main"><h3 style="margin:0">GitHub token ' +
              statusBadge(cfg.githubToken, tx('Configured', 'Configured'), tx('Not configured', 'Not configured')) + '</h3>' +
            '<p>' + (cfg.githubToken
              ? tx('Rate limit onek beshi — boro hackathon (110+ team) er jonno ready.',
                   'Much higher rate limits — ready for large hackathons (110+ teams).')
              : tx('Token chara GitHub rate limit kom (60 req/hour/IP). Boro event er age .env e GITHUB_TOKEN dao.',
                   'Without a token GitHub allows ~60 req/hour/IP. Add GITHUB_TOKEN to .env before a large event.')) + '</p></div></div>' +
          '<div class="card"><h3 style="margin-top:0">' + tx('Setup (.env)', 'Setup (.env)') + '</h3>' +
            '<p class="hint">' + tx('Project root e `.env` file banao, tarpor server restart koro. Secret kokhono ei page e dekhano hoy na — shudhu configured kina.',
              'Create a `.env` file in the project root, then restart the server. Secrets are never shown here — only whether they are configured.') + '</p>' +
            '<pre class="code"># .env  (project root, server.js er pashe)\nAI_API_KEY=sk-...\nAI_BASE_URL=https://api.openai.com/v1\nAI_MODEL=gpt-4o-mini\nGITHUB_TOKEN=ghp_...</pre>' +
            '<button class="btn" id="cfgRefresh">↻ ' + tx('Status refresh koro', 'Refresh status') + '</button></div>');
  const btn = $('cfgRefresh');
  if (btn) btn.addEventListener('click', async () => {
    btn.disabled = true;
    try {
      const cfg2 = await (await fetch('/api/config')).json();
      window.__swexConfig = cfg2;
      AI_CONFIGURED = !!cfg2.aiConfigured;
      GH_TOKEN_CONFIGURED = !!cfg2.githubToken;
      const badge = $('aiBadge');
      badge.textContent = AI_CONFIGURED ? 'AI: ON (' + cfg2.aiModel + ')' : 'AI: OFF (heuristics)';
      badge.classList.toggle('on', AI_CONFIGURED);
      badge.classList.toggle('off', !AI_CONFIGURED);
      toast(tx('Status refresh hoyeche', 'Status refreshed'), 'success');
    } catch (_) {
      window.__swexConfig = null;
      toast(tx('Server config pora gelo na', 'Could not read server config'), 'error');
    }
    renderIntegrations();
  });
}

// ---------- Settings ----------
function renderSettings() {
  const root = $('settingsRoot'); if (!root) return;
  const settings = getSettings();
  const bytes = [HISTORY_KEY, ACTIVITY_KEY, SETTINGS_KEY, QUIZ_KEY, PROGRESS_KEY]
    .reduce((s, k) => s + (localStorage.getItem(k) || '').length, 0);
  root.innerHTML = '<h2 class="section-title" style="margin-top:0">' + tx('Settings', 'Settings') + '</h2>' +
    '<div class="card">' +
    '<div class="setting-row"><div class="s-main"><strong>' + tx('Theme', 'Theme') + '</strong>' +
      '<p>' + tx('Midnight dark ba premium light lavender.', 'Midnight dark or premium light lavender.') + '</p></div>' +
      '<label><span class="sr-only">Theme</span><select id="setTheme">' +
      '<option value="dark"' + (document.documentElement.dataset.theme === 'dark' ? ' selected' : '') + '>🌙 Dark</option>' +
      '<option value="light"' + (document.documentElement.dataset.theme === 'light' ? ' selected' : '') + '>☀️ Light</option></select></label></div>' +
    '<div class="setting-row"><div class="s-main"><strong>' + tx('Language / Bhasha', 'Language') + '</strong>' +
      '<p>' + tx('Interface + analysis er bhasha (Bangla⇄English).', 'Interface + analysis language (Bangla⇄English).') + '</p></div>' +
      '<label><span class="sr-only">Language</span><select id="setLang">' +
      '<option value="bn"' + (LANG === 'bn' ? ' selected' : '') + '>বাংলা (Roman Bangla)</option>' +
      '<option value="en"' + (LANG === 'en' ? ' selected' : '') + '>English</option></select></label></div>' +
    '<div class="setting-row"><div class="s-main"><strong>' + tx('Motion', 'Motion') + '</strong>' +
      '<p>' + tx('Animation komate chaile Reduce select koro (system prefers-reduced-motion o respect kore).',
        'Choose Reduce to minimize animation (system prefers-reduced-motion is also respected).') + '</p></div>' +
      '<label><span class="sr-only">Motion</span><select id="setMotion">' +
      '<option value="auto"' + (settings.motion !== 'reduce' ? ' selected' : '') + '>' + tx('Auto (system)', 'Auto (system)') + '</option>' +
      '<option value="reduce"' + (settings.motion === 'reduce' ? ' selected' : '') + '>' + tx('Reduce', 'Reduce') + '</option></select></label></div>' +
    '<div class="setting-row"><div class="s-main"><strong>' + tx('Sidebar', 'Sidebar') + '</strong>' +
      '<p>' + tx('Collapse state mone rakha hoy.', 'Collapsed state is remembered.') + '</p></div>' +
      '<button class="btn ghost" id="setSidebar">' + ($('appShell').classList.contains('collapsed')
        ? tx('Expand koro', 'Expand') : tx('Collapse koro', 'Collapse')) + '</button></div>' +
    '</div>' +
    '<div class="card"><h3 style="margin-top:0">' + tx('Local data', 'Local data') + '</h3>' +
      '<p class="hint">' + tx('History, activity, quiz score ar academy progress — sob browser localStorage e (~' +
        Math.max(1, Math.round(bytes / 1024)) + ' KB). Server e kichu save hoy na.',
        'History, activity, quiz scores and academy progress — all in browser localStorage (~' +
        Math.max(1, Math.round(bytes / 1024)) + ' KB). Nothing is stored on the server.') + '</p>' +
      '<div class="row wrap" style="margin-top:6px">' +
        '<button class="btn" id="exportData">⬇ ' + tx('Sob data JSON export', 'Export all data (JSON)') + '</button>' +
        '<button class="btn danger" id="clearData">🗑 ' + tx('Local data clear koro', 'Clear local data') + '</button>' +
      '</div></div>';
  $('setTheme').addEventListener('change', (e) => setTheme(e.target.value));
  $('setLang').addEventListener('change', (e) => {
    LANG = e.target.value; applyLang(); renderAcademy(); hkSyncMode();
  });
  $('setMotion').addEventListener('change', (e) => {
    setSetting('motion', e.target.value);
    document.documentElement.dataset.motion = e.target.value;
    if (motionReduced()) stopHeroCanvas();
    toast(tx('Motion setting save hoyeche', 'Motion setting saved'), 'success');
  });
  $('setSidebar').addEventListener('click', () => { toggleSidebar(); renderSettings(); });
  $('exportData').addEventListener('click', () => {
    downloadText('swe-x-ai-local-data.json', JSON.stringify({
      exportedAt: new Date().toISOString(), app: 'SWE-x-AI',
      history: getHistory(), activity: getActivity(), quiz: lsGet(QUIZ_KEY, {}),
      academyProgress: getProgress(), settings: getSettings(),
      lang: LANG, theme: document.documentElement.dataset.theme,
    }, null, 2), 'application/json;charset=utf-8');
    toast(tx('Data export download hocche', 'Data export downloading'), 'success');
  });
  $('clearData').addEventListener('click', () => {
    if (!confirm(tx('History, activity, quiz score ar academy progress — sob local data delete hobe. Sure?',
      'History, activity, quiz scores and academy progress will all be deleted. Sure?'))) return;
    [HISTORY_KEY, ACTIVITY_KEY, QUIZ_KEY, PROGRESS_KEY].forEach(k => localStorage.removeItem(k));
    updateNavCounts(); renderAcademy(); renderSettings(); renderHeroStats();
    logActivity(tx('Local data clear korecho', 'Cleared local data'));
    toast(tx('Local data clear hoyeche', 'Local data cleared'), 'success');
  });
}
function toggleSidebar() {
  const shell = $('appShell');
  shell.classList.toggle('collapsed');
  setSetting('sidebarCollapsed', shell.classList.contains('collapsed'));
}

// ---------- Portfolio Studio polish: templates + persistence ----------
let PF_CURRENT_ID = null;
function pfTemplateCss(template, color) {
  if (template === 'minimal') return `:root{--accent:${color};--bg:#faf9f7;--surface:#ffffff;--text:#1a1a1e;--muted:#6b6b76}
body.light{--bg:#121218;--surface:#1c1c24;--text:#f2f2f5;--muted:#a1a1b0}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font-family:Georgia,"Times New Roman",serif;background:var(--bg);color:var(--text);line-height:1.75}
.nav{position:sticky;top:0;display:flex;gap:24px;align-items:center;padding:18px 7vw;background:var(--bg);border-bottom:1px solid rgba(128,128,140,.25)}
.nav .brand{font-weight:700;font-size:19px;color:var(--text);text-decoration:none;margin-right:auto;letter-spacing:.02em}
.nav nav a{color:var(--muted);text-decoration:none;margin:0 12px;font-family:system-ui,sans-serif;font-size:14px}
.nav nav a:hover{color:var(--accent)}
#themeBtn{background:none;border:1px solid var(--muted);border-radius:999px;cursor:pointer;padding:4px 10px}
section{padding:72px 7vw;max-width:880px;margin:0 auto}
.hero{text-align:left;padding-top:110px}
.hero h1{font-size:clamp(38px,6vw,64px);margin:0;font-weight:500;letter-spacing:-.02em}.accent{color:var(--accent)}
.role{font-size:19px;color:var(--muted);font-style:italic}.about{max-width:620px}
h2{font-weight:500;border-bottom:2px solid var(--accent);display:inline-block;padding-bottom:4px}
.btn{display:inline-block;background:var(--text);color:var(--bg);padding:12px 26px;border-radius:4px;text-decoration:none;font-family:system-ui,sans-serif;font-weight:600;margin:6px 6px 6px 0}
.btn.ghost{background:transparent;border:1px solid var(--text);color:var(--text)}
.tags span{display:inline-block;border:1px solid var(--muted);border-radius:4px;padding:4px 13px;margin:4px;font-size:14px;font-family:system-ui,sans-serif}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:0}
.card{border-top:1px solid rgba(128,128,140,.3);padding:24px 18px 24px 0}
.card a{color:var(--accent);font-weight:700;text-decoration:none}
footer{text-align:center;color:var(--muted);padding:32px;font-size:14px}`;
  if (template === 'terminal') return `:root{--accent:${color};--bg:#04120a;--surface:#071b10;--text:#d7ffe2;--muted:#7fb98f}
body.light{--bg:#f2fff5;--surface:#ffffff;--text:#0a2413;--muted:#4a7a58}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font-family:ui-monospace,"Cascadia Code",Consolas,monospace;background:var(--bg);color:var(--text);line-height:1.7}
.nav{position:sticky;top:0;display:flex;gap:20px;align-items:center;padding:14px 6vw;background:var(--surface);border-bottom:1px solid var(--accent)}
.nav .brand{font-weight:800;color:var(--accent);text-decoration:none;margin-right:auto}
.nav .brand::before{content:"~/ "}
.nav nav a{color:var(--muted);text-decoration:none;margin:0 10px}.nav nav a:hover{color:var(--accent)}
#themeBtn{background:none;border:1px solid var(--accent);color:var(--accent);border-radius:6px;cursor:pointer;padding:4px 10px}
section{padding:60px 6vw;max-width:1020px;margin:0 auto}
.hero{padding-top:92px}
.hero h1{font-size:clamp(30px,5.4vw,52px);margin:0}.hero h1::before{content:"> ";color:var(--accent)}
.accent{color:var(--accent)}
.role{color:var(--muted)}.role::before{content:"// "}
h2::before{content:"## ";color:var(--accent)}
.btn{display:inline-block;background:var(--accent);color:#04120a;padding:11px 22px;border-radius:6px;text-decoration:none;font-weight:800;margin:6px 6px 6px 0}
.btn.ghost{background:transparent;border:1px solid var(--accent);color:var(--accent)}
.tags span{display:inline-block;border:1px dashed var(--accent);color:var(--accent);border-radius:6px;padding:4px 12px;margin:4px;font-size:13.5px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.card{background:var(--surface);border:1px solid rgba(127,185,143,.35);border-radius:10px;padding:20px}
.card a{color:var(--accent);font-weight:700;text-decoration:none}
footer{text-align:center;color:var(--muted);padding:28px}`;
  return null; // aurora = generated default
}
function pfApplyTemplate(d) {
  const color = /^#[0-9a-f]{6}$/i.test(d.color || '') ? d.color : '#7c5cff';
  const css = pfTemplateCss(d.template || 'aurora', color);
  if (css) portfolio.css = css;
  portfolio._meta = { name: d.name, role: d.role || '', template: d.template || 'aurora', color };
}
function savePortfolioHistory(d) {
  PF_CURRENT_ID = 'pf-' + Date.now();
  const files = { html: portfolio.html, css: portfolio.css, js: portfolio.js };
  const size = JSON.stringify(files).length;
  saveHistoryItem({
    id: PF_CURRENT_ID, type: 'portfolio', ts: Date.now(),
    title: (d.name || 'Portfolio') + ' — ' + tx('Portfolio', 'Portfolio'),
    summary: (d.role || '') + ' · ' + (d.template || 'aurora') + ' template',
    data: { name: d.name, role: d.role || '', template: d.template || 'aurora',
            color: d.color || '#7c5cff', files: size < 180000 ? files : null },
  });
  logActivity(tx('Portfolio baniyecho: ', 'Built a portfolio: ') + (d.name || ''));
  toast(tx('Portfolio ready + My Projects e save hoyeche', 'Portfolio ready + saved to My Projects'), 'success');
}
function updatePortfolioHistory() {
  if (!PF_CURRENT_ID || !portfolio) return;
  const item = getHistory().find(x => x.id === PF_CURRENT_ID);
  if (!item) return;
  const files = { html: portfolio.html, css: portfolio.css, js: portfolio.js };
  if (JSON.stringify(files).length < 180000) item.data.files = files;
  saveHistoryItem(item);
}

// ---------- Hackathon: export bar + persistence ----------
function hkSortedResults() {
  const { ctx, results } = HK_LAST_RUN;
  return [...results].filter(Boolean).sort((a, b) => ctx.mode === 'statement'
    ? (b.scored ? b.scored.total : -1) - (a.scored ? a.scored.total : -1)
    : b.total - a.total);
}
function hkRankings() {
  const { ctx } = HK_LAST_RUN;
  return hkSortedResults().map((r, i) => ({
    rank: i + 1, team: r.team, project: r.project ? r.project.name : '',
    url: r.project ? r.project.url : (r.url || ''),
    total: r.error ? null : (ctx.mode === 'statement' ? (r.scored ? r.scored.total : null) : r.total),
    req: r.scored ? r.scored.reqEarned : null,
    quality: r.scored ? r.scored.qualityEarned : null,
    error: r.error || '',
  }));
}
function hkInjectExportBar() {
  if (!HK_LAST_RUN || $('hkExportBar')) return;
  const card = $('hkResults').querySelector('.card');
  if (!card) return;
  const bar = document.createElement('div');
  bar.className = 'row wrap'; bar.id = 'hkExportBar'; bar.style.marginTop = '0';
  bar.innerHTML = '<button class="btn" id="hkCsvBtn">⬇ ' + tx('Leaderboard CSV', 'Leaderboard CSV') + '</button>' +
    '<button class="btn ghost" id="hkMdBtn">⬇ ' + tx('Report Markdown', 'Report (Markdown)') + '</button>';
  card.insertBefore(bar, card.children[1] || null);
  $('hkCsvBtn').addEventListener('click', () => {
    downloadText('hackathon-leaderboard.csv', rankingsCsv(hkRankings()), 'text/csv;charset=utf-8');
    toast(tx('CSV download hocche', 'CSV downloading'), 'success');
  });
  $('hkMdBtn').addEventListener('click', () => {
    const item = getHistory().find(x => x.id === HK_LAST_RUN.ctx.runId);
    if (item) downloadText(reportFileName(item), reportMarkdown(item));
    toast(tx('Report download hocche', 'Report downloading'), 'success');
  });
}
function saveHackathonHistory() {
  if (!HK_LAST_RUN) return;
  const { ctx } = HK_LAST_RUN;
  const rankings = hkRankings();
  const ok = rankings.filter(r => r.total != null);
  const winner = ok[0];
  const scale = ctx.mode === 'statement' ? ctx.totalMarks : 100;
  saveHistoryItem({
    id: ctx.runId, type: 'hackathon', ts: Date.now(),
    title: tx('Hackathon judging', 'Hackathon judging') + ' — ' + ctx.allTeams.length + ' ' + tx('team', 'teams'),
    summary: (ctx.mode === 'statement' ? tx('Problem statement mode', 'Problem-statement mode')
             : tx('General 10-test mode', 'General 10-test mode')) +
             (winner ? ' · 🏆 ' + winner.team + ' (' + winner.total + '/' + scale + ')' : ''),
    score: winner ? Math.round(winner.total / scale * 100) : null,
    data: { mode: ctx.mode, topN: ctx.topN, totalMarks: ctx.totalMarks, rankings,
            scores: ok.map(r => Math.round(r.total / scale * 100)) },
  });
  logActivity(tx('Hackathon judge korecho: ', 'Judged a hackathon: ') + ok.length + '/' +
    ctx.allTeams.length + tx(' team', ' teams') + (winner ? ' · 🏆 ' + winner.team : ''));
  toast(tx('Judging shesh + save hoyeche', 'Judging finished + saved'), ok.length ? 'success' : 'error');
}

// ---------- Repo Intelligence polish ----------
const RA_REGISTRY = [];
function raRegister(p) { RA_REGISTRY.push(p); return RA_REGISTRY.length - 1; }
function archLayers(p) {
  const f = p.files, readme = (p.readme || '').toLowerCase();
  const pick = (re, n = 2) => f.filter(x => re.test(x)).slice(0, n);
  const layers = [];
  const ui = pick(/(^|\/)(components|pages|views)\/|\.(jsx|tsx|vue)$|(^|\/)index\.html$/i);
  const api = pick(/(^|\/)(routes|controllers|api)\/|(^|\/)(server|app|main|manage)\.(js|ts|py)$/i);
  const db = pick(/prisma\/|migrations\/|models\/|schema\.sql$|mongoose|sequelize|typeorm/i);
  const extNames = ['openai', 'stripe', 'firebase', 'supabase', 'twilio', 'cloudinary', 'socket.io', 'redis']
    .filter(n => f.some(x => x.toLowerCase().includes(n)) || readme.includes(n));
  const infra = pick(/(^|\/)Dockerfile|docker-compose\.ya?ml$|\.github\/workflows\//);
  if (ui.length) layers.push({ title: 'Frontend / UI', sub: ui.join(' · ') });
  if (api.length) layers.push({ title: 'API / Server', sub: api.join(' · ') });
  if (!ui.length && !api.length) {
    const entries = entryPoints(p);
    layers.push({ title: tx('Application', 'Application'),
      sub: entries.length ? entries.slice(0, 2).join(' · ') : p.files.length + ' files' });
  }
  if (db.length) layers.push({ title: 'Database / Models', sub: db.join(' · ') });
  if (extNames.length) layers.push({ title: tx('External services', 'External services'), sub: extNames.join(' · ') });
  if (infra.length) layers.push({ title: 'Docker / CI', sub: infra.join(' · ') });
  return layers;
}
function archDiagramHtml(p) {
  const layers = [{ title: tx('User', 'User'), sub: tx('browser / client', 'browser / client') },
    ...archLayers(p)];
  const bw = 196, bh = 64, gap = 46, pad = 12;
  const w = pad * 2 + layers.length * bw + (layers.length - 1) * gap;
  const h = bh + pad * 2 + 8;
  const trunc = (s, n) => s.length > n ? s.slice(0, n - 1) + '…' : s;
  let svg = '<div class="arch-diagram"><svg viewBox="0 0 ' + w + ' ' + h +
    '" role="img" aria-label="Architecture diagram">';
  layers.forEach((layer, i) => {
    const x = pad + i * (bw + gap), y = pad;
    if (i > 0) {
      const x1 = x - gap, x2 = x, ym = y + bh / 2;
      svg += '<path class="arch-edge" d="M' + x1 + ' ' + ym + ' L' + (x2 - 7) + ' ' + ym + '"/>' +
        '<path class="arch-edge" d="M' + (x2 - 12) + ' ' + (ym - 4) + ' L' + (x2 - 4) + ' ' + ym +
        ' L' + (x2 - 12) + ' ' + (ym + 4) + '"/>';
    }
    svg += '<g class="arch-node"><rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="13"/>' +
      '<text x="' + (x + bw / 2) + '" y="' + (y + 27) + '" text-anchor="middle">' + esc(trunc(layer.title, 26)) + '</text>' +
      '<text class="arch-sub" x="' + (x + bw / 2) + '" y="' + (y + 47) + '" text-anchor="middle">' +
      esc(trunc(layer.sub, 34)) + '</text></g>';
  });
  return svg + '</svg></div><p class="hint">' +
    tx('Shudhu detected evidence theke node banano — ja pawa jay nai ta dekhano hoy nai.',
       'Nodes come only from detected evidence — nothing undetected is drawn.') + '</p>';
}
const SECRET_PATTERNS = [
  { label: 'AWS access key', re: /AKIA[0-9A-Z]{16}/, level: 'confirmed' },
  { label: 'GitHub token', re: /gh[pousr]_[A-Za-z0-9_]{20,}/, level: 'confirmed' },
  { label: 'OpenAI-style API key', re: /sk-[A-Za-z0-9_-]{20,}/, level: 'confirmed' },
  { label: 'Private key block', re: /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/, level: 'confirmed' },
  { label: 'Hardcoded secret assignment', level: 'potential',
    re: /(api[_-]?key|secret|password|passwd|auth[_-]?token)\s*[:=]\s*['"](?!your[-_]|xxx|example|<|\.\.\.)[^'"]{8,}['"]/i },
];
function securityFindings(p, extraFiles = []) {
  const findings = [];
  const f = p.files;
  const envFiles = f.filter(x => /(^|\/)\.env(\.[^/]+)?$/.test(x) &&
    !/\.(example|sample|template|dist)$/.test(x));
  if (envFiles.length) findings.push({ level: 'confirmed',
    title: tx('.env file repo te committed', '.env file committed to the repo'),
    detail: envFiles.join(', ') + ' — ' + tx(
      'secret thakle ekhoni rotate kore .gitignore e .env dao. (Value dekhano hocche na.)',
      'if it holds secrets, rotate them now and gitignore .env. (Values are never shown.)') });
  const keyFiles = f.filter(x => /(^|\/)(id_rsa|id_ed25519)(\.pub)?$|\.(pem|key|p12|pfx)$/i.test(x) &&
    !/\.pub$/.test(x));
  if (keyFiles.length) findings.push({ level: 'confirmed',
    title: tx('Private key file repo te ache', 'Private key file present in repo'),
    detail: keyFiles.join(', ') + ' — ' + tx('key rotate kore repo theke soraw.', 'rotate the key and remove it from the repo.') });
  const credFiles = f.filter(x => /(^|\/)(credentials\.json|service-account[^/]*\.json)$/i.test(x));
  if (credFiles.length) findings.push({ level: 'potential',
    title: tx('Credentials file pawa geche', 'Credentials file found'),
    detail: credFiles.join(', ') + ' — ' + tx(
      'vitore real secret ache kina check koro (ekhane value pora/dekhano hoy nai).',
      'check whether it holds real secrets (values were not read or shown here).') });
  const sources = [{ path: 'README', content: p.readme || '' },
    ...(p.keyFiles || []), ...extraFiles];
  for (const src of sources) {
    if (!src.content) continue;
    for (const pat of SECRET_PATTERNS) {
      if (pat.re.test(src.content)) findings.push({ level: pat.level,
        title: pat.label + ' — ' + src.path,
        detail: tx('Pattern match koreche; ashol value redact kora (dekhano hoy nai). Real hole rotate koro.',
                   'Pattern matched; the actual value is redacted (never shown). Rotate it if real.') });
    }
  }
  if (!has(f, /(^|\/)\.gitignore$/)) findings.push({ level: 'potential',
    title: tx('.gitignore nai', 'No .gitignore'),
    detail: tx('.env / node_modules accidentally commit howar risk thake.', '.env / node_modules can be committed by accident.') });
  if (!findings.length) findings.push({ level: 'ok',
    title: tx('Scan kora evidence e secret pattern pawa jay nai', 'No secret patterns in scanned evidence'),
    detail: tx('File path + README' + (extraFiles.length ? ' + key config file' : '') +
      ' scan kora hoyeche. Puro code scan na — tai eta guarantee na.',
      'Scanned file paths + README' + (extraFiles.length ? ' + key config files' : '') +
      '. This is not a full code scan — not a guarantee.') });
  return findings;
}
function securityHtml(p, extraFiles = []) {
  const icon = { confirmed: '🔴', potential: '🟡', ok: '🟢' };
  const label = { confirmed: tx('Confirmed', 'Confirmed'), potential: tx('Potential', 'Potential'), ok: tx('OK', 'OK') };
  return '<ul class="security-list">' + securityFindings(p, extraFiles).map(x =>
    '<li class="security-item ' + x.level + '"><span aria-hidden="true">' + icon[x.level] + '</span>' +
    '<div><strong>' + esc(x.title) + '</strong> <span class="tag">' + label[x.level] + '</span>' +
    '<p>' + esc(x.detail) + '</p></div></li>').join('') + '</ul>';
}
function askRepoHtml(idx) {
  if (!AI_CONFIGURED) return '<div class="ask-repo"><strong>💬 ' + tx('Ask Your Repo', 'Ask Your Repo') + '</strong>' +
    '<p class="hint">' + tx('AI configure kora nai bole ei feature bondho — banano answer deya hobe na. ',
      'Disabled because AI is not configured — no fabricated answers. ') +
    '<button class="btn ghost" data-goto="integrations">' + tx('Setup dekho', 'See setup') + '</button></p>' +
    '<div class="row"><input disabled placeholder="' + tx('AI key lagbe…', 'Needs an AI key…') +
    '" aria-label="Ask your repo (disabled)"><button class="btn" disabled>' + tx('Ask', 'Ask') + '</button></div></div>';
  return '<div class="ask-repo"><strong>💬 ' + tx('Ask Your Repo', 'Ask Your Repo') + '</strong>' +
    '<p class="hint">' + tx('Answer shudhu fetched evidence (file list + README + key file) theke, file citation shoho.',
      'Answers come only from fetched evidence (file list + README + key files), with file citations.') + '</p>' +
    '<div class="row"><label class="grow" style="margin:0"><span class="sr-only">Question</span>' +
    '<input class="ask-input" data-ra-idx="' + idx + '" placeholder="' +
    tx('jemon: auth kivabe kaj kore?', 'e.g. how does auth work?') + '"></label>' +
    '<button class="btn primary ask-btn" data-ra-idx="' + idx + '">' + tx('Ask', 'Ask') + '</button></div>' +
    '<div class="ask-answer hidden" data-ra-idx="' + idx + '" aria-live="polite"></div></div>';
}
async function raFetchSecurityFiles(p) {
  if (!p.owner || !p.repo) return [];
  const wanted = p.files.filter(f =>
    /(^|\/)(\.gitignore|docker-compose\.ya?ml|\.env\.example|package\.json|config\.(js|ts|json))$/.test(f)).slice(0, 5);
  const out = [];
  for (const path of wanted) {
    try {
      const data = await gh('/repos/' + p.owner + '/' + p.repo + '/contents/' +
        path.split('/').map(encodeURIComponent).join('/') + '?ref=' + encodeURIComponent(p.branch || 'main'));
      if (!data.content) continue;
      const binary = atob(data.content.replace(/\n/g, ''));
      out.push({ path, content: new TextDecoder()
        .decode(Uint8Array.from(binary, c => c.charCodeAt(0))).slice(0, 6000) });
    } catch (_) { /* security deepening is best-effort; path scan already shown */ }
  }
  return out;
}
function raAfterRender(projects, mode) {
  bindGoto($('raResults'));
  document.querySelectorAll('.ask-btn').forEach(btn => {
    if (btn._bound) return; btn._bound = true;
    btn.addEventListener('click', async () => {
      const idx = btn.dataset.raIdx;
      const p = RA_REGISTRY[idx];
      const input = document.querySelector('.ask-input[data-ra-idx="' + idx + '"]');
      const answer = document.querySelector('.ask-answer[data-ra-idx="' + idx + '"]');
      const q = input.value.trim();
      if (!p || !q) return;
      btn.disabled = true;
      answer.classList.remove('hidden');
      answer.innerHTML = '<span class="spinner"></span>' + tx('Evidence pore answer dicche…', 'Reading evidence…');
      const keyFiles = p.keyFiles && p.keyFiles.length ? p.keyFiles : await raFetchSecurityFiles(p);
      const reply = await askAI(
        'Answer questions about a repository ONLY from the evidence given. Cite file paths in [brackets] for every claim. ' +
        'If the evidence does not contain the answer, say so plainly. Answer in ' +
        (LANG === 'bn' ? 'Roman Bangla (Banglish)' : 'English') + '.',
        'Question: ' + q + '\nProject: ' + p.name + '\nDescription: ' + (p.description || '') +
        '\nFiles (' + p.files.length + '): ' + p.files.slice(0, 220).join(', ') +
        '\nREADME excerpt: ' + (p.readme || '').slice(0, 3500) +
        '\nKey files:\n' + keyFiles.map(f => '--- ' + f.path + ' ---\n' + f.content.slice(0, 1500)).join('\n').slice(0, 6000), { timeoutMs: 45000, retries: 1 });
      answer.textContent = reply || tx(
        'AI answer pawa gelo na (provider error/timeout). Evidence theke baniye bola hobe na — abar try koro.',
        'No AI answer (provider error/timeout). Nothing will be invented — try again.');
      btn.disabled = false;
    });
  });
  // Deepen security scan with key config contents (GitHub only, best-effort).
  projects.forEach(async ({ p }) => {
    if (p.source !== 'github') return;
    const extra = await raFetchSecurityFiles(p);
    if (!extra.length) return;
    p.keyFiles = extra;
    document.querySelectorAll('.security-slot').forEach(slot => {
      if (RA_REGISTRY[slot.dataset.raIdx] === p) slot.innerHTML = securityHtml(p, extra);
    });
  });
  const real = projects.filter(x => x.p.source !== 'fullstack');
  const first = real[0] && real[0].p;
  if (!first) return;
  const score = readinessScore(productionChecks(first));
  saveHistoryItem({
    id: 'ra-' + Date.now(), type: 'analysis', ts: Date.now(),
    title: real.map(x => x.p.name).join(' vs '),
    summary: mode + ' · ' + tx('readiness', 'readiness') + ' ' + score + '/100 · ' +
      detectStack(first).slice(0, 3).join(', '),
    score,
    data: { mode, projects: real.map(x => ({
      name: x.p.name, url: x.p.url || '', files: x.p.files.length,
      stack: detectStack(x.p), score: readinessScore(productionChecks(x.p)),
    })) },
  });
  logActivity(tx('Repo analyze korecho: ', 'Analyzed repo: ') + real.map(x => x.p.name).join(', '));
  toast(tx('Analysis shesh + save hoyeche', 'Analysis finished + saved'), 'success');
}
function compareSummaryHtml(a, b) {
  const bn = LANG === 'bn';
  const check = (p, key) => productionChecks(p).find(c => c.key === key).pass;
  const rows = [
    [tx('Production readiness', 'Production readiness'),
      readinessScore(productionChecks(a)) + '/100', readinessScore(productionChecks(b)) + '/100',
      readinessScore(productionChecks(a)) - readinessScore(productionChecks(b))],
    [tx('File songkhya', 'Files'), a.files.length, b.files.length, a.files.length - b.files.length],
    ['Stack', detectStack(a).join(', ') || '—', detectStack(b).join(', ') || '—', 0],
    ['⭐ Stars', a.stars || 0, b.stars || 0, (a.stars || 0) - (b.stars || 0)],
    ['README', check(a, 'readme') ? '✓' : '✗', check(b, 'readme') ? '✓' : '✗', 0],
    ['Tests', check(a, 'tests') ? '✓' : '✗', check(b, 'tests') ? '✓' : '✗', 0],
    ['CI/CD', check(a, 'ci') ? '✓' : '✗', check(b, 'ci') ? '✓' : '✗', 0],
    ['Docker', check(a, 'docker') ? '✓' : '✗', check(b, 'docker') ? '✓' : '✗', 0],
  ];
  const cell = (v, win) => '<td>' + (win ? '<strong class="pass">' + esc(v) + ' ▲</strong>' : esc(v)) + '</td>';
  return '<div class="card"><h2>⚖️ ' + (bn ? 'Side-by-side comparison' : 'Side-by-side comparison') + '</h2>' +
    '<div class="table-scroll"><table><thead><tr><th>' + tx('Metric', 'Metric') + '</th><th>A · ' +
    esc(a.name) + '</th><th>B · ' + esc(b.name) + '</th></tr></thead><tbody>' +
    rows.map(r => '<tr><td><b>' + esc(r[0]) + '</b></td>' + cell(r[1], r[3] > 0) + cell(r[2], r[3] < 0) + '</tr>').join('') +
    '</tbody></table></div><p class="hint">' +
    tx('▲ = ei metric e agay. Niche dui repo er full analysis ache.',
       '▲ = ahead on that metric. Full analysis of both repos follows.') + '</p></div>';
}

// ---------- Academy analytics + quiz ----------
function renderAcademyAnalytics() {
  const root = $('academyAnalytics');
  if (!root || !window.ACADEMY) return;
  const quiz = lsGet(QUIZ_KEY, {});
  root.innerHTML = '<div class="kv">' + window.ACADEMY.map(path => {
    const s = pathStats(path);
    const q = quiz[path.id];
    return '<div><small>' + path.icon + ' ' + esc(L(path.title)) + '</small>' +
      '<b>' + s.pct + '%</b><div class="bar"><div style="width:' + s.pct + '%"></div></div>' +
      '<small>' + s.done + '/' + s.total + ' ' + tx('step', 'steps') +
      (q ? ' · 🧪 quiz ' + q.score + '/' + q.total : ' · 🧪 quiz ' + tx('baki', 'not taken')) + '</small></div>';
  }).join('') + '</div>';
}
function quizHtml(path) {
  const questions = (window.ACADEMY_QUIZ || {})[path.id];
  if (!questions || !questions.length) return '';
  const saved = lsGet(QUIZ_KEY, {})[path.id];
  return '<div class="quiz" id="quiz-' + path.id + '"><h3 style="margin-top:0">🧪 ' +
    tx('Quiz — nijeke test koro', 'Quiz — test yourself') + ' (' + questions.length + ' ' +
    tx('question', 'questions') + ')</h3>' +
    (saved ? '<p class="hint">' + tx('Last score: ', 'Last score: ') + '<strong>' + saved.score + '/' +
      saved.total + '</strong> · ' + fmtDate(saved.ts) + '</p>' : '') +
    questions.map((q, qi) => '<div class="quiz-q" data-qi="' + qi + '"><strong>' + (qi + 1) + '. ' +
      esc(L(q.q)) + '</strong>' +
      q.options.map((opt, oi) => '<label class="quiz-opt"><input type="radio" name="quiz-' + path.id + '-' + qi +
        '" value="' + oi + '"><span>' + esc(L(opt)) + '</span></label>').join('') +
      '<div class="quiz-why hidden"></div></div>').join('') +
    '<div class="row wrap"><button class="btn primary" id="quizCheck-' + path.id + '">' +
    tx('Answer check koro', 'Check answers') + '</button>' +
    '<strong id="quizResult-' + path.id + '" aria-live="polite"></strong></div></div>';
}
function bindQuiz(path) {
  const btn = $('quizCheck-' + path.id);
  if (!btn) return;
  const questions = (window.ACADEMY_QUIZ || {})[path.id] || [];
  btn.addEventListener('click', () => {
    let score = 0, answered = 0;
    questions.forEach((q, qi) => {
      const wrap = document.querySelector('#quiz-' + path.id + ' .quiz-q[data-qi="' + qi + '"]');
      const picked = wrap.querySelector('input[type=radio]:checked');
      wrap.querySelectorAll('.quiz-opt').forEach((opt, oi) => {
        opt.classList.toggle('correct', oi === q.answer);
        opt.classList.toggle('wrong', !!picked && Number(picked.value) === oi && oi !== q.answer);
      });
      const why = wrap.querySelector('.quiz-why');
      why.classList.remove('hidden');
      why.textContent = (picked && Number(picked.value) === q.answer ? '✓ ' : '✗ ') + L(q.why);
      if (picked) { answered++; if (Number(picked.value) === q.answer) score++; }
    });
    if (answered < questions.length) {
      $('quizResult-' + path.id).textContent = tx(
        'Sob question er answer dao (' + answered + '/' + questions.length + ' hoyeche)',
        'Answer every question (' + answered + '/' + questions.length + ' done)');
      return;
    }
    const all = lsGet(QUIZ_KEY, {});
    all[path.id] = { score, total: questions.length, ts: Date.now() };
    lsSet(QUIZ_KEY, all);
    $('quizResult-' + path.id).textContent = tx('Score: ', 'Score: ') + score + '/' + questions.length;
    logActivity(tx('Quiz diyecho: ', 'Took a quiz: ') + L(path.title) + ' — ' + score + '/' + questions.length);
    toast(tx('Quiz score save hoyeche: ', 'Quiz score saved: ') + score + '/' + questions.length,
      score === questions.length ? 'success' : 'info');
    renderAcademyAnalytics();
  });
}

// ---------- Problem Builder structured output ----------
function pbStructuredData(requirements, marking) {
  const text = requirements.join(' ').toLowerCase();
  const hasKw = (...words) => words.some(w => text.includes(w));
  const stories = requirements.slice(0, 8).map(r =>
    'As a user, I can ' + r.replace(/^(the system (must|should|shall)|users? (must|should|can)|must|should)\s+/i, '')
      .replace(/\.$/, '').toLowerCase() + ', so the requirement is demonstrably met.');
  const arch = ['Frontend: responsive web UI (component-based), one screen per major requirement.'];
  arch.push(hasKw('api', 'backend', 'server', 'database', 'login', 'auth', 'payment', 'order', 'booking')
    ? 'Backend: REST API with auth middleware, validation and structured error responses.'
    : 'Backend: lightweight REST API (add only if data must persist/share).');
  if (hasKw('database', 'store', 'save', 'history', 'record', 'order', 'booking', 'profile'))
    arch.push('Database: relational tables per core entity + migrations + seed data for demo.');
  if (hasKw('ai', 'ml', 'predict', 'recommend', 'chatbot', 'vision', 'nlp'))
    arch.push('AI service: model behind an API endpoint; keys server-side; log predictions.');
  if (hasKw('realtime', 'real-time', 'chat', 'notification', 'live'))
    arch.push('Realtime: WebSocket channel for live updates/notifications.');
  if (hasKw('payment', 'bkash', 'nagad', 'stripe', 'checkout'))
    arch.push('Payments: sandbox gateway integration + webhook verification; never store card data.');
  arch.push('Deployment: Docker + one-command run; .env.example documents every variable.');
  const slug = (r) => r.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/)
    .filter(w => w.length > 3 && !['must', 'should', 'system', 'user', 'users', 'feature'].includes(w))
    .slice(0, 2).join('-') || 'resource';
  const api = [...new Set(requirements.slice(0, 8).map(slug))].map(s =>
    'GET /api/' + s + ' · POST /api/' + s + ' · GET /api/' + s + '/:id');
  const chunk = Math.max(1, Math.ceil(requirements.length / 3));
  const milestones = [
    'M1 — Skeleton: repo, UI shell, routing, data model, run guide.',
    'M2 — Core: ' + requirements.slice(0, chunk).join('; '),
    'M3 — Complete: ' + (requirements.slice(chunk).join('; ') || 'remaining requirements + polish'),
    'M4 — Ship: tests, README with screenshots, demo script mapped to marking criteria.',
  ];
  const testing = requirements.map(r => 'Verify end-to-end: ' + r)
    .concat(marking.map(m => 'Marking check: ' + m))
    .concat(['Empty/error states handled (no blank screens)', 'Mobile viewport checked (360px)',
             'Fresh-clone run: README steps work on a clean machine']);
  return { stories, arch, api, milestones, testing };
}
function pbStructuredHtml(requirements, marking) {
  const d = pbStructuredData(requirements, marking);
  const bn = LANG === 'bn';
  const section = (title, items) => '<div class="pb-section"><h3>' + title + '</h3><ul>' +
    items.map(i => '<li>' + esc(i) + '</li>').join('') + '</ul></div>';
  return '<h3>' + (bn ? '🏗️ Structured build plan' : '🏗️ Structured build plan') + '</h3>' +
    '<div class="pb-sections">' +
    section(bn ? '👤 User stories' : '👤 User stories', d.stories) +
    section(bn ? '🏛️ Architecture' : '🏛️ Architecture', d.arch) +
    section(bn ? '🔌 API endpoints (suggested)' : '🔌 API endpoints (suggested)', d.api) +
    section(bn ? '🏁 Milestones' : '🏁 Milestones', d.milestones) +
    section(bn ? '🧪 Testing checklist' : '🧪 Testing checklist', d.testing) +
    '</div><p class="hint">' + (bn
      ? 'User story/API/architecture requirement theke heuristic vabe sajano — nijer design diye verify kore nio.'
      : 'Stories/API/architecture are heuristic derivations from the requirements — verify against your own design.') + '</p>';
}
function pbPlanMarkdown(title, requirements, marking, aiPlan) {
  const d = pbStructuredData(requirements, marking);
  const list = (items, check) => items.map(i => (check ? '- [ ] ' : '- ') + i).join('\n');
  return ['# ' + title, '', '## Requirements', list(requirements, true), '',
    '## Marking criteria coverage', list(marking, true), '',
    '## User stories', list(d.stories), '',
    '## Architecture', list(d.arch), '',
    '## API endpoints (suggested)', list(d.api.map(a => '`' + a + '`')), '',
    '## Milestones', list(d.milestones), '',
    '## Testing checklist', list(d.testing, true),
    aiPlan ? '\n## AI build plan\n\n' + aiPlan : '',
    '', '---', 'Generated by SWE-x-AI Problem Statement Builder.'].join('\n');
}
function saveBuilderHistory(title, requirements, marking, starterFiles, statement) {
  const size = JSON.stringify(starterFiles).length;
  saveHistoryItem({
    id: 'pb-' + Date.now(), type: 'builder', ts: Date.now(), title,
    summary: requirements.length + ' ' + tx('requirement', 'requirements') + ' · ' +
      marking.length + ' ' + tx('marking criteria', 'marking criteria'),
    data: { requirements, marking, statement: statement.slice(0, 4000),
            files: size < 180000 ? starterFiles : null },
  });
  logActivity(tx('Problem statement plan baniyecho: ', 'Built a problem-statement plan: ') + title);
  toast(tx('Plan ready + My Projects e save hoyeche', 'Plan ready + saved to My Projects'), 'success');
}

// ---------- global search + command palette (real local data) ----------
function searchIndex() {
  const items = [];
  Object.keys(VIEWS).forEach(v => items.push({
    icon: '◈', title: VIEWS[v](), hint: tx('View', 'View'), run: () => showView(v),
  }));
  (window.ACADEMY || []).forEach(path => items.push({
    icon: path.icon, title: L(path.title), hint: tx('Academy path', 'Academy path'),
    run: () => { showView('academy'); openPath = path.id; renderAcademyDetail(); },
  }));
  getHistory().forEach(item => items.push({
    icon: (TYPE_META[item.type] || {}).icon || '▦', title: item.title,
    hint: (TYPE_META[item.type] || {}).label ? TYPE_META[item.type].label() : item.type,
    run: () => openHistoryItem(item.id),
  }));
  return items;
}
function paletteActions() {
  const go = (view, focus) => () => showView(view, { focus });
  return [
    ...Object.keys(VIEWS).map(v => ({
      icon: '◈', title: tx('Jao: ', 'Go to ') + VIEWS[v](), hint: tx('Navigate', 'Navigate'),
      run: () => showView(v),
    })),
    { icon: '🎨', title: tx('Notun portfolio shuru koro', 'Start a new portfolio'), hint: 'Portfolio',
      run: go('portfolio', 'pfInstruction') },
    { icon: '🏆', title: tx('Hackathon judging shuru koro', 'Start hackathon judging'), hint: 'Hackathon',
      run: go('hackathon', 'judgeBtn') },
    { icon: '📥', title: tx('Bulk team import khulo', 'Open bulk team import'), hint: 'Hackathon',
      run: () => { showView('hackathon'); $('hkBulkBox').open = true; $('hkBulk').focus(); } },
    { icon: '🔍', title: tx('Repo analyze koro', 'Analyze a repository'), hint: 'Repos',
      run: go('analysis', 'raUrl') },
    { icon: '🧩', title: tx('Problem statement build koro', 'Build from a problem statement'), hint: 'Builder',
      run: go('builder', 'pbText') },
    { icon: '🎓', title: tx('Academy quiz dao', 'Take an Academy quiz'), hint: 'Academy',
      run: () => { showView('academy'); if (!openPath && window.ACADEMY) { openPath = window.ACADEMY[0].id; renderAcademyDetail(); } } },
    { icon: '🌙', title: tx('Theme toggle (dark/light)', 'Toggle theme (dark/light)'), hint: tx('Action', 'Action'),
      run: () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark') },
    { icon: 'বা', title: tx('Bhasha toggle (Bangla/English)', 'Toggle language (Bangla/English)'), hint: tx('Action', 'Action'),
      run: () => $('langToggle').click() },
    { icon: '⇤', title: tx('Sidebar collapse/expand', 'Collapse/expand sidebar'), hint: tx('Action', 'Action'),
      run: toggleSidebar },
    { icon: '⬇', title: tx('Sob local data export (JSON)', 'Export all local data (JSON)'), hint: tx('Action', 'Action'),
      run: () => { showView('settings'); setTimeout(() => { const b = $('exportData'); if (b) b.click(); }, 80); } },
  ];
}
function bindSearch() {
  const input = $('globalSearch'), box = $('searchResults');
  if (!input) return;
  let results = [], sel = -1;
  const close = () => { box.classList.add('hidden'); input.setAttribute('aria-expanded', 'false'); sel = -1; };
  const render = () => {
    const q = input.value.trim().toLowerCase();
    results = searchIndex().filter(x => !q || x.title.toLowerCase().includes(q)).slice(0, 9);
    box.innerHTML = results.length
      ? results.map((r, i) => '<button class="search-item' + (i === sel ? ' sel' : '') +
          '" role="option" data-i="' + i + '"><span aria-hidden="true">' + r.icon + '</span>' +
          esc(r.title) + '<small>' + esc(r.hint) + '</small></button>').join('')
      : '<div class="search-empty">' + tx('Kichu pawa gelo na — saved project, academy path ba view search koro.',
          'No matches — search saved projects, academy paths, or views.') + '</div>';
    box.classList.remove('hidden');
    input.setAttribute('aria-expanded', 'true');
    box.querySelectorAll('.search-item').forEach(b => b.addEventListener('click', () => {
      const r = results[Number(b.dataset.i)]; close(); input.value = ''; if (r) r.run();
    }));
  };
  input.addEventListener('input', () => { sel = -1; render(); });
  input.addEventListener('focus', render);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      sel = e.key === 'ArrowDown' ? Math.min(results.length - 1, sel + 1) : Math.max(0, sel - 1);
      render();
    } else if (e.key === 'Enter' && results[sel >= 0 ? sel : 0]) {
      const r = results[sel >= 0 ? sel : 0]; close(); input.value = ''; r.run();
    } else if (e.key === 'Escape') { close(); input.blur(); }
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.global-search')) close();
  });
}
let paletteSel = 0, paletteResults = [];
function openPalette() {
  $('paletteOverlay').classList.remove('hidden');
  const input = $('paletteInput');
  input.value = ''; paletteSel = 0;
  renderPalette('');
  setTimeout(() => input.focus(), 30);
}
function closePalette() { $('paletteOverlay').classList.add('hidden'); }
function renderPalette(q) {
  const query = q.trim().toLowerCase();
  paletteResults = [...paletteActions(), ...searchIndex().filter(x => x.hint !== tx('View', 'View'))]
    .filter(x => !query || x.title.toLowerCase().includes(query)).slice(0, 12);
  paletteSel = Math.min(paletteSel, Math.max(0, paletteResults.length - 1));
  $('paletteList').innerHTML = paletteResults.length
    ? paletteResults.map((r, i) => '<li class="palette-item' + (i === paletteSel ? ' sel' : '') +
        '" role="option" aria-selected="' + (i === paletteSel) + '" data-i="' + i + '">' +
        '<span aria-hidden="true">' + r.icon + '</span>' + esc(r.title) +
        '<small>' + esc(r.hint) + '</small></li>').join('')
    : '<li class="search-empty">' + tx('Kono command mile nai.', 'No matching commands.') + '</li>';
  $('paletteList').querySelectorAll('.palette-item').forEach(li =>
    li.addEventListener('click', () => runPalette(Number(li.dataset.i))));
}
function runPalette(i) {
  const r = paletteResults[i];
  closePalette();
  if (r) r.run();
}
function bindPalette() {
  $('paletteBtn').addEventListener('click', openPalette);
  $('paletteOverlay').addEventListener('click', (e) => {
    if (e.target === $('paletteOverlay')) closePalette();
  });
  $('paletteInput').addEventListener('input', (e) => { paletteSel = 0; renderPalette(e.target.value); });
  $('paletteInput').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); paletteSel = Math.min(paletteResults.length - 1, paletteSel + 1); renderPalette(e.target.value); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); paletteSel = Math.max(0, paletteSel - 1); renderPalette(e.target.value); }
    else if (e.key === 'Enter') runPalette(paletteSel);
    else if (e.key === 'Escape') closePalette();
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      $('paletteOverlay').classList.contains('hidden') ? openPalette() : closePalette();
    }
  });
}

// ---------- init ----------
function initApp() {
  window.__swexRerender = () => {
    updateNavCounts();
    $('viewTitle').textContent = VIEWS[CURRENT_VIEW]();
    renderHeroStats();
    if (CURRENT_VIEW === 'overview') renderOverview();
    if (CURRENT_VIEW === 'projects') renderProjects();
    if (CURRENT_VIEW === 'reports') renderReports();
    if (CURRENT_VIEW === 'integrations') renderIntegrations();
    if (CURRENT_VIEW === 'settings') renderSettings();
    renderAcademyAnalytics();
  };
  window.__swexConfigReady = () => { if (CURRENT_VIEW === 'integrations') renderIntegrations(); };
  if (getSettings().motion) document.documentElement.dataset.motion = getSettings().motion;
  if (getSettings().sidebarCollapsed) $('appShell').classList.add('collapsed');
  applyLang();
  renderAcademy();
  document.querySelectorAll('[data-view]').forEach(b =>
    b.addEventListener('click', () => showView(b.dataset.view)));
  bindGoto(document);
  $('sidebarCollapse').addEventListener('click', toggleSidebar);
  $('mobileNavBtn').addEventListener('click', () => {
    $('appShell').classList.add('nav-open'); $('navScrim').hidden = false;
  });
  $('bottomMoreBtn').addEventListener('click', () => {
    $('appShell').classList.add('nav-open'); $('navScrim').hidden = false;
  });
  $('navScrim').addEventListener('click', closeMobileNav);
  // Portfolio device preview + accent presets
  document.querySelectorAll('[data-device]').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('[data-device]').forEach(b => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    $('pfFrameWrap').dataset.device = btn.dataset.device;
  }));
  document.querySelectorAll('[data-accent]').forEach(btn => btn.addEventListener('click', () => {
    const colorInput = document.querySelector('#portfolioForm input[name=color]');
    if (colorInput) colorInput.value = btn.dataset.accent;
    if (portfolio) {
      portfolio.css = portfolio.css.replace(/--accent:#[0-9a-f]{6}/i, '--accent:' + btn.dataset.accent);
      renderPortfolio(); updatePortfolioHistory();
    }
    toast(tx('Accent: ', 'Accent: ') + btn.dataset.accent, 'info');
  }));
  bindSearch();
  bindPalette();
  updateNavCounts();
  const hashView = (location.hash || '').replace('#', '');
  const visited = getSettings().visited;
  showView(VIEWS[hashView] ? hashView : (visited ? 'overview' : 'home'));
  if (!visited) setSetting('visited', true);
}

// ---------- init ----------
initApp();
