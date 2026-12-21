import assert from 'node:assert/strict'
const market=process.argv.includes('--market')
const url=market?'https://locomotive-production-fccf7f06.up.railway.app/v1/tools/extract_html'
  :'https://locomotive-production-fccf7f06.up.railway.app/cdp/v1/tools/extract_html'
const body=JSON.stringify({html:'<p>Hello <a href="https://example.org">world</a></p>'})
const response=await fetch(url,{method:'POST',redirect:'error',signal:AbortSignal.timeout(15000),
  headers:{'Content-Type':'application/json'},body})
assert.equal(response.status,402)
const quote=JSON.parse(Buffer.from(response.headers.get('payment-required')||'','base64').toString())
assert.equal(quote.x402Version,2)
assert.equal(quote.resource.url,url)
const expected={scheme:'exact',network:'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
  amount:'1000',asset:'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
  payTo:'DVPAESemDyyQvtMSMEmBBJj9u9uyEnxuf1Ax1pr9UspD'}
assert.ok(quote.accepts.some(a=>Object.entries(expected).every(([key,value])=>a[key]===value)),
  'Expected Solana USDC offer unavailable')
console.log(JSON.stringify({url,offer:expected,paid:false}))
