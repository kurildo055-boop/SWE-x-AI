'use strict';
// Zero-dependency tests: node:test + assert. No network, no real secrets —
// upstreams are local stub servers wired in via operator env vars.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');
const { spawn } = require('node:child_process');

const {
  isAllowedGithubPath,
  parseGithubPath,
  resolveStaticPath,
  createRateLimiter,
  securityHeaders,
  errorBody,
  publicConfig,
  loadConfig,
  validateAiPayload,
  PUBLIC_DIR,
} = require('../server.js');

// ---------------------------------------------------------------- unit ---

test('github allowlist accepts exactly the paths the frontend uses', () => {
  const allowed = [
    '/repos/Farhadmu/SWE-x-AI',
    '/repos/owner/repo.js',
    '/repos/owner/repo/git/trees/main?recursive=1',
    '/repos/owner/repo/git/trees/feature%2Flogin?recursive=1', // branch with /
    '/repos/owner/repo/git/trees/main',
    '/repos/owner/repo/languages',
    '/repos/owner/repo/readme',
    '/repos/owner/repo/contents/package.json?ref=main',
    '/repos/owner/repo/contents/src/index.js?ref=feature%2Flogin',
    '/repos/owner/repo/contents/my%20file.md',
  ];
  for (const p of allowed) assert.equal(isAllowedGithubPath(p), true, p);
  assert.equal(parseGithubPath('/repos/o/r/contents/a/b.js?ref=main').kind, 'contents');
});

test('github allowlist rejects SSRF / traversal / other API areas', () => {
  const rejected = [
    '',
    'repos/owner/repo', // missing leading slash
    '//evil.example/repos/owner/repo',
    'https://api.github.com/repos/owner/repo',
    'https://169.254.169.254/latest/meta-data',
    '/repos/owner/repo/../../user',
    '/repos/owner/../repo',
    '/repos/%2e%2e/repo',
    '/repos/owner/repo/contents/%2e%2e/%2e%2e/server.js',
    '/repos/owner/repo/contents/..%2fsecret',
    '/user',
    '/users/owner',
    '/search/repositories?q=x',
    '/orgs/acme/repos',
    '/repos/owner/repo/issues',
    '/repos/owner/repo/pulls/1',
    '/repos/owner/repo/contents', // no file path
    '/repos/owner/repo/git/trees/main?recursive=1&per_page=100',
    '/repos/owner/repo/contents/a.js?ref=main&admin=1',
    '/repos/owner/repo/contents/a.js?ref=../../etc',
    '/repos/owner/repo?per_page=100',
    '/repos/-bad-/repo',
    '/repos/owner/repo\\..\\secret',
    '/repos/owner/repo#fragment',
    '/repos//repo',
    '/repos/owner/repo/languages/extra',
  ];
  for (const p of rejected) assert.equal(isAllowedGithubPath(p), false, p);
});

test('static path guard blocks traversal, allows public files', () => {
  for (const p of ['/../server.js', '/%2e%2e/server.js', '/vendor/../../server.js',
                   '/..%2fserver.js', '/%2e%2e%2f.env']) {
    const r = resolveStaticPath(PUBLIC_DIR, p);
    assert.ok(r.error, p + ' should be rejected');
  }
  const ok = resolveStaticPath(PUBLIC_DIR, '/app.js');
  assert.equal(ok.filePath, path.join(PUBLIC_DIR, 'app.js'));
  assert.equal(resolveStaticPath(PUBLIC_DIR, '/').filePath,
    path.join(PUBLIC_DIR, 'index.html'));
  assert.ok(resolveStaticPath(PUBLIC_DIR, '/%E0%A4%A').error); // malformed encoding
});

test('rate limiter: fixed window, retry-after, reset, disabled at 0', () => {
  const limiter = createRateLimiter({ limit: 3, windowMs: 60000 });
  const t0 = 1000000;
  assert.equal(limiter.check('1.2.3.4', t0).allowed, true);
  assert.equal(limiter.check('1.2.3.4', t0 + 1).remaining, 1);
  assert.equal(limiter.check('1.2.3.4', t0 + 2).allowed, true);
  const blocked = limiter.check('1.2.3.4', t0 + 3);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSec >= 59 && blocked.retryAfterSec <= 60);
  assert.equal(limiter.check('5.6.7.8', t0 + 3).allowed, true); // per-IP
  assert.equal(limiter.check('1.2.3.4', t0 + 60001).allowed, true); // window reset

  const off = createRateLimiter({ limit: 0 });
  for (let i = 0; i < 100; i++) assert.equal(off.check('x', t0).allowed, true);
});

test('security headers cover CSP allowances for PDF.js + OCR + preview', () => {
  const h = securityHeaders();
  const csp = h['Content-Security-Policy'];
  for (const needle of [
    "default-src 'self'", "object-src 'none'", "base-uri 'self'",
    "frame-ancestors 'none'", 'https://cdn.jsdelivr.net', 'https://unpkg.com',
    'https://tessdata.projectnaptha.com', "'wasm-unsafe-eval'", 'blob:',
    "worker-src 'self'", "img-src 'self' data: blob:",
  ]) assert.ok(csp.includes(needle), 'CSP missing ' + needle);
  assert.equal(h['X-Content-Type-Options'], 'nosniff');
  assert.equal(h['X-Frame-Options'], 'DENY');
  assert.ok(h['Referrer-Policy']);
  assert.ok(h['Permissions-Policy'].includes('camera=()'));
  assert.equal(h['Cross-Origin-Opener-Policy'], 'same-origin');
});

test('error format is structured and frontend-compatible', () => {
  const body = errorBody('not_found', 'Not found.');
  assert.deepEqual(body.error, { code: 'not_found', message: 'Not found.' });
  assert.equal(body.message, 'Not found.'); // app.js reads data.message first
});

test('public config never exposes secret values', () => {
  const config = loadConfig({
    AI_API_KEY: 'sk-test-secret-value',
    AI_MODEL: 'test-model',
    GITHUB_TOKEN: 'ghp-test-secret-value',
  });
  const pub = publicConfig(config);
  assert.deepEqual(pub, { aiConfigured: true, aiModel: 'test-model', githubToken: true });
  const serialized = JSON.stringify(pub);
  assert.ok(!serialized.includes('sk-test-secret-value'));
  assert.ok(!serialized.includes('ghp-test-secret-value'));

  const unconfigured = publicConfig(loadConfig({}));
  assert.deepEqual(unconfigured, { aiConfigured: false, aiModel: null, githubToken: false });
});

test('AI payload validation: shape, caps, model override ignored', () => {
  const ok = validateAiPayload({ system: 's', prompt: 'hello', model: 'evil', messages: [] });
  assert.deepEqual(ok, { system: 's', prompt: 'hello' });
  assert.equal(validateAiPayload({ prompt: 'x' }).system, 'You are a helpful assistant.');
  assert.equal(validateAiPayload({ prompt: 'x'.repeat(70000) }).prompt.length, 60000);
  assert.throws(() => validateAiPayload({}), /Missing prompt/);
  assert.throws(() => validateAiPayload({ prompt: 42 }), /must be a string/);
  assert.throws(() => validateAiPayload({ prompt: 'x', system: {} }), /must be a string/);
  assert.throws(() => validateAiPayload('nope'), /JSON object/);
  assert.throws(() => validateAiPayload([{ prompt: 'x' }]), /JSON object/);
});

// ---------------------------------------------------------- integration ---

const AI_SECRET = 'sk-test-ai-secret';
const GH_SECRET = 'ghp-test-github-secret';

let upstream;       // stub for both GitHub API and AI provider
let upstreamHits;   // recorded stub requests
let serverProc;
let base;

function startStub() {
  upstreamHits = [];
  return new Promise((resolve) => {
    upstream = http.createServer((req, res) => {
      const chunks = [];
      req.on('data', (c) => chunks.push(c));
      req.on('end', () => {
        upstreamHits.push({
          method: req.method, url: req.url,
          authorization: req.headers.authorization || null,
          body: Buffer.concat(chunks).toString('utf8'),
        });
        res.setHeader('Content-Type', 'application/json');
        if (req.url.endsWith('/chat/completions')) {
          if (upstreamHits[upstreamHits.length - 1].body.includes('FAIL429')) {
            res.writeHead(429);
            res.end(JSON.stringify({ error: { message: 'slow down' } }));
            return;
          }
          res.end(JSON.stringify({
            choices: [{ message: { content: 'stub AI reply' } }],
          }));
        } else if (req.url === '/repos/owner/missing') {
          res.writeHead(404, { 'x-ratelimit-remaining': '59' });
          res.end(JSON.stringify({ message: 'Not Found' }));
        } else {
          res.setHeader('x-ratelimit-limit', '5000');
          res.setHeader('x-ratelimit-remaining', '4999');
          res.end(JSON.stringify({ full_name: 'owner/repo', default_branch: 'main' }));
        }
      });
    });
    upstream.listen(0, '127.0.0.1', () => resolve(upstream.address().port));
  });
}

function spawnServer(extraEnv) {
  return new Promise((resolve, reject) => {
    const proc = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
      env: {
        ...process.env,
        PORT: '0', HOST: '127.0.0.1', REQUEST_LOG: '0',
        AI_API_KEY: '', GITHUB_TOKEN: '',
        ...extraEnv,
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let out = '';
    const timer = setTimeout(() => reject(new Error('server did not start: ' + out)), 10000);
    proc.stdout.on('data', (d) => {
      out += d;
      const m = out.match(/:(\d+)\s*$/m);
      if (m) { clearTimeout(timer); resolve({ proc, port: Number(m[1]) }); }
    });
    proc.stderr.on('data', (d) => { out += d; });
    proc.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error('server exited early (' + code + '): ' + out));
    });
  });
}

function rawRequest(port, method, rawPath, body) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      { host: '127.0.0.1', port, method, path: rawPath },
      (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => resolve({
          status: res.statusCode, headers: res.headers,
          text: Buffer.concat(chunks).toString('utf8'),
        }));
      });
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

before(async () => {
  const stubPort = await startStub();
  const started = await spawnServer({
    AI_API_KEY: AI_SECRET,
    AI_BASE_URL: 'http://127.0.0.1:' + stubPort + '/v1',
    AI_MODEL: 'server-chosen-model',
    GITHUB_TOKEN: GH_SECRET,
    GITHUB_API_BASE_URL: 'http://127.0.0.1:' + stubPort,
    MAX_BODY_BYTES: '4096',
  });
  serverProc = started.proc;
  base = 'http://127.0.0.1:' + started.port;
  serverProc.testPort = started.port;
});

after(async () => {
  if (serverProc) serverProc.kill('SIGTERM');
  if (upstream) await new Promise((r) => upstream.close(r));
});

test('GET /health -> 200 {status, uptime, version}, no secrets', async () => {
  const r = await fetch(base + '/health');
  assert.equal(r.status, 200);
  const body = await r.json();
  assert.equal(body.status, 'ok');
  assert.equal(typeof body.uptime, 'number');
  assert.equal(typeof body.version, 'string');
  assert.ok(!JSON.stringify(body).includes(AI_SECRET));
});

test('GET / -> 200 HTML with security headers; HEAD has no body', async () => {
  const r = await fetch(base + '/');
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-type'), /text\/html/);
  assert.ok(r.headers.get('content-security-policy').includes("default-src 'self'"));
  assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(r.headers.get('x-frame-options'), 'DENY');
  assert.equal(r.headers.get('cache-control'), 'no-cache');
  assert.ok((await r.text()).includes('<html'));

  const head = await fetch(base + '/', { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  assert.ok(Number(head.headers.get('content-length')) > 0);
});

test('vendored PDF.js gets long cache + JS MIME; ETag revalidation 304', async () => {
  const r = await fetch(base + '/vendor/pdf.worker.min.js', { method: 'HEAD' });
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-type'), /text\/javascript/);
  assert.match(r.headers.get('cache-control'), /max-age=31536000/);
  const etag = r.headers.get('etag');
  assert.ok(etag);
  const again = await fetch(base + '/vendor/pdf.worker.min.js',
    { headers: { 'If-None-Match': etag } });
  assert.equal(again.status, 304);
});

test('traversal attempts are blocked and never serve server.js/.env', async () => {
  for (const p of ['/../server.js', '/%2e%2e/server.js', '/vendor/../../server.js',
                   '/%2e%2e/.env', '/..%2fpackage.json']) {
    const r = await rawRequest(serverProc.testPort, 'GET', p);
    assert.ok([400, 403, 404].includes(r.status), p + ' -> ' + r.status);
    assert.ok(!r.text.includes('createServer'), p + ' leaked source');
    assert.ok(r.headers['content-security-policy'], p + ' missing CSP');
  }
});

test('GET /api/config -> booleans/model only, secrets absent', async () => {
  const r = await fetch(base + '/api/config');
  assert.equal(r.status, 200);
  const text = await r.text();
  assert.deepEqual(JSON.parse(text),
    { aiConfigured: true, aiModel: 'server-chosen-model', githubToken: true });
  assert.ok(!text.includes(AI_SECRET) && !text.includes(GH_SECRET));
});

test('github proxy: allowed path proxied with server token, ratelimit headers kept', async () => {
  const before = upstreamHits.length;
  const r = await fetch(base + '/api/github?path=' +
    encodeURIComponent('/repos/owner/repo/git/trees/main?recursive=1'));
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('x-ratelimit-remaining'), '4999');
  const body = await r.json();
  assert.equal(body.full_name, 'owner/repo');
  const hit = upstreamHits[before];
  assert.equal(hit.url, '/repos/owner/repo/git/trees/main?recursive=1');
  assert.equal(hit.authorization, 'Bearer ' + GH_SECRET);
});

test('github proxy: upstream error body/status passed through (frontend contract)', async () => {
  const r = await fetch(base + '/api/github?path=' +
    encodeURIComponent('/repos/owner/missing'));
  assert.equal(r.status, 404);
  assert.equal(r.headers.get('x-ratelimit-remaining'), '59');
  assert.equal((await r.json()).message, 'Not Found');
});

test('github proxy: disallowed path -> 400 structured, no upstream call', async () => {
  const before = upstreamHits.length;
  for (const p of ['/user', 'https://evil.example/x', '/repos/o/r/issues',
                   '/repos/o/r/../../user']) {
    const r = await fetch(base + '/api/github?path=' + encodeURIComponent(p));
    assert.equal(r.status, 400, p);
    const body = await r.json();
    assert.equal(body.error.code, 'invalid_github_path');
    assert.equal(body.message, body.error.message);
  }
  assert.equal(upstreamHits.length, before);
});

test('AI proxy: valid request, server model wins over client override', async () => {
  const before = upstreamHits.length;
  const r = await fetch(base + '/api/ai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ system: 'sys', prompt: 'hi', model: 'client-evil-model' }),
  });
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { configured: true, text: 'stub AI reply' });
  const hit = upstreamHits[before];
  assert.equal(hit.url, '/v1/chat/completions');
  assert.equal(hit.authorization, 'Bearer ' + AI_SECRET);
  const sent = JSON.parse(hit.body);
  assert.equal(sent.model, 'server-chosen-model');
  assert.equal(sent.max_tokens, 4096); // bounded output: no unbounded generation
  assert.deepEqual(sent.messages, [
    { role: 'system', content: 'sys' },
    { role: 'user', content: 'hi' },
  ]);
});

test('AI proxy: invalid JSON -> 400, missing prompt -> 400, wrong type -> 415', async () => {
  const bad = await fetch(base + '/api/ai', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{nope',
  });
  assert.equal(bad.status, 400);
  assert.equal((await bad.json()).error.code, 'invalid_json');

  const missing = await fetch(base + '/api/ai', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ system: 'only system' }),
  });
  assert.equal(missing.status, 400);
  const missingBody = await missing.json();
  assert.equal(missingBody.configured, true);
  assert.equal(missingBody.error.code, 'missing_prompt');

  const wrongType = await fetch(base + '/api/ai', {
    method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: 'prompt=hi',
  });
  assert.equal(wrongType.status, 415);
});

test('oversized body -> 413 structured', async () => {
  const r = await fetch(base + '/api/ai', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: 'x'.repeat(6000) }), // > 4096 test limit
  });
  assert.equal(r.status, 413);
  assert.equal((await r.json()).error.code, 'body_too_large');
});

test('method not allowed -> 405 with Allow; unknown routes -> 404 structured', async () => {
  const post = await fetch(base + '/api/github?path=/repos/o/r', { method: 'POST' });
  assert.equal(post.status, 405);
  assert.equal(post.headers.get('allow'), 'GET');
  assert.equal((await post.json()).error.code, 'method_not_allowed');

  const getAi = await fetch(base + '/api/ai');
  assert.equal(getAi.status, 405);
  assert.equal(getAi.headers.get('allow'), 'POST');

  const unknownApi = await fetch(base + '/api/nope');
  assert.equal(unknownApi.status, 404);
  assert.equal((await unknownApi.json()).error.code, 'not_found');

  const unknownFile = await fetch(base + '/no-such-file.html');
  assert.equal(unknownFile.status, 404);
  assert.equal((await unknownFile.json()).error.code, 'not_found');
  assert.ok(unknownFile.headers.get('content-security-policy'));
});

test('rate limit: tiny env limit eventually yields 429 + Retry-After', async () => {
  const { proc, port } = await spawnServer({ RATE_LIMIT_GITHUB_PER_MIN: '3' });
  try {
    const url = 'http://127.0.0.1:' + port + '/api/github?path=' +
      encodeURIComponent('/user'); // disallowed: 400s, no network needed
    const statuses = [];
    let last;
    for (let i = 0; i < 4; i++) {
      last = await fetch(url);
      statuses.push(last.status);
      await last.text();
    }
    assert.deepEqual(statuses, [400, 400, 400, 429]);
    assert.ok(Number(last.headers.get('retry-after')) >= 1);
    // /health stays available while rate-limited.
    const health = await fetch('http://127.0.0.1:' + port + '/health');
    assert.equal(health.status, 200);
  } finally {
    proc.kill('SIGTERM');
  }
});

test('AI unconfigured: valid request -> 200 configured:false (contract)', async () => {
  const { proc, port } = await spawnServer({}); // no AI key
  try {
    const cfg = await (await fetch('http://127.0.0.1:' + port + '/api/config')).json();
    assert.deepEqual(cfg, { aiConfigured: false, aiModel: null, githubToken: false });
    const r = await fetch('http://127.0.0.1:' + port + '/api/ai', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ system: 's', prompt: 'hi' }),
    });
    assert.equal(r.status, 200);
    const body = await r.json();
    assert.equal(body.configured, false);
    assert.match(body.message, /AI_API_KEY is not configured/);
  } finally {
    proc.kill('SIGTERM');
  }
});

test('AI proxy: provider error carries providerStatus for client retry logic', async () => {
  const r = await fetch(base + '/api/ai', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ system: 's', prompt: 'FAIL429 please' }),
  });
  assert.equal(r.status, 502);
  const body = await r.json();
  assert.equal(body.error.code, 'ai_provider_error');
  assert.equal(body.error.providerStatus, 429);
});

// Problem Builder chunked-generation pure logic, extracted from the real
// frontend source between its markers (same code the browser runs).
function loadPbPure() {
  const src = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
  const start = src.indexOf('// [pb-pure-start]');
  const end = src.indexOf('// [pb-pure-end]');
  assert.ok(start >= 0 && end > start, 'pb pure markers present');
  const code = src.slice(start, end);
  return new Function(code + '; return { pbHash, pbStripFences, pbValidateFile, pbGenSummary, pbZipFiles, PB_AI_FILE_NAMES };')();
}

test('pb: hash stable per statement, differs for a new statement (resume key)', () => {
  const { pbHash } = loadPbPure();
  assert.equal(pbHash('Build a library app'), pbHash('Build a library app'));
  assert.notEqual(pbHash('Build a library app'), pbHash('Build a banking app'));
});

test('pb: fence stripping + per-file validation rejects unusable AI replies', () => {
  const { pbStripFences, pbValidateFile } = loadPbPure();
  assert.equal(pbStripFences('```js\nconst a = 1;\n```'), 'const a = 1;');
  assert.equal(pbStripFences('plain'), 'plain');
  const html = '<!DOCTYPE html><html><head><link rel="stylesheet" href="styles.css"></head>' +
    '<body><main id="app">hello world hello</main><script src="app.js"></script></body></html>';
  assert.equal(pbValidateFile('index.html', html), null);
  assert.match(pbValidateFile('index.html', 'just some text, no document here at all, only words and more words to pass length'), /HTML/);
  assert.equal(pbValidateFile('app.js', 'const x = 1; console.log(x); // padding padding padding padding padding padding'), null);
  assert.match(pbValidateFile('app.js', 'const = broken syntax here for sure yes indeed ok padding padding padding'), /syntax/);
  assert.match(pbValidateFile('styles.css', 'no braces in this response at all, just words and more words to pass the length check'), /CSS/);
  assert.match(pbValidateFile('README.md', 'no heading in this readme response at all here, only plain words and more plain words'), /heading/);
  assert.match(pbValidateFile('app.js', 'short'), /too short/);
});

test('pb: summary + ZIP from completed files, failed keeps labeled fallback', () => {
  const { pbGenSummary, pbZipFiles } = loadPbPure();
  const gen = { files: {
    'index.html': { content: '<html>ai</html>', status: 'ai-done' },
    'styles.css': { content: 'body{}', status: 'failed', error: 'AI call timed out after 60s' },
    'app.js': { content: 'const a=1;', status: 'heuristic' },
    'README.md': { content: '# Title', status: 'ai-done' },
    'REQUIREMENTS.md': { content: '# Req', status: 'heuristic' },
    // TEST-PLAN.md missing entirely
  } };
  const sum = pbGenSummary(gen.files);
  assert.deepEqual(sum.done, ['index.html', 'README.md']);
  assert.deepEqual(sum.failed, ['styles.css']);
  assert.deepEqual(sum.pending, ['app.js']);
  const zip = pbZipFiles(gen);
  const names = zip.map(f => f.name);
  assert.ok(names.includes('index.html') && names.includes('styles.css'));
  assert.ok(!names.includes('TEST-PLAN.md'), 'missing file excluded from ZIP');
  const report = zip.find(f => f.name === 'GENERATION-REPORT.md').content;
  assert.match(report, /index\.html: AI-generated/);
  assert.match(report, /styles\.css: heuristic fallback \(AI failed: AI call timed out/);
  assert.match(report, /TEST-PLAN\.md: MISSING/);
});
