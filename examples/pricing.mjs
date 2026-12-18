import {readFileSync} from 'node:fs'
import {compare} from './compare.mjs'
const args=process.argv.slice(2)
const sample=text=>({url:'https://example.org/',text,truncated:false})
if(args.length===1 && args[0]==='--demo'){
  console.log(compare(sample('Pro $49'),sample('New! Pro $59')))
}else{
  if(args.length!==2) throw Error('Expected baseline.json latest.json or --demo')
  const snapshots=args.map(file=>JSON.parse(readFileSync(file,'utf8')))
  if(snapshots.some(s=>typeof s?.url!=='string'||!s.url)) throw Error('Missing snapshot URL')
  console.log(JSON.stringify(compare(...snapshots)))
}
