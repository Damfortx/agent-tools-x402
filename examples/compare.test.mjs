import test from 'node:test'
import assert from 'node:assert/strict'
import {compare} from './compare.mjs'
const row=text=>({text,truncated:false,url:'https://example.org'})
test('retain compact currency magnitudes without confusing monthly fees',()=>{
 const result=compare(row('$1M $0.0009 per credit'),row('$1B $0.0009 per credit'))
 assert.equal(result.status,'review-prices')
 assert.deepEqual(result.after,['$0.0009','$1B'])
 assert.equal(compare(row('$49 monthly'),row('$49 billed monthly')).status,'quiet')
})
