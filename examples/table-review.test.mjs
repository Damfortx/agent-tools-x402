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
