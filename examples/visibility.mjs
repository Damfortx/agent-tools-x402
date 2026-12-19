export function measure(target,data){
 if(!Array.isArray(data.resources)||typeof data.partialResults!=='boolean')throw Error('Unexpected response')
 const i=data.resources.findIndex(r=>r.resource===target)
 return {position:i<0?null:i+1,returned:data.resources.length,partial:data.partialResults,method:data.searchMethod}
}
