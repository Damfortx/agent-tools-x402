// Node 20+. Offline comparison only. No network, wallet, dependencies or credentials.
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'

export function compare(before, after) {
  const checked = new Set(after.pages.map(page => page.url))
  const old = new Set(before.pages.map(page => page.url))
  if (![...checked].some(url => old.has(url))) throw Error('No overlapping pages')
  const issues = report => {
    const list = report.findings ?? report.pages.flatMap(p => p.issues.map(issue => ({url:p.url, issue})))
    return new Map(list.map(f => [JSON.stringify([f.url,f.issue]), f]))
  }
  if (Boolean(before.findings) !== Boolean(after.findings)) throw Error('Use the same tool twice')
  const a = issues(before), b = issues(after)
  const difference = (x,y,scope) => [...x].filter(([key,f]) => scope.has(f.url) && !y.has(key)).map(([,f]) => f)
  return {
    introduced: difference(b,a,old),
    resolved: difference(a,b,checked),
    baselineOnly: [...checked].filter(url => !old.has(url)),
    unchecked: [...new Set([...after.failed,...[...old].filter(url => !checked.has(url))])],
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  if (process.argv.length !== 4) throw Error('Usage: node examples/monitor.mjs before.json after.json')
  const reports = process.argv.slice(2).map(file => JSON.parse(readFileSync(file,'utf8')))
  console.log(JSON.stringify(compare(...reports),null,2))
}
