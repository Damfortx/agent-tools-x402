import {measure} from './visibility.mjs'
const [target,...queries]=process.argv.slice(2)
const url=new URL(target)
if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash||!queries.length||queries.length>5)throw Error('Use a public HTTPS endpoint and 1–5 public search phrases')
for(const query of queries){
 const api=new URL('https://api.cdp.coinbase.com/platform/v2/x402/discovery/search')
 api.search=new URLSearchParams({query,limit:'20'})
 const r=await fetch(api,{redirect:'error',signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error('Bazaar HTTP '+r.status)
 console.log(JSON.stringify({at:new Date().toISOString(),target,query,...measure(target,await r.json())}))
}
