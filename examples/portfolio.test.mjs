import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
test('portfolio classifies changes, missing data and stable prices',()=>{
 const report=execFileSync(process.execPath,['examples/portfolio.mjs','--demo'],{encoding:'utf8'})
 assert.equal(report,readFileSync('SAMPLE.md','utf8'))
 assert.match(report,/\$49 → \$59/)
 assert.match(report,/Basic — Check URL/)
 assert.match(report,/Same currency amounts \(1\)/)
})
