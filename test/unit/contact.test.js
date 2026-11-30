import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createSubmitContact } from '../../src/domains/contact/application/submitContact.js'
import { createHttpContactGateway } from '../../src/domains/contact/adapters/httpContactGateway.js'
import { previewContactGateway } from '../../src/domains/contact/adapters/previewContactGateway.js'

const valid = { name: 'Example Person', email: 'person@example.com', message: 'I would like to discuss a project.' }

test('invalid data stays outside the gateway', async () => {
  let calls = 0
  const submit = createSubmitContact({ deliver: async () => { calls++; return 'sent' } })
  const result = await submit({ name: '', email: 'invalid', message: 'short' })
  assert.equal(result.status, 'invalid')
  assert.deepEqual(Object.keys(result.errors), ['name', 'email', 'message'])
  assert.equal(calls, 0)
})

test('preview validates and returns its distinct status', async () => {
  const submit = createSubmitContact(previewContactGateway)
  assert.deepEqual(await submit(valid), { status: 'preview' })
})

test('HTTP gateway sends normalized JSON and handles server rejection', async (t) => {
  const fetchMock = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 204 }))
  const submit = createSubmitContact(createHttpContactGateway('/api/contact'))
  assert.deepEqual(await submit({ ...valid, name: '  ' + valid.name + '  ' }), { status: 'sent' })
  const [url, options] = fetchMock.mock.calls[0].arguments
  assert.equal(url, '/api/contact')
  assert.equal(options.method, 'POST')
  assert.deepEqual(JSON.parse(options.body), valid)
  fetchMock.mock.mockImplementation(async () => new Response(null, { status: 503 }))
  assert.deepEqual(await submit(valid), { status: 'failed' })
})
