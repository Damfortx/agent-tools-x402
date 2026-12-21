import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {cpSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
test('pricing demo works with only the installed skill directory',t=>{
 const cwd=mkdtempSync(join(tmpdir(),'pricing-skill-'))
 t.after(()=>rmSync(cwd,{recursive:true,force:true}))
 cpSync(new URL('../skills/pricing/',import.meta.url),cwd,{recursive:true})
 const result=spawnSync(process.execPath,['scripts/pricing.mjs','--demo'],{cwd,encoding:'utf8'})
 assert.equal(result.status,0,result.stderr)
 assert.match(result.stdout,/review-prices/)
 assert.equal(result.stdout,spawnSync(process.execPath,['examples/pricing.mjs','--demo'],{encoding:'utf8'}).stdout)
})
