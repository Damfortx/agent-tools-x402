import {readFileSync} from 'node:fs'
function readResult(){try{return JSON.parse(readFileSync(0,'utf8'))}catch{throw Error('Invalid JSON result')}}
const {tables}=process.argv[2]==='--demo'
 ? JSON.parse(readFileSync(new URL('./table-sample.json',import.meta.url),'utf8')).output
 : readResult()
if(!Array.isArray(tables))throw Error('Expected a tables array')
const report=tables.map((rows,index)=>{
 if(!Array.isArray(rows)||!rows.every(row=>Array.isArray(row)&&row.every(cell=>typeof cell==='string')))throw Error('Expected rows of strings')
 const columns=rows[0]?.length??0
 const irregularRows=[],blankCells=[]
 rows.forEach((row,r)=>{
  if(row.length!==columns)irregularRows.push({row:r+1,columns:row.length})
  row.forEach((value,c)=>{if(!value.trim())blankCells.push([r+1,c+1])})
 })
 return {table:index+1,rows:rows.length,columns,irregularRows,blankCells}
})
console.log(JSON.stringify(report))
