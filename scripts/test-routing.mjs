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
function route(path, host, env = {}, extraHeaders = {}, registry = sitesSource) {
  const sites = load(registry, env);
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
    assert.equal(rewritten(route('/', host, {}, { 'x-forwarded-host': 'evenstate.behelit.dev' })).pathname, '/behelit/en');
  }
});
test('the studio publishes English at the root and Turkish under /tr', () => {
  assert.equal(rewritten(route('/tr', 'www.behelit.dev')).pathname, '/behelit/tr');
  assert.equal(rewritten(route('/robots.txt', 'www.behelit.dev')).pathname, '/behelit/robots.txt');
  assert.equal(rewritten(route('/favicon.ico', 'www.behelit.dev')).pathname, '/behelit/assets/icon-32.png');
  assert.equal(rewritten(route('/', 'localhost:3107')).pathname, '/behelit/en');
  assert.equal(route('/en', 'www.behelit.dev').status, 308);
  const internal = route('/behelit/tr', 'www.behelit.dev');
  assert.equal(internal.status, 308);
  assert.equal(internal.headers.get('location'), 'https://www.behelit.dev/tr');
  assert.equal(route('/behelit/assets/og/en', 'www.behelit.dev').headers.get('x-middleware-next'), '1');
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
  const unready = sitesSource.replace('id: "nox", host: "nox.behelit.dev", ready: true', 'id: "nox", host: "nox.behelit.dev", ready: false');
  assert.notEqual(unready, sitesSource);
  const response = route('/privacy', 'nox.behelit.dev', {}, {}, unready);
  assert.equal(response.status, 307);
  assert.equal(response.headers.get('location'), 'https://www.behelit.dev/');
  // Its legal pages keep working on the old studio URLs until the site ships.
  for (const host of ['www.behelit.dev', 'behelit.dev']) {
    assert.equal(route('/nox/privacy', host, {}, {}, unready).headers.get('x-middleware-next'), '1');
  }
});
test('every product host serves its own site, in English and Turkish', () => {
  for (const id of ['nox', 'anchor', 'soulen', 'bonfire', 'tether', 'awaittoken']) {
    assert.equal(rewritten(route('/', `${id}.behelit.dev`)).pathname, `/${id}/en`);
    assert.equal(rewritten(route('/tr', `${id}.behelit.dev`)).pathname, `/${id}/tr`);
  }
});
test('the old studio legal URLs from App Store listings redirect to the product hosts', () => {
  const urls = {
    '/anchor/privacy': 'https://anchor.behelit.dev/privacy',
    '/nox/privacy': 'https://nox.behelit.dev/privacy',
    '/soulen/privacy': 'https://soulen.behelit.dev/privacy',
    '/soulen/terms': 'https://soulen.behelit.dev/terms',
    '/soulen/account-deletion': 'https://soulen.behelit.dev/account-deletion',
    '/bonfire/privacy': 'https://bonfire.behelit.dev/privacy',
    '/bonfire/terms': 'https://bonfire.behelit.dev/terms',
  };
  for (const host of ['www.behelit.dev', 'behelit.dev']) {
    for (const [path, location] of Object.entries(urls)) {
      const response = route(path, host);
      assert.equal(response.status, 308, path);
      assert.equal(response.headers.get('location'), location);
    }
  }
});
test('local and preview selectors cannot select a product on a production deployment', () => {
  const production = { VERCEL: '1', VERCEL_ENV: 'production' };
  assert.equal(rewritten(route('/', 'evenstate.localhost', production)).pathname, '/behelit/en');
  assert.equal(rewritten(route('/?site=evenstate', 'preview.vercel.app', production)).pathname, '/behelit/en');
  assert.equal(rewritten(route('/', 'preview.vercel.app', production, { cookie: 'behelit-site=evenstate' })).pathname, '/behelit/en');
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
  assert.equal(rewritten(route('/', 'preview.vercel.app', env)).pathname, '/behelit/en');
});
test('assets and APIs pass through; unknown product pages remain in the product namespace', () => {
  for (const path of ['/_next/static/test.js', '/_next/image?url=test', '/api', '/api/anything', '/evenstate/assets/hero-brain-body.webp', '/file.svg']) {
    assert.equal(route(path, 'evenstate.behelit.dev').headers.get('x-middleware-next'), '1');
  }
  for (const path of ['/missing', '/nothing/here']) {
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
        assert.doesNotMatch(response.body, /One studio\./);
      } else {
        assert.match(response.body, /<title>Behelit — Independent software studio<\/title>/);
        assert.equal(new URL(response.body.match(/rel="canonical" href="([^"]+)"/)[1]).href, 'https://www.behelit.dev/');
        assert.doesNotMatch(response.body, /font-evenstate|ev-hero/);
      }
    }
  }
});
test('HTTP: query rewrite, non-indexable local host, real product 404, no prefix loops', async () => {
  const response = await request('/?campaign=local');
  assert.equal(response.status, 200);
  assert.match(response.headers['x-middleware-rewrite'], /\/evenstate\/en\?campaign=local$/);
  assert.match((await request('/', 'evenstate.localhost:3107')).headers['x-robots-tag'], /noindex/);
  for (const path of ['/missing', '/nothing/here', '/privacy/missing', '/terms/missing', '/missing.png']) {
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
    const [, id, doc] = path.split('/');
    const legacy = await request(path, 'www.behelit.dev');
    assert.equal(legacy.status, 308, path);
    assert.equal(legacy.headers.location, `https://${id}.behelit.dev/${doc}`);
    const response = await request(`/${doc}`, `${id}.behelit.dev`);
    assert.equal(response.status, 200, path);
    assert.equal(response.body.match(/rel="canonical" href="([^"]+)"/)[1], `https://${id}.behelit.dev/${doc}`);
    assert.equal((await request(`/tr/${doc}`, `${id}.behelit.dev`)).status, 404, `${path} tr`);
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
  // The studio has its own discovery files, never a product's.
  assert.match((await request('/robots.txt', 'www.behelit.dev')).body, /Sitemap: https:\/\/www.behelit.dev\/sitemap.xml/);
  assert.match((await request('/sitemap.xml', 'www.behelit.dev')).body, /<loc>https:\/\/www.behelit.dev\/tr<\/loc>/);
  assert.equal((await request('/api/not-implemented', 'www.behelit.dev')).status, 404);
});
test('HTTP: studio in both languages, its 404, and its share image', async () => {
  const tr = await request('/tr', 'www.behelit.dev');
  assert.equal(tr.status, 200);
  assert.match(tr.body, /<html lang="tr"/);
  assert.match(tr.body, /Tek stüdyo/);
  assert.match(tr.body, /hrefLang="en" href="https:\/\/www.behelit.dev\/?"/);
  assert.match(tr.body, /rel="canonical" href="https:\/\/www.behelit.dev\/tr"/);
  const missing = await request('/tr/nothing', 'www.behelit.dev');
  assert.equal(missing.status, 404);
  assert.match(missing.body, /Burada bir şey yok/);
  const og = await request('/behelit/assets/og/en', 'www.behelit.dev');
  assert.equal(og.status, 200);
  assert.equal(og.headers['content-type'], 'image/png');
  for (const id of ['oneversusone', 'soulen', 'evenstate', 'kindlydie', 'nox', 'anchor', 'bonfire', 'tether', 'awaittoken']) {
    assert.equal((await request(`/behelit/assets/apps/${id}.webp`, 'www.behelit.dev')).status, 200, id);
  }
});
test('HTTP: every product site in both languages, with its own 404, discovery files and share image', async () => {
  for (const id of ['nox', 'anchor', 'soulen', 'bonfire', 'tether', 'awaittoken']) {
    const host = `${id}.behelit.dev`;
    for (const [path, lang] of [['/', 'en'], ['/tr', 'tr']]) {
      const page = await request(path, host);
      assert.equal(page.status, 200, `${id} ${path}`);
      assert.match(page.body, new RegExp(`<html lang="${lang}"`));
      assert.equal((page.body.match(/<h1[ >]/g) ?? []).length, 1, `${id} ${path} h1`);
      assert.doesNotMatch(page.body, /One studio\.|Tek stüdyo\./);
    }
    assert.equal((await request('/missing', host)).status, 404, `${id} 404`);
    assert.match((await request('/robots.txt', host)).body, new RegExp(`Sitemap: https://${id}.behelit.dev/sitemap.xml`));
    assert.match((await request('/sitemap.xml', host)).body, new RegExp(`<loc>https://${id}.behelit.dev/tr</loc>`));
    const og = await request(`/${id}/assets/og/tr`, host);
    assert.equal(og.status, 200, `${id} og`);
    assert.equal(og.headers['content-type'], 'image/png');
    assert.equal((await request('/favicon.ico', host)).status, 200, `${id} favicon`);
  }
  const nox = await request('/', 'nox.behelit.dev');
  assert.match(nox.body, /apps\.apple\.com\/us\/app\/nox-star-map-night-sky\/id6804192340/);
  const soulen = await request('/', 'soulen.behelit.dev');
  assert.doesNotMatch(soulen.body, /apps\.apple\.com/);
});
