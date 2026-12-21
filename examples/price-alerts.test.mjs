import {test} from 'node:test'
import assert from 'node:assert/strict'
import {compare} from './price-alerts.mjs'
const a={observedAt:'2026-12-17T01:00:00Z',quotes:[{symbol:'SOL',last:'99.999999999999999999'}]}
const b={observedAt:'2026-12-17T02:00:00Z',quotes:[{symbol:'SOL',last:'100'}]}
test('crossings preserve decimal precision and mark missing symbols',()=>{
  const r=compare(a,b,{SOL:'100',BTC:'1'},3700)
  assert.equal(r.alerts[0].direction,'up')
  assert.deepEqual(r.missing,['BTC'])
  assert.deepEqual(compare(a,b,{SOL:'100'},300),{alerts:[],missing:['SOL']})
  assert.throws(()=>compare(b,a,{SOL:'100'},3700))
})
test('live mode suppresses old and future snapshots even when the interval is valid',t=>{
 const now=Date.parse(b.observedAt)
 const clock=t.mock.method(Date,'now',()=>now+61000)
 const run=()=>compare(a,b,{SOL:'100'},3700,60)
 assert.deepEqual(run(),{alerts:[],missing:['SOL'],reason:'stale'})
 clock.mock.mockImplementation(()=>now-1000)
 assert.equal(run().reason,'future')
 clock.mock.mockImplementation(()=>now+60000)
 assert.equal(run().alerts.length,1)
 assert.throws(()=>compare(a,b,{SOL:'100'},3700,0))
 assert.equal(compare(a,b,{SOL:'100'},3700).alerts.length,1)
})

import {execFileSync} from 'node:child_process'
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
test('CLI distinguishes historical replay from live checks',t=>{
 const root=mkdtempSync(join(tmpdir(),'price-alerts-'))
 t.after(()=>rmSync(root,{recursive:true,force:true}))
 const files=[a,b].map((snapshot,i)=>{
  const path=join(root,i+'.json')
  writeFileSync(path,JSON.stringify({...snapshot,observedAt:new Date(i*3600000).toISOString()}))
  return path
 })
 const run=(...args)=>JSON.parse(execFileSync(process.execPath,['examples/price-alerts.mjs',...files,'{"SOL":"100"}','3900',...args],{encoding:'utf8'}))
 const cwd='skills/markets/kraken-price-watch'
 const local=JSON.parse(execFileSync(process.execPath,['examples/price-alerts.mjs',...files,'{"SOL":"100"}','3900'],{cwd,encoding:'utf8'}))
 assert.deepEqual(local,run())
 assert.equal(run().alerts.length,1)
 assert.deepEqual(run('60'),{alerts:[],missing:['SOL'],reason:'stale'})
})
