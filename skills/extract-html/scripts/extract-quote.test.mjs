import assert from 'node:assert/strict'
import test from 'node:test'

const offer={scheme:'exact',network:'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
 asset:'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
 payTo:'DVPAESemDyyQvtMSMEmBBJj9u9uyEnxuf1Ax1pr9UspD',amount:'1000'}

for(const market of [false,true])for(const key of ['valid',...Object.keys(offer),'url','version','status']){
 test((market?'market ':'cdp ')+'unsigned x402 example with '+(key==='valid'?'expected offer':'unexpected '+key),async t=>{
  const log=t.mock.method(console,'log',()=>{})
  const request=t.mock.method(globalThis,'fetch',async url=>{
   const challenge={x402Version:key==='version'?1:2,
    resource:{url:key==='url'?'https://example.org':url},
    accepts:[Object.hasOwn(offer,key)?{...offer,[key]:'invalid'}:offer]}
   return new Response(null,{status:key==='status'?200:402,
    headers:{'payment-required':Buffer.from(JSON.stringify(challenge)).toString('base64')}})
  })
  const argv=process.argv
  t.after(()=>{process.argv=argv})
  process.argv=market?[...argv,'--market']:argv
  const check=import('./extract-quote.mjs?case='+key+market)
  if(key==='valid'){
   await check
   assert.equal(JSON.parse(log.mock.calls[0].arguments[0]).paid,false)
  }else{
   await assert.rejects(check,{code:'ERR_ASSERTION'})
   assert.equal(log.mock.callCount(),0)
  }
  assert.equal(request.mock.callCount(),1)
  const [url,options]=request.mock.calls[0].arguments
  assert.equal(url,market?'https://locomotive-production-fccf7f06.up.railway.app/v1/tools/extract_html':'https://locomotive-production-fccf7f06.up.railway.app/cdp/v1/tools/extract_html')
  assert.equal(options.redirect,'error')
  assert.deepEqual(options.headers,{'Content-Type':'application/json'})
 })
}
