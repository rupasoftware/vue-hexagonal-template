import assert from 'node:assert/strict'
import { test } from 'node:test'

const base = process.env.TEST_ORIGIN ?? 'http://127.0.0.1:8080'

test('Nginx serves client routes with security headers and revalidation', async () => {
  const response = await fetch(new URL('/services', base))
  assert.equal(response.status, 200)
  assert.match(await response.text(), /id="app"/)
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff')
  assert.equal(response.headers.get('x-frame-options'), 'DENY')
  assert.equal(response.headers.get('cache-control'), 'no-cache')
})

test('Nginx returns 404 for missing assets and hidden files', async () => {
  for (const path of ['/assets/missing.js', '/.env']) {
    assert.equal((await fetch(new URL(path, base))).status, 404)
  }
})
