import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {main,compare} from '../skills/markets/kraken-price-watch/examples/price-alerts.mjs'
export {compare}
if(process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) main()
