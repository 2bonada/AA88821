import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { startServer } from '../server.mjs';

test('serves the app, client routes, assets and health endpoint', async (t) => {
  const server = await startServer({ port: 0, host: '127.0.0.1' });
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  const health = await fetch(`${base}/api/health`).then((res) => res.json());
  assert.deepEqual(health, { status: 'ok', service: 'aa88821' });

  for (const route of ['/', '/properties', '/properties/1', '/services', '/projects', '/journey', '/about', '/blog', '/blog/jeddah-property-value', '/faq', '/contact', '/privacy', '/terms']) {
    const response = await fetch(`${base}${route}`);
    assert.equal(response.status, 200, route);
    assert.match(response.headers.get('content-type'), /text\/html/);
    assert.match(await response.text(), /بيوت جدة/);
  }

  const css = await fetch(`${base}/styles.css`);
  assert.equal(css.status, 200);
  assert.match(css.headers.get('content-type'), /text\/css/);
});

test('index uses relative assets for direct file opening', async () => {
  const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
  assert.match(html, /href="\.\/styles\.css"/);
  assert.match(html, /href="\.\/pages\.css"/);
  assert.match(html, /src="\.\/app\.js"/);
  assert.doesNotMatch(html, /type="module"/);
  assert.match(html, /<main id="main"[\s\S]*بابك لعقار/);
});

test('self-contained preview includes its styles and application code', async () => {
  const preview = await readFile(new URL('../public/preview.html', import.meta.url), 'utf8');
  assert.match(preview, /<style>[\s\S]*--forest: #082722/);
  assert.match(preview, /data:image\/webp;base64,/);
  assert.match(preview, /<script>[\s\S]*function render\(\)/);
  assert.doesNotMatch(preview, /href="\.\/styles\.css"/);
  assert.doesNotMatch(preview, /src="\.\/app\.js"/);
  assert.doesNotMatch(preview, /\.\/assets\/jeddah-hero\.webp/);
  assert.match(preview, /<main id="main"[\s\S]*بابك لعقار/);
});
