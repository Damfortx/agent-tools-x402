import {readFileSync} from 'node:fs'
const inputs=JSON.parse(readFileSync(0,'utf8'))
if(!Array.isArray(inputs)||inputs.some(html=>typeof html!=='string'||!html.length||html.length>50000||Buffer.byteLength(JSON.stringify({html}))>262144))
 throw Error('Expected a JSON array of valid HTML snippets up to 50,000 characters each')
const unique=new Set(inputs).size
console.log(JSON.stringify({inputs:inputs.length,unique,duplicates:inputs.length-unique,
 estimatedUSDC:(unique/1000).toFixed(3),feesIncluded:false,paid:false}))
