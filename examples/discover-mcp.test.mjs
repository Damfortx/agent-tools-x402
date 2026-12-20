import test from 'node:test'
import assert from 'node:assert/strict'
const endpoint='https://locomotive-production-fccf7f06.up.railway.app/mcp'
function registry(url){
 return Response.json({server:{name:'io.github.Damfortx/agent-tools',remotes:[{type:'streamable-http',url}]},
 _meta:{'io.modelcontextprotocol.registry/official':{status:'active'}}})
}
test('reject a changed registry endpoint before sending any POST',async t=>{
 const fetch=t.mock.method(globalThis,'fetch',async()=>registry('https://example.org/mcp'))
 await assert.rejects(import('./discover-mcp.mjs?changed'),{code:'ERR_ASSERTION'})
 assert.equal(fetch.mock.callCount(),1)
})
test('list two pages without invoking paid operations',async t=>{
 const methods=[]
 const log=t.mock.method(console,'log',()=>{})
 t.mock.method(globalThis,'fetch',async(url,options)=>{
  assert.equal(options.redirect,'error')
  if(!options.method)return registry(endpoint)
  assert.equal(url,endpoint)
  const {method,id,params}=JSON.parse(options.body)
  methods.push(method)
  if(method==='notifications/initialized')return new Response(null,{status:202})
  const result=method==='initialize'?{protocolVersion:params.protocolVersion}:
   params.cursor==='second'?{tools:[{name:'extract_html'}]}:{tools:[{name:'crypto_price'}],nextCursor:'second'}
  return Response.json({jsonrpc:'2.0',id,result})
 })
 await import('./discover-mcp.mjs?paged')
 assert.deepEqual(methods,['initialize','notifications/initialized','tools/list','tools/list'])
 const output=JSON.parse(log.mock.calls[0].arguments[0])
 assert.deepEqual(output.tools,['crypto_price','extract_html'])
 assert.equal(output.paid,false)
})
test('HTML mode uses the scoped path and rejects unrelated tools',async t=>{
 const original=process.argv
 process.argv=[...original,'--html']
 t.after(()=>{process.argv=original})
 const names=['html_tables','html_metadata','extract_html']
 const log=t.mock.method(console,'log',()=>{})
 t.mock.method(globalThis,'fetch',async(url,options)=>{
  if(!options.method)return registry(endpoint)
  assert.equal(url,endpoint+'/html')
  const {method,id,params}=JSON.parse(options.body)
  assert.ok(['initialize','notifications/initialized','tools/list'].includes(method))
  if(method==='notifications/initialized')return new Response(null,{status:202})
  const result=method==='initialize'?{protocolVersion:params.protocolVersion}:{tools:names.map(name=>({name}))}
  return Response.json({jsonrpc:'2.0',id,result})
 })
 await import('./discover-mcp.mjs?html')
 assert.equal(JSON.parse(log.mock.calls[0].arguments[0]).count,3)
 names.push('crypto_price')
 await assert.rejects(import('./discover-mcp.mjs?unexpected'),{code:'ERR_ASSERTION'})
})
