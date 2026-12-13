// SWE-x-AI — zero-dependency Node.js server.
// Serves the static frontend and proxies optional AI + GitHub requests so
// API keys (from .env) never reach the browser.
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const PORT = process.env.PORT || 3000;

// --- tiny .env loader (no dependency) ---
(function loadEnv() {
  try {
    const text = fs.readFileSync(path.join(ROOT, '.env'), 'utf8');
    for (const line of text.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  } catch (_) { /* .env is optional */ }
})();

const AI_KEY = process.env.AI_API_KEY || '';
const AI_BASE = (process.env.AI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
const AI_MODEL = process.env.AI_MODEL || 'gpt-4o-mini';
const GH_TOKEN = process.env.GITHUB_TOKEN || '';

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.md': 'text/markdown; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
};

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) });
  res.end(body);
}

function readBody(req, limit = 2 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on('data', (c) => { size += c.length; if (size > limit) { reject(new Error('Body too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function handleAi(req, res) {
  if (!AI_KEY) return sendJson(res, 200, { configured: false, error: 'AI_API_KEY is not configured on the server. Add it to .env to enable AI features.' });
  let payload;
  try { payload = JSON.parse(await readBody(req)); } catch (_) { return sendJson(res, 400, { error: 'Invalid JSON body.' }); }
  const system = String(payload.system || 'You are a helpful assistant.').slice(0, 4000);
  const prompt = String(payload.prompt || '').slice(0, 60000);
  if (!prompt) return sendJson(res, 400, { error: 'Missing prompt.' });
  const aiCtrl = new AbortController();
  const aiTimer = setTimeout(() => aiCtrl.abort(), 120000);
  try {
    const r = await fetch(AI_BASE + '/chat/completions', {
      signal: aiCtrl.signal,
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + AI_KEY },
      body: JSON.stringify({
        model: AI_MODEL,
        messages: [{ role: 'system', content: system }, { role: 'user', content: prompt }],
        temperature: 0.4,
      }),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return sendJson(res, 502, { configured: true, error: 'AI provider error (' + r.status + '): ' + ((data.error && data.error.message) || 'unknown') });
    const text = data.choices && data.choices[0] && data.choices[0].message ? data.choices[0].message.content : '';
    return sendJson(res, 200, { configured: true, text });
  } catch (e) {
    const timedOut = e.name === 'AbortError';
    return sendJson(res, 502, { configured: true, error: timedOut
      ? 'AI provider timed out after 120s. The app falls back to heuristics for this team.'
      : 'Could not reach AI provider: ' + e.message });
  } finally { clearTimeout(aiTimer); }
}

// GitHub API proxy: GET /api/github?path=/repos/owner/name
// Keeps optional GITHUB_TOKEN server-side and raises rate limits.
async function handleGithub(req, res, url) {
  const p = url.searchParams.get('path') || '';
  // Allow a query string (e.g. /git/trees/main?recursive=1, /contents/x?ref=main)
  // — rejecting it silently broke file-tree evidence fetching.
  if (!/^\/[A-Za-z0-9_\-./]+(\?[A-Za-z0-9_\-./=&%]+)?$/.test(p) || p.includes('..')) return sendJson(res, 400, { error: 'Invalid GitHub API path.' });
  const ghCtrl = new AbortController();
  const ghTimer = setTimeout(() => ghCtrl.abort(), 30000);
  try {
    const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'SWE-x-AI' };
    if (GH_TOKEN) headers.Authorization = 'Bearer ' + GH_TOKEN;
    const r = await fetch('https://api.github.com' + p, { headers, signal: ghCtrl.signal });
    const text = await r.text();
    const outHeaders = { 'Content-Type': 'application/json' };
    for (const h of ['x-ratelimit-limit', 'x-ratelimit-remaining', 'x-ratelimit-reset', 'retry-after']) {
      const v = r.headers.get(h);
      if (v) outHeaders[h] = v;
    }
    res.writeHead(r.status, outHeaders);
    res.end(text);
  } catch (e) {
    const timedOut = e.name === 'AbortError';
    return sendJson(res, 502, { error: timedOut
      ? 'GitHub request timed out after 30s. Retry — already-judged teams are kept.'
      : 'GitHub request failed: ' + e.message });
  } finally { clearTimeout(ghTimer); }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname === '/api/config') {
      return sendJson(res, 200, { aiConfigured: Boolean(AI_KEY), aiModel: AI_KEY ? AI_MODEL : null, githubToken: Boolean(GH_TOKEN) });
    }
    if (url.pathname === '/api/ai' && req.method === 'POST') return await handleAi(req, res);
    if (url.pathname === '/api/github' && req.method === 'GET') return await handleGithub(req, res, url);
    if (url.pathname.startsWith('/api/')) return sendJson(res, 404, { error: 'Unknown API route.' });

    // Static files (path-traversal safe)
    let rel = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
    const file = path.normalize(path.join(PUBLIC, rel));
    if (!file.startsWith(PUBLIC)) { res.writeHead(403); return res.end('Forbidden'); }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
      res.end(data);
    });
  } catch (e) {
    sendJson(res, 500, { error: e.message });
  }
});

server.listen(PORT, () => {
  console.log('SWE-x-AI running at http://localhost:' + PORT);
  console.log('AI features: ' + (AI_KEY ? 'enabled (' + AI_MODEL + ')' : 'disabled — set AI_API_KEY in .env (app still works with heuristics)'));
});
