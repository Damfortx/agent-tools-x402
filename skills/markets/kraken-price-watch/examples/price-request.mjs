// Offline only. Build a single crypto_price request from a comma-separated watchlist.
const supported = new Set(['SOL','BTC','ETH','XRP','ADA','DOGE','LINK','AVAX'])
const args = process.argv.slice(2)
const symbols = [...new Set((args[0] ?? '').split(',').map(x => x.trim().toUpperCase()))]
if (args.length !== 1 || symbols.some(x => !supported.has(x))) {
  console.error('Pass a single list, e.g. BTC,ETH,SOL. Supported: ' + [...supported].join(', '))
  process.exit(1)
}
const [symbol,...watchlist] = symbols
console.log(JSON.stringify(watchlist.length ? {symbol,watchlist} : {symbol}))
