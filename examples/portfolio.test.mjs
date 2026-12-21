import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
test('portfolio classifies changes, missing data and stable prices',()=>{
 const report=execFileSync(process.execPath,['examples/portfolio.mjs','--demo'],{encoding:'utf8'})
 assert.equal(report,readFileSync('SAMPLE.md','utf8'))
 assert.match(report,/\$49 → \$59/)
 assert.match(report,/4 of 6 sections comparable/)
 assert.match(report,/Plus — Billing period labels changed/)
 assert.match(report,/Annual — A public amount disappeared/)
 assert.match(report,/Team\n- Studio/)
 assert.equal(report.match(/template=agency.yml/g).length,1)
 assert.match(report,/Basic — Check URL/)
 assert.match(report,/Same currency amounts \(2\)/)
})
test('customer reports omit demo text, promotion, source URLs and raw content',async t=>{
 const {mkdtempSync,writeFileSync,rmSync}=await import('node:fs')
 const {tmpdir}=await import('node:os')
 const {join}=await import('node:path')
 const dir=mkdtempSync(join(tmpdir(),'report-'))
 t.after(()=>rmSync(dir,{recursive:true,force:true}))
 const file=join(dir,'pairs.json')
 const before={url:'https://example.org/private',text:'Internal $10',truncated:false}
 writeFileSync(file,JSON.stringify([{id:'Basic',before,after:{...before,text:'Internal $11'}}]))
 const report=execFileSync(process.execPath,['examples/portfolio.mjs',file],{encoding:'utf8'})
 assert.match(report,/Basic — \$10 → \$11/)
 assert.doesNotMatch(report,/template=|Internal|example.org|fictional|Studio/)
 const monthly={...before,text:'$49/mo billed monthly'}
 writeFileSync(file,JSON.stringify([{id:'Pro',before:monthly,after:{...monthly,text:'$49/mo billed annually'}}]))
 const billing=execFileSync(process.execPath,['examples/portfolio.mjs',file],{encoding:'utf8'})
 assert.match(billing,/Verify amounts and billing periods \(1\)\n\n- Pro — Billing period/)
 assert.match(billing,/Restore coverage before updating baselines \(0\)/)
 assert.doesNotMatch(billing,/need a coverage check/)
 writeFileSync(file,JSON.stringify([{id:'Pro',before:{...before,selector:'#private'},after:{...before,selector:'#other',text:'$99'}}]))
 const drift=execFileSync(process.execPath,['examples/portfolio.mjs',file],{encoding:'utf8'})
 assert.match(drift,/0 of 1 section comparable/)
 assert.match(drift,/Selector changed/)
 assert.doesNotMatch(drift,/private|other|99/)
})
