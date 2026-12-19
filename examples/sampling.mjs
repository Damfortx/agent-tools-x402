// Offline illustration for HOSTED.md. Prices are one minute apart.
const args = process.argv.slice(2)
const [target, ...prices] = args.length ? args.map(Number) : [100, 98, 99, 101, 102, 99, 98]
if (prices.length < 6 || ![target, ...prices].every(n => Number.isFinite(n) && n > 0)) {
  console.error('Provide a positive USD target and at least six positive minute prices. Example: node examples/sampling.mjs 100 98 99 101 102 99 98')
  process.exit(1)
}
for (const interval of [1, 5]) {
  let above
  const crossings = []
  for (let minute = 0; minute < prices.length; minute += interval) {
    const next = prices[minute] >= target
    if (above !== undefined && above !== next) {
      crossings.push({ minute, direction: next ? 'up' : 'down' })
    }
    above = next
  }
  console.log(JSON.stringify({ intervalMinutes: interval, target, crossings }))
}
