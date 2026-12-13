// SWE-x-AI — zero-dependency Node.js server.
// Serves the static frontend and proxies optional AI + GitHub requests so
// API keys (from .env / environment) never reach the browser.
//
// API contract (unchanged for valid requests — see docs/API.md):
//   GET  /api/config            -> { aiConfigured, aiModel, githubToken }
//   POST /api/ai {system,prompt}-> { configured, text } | { configured, error }
//   GET  /api/github?path=/repos/OWNER/REPO[/...] -> GitHub API JSON passthrough
//   GET  /health                -> { status: "ok", uptime, version }
//
// Errors from this server use { error: { code, message }, message } — the
// top-level `message` string keeps older frontend error handling working
// (it reads `data.message || data.error`), while `error.code` is machine
// readable. Upstream GitHub error bodies are passed through untouched.
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'public');

let VERSION = '0.0.0';
try { VERSION = require('./package.json').version || VERSION; } catch (_) { /* keep default */ }

// ---------------------------------------------------------------------------
// .env loader (no dependency). Only run when executed directly, never on
// require() (tests import helpers and must not inherit a developer's .env).
// Existing environment variables always win; values are never logged.
// ---------------------------------------------------------------------------
function loadEnvFile(file = path.join(ROOT, '.env'), env = process.env) {
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch (_) { return false; }
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const m = line.match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!m || m[1] in env) continue;
    let value = m[2].trim();
    if (value.length >= 2 &&
        ((value[0] === '"' && value.endsWith('"')) || (value[0] === "'" && value.endsWith("'")))) {
      value = value.slice(1, -1);
    }
    env[m[1]] = value;
  }
  return true;
}

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------
function parseIntEnv(env, name, fallback, min, max) {
  const raw = env[name];
  if (raw === undefined || raw === '') return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.floor(n)));
}

function validBaseUrl(raw) {
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    if (u.username || u.password) return null; // no credentials in URLs
    return u.toString().replace(/\/$/, '');
  } catch (_) { return null; }
}

function loadConfig(env = process.env) {
  const aiKey = env.AI_API_KEY || '';
  const aiBase = validBaseUrl(env.AI_BASE_URL || 'https://api.openai.com/v1');
  // Operator-configured only (like AI_BASE_URL). Default is the real GitHub
  // API; the override exists for GitHub Enterprise / local test stubs and is
  // never influenced by request input.
  const githubBase = validBaseUrl(env.GITHUB_API_BASE_URL || 'https://api.github.com');
  return {
    port: parseIntEnv(env, 'PORT', 3000, 0, 65535),
    host: env.HOST || '0.0.0.0',
    aiKey,
    aiBase, // null when AI_BASE_URL is malformed -> AI reported unconfigured
    aiModel: env.AI_MODEL || 'gpt-4o-mini',
    aiConfigured: Boolean(aiKey && aiBase),
    githubToken: env.GITHUB_TOKEN || '',
    githubBase: githubBase || 'https://api.github.com',
    // Rate limits are per client IP, fixed 60s window. Defaults are sized
    // for hackathon judging: 500 teams x ~5 GitHub calls each, bursty and
    // often behind one NAT IP, so the GitHub proxy limit is generous.
    // 0 disables a limit (not recommended outside local development).
    rateLimitGithubPerMin: parseIntEnv(env, 'RATE_LIMIT_GITHUB_PER_MIN', 600, 0, 1000000),
    rateLimitAiPerMin: parseIntEnv(env, 'RATE_LIMIT_AI_PER_MIN', 60, 0, 1000000),
    rateLimitApiPerMin: parseIntEnv(env, 'RATE_LIMIT_API_PER_MIN', 300, 0, 1000000),
    maxBodyBytes: parseIntEnv(env, 'MAX_BODY_BYTES', 1024 * 1024, 1024, 16 * 1024 * 1024),
    aiTimeoutMs: parseIntEnv(env, 'AI_TIMEOUT_MS', 120000, 1000, 600000),
    githubTimeoutMs: parseIntEnv(env, 'GITHUB_TIMEOUT_MS', 30000, 1000, 300000),
    trustProxy: env.TRUST_PROXY === '1' || env.TRUST_PROXY === 'true',
    requestLog: !(env.REQUEST_LOG === '0' || env.REQUEST_LOG === 'false'),
  };
}

// Public config: booleans + model name only. Never secret values.
function publicConfig(config) {
  return {
    aiConfigured: Boolean(config.aiConfigured),
    aiModel: config.aiConfigured ? config.aiModel : null,
    githubToken: Boolean(config.githubToken),
  };
}

// ---------------------------------------------------------------------------
// Errors: structured, no stack traces to clients.
// ---------------------------------------------------------------------------
class HttpError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function errorBody(code, message, extra) {
  // `message` duplicated at top level for frontend compatibility.
  return { error: { code, message, ...(extra || {}) }, message };
}

// ---------------------------------------------------------------------------
// Security headers (applied to every response, including errors/304s).
//
// CSP allowances and why:
//  - script-src 'self': app.js / zip.js / academy-data.js / vendored PDF.js.
//  - script-src https://cdn.jsdelivr.net https://unpkg.com: Tesseract.js OCR
//    is lazy-loaded from exactly these two pinned CDNs (see loadTesseract).
//  - script-src 'unsafe-inline': the Portfolio Builder preview is a
//    sandboxed (allow-scripts, no allow-same-origin => opaque origin)
//    srcdoc iframe containing an inline <script>; srcdoc documents inherit
//    the embedder's CSP, so without this the preview's own JS is blocked.
//  - 'wasm-unsafe-eval': Tesseract.js compiles its WASM OCR core.
//  - blob: (script/worker/connect): Tesseract.js spawns its worker from a
//    Blob URL that importScripts() the CDN core.
//  - worker-src 'self': vendored PDF.js worker (vendor/pdf.worker.min.js).
//  - style-src 'unsafe-inline': inline style attributes in index.html and
//    the <style> block inside the srcdoc portfolio preview.
//  - img-src data: blob:: inline SVG favicon, canvas/blob previews.
//  - connect-src tessdata.projectnaptha.com: OCR language data (eng+ben);
//    jsdelivr/unpkg: Tesseract core/WASM fetches from inside the worker.
//  - frame-src 'self' blob: data:: the srcdoc portfolio preview iframe.
//  - frame-ancestors 'none' + X-Frame-Options DENY: no clickjacking embeds.
// Cross-Origin-Embedder-Policy is deliberately NOT set: require-corp would
// break the cross-origin OCR CDN scripts/worker.
function securityHeaders() {
  const csp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob: https://cdn.jsdelivr.net https://unpkg.com",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self' blob: https://cdn.jsdelivr.net https://unpkg.com https://tessdata.projectnaptha.com",
    "worker-src 'self' blob: https://cdn.jsdelivr.net https://unpkg.com",
    "frame-src 'self' blob: data:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');
  return {
    'Content-Security-Policy': csp,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'DENY',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Permissions-Policy':
      'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  };
}

// ---------------------------------------------------------------------------
// Rate limiter: per-key fixed window. `now` is injectable for tests.
// ---------------------------------------------------------------------------
function createRateLimiter({ limit, windowMs = 60000 } = {}) {
  const buckets = new Map(); // key -> { count, resetAt }
  return {
    check(key, now = Date.now()) {
      if (!limit || limit <= 0) {
        return { allowed: true, limit: 0, remaining: Infinity, retryAfterSec: 0, resetAt: now + windowMs };
      }
      let bucket = buckets.get(key);
      if (!bucket || now >= bucket.resetAt) {
        bucket = { count: 0, resetAt: now + windowMs };
        buckets.set(key, bucket);
        if (buckets.size > 10000) { // opportunistic prune, bounds memory
          for (const [k, v] of buckets) if (now >= v.resetAt) buckets.delete(k);
        }
      }
      bucket.count += 1;
      const allowed = bucket.count <= limit;
      return {
        allowed,
        limit,
        remaining: Math.max(0, limit - bucket.count),
        retryAfterSec: allowed ? 0 : Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
        resetAt: bucket.resetAt,
      };
    },
    get size() { return buckets.size; },
  };
}

function clientIp(req, trustProxy) {
  if (trustProxy) {
    const xff = req.headers['x-forwarded-for'];
    if (typeof xff === 'string' && xff.trim()) return xff.split(',')[0].trim();
  }
  const addr = (req.socket && req.socket.remoteAddress) || 'unknown';
  return addr.startsWith('::ffff:') ? addr.slice(7) : addr;
}

// ---------------------------------------------------------------------------
// GitHub proxy allowlist (SSRF guard).
// The frontend (public/app.js gh()) only ever calls:
//   /repos/{owner}/{repo}
//   /repos/{owner}/{repo}/git/trees/{branch}?recursive=1
//   /repos/{owner}/{repo}/languages
//   /repos/{owner}/{repo}/readme
//   /repos/{owner}/{repo}/contents/{path...}?ref={branch}
// Anything else — absolute URLs, other hosts, other API areas (/user,
// /search, /orgs, issues, ...), traversal, unexpected query params — is
// rejected before any network call is made.
// ---------------------------------------------------------------------------
const OWNER_RE = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;
const REPO_RE = /^[A-Za-z0-9._-]{1,100}$/;

function decodeSegment(seg) {
  try { return decodeURIComponent(seg); } catch (_) { return null; }
}

function isSafeRef(value) {
  // Branch / ref names: may contain '/' (sent %2F-encoded by the frontend).
  if (!value || value.length > 255) return false;
  if (/[\x00-\x1f\x7f\\?#]/.test(value)) return false;
  return value.split('/').every((part) => part !== '' && part !== '.' && part !== '..');
}

function parseGithubPath(p) {
  if (typeof p !== 'string' || p.length === 0 || p.length > 2048) return null;
  if (!p.startsWith('/') || p.startsWith('//')) return null;
  if (/[\x00-\x20\x7f\\#]/.test(p)) return null; // controls, space, backslash, fragment
  const qIndex = p.indexOf('?');
  const pathname = qIndex === -1 ? p : p.slice(0, qIndex);
  const query = qIndex === -1 ? '' : p.slice(qIndex + 1);
  if (pathname.includes('//')) return null;

  const parts = pathname.split('/').slice(1); // drop leading ''
  if (parts.length < 3 || parts[0] !== 'repos') return null;
  const owner = decodeSegment(parts[1]);
  const repo = decodeSegment(parts[2]);
  if (!owner || !OWNER_RE.test(owner)) return null;
  if (!repo || !REPO_RE.test(repo) || repo === '.' || repo === '..') return null;

  const rest = parts.slice(3);
  const params = new URLSearchParams(query);
  const paramKeys = [...params.keys()];
  const onlyParams = (allowed) =>
    paramKeys.every((k) => allowed.includes(k)) &&
    new Set(paramKeys).size === paramKeys.length;

  let kind = null;
  if (rest.length === 0) {
    kind = 'repo';
    if (!onlyParams([])) return null;
  } else if (rest.length === 1 && (rest[0] === 'languages' || rest[0] === 'readme')) {
    kind = rest[0];
    if (!onlyParams([])) return null;
  } else if (rest.length === 3 && rest[0] === 'git' && rest[1] === 'trees') {
    kind = 'tree';
    if (!onlyParams(['recursive'])) return null;
    const recursive = params.get('recursive');
    if (recursive !== null && recursive !== '0' && recursive !== '1') return null;
    const branch = decodeSegment(rest[2]);
    if (!branch || !isSafeRef(branch)) return null;
  } else if (rest.length >= 2 && rest[0] === 'contents') {
    kind = 'contents';
    if (!onlyParams(['ref'])) return null;
    const ref = params.get('ref');
    if (ref !== null && !isSafeRef(ref)) return null;
    for (const seg of rest.slice(1)) {
      const decoded = decodeSegment(seg);
      if (!decoded || decoded === '.' || decoded === '..') return null;
      if (/[\x00-\x1f\x7f/\\]/.test(decoded)) return null; // one file-name segment only
    }
  } else {
    return null;
  }
  return { owner, repo, kind, pathname, query };
}

function isAllowedGithubPath(p) {
  return parseGithubPath(p) !== null;
}

// ---------------------------------------------------------------------------
// AI payload validation. Contract: { system?: string, prompt: string }.
// Extra fields (model, messages, temperature, ...) are ignored, never
// forwarded — model and sampling stay server-controlled. Oversized
// system/prompt are truncated exactly as before (4000 / 60000 chars).
// ---------------------------------------------------------------------------
function validateAiPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new HttpError(400, 'invalid_body', 'Request body must be a JSON object.');
  }
  if (payload.system !== undefined && typeof payload.system !== 'string') {
    throw new HttpError(400, 'invalid_body', '"system" must be a string.');
  }
  if (payload.prompt !== undefined && typeof payload.prompt !== 'string') {
    throw new HttpError(400, 'invalid_body', '"prompt" must be a string.');
  }
  const system = (payload.system || 'You are a helpful assistant.').slice(0, 4000);
  const prompt = (payload.prompt || '').slice(0, 60000);
  if (!prompt) throw new HttpError(400, 'missing_prompt', 'Missing prompt.');
  return { system, prompt };
}

// ---------------------------------------------------------------------------
// Static path guard: resolve inside publicDir or reject.
// ---------------------------------------------------------------------------
function resolveStaticPath(publicDir, urlPathname) {
  let decoded;
  try { decoded = decodeURIComponent(urlPathname); } catch (_) {
    return { error: new HttpError(400, 'bad_path', 'Malformed URL path.') };
  }
  if (decoded.includes('\0') || decoded.includes('\\')) {
    return { error: new HttpError(400, 'bad_path', 'Malformed URL path.') };
  }
  const rel = decoded === '/' ? '/index.html' : decoded;
  const root = path.resolve(publicDir);
  const filePath = path.resolve(root, '.' + rel);
  if (filePath !== root && !filePath.startsWith(root + path.sep)) {
    return { error: new HttpError(403, 'forbidden', 'Forbidden.') };
  }
  return { filePath };
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function cacheControlFor(filePath, publicDir) {
  const rel = path.relative(publicDir, filePath).split(path.sep).join('/');
  // Vendored, version-pinned libraries (PDF.js) can cache hard.
  if (rel.startsWith('vendor/')) return 'public, max-age=31536000, immutable';
  // App shell + unhashed assets: always revalidate (ETag makes it cheap),
  // so a redeploy is picked up immediately.
  return 'no-cache';
}

// ---------------------------------------------------------------------------
// HTTP plumbing
// ---------------------------------------------------------------------------
function sendJson(req, res, status, obj, extraHeaders = {}) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(req.method === 'HEAD' ? undefined : body);
}

function sendError(req, res, status, code, message, extraHeaders = {}) {
  return sendJson(req, res, status, errorBody(code, message), extraHeaders);
}

// Reads a request body with a hard size cap. Bytes past the cap are drained
// and discarded (bounded memory, clean 413 instead of a reset socket);
// absurdly large uploads are cut off.
function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let tooLarge = false;
    const hardCap = limit + 16 * 1024 * 1024;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > hardCap) {
        reject(new HttpError(413, 'body_too_large', 'Request body too large.'));
        req.destroy();
        return;
      }
      if (size > limit) { tooLarge = true; return; } // discard, keep draining
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (tooLarge) {
        reject(new HttpError(413, 'body_too_large',
          'Request body too large (limit ' + limit + ' bytes).'));
      } else {
        resolve(Buffer.concat(chunks).toString('utf8'));
      }
    });
    req.on('error', () => reject(new HttpError(400, 'bad_request', 'Could not read request body.')));
  });
}

// fetch() that follows redirects manually and only within the original
// origin, so a compromised/misconfigured upstream cannot bounce the proxy
// (with its Authorization header) to an arbitrary/internal host.
// `validateRedirect(url)` may further restrict redirect targets.
async function fetchSameOrigin(urlString, options, validateRedirect) {
  let current = new URL(urlString);
  const origin = current.origin;
  let opts = { ...options };
  for (let hop = 0; hop <= 3; hop++) {
    const res = await fetch(current.toString(), { ...opts, redirect: 'manual' });
    if (![301, 302, 303, 307, 308].includes(res.status)) return res;
    const location = res.headers.get('location');
    if (!location || hop === 3) return res;
    const next = new URL(location, current);
    if (next.origin !== origin) {
      throw new Error('Upstream redirect to a different origin was blocked.');
    }
    if (validateRedirect && !validateRedirect(next)) {
      throw new Error('Upstream redirect target was blocked.');
    }
    // Drain the redirect body so the connection can be reused/closed cleanly.
    try { await res.text(); } catch (_) { /* ignore */ }
    if (res.status === 303 || ((res.status === 301 || res.status === 302) &&
        opts.method && opts.method !== 'GET' && opts.method !== 'HEAD')) {
      const headers = { ...(opts.headers || {}) };
      delete headers['Content-Type'];
      delete headers['content-type'];
      opts = { ...opts, method: 'GET', body: undefined, headers };
    }
    current = next;
  }
  throw new Error('Too many upstream redirects.');
}

async function readUpstreamText(res, maxBytes) {
  const text = await res.text();
  if (Buffer.byteLength(text) > maxBytes) {
    throw new Error('Upstream response too large.');
  }
  return text;
}

// ---------------------------------------------------------------------------
// Route handlers
// ---------------------------------------------------------------------------
async function handleAi(req, res, config) {
  const contentType = String(req.headers['content-type'] || '');
  if (contentType && !/^application\/json\b/i.test(contentType)) {
    req.resume();
    return sendError(req, res, 415, 'unsupported_media_type',
      'Content-Type must be application/json.');
  }
  let payload;
  try {
    const raw = await readBody(req, config.maxBodyBytes);
    try { payload = JSON.parse(raw); } catch (_) {
      return sendError(req, res, 400, 'invalid_json', 'Invalid JSON body.');
    }
  } catch (e) {
    if (e instanceof HttpError) return sendError(req, res, e.status, e.code, e.message);
    throw e;
  }

  let system, prompt;
  try {
    ({ system, prompt } = validateAiPayload(payload));
  } catch (e) {
    return sendJson(req, res, e.status,
      { configured: config.aiConfigured, ...errorBody(e.code, e.message) });
  }

  if (!config.aiConfigured) {
    return sendJson(req, res, 200, {
      configured: false,
      ...errorBody('ai_not_configured',
        'AI_API_KEY is not configured on the server. Add it to .env to enable AI features.'),
    });
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), config.aiTimeoutMs);
  // If the browser gives up (its per-call timeout fired / tab closed),
  // stop paying for the upstream generation instead of running to the
  // server timeout in the background.
  let clientGone = false;
  req.on('close', () => { if (!res.writableEnded) { clientGone = true; ctrl.abort(); } });
  try {
    // Only to the operator-configured AI_BASE_URL host; only our own headers.
    const r = await fetchSameOrigin(config.aiBase + '/chat/completions', {
      signal: ctrl.signal,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + config.aiKey,
      },
      body: JSON.stringify({
        model: config.aiModel,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: prompt },
        ],
        temperature: 0.4,
        // Bounded output: the frontend splits long work into small
        // file-by-file calls, so no single call needs unbounded tokens
        // (unbounded generation is what made calls time out).
        max_tokens: 4096,
      }),
    });
    const text = await readUpstreamText(r, 4 * 1024 * 1024);
    let data = {};
    try { data = JSON.parse(text); } catch (_) { /* handled below */ }
    if (!r.ok) {
      const providerMsg = data && data.error && typeof data.error.message === 'string'
        ? data.error.message.slice(0, 500) : 'unknown';
      return sendJson(req, res, 502, {
        configured: true,
        ...errorBody('ai_provider_error',
          'AI provider error (' + r.status + '): ' + providerMsg,
          { providerStatus: r.status }),
      });
    }
    const out = data.choices && data.choices[0] && data.choices[0].message
      ? data.choices[0].message.content : '';
    return sendJson(req, res, 200, { configured: true, text: out || '' });
  } catch (e) {
    if (clientGone) return; // nobody is listening; upstream already aborted
    const timedOut = e.name === 'AbortError';
    const seconds = Math.round(config.aiTimeoutMs / 1000);
    return sendJson(req, res, 502, {
      configured: true,
      ...errorBody(timedOut ? 'ai_timeout' : 'ai_unreachable', timedOut
        ? 'AI provider timed out after ' + seconds + 's. Retry — completed work is kept.'
        : 'Could not reach AI provider.'),
    });
  } finally {
    clearTimeout(timer);
  }
}

async function handleGithub(req, res, url, config) {
  const p = url.searchParams.get('path') || '';
  if (!isAllowedGithubPath(p)) {
    return sendError(req, res, 400, 'invalid_github_path', 'Invalid GitHub API path.');
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), config.githubTimeoutMs);
  try {
    const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'SWE-x-AI' };
    if (config.githubToken) headers.Authorization = 'Bearer ' + config.githubToken;
    const r = await fetchSameOrigin(config.githubBase + p, {
      headers,
      signal: ctrl.signal,
    }, (next) => {
      // Renamed repos redirect to /repositories/{id}; allow that shape plus
      // anything the normal allowlist accepts — nothing else.
      return /^\/repositories\/\d+$/.test(next.pathname) ||
        isAllowedGithubPath(next.pathname + next.search);
    });
    const text = await readUpstreamText(r, 32 * 1024 * 1024);
    const outHeaders = {
      'Content-Type': r.headers.get('content-type') || 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    };
    for (const h of ['x-ratelimit-limit', 'x-ratelimit-remaining', 'x-ratelimit-reset', 'retry-after']) {
      const v = r.headers.get(h);
      if (v) outHeaders[h] = v;
    }
    res.writeHead(r.status, outHeaders);
    res.end(text);
  } catch (e) {
    const timedOut = e.name === 'AbortError';
    const seconds = Math.round(config.githubTimeoutMs / 1000);
    return sendError(req, res, 502, timedOut ? 'github_timeout' : 'github_unreachable',
      timedOut
        ? 'GitHub request timed out after ' + seconds + 's. Retry — already-judged teams are kept.'
        : 'GitHub request failed. Check the server connection and retry.');
  } finally {
    clearTimeout(timer);
  }
}

function handleStatic(req, res, url, config) {
  const { filePath, error } = resolveStaticPath(PUBLIC_DIR, url.pathname);
  if (error) return sendError(req, res, error.status, error.code, error.message);

  fs.stat(filePath, (statErr, stat) => {
    if (statErr || !stat.isFile()) {
      return sendError(req, res, 404, 'not_found', 'Not found.');
    }
    // Symlink guard: the real location must still be inside public/.
    let realPath;
    try { realPath = fs.realpathSync(filePath); } catch (_) {
      return sendError(req, res, 404, 'not_found', 'Not found.');
    }
    const realRoot = fs.realpathSync(PUBLIC_DIR);
    if (realPath !== realRoot && !realPath.startsWith(realRoot + path.sep)) {
      return sendError(req, res, 403, 'forbidden', 'Forbidden.');
    }

    const etag = '"' + stat.size + '-' + Math.floor(stat.mtimeMs) + '"';
    const headers = {
      'Content-Type': MIME[path.extname(realPath).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': cacheControlFor(realPath, realRoot),
      ETag: etag,
      'Last-Modified': stat.mtime.toUTCString(),
    };
    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, headers);
      return res.end();
    }
    if (req.method === 'HEAD') {
      res.writeHead(200, { ...headers, 'Content-Length': stat.size });
      return res.end();
    }
    fs.readFile(realPath, (readErr, data) => {
      if (readErr) return sendError(req, res, 404, 'not_found', 'Not found.');
      res.writeHead(200, { ...headers, 'Content-Length': data.length });
      res.end(data);
    });
  });
}

function methodNotAllowed(req, res, allowed) {
  req.resume();
  return sendError(req, res, 405, 'method_not_allowed',
    'Method ' + req.method + ' is not allowed here. Use ' + allowed.join(' or ') + '.',
    { Allow: allowed.join(', ') });
}

// ---------------------------------------------------------------------------
// Server factory (exported for tests; listening only happens in main).
// ---------------------------------------------------------------------------
function createServer(config = loadConfig()) {
  const limiters = {
    github: createRateLimiter({ limit: config.rateLimitGithubPerMin }),
    ai: createRateLimiter({ limit: config.rateLimitAiPerMin }),
    api: createRateLimiter({ limit: config.rateLimitApiPerMin }),
  };
  const startedAt = Date.now();

  function rateLimit(req, res, limiter) {
    const result = limiter.check(clientIp(req, config.trustProxy));
    if (result.limit > 0) {
      res.setHeader('X-RateLimit-Limit', String(result.limit));
      res.setHeader('X-RateLimit-Remaining', String(result.remaining));
      res.setHeader('X-RateLimit-Reset', String(Math.ceil(result.resetAt / 1000)));
    }
    if (result.allowed) return true;
    req.resume();
    sendError(req, res, 429, 'rate_limited',
      'Too many requests. Retry after ' + result.retryAfterSec + 's.',
      { 'Retry-After': String(result.retryAfterSec) });
    return false;
  }

  const server = http.createServer(async (req, res) => {
    const started = process.hrtime.bigint();
    for (const [name, value] of Object.entries(securityHeaders())) {
      res.setHeader(name, value);
    }
    res.on('finish', () => {
      if (!config.requestLog) return;
      const ms = Number(process.hrtime.bigint() - started) / 1e6;
      // Path only — no query string, headers, or bodies (no secrets in logs).
      let pathname = req.url || '';
      try { pathname = new URL(req.url, 'http://localhost').pathname; } catch (_) { /* keep raw */ }
      console.log(req.method + ' ' + pathname + ' ' + res.statusCode + ' ' + ms.toFixed(1) + 'ms');
    });

    let url;
    try {
      url = new URL(req.url, 'http://localhost');
    } catch (_) {
      return sendError(req, res, 400, 'bad_request', 'Malformed request URL.');
    }

    try {
      if (url.pathname === '/health') {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          return methodNotAllowed(req, res, ['GET', 'HEAD']);
        }
        // Not rate-limited: load balancers / Docker healthchecks poll this.
        return sendJson(req, res, 200, {
          status: 'ok',
          uptime: Math.floor((Date.now() - startedAt) / 1000),
          version: VERSION,
        });
      }

      if (url.pathname === '/api/config') {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          return methodNotAllowed(req, res, ['GET', 'HEAD']);
        }
        if (!rateLimit(req, res, limiters.api)) return;
        return sendJson(req, res, 200, publicConfig(config));
      }

      if (url.pathname === '/api/ai') {
        if (req.method !== 'POST') return methodNotAllowed(req, res, ['POST']);
        if (!rateLimit(req, res, limiters.ai)) return;
        return await handleAi(req, res, config);
      }

      if (url.pathname === '/api/github') {
        if (req.method !== 'GET') return methodNotAllowed(req, res, ['GET']);
        if (!rateLimit(req, res, limiters.github)) return;
        return await handleGithub(req, res, url, config);
      }

      if (url.pathname.startsWith('/api/')) {
        req.resume();
        return sendError(req, res, 404, 'not_found', 'Unknown API route.');
      }

      if (req.method !== 'GET' && req.method !== 'HEAD') {
        return methodNotAllowed(req, res, ['GET', 'HEAD']);
      }
      return handleStatic(req, res, url, config);
    } catch (e) {
      // Never leak stack traces or internals to clients.
      console.error('Unhandled error:', e && e.message ? e.message : e);
      if (!res.headersSent) {
        return sendError(req, res, 500, 'internal_error', 'Internal server error.');
      }
      res.end();
    }
  });

  server.headersTimeout = 15000;
  server.requestTimeout = 180000; // > AI upstream timeout (default 120s)
  server.keepAliveTimeout = 5000;
  server.timeout = 180000;
  return server;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
if (require.main === module) {
  loadEnvFile();
  const config = loadConfig();
  if (process.env.AI_API_KEY && !config.aiBase) {
    console.warn('AI_BASE_URL is not a valid http(s) URL — AI features disabled.');
  }
  const server = createServer(config);
  server.listen(config.port, config.host, () => {
    const address = server.address();
    console.log('SWE-x-AI running at http://' +
      (config.host === '0.0.0.0' ? 'localhost' : config.host) + ':' + address.port);
    console.log('AI features: ' + (config.aiConfigured
      ? 'enabled (' + config.aiModel + ')'
      : 'disabled — set AI_API_KEY in .env (app still works with heuristics)'));
    console.log('GitHub token: ' + (config.githubToken ? 'configured' : 'not configured'));
  });

  let shuttingDown = false;
  const shutdown = (signal) => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log(signal + ' received — shutting down gracefully…');
    server.close(() => process.exit(0));
    if (typeof server.closeIdleConnections === 'function') server.closeIdleConnections();
    setTimeout(() => process.exit(0), 10000).unref();
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

module.exports = {
  createServer,
  loadConfig,
  loadEnvFile,
  publicConfig,
  securityHeaders,
  createRateLimiter,
  clientIp,
  parseGithubPath,
  isAllowedGithubPath,
  validateAiPayload,
  resolveStaticPath,
  cacheControlFor,
  errorBody,
  HttpError,
  VERSION,
  PUBLIC_DIR,
};
