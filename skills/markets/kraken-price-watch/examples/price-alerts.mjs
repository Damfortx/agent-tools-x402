// Compare two saved crypto_price responses. No network or wallet access.
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'

function price(value) {
  if (!/^\d{1,24}(\.\d{1,18})?$/.test(String(value))) throw Error('Expected a decimal USD price')
  const [integer, fraction=''] = String(value).split('.')
  return BigInt(integer+fraction.padEnd(18,'0'))
}

export function compare(before, after, thresholds, maxGapSeconds, maxAgeSeconds) {
  if (!(Number.isFinite(maxGapSeconds) && maxGapSeconds > 0)) throw Error('Set a positive gap limit in seconds')
  const gap = (Date.parse(after.observedAt)-Date.parse(before.observedAt))/1000
  if (!(gap>0)) throw Error('Expected consecutive snapshots in chronological order')
  if (maxAgeSeconds!==undefined) {
    if (!Number.isFinite(maxAgeSeconds)||maxAgeSeconds<=0) throw Error('Set a positive age limit in seconds')
    const age=(Date.now()-Date.parse(after.observedAt))/1000
    if (age<0||age>maxAgeSeconds) return {alerts:[],missing:Object.keys(thresholds),reason:age<0?'future':'stale'}
  }
  const alerts=[], missing=[]
  for (const [symbol,limit] of Object.entries(thresholds)) {
    const a=before.quotes.find(q=>q.symbol===symbol)
    const b=after.quotes.find(q=>q.symbol===symbol)
    if (!a || !b || gap>maxGapSeconds) { missing.push(symbol); continue }
    const target=price(limit), old=price(a.last), current=price(b.last)
    if ((old<target && current>=target) || (old>target && current<=target)) {
      alerts.push({symbol,direction:current>old?'up':'down',limit,last:b.last,observedAt:after.observedAt})
    }
  }
  return {alerts,missing}
}
export function main() {
  const [previous,current,limits,seconds,age]=process.argv.slice(2)
  const read=file=>JSON.parse(readFileSync(file,'utf8'))
  console.log(JSON.stringify(compare(read(previous),read(current),JSON.parse(limits),Number(seconds),age===undefined?undefined:Number(age)),null,2))
}
if (process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) main()
