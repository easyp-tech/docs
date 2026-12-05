import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import {
  SCHEMA_DOCUMENTS,
  SERVED_SCHEMA_NAMES,
  createSchemaOptionsResponse,
  createSchemaResponse,
} from './schemas.ts'

const rootDir = path.resolve(import.meta.dirname, '..')

test('bundled JSON Schemas match scripts/schemas/*.schema.json byte-for-byte', () => {
  for (const [filename, bundled] of Object.entries(SCHEMA_DOCUMENTS)) {
    const filePath = path.join(rootDir, 'scripts', 'schemas', filename)
    const diskContent = readFileSync(filePath, 'utf8')
    assert.equal(bundled, diskContent)
    const parsed = JSON.parse(diskContent)
    assert.equal(parsed.$schema, 'https://json-schema.org/draft/2020-12/schema')
    assert.equal(parsed.$id, `https://easyp.tech/schemas/${filename}`)
  }
})

test('createSchemaResponse serves all 6 schema names with CORS and schema content type', async () => {
  assert.equal(SERVED_SCHEMA_NAMES.length, 6)
  for (const name of SERVED_SCHEMA_NAMES) {
    const res = createSchemaResponse(name)
    assert.equal(res.status, 200)
    assert.equal(res.headers.get('content-type'), 'application/schema+json; charset=utf-8')
    assert.equal(res.headers.get('access-control-allow-origin'), '*')
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff')
    const parsed = JSON.parse(await res.text())
    assert.match(parsed.$id, /^https:\/\/easyp\.tech\/schemas\/.+\.schema\.json$/)
  }
})

test('createSchemaResponse returns 404 for unknown schema and OPTIONS returns 204', async () => {
  const missing = createSchemaResponse('unknown.schema.json')
  assert.equal(missing.status, 404)
  assert.equal(missing.headers.get('access-control-allow-origin'), '*')
  assert.equal((await missing.json()).error, 'Schema not found')

  const preflight = createSchemaOptionsResponse()
  assert.equal(preflight.status, 204)
  assert.equal(preflight.headers.get('access-control-allow-origin'), '*')
})
