import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {spawnSync} from 'node:child_process'

test('HTML skill ships the same offline examples as the public standalone downloads',()=>{
 const cwd=new URL('../skills/extract-html/',import.meta.url)
 for(const name of ['extract-quote.mjs','extract-quote.test.mjs','extract-budget.mjs','table-review.mjs','table-sample.json']){
  assert.deepEqual(readFileSync(new URL('scripts/'+name,cwd)),readFileSync(new URL(name,import.meta.url)))
 }
 for(const args of [['scripts/table-review.mjs','--demo'],['scripts/extract-budget.mjs']]){
  const r=spawnSync(process.execPath,args,{cwd,input:'["<p>A</p>","<p>A</p>"]',encoding:'utf8'})
  assert.equal(r.status,0,r.stderr)
  assert.ok(JSON.parse(r.stdout))
 }
})
