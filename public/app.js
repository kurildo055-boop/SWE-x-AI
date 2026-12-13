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
    pbHint:'Upload a hackathon problem-statement PDF or paste the text. You get a requirement checklist, marking-criteria coverage, a build plan, generated starter code (ZIP), and a run/test plan.',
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
    pbHint:'Hackathon problem statement er PDF upload koro ba text paste koro. Requirement checklist, marking-criteria coverage, build plan, generated starter code (ZIP), ar run/test plan paba.',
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
}
document.getElementById('langToggle').addEventListener('click', () => {
  LANG = LANG === 'bn' ? 'en' : 'bn'; applyLang(); renderAcademy(); hkSyncMode();
});

// ---------- theme ----------
const themeBtn = document.getElementById('themeToggle');
function setTheme(th) {
  document.documentElement.dataset.theme = th;
  themeBtn.textContent = th === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('swe-theme', th);
}
themeBtn.addEventListener('click', () =>
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
setTheme(localStorage.getItem('swe-theme') || 'dark');

// ---------- tabs ----------
document.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(x => x.classList.remove('active'));
  tab.classList.add('active');
  document.getElementById('panel-' + tab.dataset.tab).classList.add('active');
}));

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
}).catch(() => { $('aiBadge').textContent = 'AI: unknown'; });

// Ask the server-side AI proxy. Returns text, or null when not configured/failed.
async function askAI(system, prompt, timeoutMs = 90000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const r = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ system, prompt }), signal: ctrl.signal });
    const data = await r.json().catch(() => ({}));
    if (data.configured && data.text) return data.text;
    return null; // not configured / provider error / timeout -> caller falls back, labeled
  } catch (_) { return null; } finally { clearTimeout(timer); }
}
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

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
  renderPortfolio();
  $('pfEditStatus').textContent = LANG === 'bn'
    ? 'Portfolio ready! Preview dekho, ZIP download koro, ba niche change chao.'
    : 'Portfolio ready! Check the preview, download the ZIP, or ask for a change below.';
});
$('pfDownload').addEventListener('click', () => {
  if (!portfolio) return;
  SweZip.downloadZip('portfolio.zip', [
    { name: 'index.html', content: portfolio.html },
    { name: 'styles.css', content: portfolio.css },
    { name: 'script.js', content: portfolio.js },
    { name: 'README.md', content: '# Portfolio\n\nGenerated with SWE-x-AI Portfolio Builder.\nOpen `index.html` in a browser, or deploy the folder to GitHub Pages / Netlify / Vercel.\n' },
  ]);
});
$('pfCopy').addEventListener('click', async () => {
  if (portfolio) { await navigator.clipboard.writeText(portfolio.html); $('pfEditStatus').textContent = 'HTML copied.'; }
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
    renderPortfolio();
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
  busy(status, LANG === 'bn' ? 'AI change apply korche…' : 'AI is applying your change…');
  const reply = await askAI(
    'You edit a portfolio website. Reply ONLY with three fenced code blocks labeled html, css, js containing the FULL updated files. No explanation.',
    'Instruction: ' + instruction + '\n\n--- index.html ---\n' + portfolio.html +
    '\n\n--- styles.css ---\n' + portfolio.css + '\n\n--- script.js ---\n' + portfolio.js);
  if (!reply) { status.textContent = 'AI request failed. Check AI_API_KEY / AI_BASE_URL / AI_MODEL in .env.'; return; }
  const grab = (label) => {
    const m = reply.match(new RegExp('```' + label + '\\s*\\n([\\s\\S]*?)```'));
    return m ? m[1].trim() : null;
  };
  const html = grab('html'), css = grab('css'), js = grab('js');
  if (html) portfolio.html = html;
  if (css) portfolio.css = css;
  if (js) portfolio.js = js;
  renderPortfolio();
  status.textContent = LANG === 'bn' ? 'Change apply hoyeche!' : 'Change applied!';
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
    statement.slice(0, 12000));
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
    '\nKey files:\n' + (p.keyFiles || []).map(f => '--- ' + f.path + ' ---\n' + f.content.slice(0, 1500)).join('\n').slice(0, 6000));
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
  if (status === 'covered') return '<span class="pass">✓ ' + (bn ? 'Covered' : 'Covered') + '</span>';
  if (status === 'partial') return '<span class="partial">◐ Partial</span>';
  return '<span class="fail">✗ ' + (bn ? 'Missing' : 'Missing') + '</span>';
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
    <div class="table-scroll"><table><thead><tr><th>#</th><th>Team</th><th>Project</th>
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
        <td>${hkStatusBadge(v.status, bn)}</td><td><b>${v.earned}</b> / ${v.max}</td>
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
      '\nREADME excerpt: ' + (p.readme || '').slice(0, 2500));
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
    <div class="table-scroll"><table><thead><tr><th>#</th><th>Team</th><th>Project</th><th>Score (/100)</th><th></th></tr></thead>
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
      ctx: { mode, items, itemSource, totalMarks, reqWeight, topN, allTeams: teams },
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
    <div class="ai-slot" data-project="${esc(p.name)}"></div>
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
    } else {
      const file = $('raZipFile').files[0];
      if (!file) throw new Error(LANG === 'bn' ? 'Age ZIP file select koro.' : 'Select a ZIP file first.');
      busy(status, LANG === 'bn' ? 'ZIP pora hocche…' : 'Reading ZIP…');
      projects = [{ p: await readZipProject(file), label: '' }];
    }
    $('raResults').innerHTML = projects.map(x => projectCard(x.p, x.label)).join('');
    status.textContent = AI_CONFIGURED ? '' :
      (LANG === 'bn' ? 'Heuristic analysis (AI key nai). .env e AI_API_KEY dile deep AI explanation ashbe.'
                     : 'Heuristic analysis (no AI key). Set AI_API_KEY in .env for a deep AI explanation.');
    if (AI_CONFIGURED) {
      const slots = document.querySelectorAll('.ai-slot');
      for (let i = 0; i < projects.length; i++) {
        const p = projects[i].p;
        slots[i].innerHTML = '<p class="hint"><span class="spinner"></span>AI deep analysis…</p>';
        const reply = await askAI(
          'You explain software repositories clearly. Answer in ' + (LANG === 'bn' ? 'Roman Bangla (Banglish)' : 'English') +
          ' with sections: Purpose, How it was built, Architecture, How parts connect (data flow), Strengths, Risks/next steps. Be specific and grounded in the evidence.',
          'Project: ' + p.name + '\nDescription: ' + p.description + '\nStack guess: ' + detectStack(p).join(', ') +
          '\nFiles (' + p.files.length + '): ' + p.files.slice(0, 200).join(', ') +
          '\nREADME excerpt: ' + (p.readme || '').slice(0, 4000));
        slots[i].innerHTML = reply
          ? '<h3>🤖 AI deep analysis</h3><div style="white-space:pre-wrap">' + esc(reply) + '</div>'
          : '<p class="hint">AI analysis unavailable (check .env).</p>';
      }
    }
  } catch (e) {
    status.textContent = '⚠️ ' + e.message;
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
  </div>`;
  $('academyDetail').querySelectorAll('input[type=checkbox]').forEach(cb =>
    cb.addEventListener('change', () => {
      const progress2 = getProgress();
      progress2[cb.dataset.key] = cb.checked;
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress2));
      renderAcademy();
    }));
  $('academyDetail').scrollIntoView({ behavior: 'smooth', block: 'start' });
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
$('pbBtn').addEventListener('click', async () => {
  const text = $('pbText').value.trim();
  const status = $('pbStatus');
  if (text.length < 40) {
    status.textContent = LANG === 'bn' ? 'Age problem statement PDF upload ba paste koro.' : 'Upload or paste a problem statement first.';
    return;
  }
  if (hkIsGarbled(text)) {
    status.textContent = LANG === 'bn'
      ? '⚠️ Statement er text garbled/noshto mone hocche — ei text diye build korle vul result ashbe. Readable problem statement paste kore abar try koro.'
      : '⚠️ This statement text looks garbled/corrupted — building from it would give wrong results. Paste a readable problem statement and try again.';
    return;
  }
  $('pbBtn').disabled = true;
  busy(status, LANG === 'bn' ? 'Requirement + marking criteria check hocche…' : 'Checking requirements + marking criteria…');
  const { requirements, marking } = parseStatement(text);
  const bn = LANG === 'bn';
  let aiPlan = null;
  if (AI_CONFIGURED) {
    aiPlan = await askAI(
      'You are a hackathon mentor. Reply in ' + (bn ? 'Roman Bangla (Banglish)' : 'English') +
      ' with: 1) Requirement checklist mapped to features, 2) Marking-criteria coverage plan, 3) Architecture, 4) Step-by-step build plan, 5) Test plan, 6) Demo script. Be concrete.',
      'Problem statement:\n' + text.slice(0, 12000));
  }
  const title = (text.split('\n')[0] || 'Hackathon Project').slice(0, 80);
  const checklistMd = '# Requirement Checklist\n\n' + requirements.map(r => '- [ ] ' + r).join('\n') +
    '\n\n# Marking Criteria Coverage\n\n' + marking.map(m => '- [ ] ' + m).join('\n') + '\n';
  const starterFiles = [
    { name: 'README.md', content: '# ' + title + '\n\nGenerated starter by SWE-x-AI Problem Statement Builder.\n\n## Run locally\n\n```bash\n# Option A: just open index.html in a browser\n# Option B: serve it\nnpx serve .\n# then open http://localhost:3000\n```\n\n## Requirements\n\n' + requirements.map(r => '- ' + r).join('\n') + '\n\n## Marking criteria\n\n' + marking.map(m => '- ' + m).join('\n') + '\n' },
    { name: 'index.html', content: '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>' + esc(title) + '</title>\n<link rel="stylesheet" href="styles.css">\n</head>\n<body>\n<header><h1>' + esc(title) + '</h1></header>\n<main id="app">\n  <!-- TODO: build each requirement from REQUIREMENTS.md here -->\n  <section class="card"><h2>Requirements</h2><ul id="reqList"></ul></section>\n</main>\n<script src="app.js"><\/script>\n</body>\n</html>\n' },
    { name: 'styles.css', content: 'body{font-family:system-ui,sans-serif;margin:0;background:#0b0e17;color:#e8ebf5}\nheader{padding:32px 6vw}main{padding:0 6vw 48px}\n.card{background:#151b30;border-radius:16px;padding:22px}\n' },
    { name: 'app.js', content: '// Starter logic — implement each requirement step by step.\nconst requirements = ' + JSON.stringify(requirements, null, 2) + ';\ndocument.getElementById("reqList").innerHTML =\n  requirements.map(r => "<li>" + r + "</li>").join("");\n' },
    { name: 'REQUIREMENTS.md', content: checklistMd },
    { name: 'TEST-PLAN.md', content: '# Test Plan\n\n' + requirements.map((r, i) => (i + 1) + '. Verify: ' + r + '\n   - Steps: …\n   - Expected: …').join('\n') + '\n\n## Demo script\n\n1. Problem in one sentence\n2. Live demo of the main flow\n3. How each marking criterion is covered\n4. Future work\n' },
  ];
  window._pbFiles = starterFiles;
  $('pbResults').innerHTML = `<div class="card">
    <h2>🧩 ${esc(title)}</h2>
    <h3>${bn ? '✅ Requirement checklist' : '✅ Requirement checklist'} (${requirements.length})</h3>
    <ul class="tight">${requirements.map(r => '<li>' + esc(r) + '</li>').join('')}</ul>
    <h3>${bn ? '🎯 Marking criteria coverage' : '🎯 Marking criteria coverage'}</h3>
    <ul class="tight">${marking.map(m => '<li>' + esc(m) + '</li>').join('')}</ul>
    ${aiPlan ? '<h3>🤖 AI build plan</h3><div style="white-space:pre-wrap">' + esc(aiPlan) + '</div>'
             : '<p class="hint">' + (bn ? 'Heuristic plan (AI key nai). .env e AI_API_KEY dile full AI build plan ashbe.' : 'Heuristic plan (no AI key). Set AI_API_KEY in .env for a full AI build plan.') + '</p>'}
    <h3>${bn ? '▶️ Run / test plan' : '▶️ Run / test plan'}</h3>
    <pre class="code">1. Download the ZIP and unzip it
2. Open index.html in your browser — or run:  npx serve .
3. Open http://localhost:3000
4. Work through REQUIREMENTS.md top to bottom
5. Test each item with TEST-PLAN.md before the demo</pre>
    <p class="hint warn">${esc(t('pbHonest'))}</p>
    <button class="btn primary" id="pbDownload">⬇ ${bn ? 'Starter code ZIP download' : 'Download starter code ZIP'}</button>
  </div>`;
  $('pbDownload').addEventListener('click', () => SweZip.downloadZip('hackathon-starter.zip', window._pbFiles));
  status.textContent = '';
  $('pbBtn').disabled = false;
});

// ---------- init ----------
applyLang();
renderAcademy();
