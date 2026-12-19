import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
test('both entry points link to every skill including nested workflows',()=>{
 const paths=readdirSync('skills',{recursive:true}).filter(f=>f.endsWith('/SKILL.md')).map(f=>'skills/'+f)
 assert.ok(paths.length)
 for(const entry of ['README.md','SKILL.md']){
  const links=new Set([...readFileSync(entry,'utf8').matchAll(/\]\((skills\/[^)]+\/SKILL\.md)\)/g)].map(m=>m[1]))
  assert.deepEqual(links,new Set(paths),entry)
 }
})
