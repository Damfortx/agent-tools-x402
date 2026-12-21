// Offline triage for a business_profile response. Never fetch publisher URLs.
export function groupByHost(profile){
 function host(value){
  if(typeof value!=='string')return null
  try{
   const url=new URL(value)
   if(!['https:','http:'].includes(url.protocol)||url.username||url.password)return null
   return url.hostname.toLowerCase().replace(/\.$/,'')
  }catch{return null}
 }
 const page=host(profile?.url)
 if(!page||!Array.isArray(profile.companies))throw Error('Expected a page URL and companies array')
 const sameHost=[],review=[]
 for(const [index,company] of profile.companies.entries()){
  const site=host(company?.website)
  if(site===page)sameHost.push(index)
  else review.push({index,reason:site?'different-host':'missing-or-invalid-website'})
 }
 return {sameHost,review,empty:profile.companies.length===0}
}

import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
export function main(){
 try{
  const data=JSON.parse(readFileSync(0,'utf8'))
  console.log(JSON.stringify(groupByHost(data)))
 }catch{
  console.error('Expected a business_profile JSON response with a page URL and companies array')
  process.exitCode=1
 }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main()
