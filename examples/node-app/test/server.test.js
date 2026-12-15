'use strict';

const test = require('node:test');
const assert = require('node:assert');
const server = require('../server');

test.before(() => new Promise((resolve) => server.listen(0, resolve)));
test.after(() => new Promise((resolve) => server.close(resolve)));

test('GET /healthz returns ok', async () => {
  const { port } = server.address();
  const res = await fetch(`http://127.0.0.1:${port}/healthz`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
});

test('GET / returns the greeting', async () => {
  const { port } = server.address();
  const res = await fetch(`http://127.0.0.1:${port}/`);
  assert.strictEqual(res.status, 200);
  assert.match(await res.text(), /hello from cicd-pipelines/);
});
