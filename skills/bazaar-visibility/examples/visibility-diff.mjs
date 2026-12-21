import {readFileSync} from 'node:fs'
function read(file){
 const rows=new Map()
 for(const line of readFileSync(file,'utf8').trim().split(/\r?\n/)){
  const r=JSON.parse(line)
  if(!r.target||!r.query||rows.has(r.query)||!Number.isFinite(Date.parse(r.at))||
     typeof r.partial!=='boolean'||!Number.isInteger(r.returned)||r.returned<0||
     !(r.position===null||Number.isInteger(r.position)&&r.position>0&&r.position<=r.returned))
    throw Error('Invalid or duplicate observation')
  rows.set(r.query,r)
 }
 return rows
}
const before=read(process.argv[2]),after=read(process.argv[3])
const report=[]
for(const query of new Set([...before.keys(),...after.keys()])){
 const a=before.get(query),b=after.get(query)
 if(!a||!b||a.target!==b.target||Date.parse(a.at)>=Date.parse(b.at))throw Error('Use the same endpoint and queries in chronological order')
 const status=a.partial||b.partial||a.method!==b.method?'review':
  a.position===b.position?'unchanged':a.position===null?'appeared':b.position===null?'left-results':
  b.position<a.position?'improved':'declined'
 report.push({query,status,before:a.position,after:b.position})
}
console.log(JSON.stringify(report,null,2))
