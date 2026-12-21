import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {groupByHost} from './company-match.mjs'

const sample={url:'https://example.org/about',companies:[
 'https://EXAMPLE.org/team','https://example.org.other.example','',
 'https://user@example.org','https://www.example.org/','http://example.org./'
].map(website=>({website,telephone:'private-field'}))}
test('match only exact normalized hostnames and preserve original indexes',()=>{
 const r=groupByHost(sample)
 assert.deepEqual(r.sameHost,[0,5])
 assert.deepEqual(r.review.map(v=>v.index),[1,2,3,4])
 assert.equal(groupByHost({...sample,companies:[]}).empty,true)
 assert.throws(()=>groupByHost({...sample,url:'invalid'}))
})
test('CLI withholds company data on success and malformed JSON',()=>{
 const run=input=>spawnSync(process.execPath,['examples/company-match.mjs'],{input,encoding:'utf8'})
 const result=run(JSON.stringify(sample))
 assert.equal(result.status,0)
 assert.deepEqual(JSON.parse(result.stdout),groupByHost(sample))
 const broken=run('{"private-field":')
 assert.equal(broken.status,1)
 for(const r of [result,broken])assert.ok(!(r.stdout+r.stderr).includes('private-field'))
})

test('standalone skill checks hostnames without the repository examples directory',()=>{
 const result=spawnSync(process.execPath,['scripts/company-match.mjs'],{
  cwd:new URL('../skills/company-enrichment/',import.meta.url),input:JSON.stringify(sample),encoding:'utf8'})
 assert.equal(result.status,0)
 assert.deepEqual(JSON.parse(result.stdout),groupByHost(sample))
 assert.ok(!result.stdout.includes('private-field'))
})
