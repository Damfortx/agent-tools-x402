import {readFileSync} from 'node:fs'
import {compare} from './compare.mjs'

const snapshot=text=>({url:'https://example.org/pricing',text,truncated:false})
const demo=[
  {id:'Pro',before:snapshot('Pro $49'),after:snapshot('Pro $59')},
  {id:'Plus',before:snapshot('Plus $49/mo billed monthly'),after:snapshot('Plus $49/mo billed annually')},
  {id:'Team',before:snapshot('Team €89'),after:snapshot('Team €89')},
  {id:'Basic',before:snapshot('Basic £20'),after:null},
  {id:'Annual',before:snapshot('Annual USD 240'),after:snapshot('Contact sales')},
  {id:'Studio',before:snapshot('Monthly $30 Annual $300'),after:snapshot('Annual $300 Monthly $30')}
]
const [file]=process.argv.slice(2)
const rows=file==='--demo'?demo:JSON.parse(readFileSync(file,'utf8'))
if(!Array.isArray(rows)||!rows.length)throw Error('Expected a nonempty array')
const ids=new Set()
const groups={'review-prices':[],review:[],quiet:[]}
for(const {id,before,after} of rows){
  if(typeof id!=='string'||!/^[A-Za-z0-9][A-Za-z0-9 -]{0,59}$/.test(id)||ids.has(id))throw Error('Use unique short alphanumeric aliases')
  ids.add(id)
  const result=before && after && before.selector!==after.selector
    ? {status:'review',reason:'Selector changed. Verify the section before comparing amounts.'}
    : typeof before?.url==='string'&&/^https?:\/\//.test(before.url)?compare(before,after):{status:'review',reason:'Missing or invalid baseline URL.'}
  const detail=result.before?result.before.join(', ')+' → '+result.after.join(', '):result.reason
  groups[result.kind==='billing'?'review-prices':result.status].push('- '+id+(detail?' — '+detail:''))
}
const comparable=groups.quiet.length+groups['review-prices'].length
console.log('# Pricing watch'+(file==='--demo'?' · fictional example':''))
const missing=groups.review.length
const coverage=missing===0?'':missing===1?' 1 needs a coverage check. Keep its previous baseline.':' '+missing+' need a coverage check. Keep their previous baselines.'
console.log('\n'+comparable+' of '+rows.length+(rows.length===1?' section':' sections')+' comparable.'+coverage)
for(const [key,label] of [['review-prices','Verify amounts and billing periods'],['review','Restore coverage before updating baselines'],['quiet','Same currency amounts']]){
  console.log('\n## '+label+' ('+groups[key].length+')\n')
  console.log(groups[key].join('\n')||'None')
}
console.log('\nCurrency markers alone cannot confirm a price change. Check the original plan, discounts and billing cycle.')
if(file==='--demo')console.log('\nPlus still shows $49 per month. Check whether customers now have to pay for a full year upfront. Studio changed the order of its prices. The Annual snapshot contains no visible price. Neither is a confirmed price cut.\n\n[Request a pilot feasibility check](https://github.com/Damfortx/agent-tools-x402/issues/new?template=agency.yml) · Public form, counts only. No payment required to ask.')
