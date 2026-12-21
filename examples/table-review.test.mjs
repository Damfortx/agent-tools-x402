import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
const run=(input,...args)=>spawnSync(process.execPath,['examples/table-review.mjs',...args],{input,encoding:'utf8',timeout:3000})
test('distinguishes missing cells from explicit blanks in the demo',()=>{
 const result=run('','--demo')
 assert.equal(result.status,0)
 assert.deepEqual(JSON.parse(result.stdout),[{table:1,rows:3,columns:3,irregularRows:[{row:3,columns:2}],blankCells:[[2,2]]}])
})
test('separate tables, preserve zeroes, omit cell contents',()=>{
 const result=run(JSON.stringify({tables:[[],[['0','00'],['private','  '],['a','b','c']]]}))
 assert.equal(result.status,0)
 const [first,second]=JSON.parse(result.stdout)
 assert.equal(first.columns,0)
 assert.deepEqual(second.blankCells,[[2,2]])
 assert.deepEqual(second.irregularRows,[{row:3,columns:3}])
 assert.ok(!result.stdout.includes('private'))
})
test('reject invalid shapes and broken JSON without revealing contents',()=>{
 for(const data of ['{"private":','{"tables":[[["private",1]]]}','{"tables":{}}']){
  const result=run(data)
  assert.equal(result.status,1)
  assert.ok(!result.stderr.includes('private'))
 }
})
test('explicit CSV export selects one table and preserves leading zeros, blanks and quoted values',()=>{
 const r=run(JSON.stringify({tables:[[['private']],[['001','','0','x,"y"','two\nlines']]]}),'--csv','2')
 assert.equal(r.status,0)
 assert.equal(r.stdout,'"001","","0","x,""y""","two\nlines"\r\n')
})
test('no partial CSV or private error payload for irregular or formula-like input',()=>{
 for(const rows of [[],[['private'],[]],...[ '=private','  +private','\u200b@private','-private','＝private'].map(value=>[['ok'],[value]])]){
  const r=run(JSON.stringify({tables:[rows]}),'--csv','1')
  assert.equal(r.status,1)
  assert.equal(r.stdout,'')
  assert.ok(!r.stderr.includes('private'))
 }
})
test('review and export saved output envelopes with the same validation',()=>{
 const wrapped=JSON.stringify({output:{tables:[[['001','0']]]}})
 assert.equal(run(wrapped,'--csv','1').stdout,'"001","0"\r\n')
 assert.equal(JSON.parse(run(wrapped).stdout)[0].columns,2)
 assert.equal(run(JSON.stringify({output:{tables:[[['=1']]]}}),'--csv','1').status,1)
})
