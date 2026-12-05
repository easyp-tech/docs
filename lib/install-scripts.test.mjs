import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import {
  INSTALL_SCRIPTS,
  buildUmamiInstallPayload,
  classifyInstallClient,
  createInstallScriptResponse,
  sendInstallEvent,
} from './install-scripts.ts'

const rootDir = path.resolve(import.meta.dirname, '..')

for (const [tool, filename] of [
  ['easyp', 'easyp.sh'],
  ['service', 'service.sh'],
  ['protoc-gen-mcp', 'protoc-gen-mcp.sh'],
]) {
  test(`bundled ${tool} installer matches scripts/installers/${filename} and passes sh -n`, () => {
    const filePath = path.join(rootDir, 'scripts', 'installers', filename)
    const diskContent = readFileSync(filePath, 'utf8')
    assert.equal(INSTALL_SCRIPTS[tool], diskContent)
    execFileSync('sh', ['-n', filePath])
  })
}

test('classifyInstallClient normalizes common download clients without preserving raw UA', () => {
  assert.equal(classifyInstallClient('curl/8.7.1'), 'curl')
  assert.equal(classifyInstallClient('Wget/1.24.5'), 'wget')
  assert.equal(classifyInstallClient('undici'), 'fetch')
  assert.equal(
    classifyInstallClient('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36'),
    'browser',
  )
  assert.equal(classifyInstallClient('Go-http-client/2.0'), 'other')
  assert.equal(classifyInstallClient(null), 'other')
})

test('createInstallScriptResponse sets shellscript content type and disables caching', async () => {
  const res = createInstallScriptResponse('easyp')
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('content-type'), 'text/x-shellscript; charset=utf-8')
  assert.equal(res.headers.get('cache-control'), 'no-store')
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff')
  assert.match(await res.text(), /^#!\/bin\/sh/)
})

test('sendInstallEvent posts expected Umami payload and fails open on error', async (t) => {
  const mockFetch = t.mock.method(globalThis, 'fetch', async () => new Response('ok', { status: 200 }))
  await sendInstallEvent('/install.sh', 'easyp', 'curl/8.7.1')
  assert.equal(mockFetch.mock.callCount(), 1)
  const [url, init] = mockFetch.mock.calls[0].arguments
  assert.equal(url, 'https://pulse.sipki.tech/api/send')
  assert.equal(init.method, 'POST')
  assert.match(init.headers['User-Agent'], /Mozilla\/5\.0/)
  assert.deepEqual(
    JSON.parse(init.body),
    buildUmamiInstallPayload('/install.sh', 'easyp', 'curl'),
  )

  mockFetch.mock.mockImplementation(async () => {
    throw new Error('network down')
  })
  await assert.doesNotReject(() => sendInstallEvent('/install-service.sh', 'service', 'Wget/1.21'))
})
