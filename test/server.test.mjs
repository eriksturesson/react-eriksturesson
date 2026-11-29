import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer, createConnection } from 'node:net';
import { createHash } from 'node:crypto';
import { once } from 'node:events';

const syntheticIp = '192.0.2.123';
const syntheticBody = 'synthetic-private-body-marker';
const syntheticPath = 'synthetic-private-path-marker';
let child, closed, base, output = '';

before(async () => {
  const reservation = createServer();
  reservation.listen(0, '127.0.0.1');
  await once(reservation, 'listening');
  const { port } = reservation.address();
  await new Promise((resolve, reject) => reservation.close(err => err ? reject(err) : resolve()));
  base = `http://127.0.0.1:${port}`;
  child = spawn(process.execPath, ['dist-server/server.js'], {
    env: { ...process.env, PORT: String(port), NODE_ENV: 'development' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  closed = new Promise(resolve => child.once('close', resolve));
  child.stdout.on('data', chunk => { output += chunk; });
  child.stderr.on('data', chunk => { output += chunk; });
  for (let i = 0; i < 80; i++) {
    if (child.exitCode !== null || child.signalCode !== null) throw new Error('Server exited');
    try {
      const response = await fetch(`${base}/health`, { signal: AbortSignal.timeout(500) });
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error('Server did not become healthy');
});

after(async () => {
  if (child) {
    child.kill();
    await closed;
    assert.ok(!output.includes(syntheticIp), 'raw synthetic visitor IP must not appear in server logs');
    assert.doesNotMatch(output, /Express req\.ip|X-Forwarded-For \(/);
    assert.ok(!output.includes(syntheticBody), 'request body must not appear in server logs');
    assert.ok(!output.includes(syntheticPath), 'malformed URL must not appear in server logs');
  }
});

test('dynamic GET and HEAD health cannot be cached', async () => {
  const response = await fetch(`${base}/health`, { headers: { 'X-Forwarded-For': syntheticIp } });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), { ok: true });
  const head = await fetch(`${base}/health`, { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal(head.headers.get('cache-control'), 'no-store');
  assert.equal(await head.text(), '');
});

test('navigation retains security headers without raw IP logging', async () => {
  const response = await fetch(base, { headers: { 'X-Forwarded-For': syntheticIp } });
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') ?? '', /text\/html/);
  assert.ok(response.headers.has('content-security-policy'));
  assert.match(await response.text(), /Erik Sturesson/);
});

test('missing static assets return 404', async () => {
  const response = await fetch(`${base}/missing-server-smoke-test.js`);
  assert.equal(response.status, 404);
});

test('encoded and extensionless missing asset paths return 404', async () => {
  for (const pathname of ['/missing-server-smoke-test%2Ejs', '/assets/missing-server-smoke-test', '/assets/']) {
    const response = await fetch(base + pathname);
    assert.equal(response.status, 404, pathname);
    await response.arrayBuffer();
  }
});

test('real assets and the cookies navigation route remain available', async () => {
  const asset = await fetch(base + '/favicon.ico');
  assert.equal(asset.status, 200);
  assert.match(asset.headers.get('content-type') ?? '', /icon/);
  await asset.arrayBuffer();
  const cookies = await fetch(base + '/cookies');
  assert.equal(cookies.status, 200);
  assert.match(cookies.headers.get('content-type') ?? '', /text\/html/);
  await cookies.arrayBuffer();
});

test('static server does not parse unsupported JSON request bodies', async () => {
  const response = await fetch(base + '/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{"' + syntheticBody + '":',
  });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('allow'), 'GET, HEAD');
  const body = await response.text();
  assert.ok(!body.includes(syntheticBody));
  assert.doesNotMatch(body, /SyntaxError|body-parser|node_modules/);
});

test('malformed URI has a generic 400 even in development mode', async () => {
  const response = await fetch(base + '/' + syntheticPath + '/%E0%A4%A');
  assert.equal(response.status, 400);
  assert.equal(await response.text(), 'Bad request');
  assert.ok(response.headers.has('content-security-policy'));
});

test('built inline executable scripts match the CSP hashes', async () => {
  const response = await fetch(base);
  const csp = response.headers.get('content-security-policy');
  const html = await response.text();
  const inline = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(([, attrs, content]) => !/\bsrc\s*=/.test(attrs) && !/application\/ld\+json/i.test(attrs) && content.trim());
  assert.ok(inline.length >= 2);
  for (const [, , content] of inline) {
    const hash = createHash('sha256').update(content).digest('base64');
    assert.ok(csp.includes("'sha256-" + hash + "'"), "Missing CSP hash");
  }
});

test('declared GET bodies and Expect are rejected without reading the body', async () => {
  const port = Number(new URL(base).port);
  for (const [header, code] of [['Content-Length: 1000000',400], ['Transfer-Encoding: chunked',400], ['Content-Length: 10\r\nExpect: 100-continue',417]]) {
    const response = await new Promise((resolve, reject) => {
      const socket = createConnection({host:'127.0.0.1',port});
      let raw = '';
      socket.setEncoding('utf8');
      socket.setTimeout(3000, () => socket.destroy(Error('Response did not close')));
      socket.on('error',reject);
      socket.on('data',chunk => raw += chunk);
      socket.on('end',() => resolve(raw));
      socket.on('connect',() => socket.write('GET /health HTTP/1.1\r\nHost: localhost\r\n' + header + '\r\n\r\n'));
    });
    assert.match(response, new RegExp('^HTTP/1\\.1 '+code+' '));
    assert.match(response, /\r\nconnection: close\r\n/i);
    assert.doesNotMatch(response, /HTTP\/1\.1 100 Continue/);
  }
});

test('missing asset extensions cannot bypass navigation rate limiting', async () => {
  const headers = {'X-Forwarded-For':'192.0.2.199'};
  for (let i=0; i<300; i++) {
    const response = await fetch(base + '/missing-rate-test-' + i + '.js', {headers});
    assert.equal(response.status, 404);
    await response.arrayBuffer();
  }
  const denied = await fetch(base + '/missing-rate-test-301.js', {headers});
  assert.equal(denied.status,429);
  assert.equal((await fetch(base + '/favicon.ico',{headers})).status,200);
  assert.equal((await fetch(base + '/health',{headers})).status,200);
});
