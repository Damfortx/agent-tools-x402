import {main} from '../skills/company-enrichment/scripts/company-match.mjs'
import {pathToFileURL} from 'node:url'
export {groupByHost} from '../skills/company-enrichment/scripts/company-match.mjs'
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main()
