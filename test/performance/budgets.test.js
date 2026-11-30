import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { gzipSync } from 'node:zlib'

const dist = new URL('../../dist/assets/', import.meta.url)

test('compressed JavaScript and styles stay within the starter budgets', async () => {
  const files = await readdir(dist)

  for (const [extension, maxBytes] of [['.js', 85_000], ['.css', 8_000]]) {
    const assets = files.filter((file) => file.endsWith(extension))
    assert.ok(assets.length > 0, 'The build must contain ' + extension + ' assets')
    const sizes = await Promise.all(assets.map(async (asset) =>
      gzipSync(await readFile(new URL(asset, dist))).length,
    ))
    const total = sizes.reduce((sum, size) => sum + size, 0)
    assert.ok(total <= maxBytes, extension + ' gzip total: ' + total + ' bytes, budget: ' + maxBytes)
  }
})
