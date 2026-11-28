// No additional test dependencies. Run against a production build with npm run test:routing.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import http from 'node:http';
import test from 'node:test';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const { NextRequest } = require('next/server');
const compile = async (file) => ts.transpileModule(await readFile(new URL(file, import.meta.url), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
const sitesSource = await compile('../lib/sites.ts');
const proxySource = await compile('../proxy.ts');
function load(source, env, localRequire = require) {
  const exports = {};
  new Function('require', 'exports', 'process', source)(localRequire, exports, { env: { NODE_ENV: 'production', ...env } });
  return exports;
}
function route(path, host, env = {}, extraHeaders = {}) {
  const sites = load(sitesSource, env);
  const proxy = load(proxySource, env, (id) => (id === './lib/sites' ? sites : require(id)));
  return proxy.proxy(new NextRequest(`http://localhost:3107${path}`, { headers: { host, ...extraHeaders } }));
}
const rewritten = (response) => new URL(response.headers.get('x-middleware-rewrite'));

test('exact, case-normalized host matching; query survives; forwarded hosts ignored', () => {
  for (const host of ['evenstate.behelit.dev', 'EVENSTATE.BEHELIT.DEV:443', 'evenstate.localhost:3107']) {
    const target = rewritten(route('/?source=test&a=one%20two', host));
    assert.equal(target.pathname, '/evenstate/en');
    assert.equal(target.search, '?source=test&a=one%20two');
  }
  for (const host of ['behelit.dev', 'www.behelit.dev', 'preview.vercel.app', 'evil-evenstate.behelit.dev', 'evenstate.behelit.dev.attacker.test']) {
    assert.equal(route('/', host, {}, { 'x-forwarded-host': 'evenstate.behelit.dev' }).headers.get('x-middleware-next'), '1');
  }
});
test('locale prefixes: default locale has none, unpublished locales stay in the product 404', () => {
  assert.equal(rewritten(route('/privacy', 'evenstate.behelit.dev')).pathname, '/evenstate/en/privacy');
  for (const [path, location] of [['/en', '/'], ['/en/privacy?x=1', '/privacy?x=1']]) {
    const response = route(path, 'evenstate.behelit.dev');
    assert.equal(response.status, 308);
    const target = new URL(response.headers.get('location'));
    assert.equal(target.pathname + target.search, location);
  }
  // Evenstate does not publish Turkish yet: /tr reaches its catch-all 404.
  assert.equal(rewritten(route('/tr', 'evenstate.behelit.dev')).pathname, '/evenstate/en/tr');
});
test('a subdomain whose site is not ready redirects to the studio home', () => {
  for (const host of ['nox.behelit.dev', 'anchor.behelit.dev', 'awaittoken.behelit.dev']) {
    const response = route('/privacy', host);
    assert.equal(response.status, 307);
    assert.equal(response.headers.get('location'), 'https://www.behelit.dev/');
  }
  // Their legal pages keep working on the old studio URLs until the site ships.
  assert.equal(route('/nox/privacy', 'www.behelit.dev').headers.get('x-middleware-next'), '1');
});
test('local and preview selectors cannot select a product on a production deployment', () => {
  const production = { VERCEL: '1', VERCEL_ENV: 'production' };
  assert.equal(route('/', 'evenstate.localhost', production).headers.get('x-middleware-next'), '1');
  assert.equal(route('/?site=evenstate', 'preview.vercel.app', production).headers.get('x-middleware-next'), '1');
  assert.equal(route('/', 'preview.vercel.app', production, { cookie: 'behelit-site=evenstate' }).headers.get('x-middleware-next'), '1');
});
test('preview selector sets a cookie, then routes every path of the session', () => {
  const env = { VERCEL: '1', VERCEL_ENV: 'preview' };
  const select = route('/support?site=evenstate&x=1', 'preview.vercel.app', env);
  assert.equal(select.status, 307);
  assert.equal(new URL(select.headers.get('location')).search, '?x=1');
  assert.match(select.headers.get('set-cookie'), /behelit-site=evenstate/);
  const page = route('/support', 'preview.vercel.app', env, { cookie: 'behelit-site=evenstate' });
  assert.equal(rewritten(page).pathname, '/evenstate/en/support');
  assert.equal(page.headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.match(route('/?site=behelit', 'preview.vercel.app', env).headers.get('set-cookie'), /behelit-site=;/);
  assert.equal(route('/', 'preview.vercel.app', env).headers.get('x-middleware-next'), '1');
});
test('assets and APIs pass through; unknown product pages remain in the product namespace', () => {
  for (const path of ['/_next/static/test.js', '/_next/image?url=test', '/api', '/api/anything', '/evenstate/assets/hero-brain-body.webp', '/file.svg']) {
    assert.equal(route(path, 'evenstate.behelit.dev').headers.get('x-middleware-next'), '1');
  }
  for (const path of ['/missing', '/soulen/privacy']) {
    assert.equal(rewritten(route(path, 'evenstate.behelit.dev')).pathname, `/evenstate/en${path}`);
  }
  for (const path of ['/robots.txt', '/sitemap.xml']) {
    assert.equal(rewritten(route(path, 'evenstate.behelit.dev')).pathname, `/evenstate${path}`);
  }
  assert.equal(rewritten(route('/favicon.ico', 'evenstate.behelit.dev')).pathname, '/evenstate/assets/icon-32.png');
});
test('internal paths redirect once to the canonical host without losing query parameters', () => {
  for (const host of ['behelit.dev', 'www.behelit.dev', 'evenstate.behelit.dev', 'preview.vercel.app']) {
    for (const path of ['/evenstate', '/evenstate/en']) {
      const response = route(`${path}?source=internal`, host);
      assert.equal(response.status, 308);
      assert.equal(response.headers.get('location'), 'https://evenstate.behelit.dev/?source=internal');
      assert.equal(response.headers.get('x-robots-tag'), 'noindex');
    }
  }
  assert.equal(route('/evenstate/en/privacy', 'www.behelit.dev').headers.get('location'), 'https://evenstate.behelit.dev/privacy');
  assert.equal(route('/evenstate', 'evenstate.localhost:3107').headers.get('location'), 'http://evenstate.localhost:3107/');
});

const origin = process.argv[2] ?? 'http://localhost:3107';
function request(path, host = 'evenstate.behelit.dev') {
  return new Promise((resolve, reject) => {
    http.get(new URL(path, origin), { headers: { Host: host } }, response => {
      const chunks = [];
      response.on('data', chunk => chunks.push(chunk));
      response.on('end', () => resolve({ status: response.statusCode, headers: response.headers, body: Buffer.concat(chunks).toString() }));
    }).on('error', reject);
  });
}
test('HTTP: distinct host content and metadata remain correct across alternating requests', async () => {
  for (let i = 0; i < 2; i++) {
    for (const host of ['evenstate.behelit.dev', 'behelit.dev', 'www.behelit.dev', 'normal-preview.vercel.app']) {
      const response = await request('/', host);
      assert.equal(response.status, 200);
      if (host === 'evenstate.behelit.dev') {
        assert.match(response.body, /<title>Evenstate — Daily practices for mind and body<\/title>/);
        assert.equal(new URL(response.body.match(/rel="canonical" href="([^"]+)"/)[1]).href, 'https://evenstate.behelit.dev/');
        assert.equal(new URL(response.body.match(/property="og:url" content="([^"]+)"/)[1]).href, 'https://evenstate.behelit.dev/');
        assert.match(response.body, /https:\/\/evenstate.behelit.dev\/evenstate\/assets\/social.png/);
        assert.doesNotMatch(response.body, /paper-grain|font-cormorant/);
      } else {
        assert.match(response.body, /paper-grain/);
        assert.doesNotMatch(response.body, /Make space for your|font-evenstate/);
      }
    }
  }
});
test('HTTP: query rewrite, non-indexable local host, real product 404, no prefix loops', async () => {
  const response = await request('/?campaign=local');
  assert.equal(response.status, 200);
  assert.match(response.headers['x-middleware-rewrite'], /\/evenstate\/en\?campaign=local$/);
  assert.match((await request('/', 'evenstate.localhost:3107')).headers['x-robots-tag'], /noindex/);
  for (const path of ['/missing', '/soulen/privacy', '/privacy/missing', '/terms/missing', '/missing.png']) {
    const missing = await request(path);
    assert.equal(missing.status, 404, path);
    assert.match(missing.body, /A little off the path/);
    assert.doesNotMatch(missing.body, /rel="canonical"/);
  }
  const duplicate = await request('/evenstate?campaign=test', 'behelit.dev');
  assert.equal(duplicate.status, 308);
  assert.equal(duplicate.headers.location, 'https://evenstate.behelit.dev/?campaign=test');
});
test('HTTP: Evenstate legal pages have unique canonicals, correct contact, and host isolation', async () => {
  for (const path of ['/privacy', '/terms', '/support']) {
    const response = await request(path);
    assert.equal(response.status, 200, path);
    assert.match(response.body, /app@behelit.dev/);
    assert.doesNotMatch(response.body, /support@behelit.dev/);
    assert.equal(response.body.match(/rel="canonical" href="([^"]+)"/)[1], `https://evenstate.behelit.dev${path}`);
    assert.equal((response.body.match(/<h1[ >]/g) ?? []).length, 1);
    assert.equal((await request(path, 'behelit.dev')).status, 404);
    assert.equal((await request(path, 'www.behelit.dev')).status, 404);
    const duplicate = await request(`/evenstate${path}`, 'behelit.dev');
    assert.equal(duplicate.status, 308);
    assert.equal(duplicate.headers.location, `https://evenstate.behelit.dev${path}`);
    assert.match((await request('/sitemap.xml')).body, new RegExp(`<loc>https://evenstate.behelit.dev${path}</loc>`));
  }
  const home = await request('/');
  for (const path of ['/privacy', '/terms', '/support']) assert.ok(home.body.includes(`href="${path}"`));
});
test('HTTP: legal pages on original host, framework files, public artwork, icons and discovery routes', async () => {
  for (const path of ['/anchor/privacy', '/nox/privacy', '/soulen/privacy', '/soulen/terms', '/soulen/account-deletion', '/bonfire/privacy', '/bonfire/terms']) {
    const response = await request(path, 'www.behelit.dev');
    assert.equal(response.status, 200, path);
    assert.match(response.body, /app@behelit.dev/);
    assert.doesNotMatch(response.body, /support@behelit.dev/);
  }
  const home = await request('/');
  const stylesheet = home.body.match(/href="([^\"]+\.css[^\"]*)"/)[1].replaceAll('&amp;', '&');
  assert.equal((await request(stylesheet)).status, 200);
  for (const path of ['/evenstate/assets/hero-brain-body.webp', '/evenstate/assets/social.png', '/favicon.ico', '/icon.png', '/apple-icon.png', '/robots.txt', '/sitemap.xml', '/_next/image?url=%2Fevenstate%2Fassets%2Fbrain-sculpture.webp&w=640&q=75']) {
    assert.equal((await request(path)).status, 200, path);
  }
  assert.match((await request('/robots.txt')).body, /Sitemap: https:\/\/evenstate.behelit.dev\/sitemap.xml/);
  assert.match((await request('/sitemap.xml')).body, /<loc>https:\/\/evenstate.behelit.dev\/<\/loc>/);
  // Behelit had no robots, sitemap or APIs before this change; do not add product responses there.
  for (const path of ['/robots.txt', '/sitemap.xml', '/api/not-implemented']) {
    assert.equal((await request(path, 'behelit.dev')).status, 404, path);
  }
});
