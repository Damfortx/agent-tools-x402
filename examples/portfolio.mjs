import {readFileSync} from 'node:fs'
import {compare} from './compare.mjs'

const snapshot=text=>({url:'https://example.org/pricing',text,truncated:false})
const demo=[
  {id:'Pro',before:snapshot('Pro $49'),after:snapshot('Pro $59')},
  {id:'Team',before:snapshot('Team €89'),after:snapshot('Team €89')},
  {id:'Basic',before:snapshot('Basic £20'),after:null}
]
const [file]=process.argv.slice(2)
const rows=file==='--demo'?demo:JSON.parse(readFileSync(file,'utf8'))
if(!Array.isArray(rows)||!rows.length)throw Error('Expected a nonempty array')
const ids=new Set()
const groups={'review-prices':[],review:[],quiet:[]}
for(const {id,before,after} of rows){
  if(typeof id!=='string'||!/^[A-Za-z0-9][A-Za-z0-9 -]{0,59}$/.test(id)||ids.has(id))throw Error('Use unique short alphanumeric aliases')
  ids.add(id)
  const result=typeof before?.url==='string'&&/^https?:\/\//.test(before.url)?compare(before,after):{status:'review',reason:'Missing or invalid baseline URL.'}
  const detail=result.before?result.before.join(', ')+' → '+result.after.join(', '):result.reason
  groups[result.status].push('- '+id+(detail?' — '+detail:''))
}
console.log('# Pricing watch'+(file==='--demo'?' · fictional example':''))
for(const [key,label] of [['review-prices','Verify amounts and billing periods'],['review','Restore coverage before updating baselines'],['quiet','Same currency amounts']]){
  console.log('\n## '+label+' ('+groups[key].length+')\n')
  console.log(groups[key].join('\n')||'None')
}
console.log('\nCurrency markers alone cannot confirm a price change. Check the original plan, discounts and billing cycle.')
