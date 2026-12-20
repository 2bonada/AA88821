import test from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from '../server.mjs';

test('serves the app, client routes, assets and health endpoint', async (t) => {
  const server = await startServer({ port: 0, host: '127.0.0.1' });
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  const health = await fetch(`${base}/api/health`).then((res) => res.json());
  assert.deepEqual(health, { status: 'ok', service: 'aa88821' });

  for (const route of ['/', '/properties', '/properties/1', '/services', '/journey', '/about', '/blog', '/blog/market-guide', '/contact']) {
    const response = await fetch(`${base}${route}`);
    assert.equal(response.status, 200, route);
    assert.match(response.headers.get('content-type'), /text\/html/);
    assert.match(await response.text(), /أُصــول/);
  }

  const css = await fetch(`${base}/styles.css`);
  assert.equal(css.status, 200);
  assert.match(css.headers.get('content-type'), /text\/css/);
});
