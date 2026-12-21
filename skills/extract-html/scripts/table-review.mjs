import {readFileSync} from 'node:fs'
function readResult(){try{return JSON.parse(readFileSync(0,'utf8'))}catch{throw Error('Invalid JSON result')}}
const result=process.argv[2]==='--demo'
 ? JSON.parse(readFileSync(new URL('./table-sample.json',import.meta.url),'utf8'))
 : readResult()
const tables=result && Object.hasOwn(result,'tables') ? result.tables : result?.output?.tables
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
if(process.argv[2]==='--csv'){
 const number=process.argv[3]
 if(!/^[1-9][0-9]*$/.test(number)||process.argv.length!==4)throw Error('Use --csv TABLE_NUMBER starting at 1')
 const index=Number(number)-1
 const info=report[index]
 if(!info?.columns||info.irregularRows.length)throw Error('Missing, empty or irregular table. Review before exporting.')
 const lines=tables[index].map(row=>row.map(cell=>{
  if(/^[\s\p{Cf}]*[=+@＝＋＠－-]|^[\t\r\n]|\x00/u.test(cell))throw Error('Potential spreadsheet formula or unsafe control. Review source before exporting.')
  return '"'+cell.replaceAll('"','""')+'"'
 }).join(','))
 process.stdout.write(lines.join('\r\n')+'\r\n')
}else console.log(JSON.stringify(report))
