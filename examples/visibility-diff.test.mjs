import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
test('compare matching complete results and flag partial snapshots',t=>{
 const dir=mkdtempSync(join(tmpdir(),'visibility-'))
 t.after(()=>rmSync(dir,{recursive:true,force:true}))
 const files=['a','b'].map(k=>join(dir,k))
 const first={target:'https://example.org',query:'extract html',at:'2026-12-17',position:null,returned:9,partial:false,method:'hybrid'}
 writeFileSync(files[0],JSON.stringify(first))
 function run(options){
  writeFileSync(files[1],JSON.stringify({...first,position:3,at:'2026-12-18',...options}))
  return spawnSync(process.execPath,['examples/visibility-diff.mjs',...files],{encoding:'utf8'})
 }
 assert.equal(JSON.parse(run({}).stdout)[0].status,'appeared')
 assert.equal(JSON.parse(run({partial:true}).stdout)[0].status,'review')
 assert.notEqual(run({target:'https://example.org/other'}).status,0)
})
