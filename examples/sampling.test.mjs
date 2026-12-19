import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const run = (...args) => spawnSync(process.execPath,
  [fileURLToPath(new URL('./sampling.mjs', import.meta.url)), ...args], {encoding:'utf8'})
const results = (...args) => run(...args).stdout.trim().split('\n').map(line => JSON.parse(line).crossings)

test('a five-minute check can miss a round trip', () => {
  assert.deepEqual(results(), [[{minute:2,direction:'up'},{minute:4,direction:'down'}],[]])
})
test('touching the target counts once and the slower check detects it later', () => {
  assert.deepEqual(results(50,49,50,50,50,51,51), [[{minute:1,direction:'up'}],[{minute:5,direction:'up'}]])
})
test('rejects insufficient history or invalid numbers', () => {
  for (const args of [[50,49],[50,49,50,51,52,53,'NaN'],[0,1,2,3,4,5,6]]) {
    assert.equal(run(...args).status,1)
  }
})
