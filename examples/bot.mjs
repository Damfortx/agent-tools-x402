// Node.js 20+. Console alerts only. Stop with Ctrl+C.
const config = /*CONFIG*/{"symbol":"SOL","target":150,"seconds":60}
let above
function sample(price){
  if(!Number.isFinite(price)||price<=0)throw Error('Invalid price')
  const now=price>=config.target
  const event=above===undefined?'baseline':now===above?'tick':now?'crossed_up':'crossed_down'
  above=now
  console.log(JSON.stringify({at:new Date().toISOString(),event,price,...config}))
  if(event.startsWith('crossed'))process.stderr.write('\u0007')
}
async function tick(){
  try{
    const pair=(config.symbol==='BTC'?'XBT':config.symbol)+'USD'
    const r=await fetch('https://api.kraken.com/0/public/Ticker?pair='+pair,{signal:AbortSignal.timeout(10000),redirect:'error'})
    if(!r.ok)throw Error('HTTP '+r.status)
    const data=await r.json()
    if(data.error?.length)throw Error('Ticker unavailable')
    sample(Number(Object.values(data.result)[0].c[0]))
  }catch(e){console.error(e.message);process.exitCode=1}
}
if(process.argv.includes('--demo')){
  for(const factor of [0.9,1,1.1,0.99])sample(config.target*factor)
}else{
  await tick()
  if(!process.argv.includes('--once'))setInterval(tick,config.seconds*1000)
}
