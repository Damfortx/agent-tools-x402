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

test('detect an annual commitment despite an unchanged monthly amount',()=>{
 const check=(a,b)=>compare({text:a,truncated:false},{text:b,truncated:false}).status
 assert.equal(check('$49/mo billed monthly','$49/mo billed annually'),'review')
 assert.equal(check('$49 al mes','$49 al mes (facturación anual)'),'review')
 assert.equal(check('$49/month, billed yearly','$49/mo billed annually'),'quiet')
 assert.equal(check('$49/mo billed monthly','$49/month'),'quiet')
 assert.equal(check('$49/mo billed annually · $30/mo','$30/mo · $49/mo billed annually'),'quiet')
})
test('Spanish annual commitment behind an unchanged monthly rate',()=>{
 const monthly=row('$49 al mes con facturación mensual')
 for(const label of ['con facturación anual','con cobro anual']){
  assert.equal(compare(monthly,row('$49 al mes '+label)).kind,'billing')
 }
 assert.equal(compare(monthly,row('$49 al mes con cobro mensual')).status,'quiet')
})
test('a remaining public tier cannot mask a new quote-only tier',()=>{
 const s=text=>({text,truncated:false})
 const before=s('Basic $19 Pro $49')
 for(const label of ['Contact sales','Solicitar cotización']){
  const r=compare(before,s('Basic $19 Pro '+label))
  assert.equal(r.kind,'coverage')
  assert.equal(r.status,'review')
 }
 assert.equal(compare(before,s('Basic $19 Pro $59 Contact sales')).status,'review-prices')
 assert.equal(compare(s('$49 al mes con facturación mensual'),s('$49 al mes con facturación anual')).kind,'billing')
})
