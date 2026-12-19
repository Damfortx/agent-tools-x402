import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'

const script=fileURLToPath(new URL('./price-request.mjs',import.meta.url))
const run=(...args)=>spawnSync(process.execPath,[script,...args],{encoding:'utf8'})
test('preserves first occurrence and omits empty watchlists',()=>{
 assert.deepEqual(JSON.parse(run('btc, ETH,btc,SOL').stdout),{symbol:'BTC',watchlist:['ETH','SOL']})
 assert.deepEqual(JSON.parse(run('SOL, sol').stdout),{symbol:'SOL'})
})
test('supports all eight assets together',()=>{
 const assets='SOL,BTC,ETH,XRP,ADA,DOGE,LINK,AVAX'
 const result=JSON.parse(run(assets).stdout)
 assert.equal([result.symbol,...result.watchlist].join(','),assets)
})
test('rejects incomplete or unsupported input without producing a partial request',()=>{
 for(const args of [[],['BTC,'],['ETH,UNKNOWN'],['BTC','ETH']]){
  const result=run(...args)
  assert.equal(result.status,1)
  assert.equal(result.stdout,'')
 }
})
