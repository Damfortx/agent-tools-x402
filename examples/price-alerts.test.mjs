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
