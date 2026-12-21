import {readFileSync} from 'node:fs'
const rates={extract_html:1,html_metadata:3,html_tables:5}
const selected=process.argv.slice(2)
const plan=selected[0]==='--plan'
if(plan)selected.shift()
const cached=selected[0]==='--cached'
if(cached)selected.shift()
const file=cached?selected.shift():null
if(cached&&(!file||file.startsWith('--')))throw Error('Expected a cached HTML array filename')
const tools=[...new Set(selected.length?selected:['extract_html'])]
if(tools.some(t=>!Object.hasOwn(rates,t)))throw Error('Choose extract_html, html_metadata or html_tables')
function snippets(source){
 let inputs
 try{inputs=JSON.parse(readFileSync(source,'utf8'))}catch{throw Error('Expected a readable JSON array of HTML strings')}
 if(!Array.isArray(inputs)||inputs.some(html=>typeof html!=='string'||!html.length||html.length>50000||Buffer.byteLength(JSON.stringify({html}))>262144))
  throw Error('Expected a JSON array of valid HTML snippets up to 50,000 characters each')
 return inputs
}
const inputs=snippets(0)
const distinct=new Set(inputs)
const unique=distinct.size
if(cached)for(const html of snippets(file))distinct.delete(html)
const jobs=new Map()
if(plan)inputs.forEach((html,index)=>{
 if(!distinct.has(html))return
 if(!jobs.has(html))jobs.set(html,{inputIndex:index,resultIndices:[]})
 jobs.get(html).resultIndices.push(index)
})
const cost=n=>(n*tools.reduce((sum,t)=>sum+rates[t],0)/1000).toFixed(3)
console.log(JSON.stringify({inputs:inputs.length,unique,duplicates:inputs.length-unique,
 ...(cached?{cacheHits:unique-distinct.size,avoidedUSDC:cost(unique-distinct.size)}:{}),
 ...(plan?{jobs:[...jobs.values()]}:{}),
 tools,calls:distinct.size*tools.length,estimatedUSDC:cost(distinct.size),feesIncluded:false,paid:false}))
