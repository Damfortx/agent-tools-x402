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
test('flag changed billing periods while tolerating reordered rows',()=>{
 for(const [a,b] of [['$49/month','$49/year'],['$49/mo','$49/yr'],['$49 al mes','$49 al año'],['Annual $300 Monthly $30','Annual $30 Monthly $300']]){
  assert.equal(compare(row(a),row(b)).status,'review')
 }
 assert.equal(compare(row('Annual $300 Monthly $30'),row('Monthly $30 Annual $300')).status,'quiet')
})
