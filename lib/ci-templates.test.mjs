import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import {
  CI_TEMPLATES,
  buildUmamiCITemplatePayload,
  createCITemplateResponse,
  sendCITemplateEvent,
} from './ci-templates.ts'

const rootDir = path.resolve(import.meta.dirname, '..')

test('bundled gitlab CI template matches scripts/ci/gitlab.yml', () => {
  const filePath = path.join(rootDir, 'scripts', 'ci', 'gitlab.yml')
  const diskContent = readFileSync(filePath, 'utf8')
  assert.equal(CI_TEMPLATES.gitlab, diskContent)
  assert.match(diskContent, /\.easyp:lint:/)
  assert.match(diskContent, /\.easyp:breaking:/)
  assert.match(diskContent, /\.easyp:generate:/)
})

test('createCITemplateResponse sets YAML content type and disables caching', async () => {
  const res = createCITemplateResponse('gitlab')
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('content-type'), 'text/yaml; charset=utf-8')
  assert.equal(res.headers.get('cache-control'), 'no-store')
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff')
  assert.match(await res.text(), /\.easyp:base:/)
})

test('sendCITemplateEvent posts expected Umami payload and fails open on error', async (t) => {
  const mockFetch = t.mock.method(globalThis, 'fetch', async () => new Response('ok', { status: 200 }))
  await sendCITemplateEvent('/ci/gitlab.yml', 'gitlab', 'GitLab/17.6')
  assert.equal(mockFetch.mock.callCount(), 1)
  const [url, init] = mockFetch.mock.calls[0].arguments
  assert.equal(url, 'https://pulse.sipki.tech/api/send')
  assert.equal(init.method, 'POST')
  assert.deepEqual(
    JSON.parse(init.body),
    buildUmamiCITemplatePayload('/ci/gitlab.yml', 'gitlab', 'other'),
  )

  mockFetch.mock.mockImplementation(async () => {
    throw new Error('network down')
  })
  await assert.doesNotReject(() => sendCITemplateEvent('/ci/gitlab.yml', 'gitlab', 'curl/8.7.1'))
})
