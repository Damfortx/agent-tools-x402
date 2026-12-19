import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
const run=(items,...tools)=>spawnSync(process.execPath,['examples/extract-budget.mjs',...tools],{input:JSON.stringify(items),encoding:'utf8'})
test('estimate distinct calls without exposing HTML',()=>{
 const result=run(['private','private','other'])
 assert.equal(result.status,0)
 assert.equal(JSON.parse(result.stdout).estimatedUSDC,'0.002')
 assert.ok(!result.stdout.includes('private'))
 for(const invalid of ['',null,'x'.repeat(50001)])assert.notEqual(run([invalid]).status,0)
})
test('estimate distinct HTML and tool combinations only',()=>{
 const r=run(['a','a','b'],'extract_html','html_metadata','html_metadata','html_tables')
 const report=JSON.parse(r.stdout)
 assert.equal(report.calls,6)
 assert.equal(report.estimatedUSDC,'0.018')
 assert.notEqual(run(['a'],'scrape_page').status,0)
 assert.notEqual(run(['a'],'constructor').status,0)
})
test('avoid exposing malformed inputs in error output',()=>{
 const r=spawnSync(process.execPath,['examples/extract-budget.mjs'],{input:'["sensitive data"',encoding:'utf8'})
 assert.notEqual(r.status,0)
 assert.ok(!r.stderr.includes('sensitive data'))
})
