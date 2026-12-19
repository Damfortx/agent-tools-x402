import {readFileSync} from 'node:fs'
const rates={extract_html:1,html_metadata:3,html_tables:5}
const selected=process.argv.slice(2)
const tools=[...new Set(selected.length?selected:['extract_html'])]
if(tools.some(t=>!Object.hasOwn(rates,t)))throw Error('Choose extract_html, html_metadata or html_tables')
let inputs
try{inputs=JSON.parse(readFileSync(0,'utf8'))}catch{throw Error('Expected a JSON array of HTML strings')}
if(!Array.isArray(inputs)||inputs.some(html=>typeof html!=='string'||!html.length||html.length>50000||Buffer.byteLength(JSON.stringify({html}))>262144))
 throw Error('Expected a JSON array of valid HTML snippets up to 50,000 characters each')
const unique=new Set(inputs).size
console.log(JSON.stringify({inputs:inputs.length,unique,duplicates:inputs.length-unique,
 tools,calls:unique*tools.length,estimatedUSDC:(unique*tools.reduce((n,t)=>n+rates[t],0)/1000).toFixed(3),feesIncluded:false,paid:false}))
