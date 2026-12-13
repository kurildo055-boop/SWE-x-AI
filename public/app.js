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
fetch('/api/config').then(r => r.json()).then(cfg => {
  AI_CONFIGURED = !!cfg.aiConfigured;
  const badge = $('aiBadge');
  badge.textContent = AI_CONFIGURED ? 'AI: ON (' + cfg.aiModel + ')' : 'AI: OFF (heuristics)';
  badge.classList.toggle('on', AI_CONFIGURED);
}).catch(() => { $('aiBadge').textContent = 'AI: unknown'; });

// Ask the server-side AI proxy. Returns text, or null when not configured/failed.
async function askAI(system, prompt) {
  try {
    const r = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ system, prompt }) });
    const data = await r.json();
    if (data.configured && data.text) return data.text;
    return null;
  } catch (_) { return null; }
}

// ---------- GitHub fetching (via server proxy) ----------
function parseRepoUrl(url) {
  const m = String(url || '').trim().match(/github\.com[/:]([^/\s]+)\/([^/\s#?]+)/i);
  if (!m) return null;
  return { owner: m[1], repo: m[2].replace(/\.git$/, '') };
}
async function gh(path) {
  const r = await fetch('/api/github?path=' + encodeURIComponent(path));
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.message || ('GitHub API error ' + r.status));
  return data;
}
// Returns a normalized "project" object used by analysis + judging.
async function fetchGithubProject(url) {
  const parsed = parseRepoUrl(url);
  if (!parsed) throw new Error('Invalid GitHub URL: ' + url);
  const { owner, repo } = parsed;
  const meta = await gh('/repos/' + owner + '/' + repo);
  const branch = meta.default_branch || 'main';
  let tree = [];
  try {
    const treeData = await gh('/repos/' + owner + '/' + repo + '/git/trees/' + encodeURIComponent(branch) + '?recursive=1');
    tree = (treeData.tree || []).filter(x => x.type === 'blob').map(x => x.path);
  } catch (_) { /* empty repo / huge tree */ }
  let languages = {};
  try { languages = await gh('/repos/' + owner + '/' + repo + '/languages'); } catch (_) {}
  let readme = '';
  try {
    const rd = await gh('/repos/' + owner + '/' + repo + '/readme');
    if (rd.content) readme = decodeURIComponent(escape(atob(rd.content.replace(/\n/g, ''))));
  } catch (_) {}
  return {
    name: meta.full_name, owner, repo, branch,
    description: meta.description || '', url: meta.html_url,
    stars: meta.stargazers_count || 0, forks: meta.forks_count || 0,
    topics: meta.topics || [], createdAt: meta.created_at, pushedAt: meta.pushed_at,
    files: tree, languages, readme, source: 'github'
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
  row.querySelector('.remove-team').addEventListener('click', () => row.remove());
  $('teamRows').appendChild(row);
}
addTeamRow(); addTeamRow(); addTeamRow();
$('addTeam').addEventListener('click', () => addTeamRow());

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
    } catch (_) { /* evidence is best-effort */ }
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
$('hkPdf').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const status = $('hkPdfStatus');
  busy(status, LANG === 'bn' ? 'PDF theke text ber kora hocche…' : 'Extracting text from PDF…');
  try {
    const text = await extractPdfText(file);
    if (text.length > 80) {
      $('hkStatement').value = text;
      status.textContent = (LANG === 'bn' ? 'PDF theke problem statement pawa geche (' : 'Problem statement extracted from PDF (') +
        text.length + ' chars). ' + (LANG === 'bn' ? 'Check kore judge chap dao.' : 'Review it, then run judging.');
    } else {
      status.textContent = LANG === 'bn'
        ? 'Ei PDF theke text ber kora gelo na (scanned/complex hote pare). Problem statement ta paste kore dao.'
        : 'Could not extract text from this PDF (it may be scanned/complex). Please paste the problem statement.';
    }
  } catch (err) {
    status.textContent = '⚠️ ' + err.message + (LANG === 'bn' ? ' — text paste kore dao.' : ' — please paste the text.');
  }
});

function hkStatusBadge(status, bn) {
  if (status === 'covered') return '<span class="pass">✓ ' + (bn ? 'Covered' : 'Covered') + '</span>';
  if (status === 'partial') return '<span class="partial">◐ Partial</span>';
  return '<span class="fail">✗ ' + (bn ? 'Missing' : 'Missing') + '</span>';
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
}

$('judgeBtn').addEventListener('click', async () => {
  const teams = [...document.querySelectorAll('.team-row')].map(row => ({
    name: row.querySelector('.team-name').value.trim(),
    url: row.querySelector('.team-url').value.trim(),
  })).filter(x => x.url);
  const status = $('hkStatus');
  const bn = LANG === 'bn';
  if (teams.length < 2) { status.textContent = bn ? 'Kom pokkhe 2ta team er repo URL dao.' : 'Add at least 2 team repository URLs.'; return; }
  const topN = Math.max(1, parseInt($('topN').value, 10) || 1);
  const mode = document.querySelector('input[name=hkMode]:checked').value;
  const statement = $('hkStatement').value.trim();
  const criteriaText = $('hkCriteria').value.trim();
  const totalMarks = Math.max(1, parseInt($('hkTotalMarks').value, 10) || 100);
  const reqWeight = Math.max(0, Math.min(100, parseInt($('hkReqWeight').value, 10) || 0));
  let items = [], itemSource = null;
  if (mode === 'statement') {
    if (statement.length < 40 && !criteriaText) {
      status.textContent = bn
        ? 'Problem statement mode e age statement paste/PDF upload koro, ba marking criteria dao. Na hole "Problem statement chara (general)" mode select koro.'
        : 'In problem-statement mode, paste/upload the statement or give marking criteria first — or switch to the general mode.';
      return;
    }
    $('judgeBtn').disabled = true;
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
      $('judgeBtn').disabled = false;
      return;
    }
  } else {
    $('judgeBtn').disabled = true;
  }
  const results = [];
  for (const team of teams) {
    busy(status, (bn ? 'Judge hocche: ' : 'Judging: ') + (team.name || team.url));
    try {
      const p = await fetchGithubProject(team.url);
      const tests = evidenceTests(p);
      let { innovation, impact } = heuristicInnovationImpact(p);
      let judgeMode = bn ? 'heuristic (AI key nai)' : 'heuristic (no AI key)';
      let aiVerdicts = null, aiInsights = null;
      if (mode === 'statement') {
        p.keyFiles = await hkFetchKeyFiles(p, items);
        if (AI_CONFIGURED) {
          const ai = await hkJudgeTeamAI(p, items, bn);
          if (ai) {
            innovation = Math.max(0, Math.min(10, Number(ai.innovation) || innovation));
            impact = Math.max(0, Math.min(10, Number(ai.impact) || impact));
            judgeMode = 'AI judge — ' + (ai.reason || '');
            aiVerdicts = ai.verdicts;
            aiInsights = { mistakes: ai.mistakes || [], strengths: ai.strengths || [],
                           suggestions: ai.suggestions || [] };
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
        } catch (_) { /* keep heuristic */ }
      }
      tests.push({ name:'Innovation', score: innovation, note: judgeMode });
      tests.push({ name:'Impact', score: impact, note: judgeMode });
      const total = Math.round(tests.reduce((s, x) => s + x.score, 0));
      const result = { team: team.name || p.name, project: p, tests, total };
      if (mode === 'statement') {
        let verdicts = hkCheckRequirements(p, items, bn);
        if (aiVerdicts) {
          verdicts = verdicts.map((v, i) => {
            const ai = aiVerdicts.find(x => Number(x.i) === i);
            if (!ai || !['covered', 'partial', 'missing'].includes(ai.status)) return v;
            return { ...v, status: ai.status,
                     value: ai.status === 'covered' ? 1 : ai.status === 'partial' ? 0.5 : 0,
                     evidence: (bn ? 'AI judge: ' : 'AI judge: ') + (ai.evidence || v.evidence) };
          });
        }
        result.scored = hkComputeMarks(verdicts, total, totalMarks, reqWeight);
        result.insights = hkTeamInsights(result.scored, tests, bn);
        if (aiInsights) {
          result.insights.mistakes = [...new Set([...aiInsights.mistakes, ...result.insights.mistakes])].slice(0, 10);
          result.insights.strengths = [...new Set([...aiInsights.strengths, ...result.insights.strengths])].slice(0, 10);
          result.insights.suggestions = [...new Set([...aiInsights.suggestions, ...result.insights.suggestions])].slice(0, 10);
        }
      }
      results.push(result);
    } catch (e) {
      results.push({ team: team.name || team.url, error: e.message, tests: [], total: -1, scored: null });
    }
  }
  status.textContent = '';
  $('judgeBtn').disabled = false;
  if (mode === 'statement') {
    results.sort((a, b) => (b.scored ? b.scored.total : -1) - (a.scored ? a.scored.total : -1));
    const first = results.find(r => r.scored);
    hkRenderStatementResults(results, {
      topN, items, source: itemSource, totalMarks, reqWeight,
      reqMax: first ? first.scored.reqMax : hkRound1(totalMarks * reqWeight / 100),
      qualityMax: first ? first.scored.qualityMax : hkRound1(totalMarks * (100 - reqWeight) / 100),
    });
    return;
  }
  results.sort((a, b) => b.total - a.total);
  const medals = ['🥇', '🥈', '🥉'];
  $('hkResults').innerHTML = `<div class="card"><h2>🏆 ${bn ? 'Result — Top ' + topN : 'Results — Top ' + topN}</h2>
    <table><thead><tr><th>#</th><th>Team</th><th>Project</th><th>${bn ? 'Score (/100)' : 'Score (/100)'}</th><th></th></tr></thead>
    <tbody>${results.map((r, i) => `<tr class="${i < topN && r.total >= 0 ? 'winner' : ''}">
      <td>${i < topN && r.total >= 0 ? '<span class="medal">' + (medals[i] || '🏅') + '</span>' : i + 1}</td>
      <td><b>${esc(r.team)}</b></td>
      <td>${r.project ? '<a href="' + esc(r.project.url) + '" target="_blank" rel="noopener">' + esc(r.project.name) + '</a>' : '<span class="fail">' + esc(r.error || '') + '</span>'}</td>
      <td><b>${r.total >= 0 ? r.total : '—'}</b></td>
      <td>${i < topN && r.total >= 0 ? '<span class="tag">🏆 Winner</span>' : ''}</td></tr>`).join('')}
    </tbody></table>
    ${results.filter(r => r.tests.length).map(r => `<details><summary><b>${esc(r.team)}</b> — 10 test breakdown (${r.total}/100)</summary>
      <div class="checks">${r.tests.map(x => `<div class="check"><b>${esc(x.name)}: ${x.score}/10</b><small>${esc(x.note)}</small>
        <div class="bar"><div style="width:${x.score * 10}%"></div></div></div>`).join('')}</div></details>`).join('')}
    <p class="hint">${bn
      ? '8ta test repo evidence theke deterministic; Innovation + Impact ' + (AI_CONFIGURED ? 'AI judge diyeche.' : 'heuristic — .env e AI_API_KEY dile AI judge hobe.')
      : '8 tests are deterministic from repo evidence; Innovation + Impact are ' + (AI_CONFIGURED ? 'AI-judged.' : 'heuristic — set AI_API_KEY in .env for AI judging.')}</p>
  </div>`;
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
// Best-effort client-side PDF text extraction (FlateDecode streams + Tj/TJ
// operators). Scanned/complex PDFs may fail — paste fallback is provided.
async function extractPdfText(file) {
  const buf = new Uint8Array(await file.arrayBuffer());
  const raw = new TextDecoder('latin1').decode(buf);
  const texts = [];
  const streamRe = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let m;
  while ((m = streamRe.exec(raw)) !== null) {
    let content = m[1];
    // Try to inflate (most PDFs use FlateDecode)
    try {
      const bytes = Uint8Array.from(content, c => c.charCodeAt(0) & 0xff);
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
      content = await new Response(stream).text();
    } catch (_) { /* keep raw */ }
    const tj = content.match(/\((?:\\.|[^\\()])*\)\s*Tj/g) || [];
    tj.forEach(s => texts.push(s.slice(1, s.lastIndexOf(')')).replace(/\\([()\\])/g, '$1')));
    const tjArr = content.match(/\[((?:\([^)]*\)|[^\]])*)\]\s*TJ/g) || [];
    tjArr.forEach(arr => {
      const parts = arr.match(/\((?:\\.|[^\\()])*\)/g) || [];
      texts.push(parts.map(s => s.slice(1, -1).replace(/\\([()\\])/g, '$1')).join(''));
    });
  }
  return texts.join(' ').replace(/\s+/g, ' ').trim();
}
$('pbPdf').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const status = $('pbStatus');
  busy(status, LANG === 'bn' ? 'PDF theke text ber kora hocche…' : 'Extracting text from PDF…');
  try {
    const text = await extractPdfText(file);
    if (text.length > 80) {
      $('pbText').value = text;
      status.textContent = (LANG === 'bn' ? 'PDF theke text pawa geche (' : 'Extracted text from PDF (') + text.length + ' chars). ' +
        (LANG === 'bn' ? 'Check kore build chap dao.' : 'Review it, then build.');
    } else {
      status.textContent = LANG === 'bn'
        ? 'Ei PDF theke text ber kora gelo na (scanned/complex hote pare). Problem statement ta niche paste kore dao.'
        : 'Could not extract text from this PDF (it may be scanned/complex). Please paste the problem statement below.';
    }
  } catch (err) {
    status.textContent = '⚠️ ' + err.message + (LANG === 'bn' ? ' — text paste kore dao.' : ' — please paste the text.');
  }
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
