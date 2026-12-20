// Node 20+. Only registry lookup, MCP initialization and discovery. No tools/call.
import assert from 'node:assert/strict'
const name='io.github.Damfortx/agent-tools'
const registered='https://locomotive-production-fccf7f06.up.railway.app/mcp'
const options=()=>({redirect:'error',signal:AbortSignal.timeout(12000)})
const response=await fetch('https://registry.modelcontextprotocol.io/v0.1/servers/'+encodeURIComponent(name)+'/versions/latest',options())
assert.equal(response.status,200)
const {server,_meta}=await response.json()
assert.equal(server.name,name)
assert.equal(_meta['io.modelcontextprotocol.registry/official'].status,'active')
assert.ok(server.remotes.some(r=>r.type==='streamable-http'&&r.url===registered))
const html=process.argv.includes('--html')
const endpoint=html?registered+'/html':registered
const headers={'content-type':'application/json',accept:'application/json, text/event-stream'}
async function send(method,id,params){
 const r=await fetch(endpoint,{...options(),method:'POST',headers,body:JSON.stringify({jsonrpc:'2.0',id,method,params})})
 if(id===undefined){assert.equal(r.status,202);return}
 assert.equal(r.status,200)
 const message=await r.json()
 assert.equal(message.id,id)
 assert.ok(message.result,'Discovery failed')
 return message.result
}
const version='2025-06-18'
const init=await send('initialize',1,{protocolVersion:version,capabilities:{},clientInfo:{name:'agent-tools-discovery',version:'1.0.0'}})
assert.equal(init.protocolVersion,version)
headers['mcp-protocol-version']=version
await send('notifications/initialized')
const names=[]
let cursor
for(let page=0;page<10;page++){
 const result=await send('tools/list',page+2,{cursor})
 names.push(...result.tools.map(t=>t.name))
 cursor=result.nextCursor
 if(!cursor)break
}
assert.ok(!cursor,'Incomplete catalog')
assert.ok(names.includes('extract_html'))
if(html)assert.deepEqual(names.sort(),['extract_html','html_metadata','html_tables'])
console.log(JSON.stringify({name,endpoint,count:names.length,tools:names.sort(),paid:false}))
