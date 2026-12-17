import {compare} from './monitor.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
for (const full of [false,true]) test(full?'seo_audit':'batch_audit',()=>{
  function report(pairs,failed=[]) {
    const pages=pairs.map(([url,issue])=>({url,issues:[issue]}))
    const findings=full?pairs.map(([url,issue])=>({url,issue})):undefined
    return {pages,failed,findings}
  }
  const a=report([['a','missing_title'],['b','noindex']])
  const b=report([['a','missing_alt'],['c','noindex']],['b'])
  assert.deepEqual(compare(a,b),{
    introduced:[{url:'a',issue:'missing_alt'}],resolved:[{url:'a',issue:'missing_title'}],
    baselineOnly:['c'],unchecked:['b'],
  })
  assert.throws(()=>compare(a,report([['d','noindex']])))
})
