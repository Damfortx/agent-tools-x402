# Agent Tools · MCP tools for AI agents, x402 on Base and Solana

## Start free, no wallet

Add this MCP server to your agent. The first 10 calls per day are free without a wallet or an account. After that the same calls return an x402 quote in USDC on Base or Solana.

```json
{"mcpServers":{"agent-tools":{"type":"http","url":"https://locomotive-production-fccf7f06.up.railway.app/mcp"}}}
```

Claude Code: `claude mcp add --transport http agent-tools https://locomotive-production-fccf7f06.up.railway.app/mcp`

| Free daily over MCP | What it returns | Then, USDC per call |
|---|---|---:|
| `url_to_markdown` | Clean Markdown from a public web page | 0.001 |
| `web_search` | Wikipedia, Hacker News links and Crossref sources | 0.008 |
| `news_search` | Latest Hacker News stories for a topic | 0.005 |
| `crypto_price` | Kraken USD quotes for up to 8 tokens | 0.003 |
| `scrape_page` | Text, headings, links and images from a page | 0.012 |

Also free within the same daily limit: `extract_html`, `html_metadata`, `html_tables`, `csv_to_json`, `repair_json`, `chunk_text` and `profile_csv`. Use your own input, because the published examples always return a quote. Network limits are shared by callers behind the same address and the service has a total daily cap.

[Check your x402 endpoint in Coinbase Bazaar](skills/bazaar-visibility/SKILL.md) · Free Node CLI, no wallet required.

[Open a source-linked CSV example](pricing-baseline.csv) ·
[Agency pricing watch](AGENCY.md) · [Sample weekly report](SAMPLE.md) · [Request a pilot](https://github.com/Damfortx/agent-tools-x402/issues/new?template=agency.yml)

[Hosted Telegram alerts](HOSTED.md) · [Plan availability](https://locomotive-production-fccf7f06.up.railway.app/plans?src=github) · [Set a free 24h BTC, ETH or SOL alert](https://locomotive-production-fccf7f06.up.railway.app/plans?src=github#try) · [Preview prices only](https://t.me/CryptoPinoBot?start=demo) · [Free local bot](https://locomotive-production-fccf7f06.up.railway.app/bot)

[Choose a BTC, ETH or SOL alert and try it free for 24 hours](https://locomotive-production-fccf7f06.up.railway.app/plans?src=github#try) · Confirm in Telegram. No wallet required. · [Guía en español](https://locomotive-production-fccf7f06.up.railway.app/plans?src=github#guia)

## [Build a free crypto alert bot](https://locomotive-production-fccf7f06.up.railway.app/bot?src=github)

[Compare one-minute and five-minute alerts offline](HOSTED.md#would-a-five-minute-check-catch-your-alert) with `node examples/sampling.mjs`.

Run `node examples/bot.mjs --demo` offline with Node 20+. Edit the config for BTC, ETH or SOL. Run without flags for console alerts from Kraken. No wallet, signing or trades. [Generator API](https://locomotive-production-fccf7f06.up.railway.app/bot.json).

### Paid agent workflows

- [Extract HTML text and links](skills/extract-html/SKILL.md) · 0.001 USDC per call · Check without a wallet with `node examples/extract-quote.mjs`
- [Estimate HTML batch costs offline](skills/extract-html/SKILL.md#estimate-a-batch-offline) · Choose text, metadata or tables. Count identical inputs once before requesting paid calls.
- [Review extracted tables offline](skills/extract-html/SKILL.md#review-table-rows-offline) · Flag blank cells and uneven rows before importing a supplier list.

- [Crypto Radar](skills/crypto-radar/SKILL.md) · 0.012 USDC per call
- [Company enrichment by website](skills/company-enrichment/SKILL.md) · Free local hostname review · Optional business_profile lookup at 0.012 USDC per page
- [Lead Hunter](skills/lead-hunter/SKILL.md) · 0.035 USDC per call
- [Competitor Intelligence](skills/competitor-intelligence/SKILL.md) · 0.54 USDC per call
- [SEO Autopilot](skills/seo-autopilot/SKILL.md) · 2.00 USDC per call
- [PDF Intelligence](skills/pdf-intelligence/SKILL.md) · 0.06 USDC per call

[Free pricing monitor demo](https://locomotive-production-fccf7f06.up.railway.app/watch?src=github) · [Install pricing watch](skills/pricing/SKILL.md) · [Request an agency pilot](https://github.com/Damfortx/agent-tools-x402/issues/new?template=agency.yml)

Search web sources, scrape public pages, read PDF text and look up companies on Solana USDC. Convert CSV, repair JSON and prepare documents for retrieval. Connect over Streamable HTTP MCP or call the HTTP API. This repository contains client instructions for a hosted service.

[Live tool catalog](https://locomotive-production-fccf7f06.up.railway.app/tools) · [OpenAPI](https://locomotive-production-fccf7f06.up.railway.app/openapi.json) · [Agent guide](https://locomotive-production-fccf7f06.up.railway.app/SKILL.md) · [MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.Damfortx%2Fagent-tools/versions/latest)

[Explore all payment routes on x402scan](https://www.x402scan.com/server/386b9bce-6df0-43ae-8d1c-d1416d4fb51e) · [Browse tool examples](https://locomotive-production-fccf7f06.up.railway.app/)

## Six new read-only market tools

[Finance monitoring guide](skills/markets/kraken-price-watch/SKILL.md) · [Browse live quotes](https://locomotive-production-fccf7f06.up.railway.app/tools)

| Monitoring task | Tool | USDC per request |
|---|---|---:|
| Compare Kraken and Coinbase best quotes | [exchange_spread](https://locomotive-production-fccf7f06.up.railway.app/docs/exchange_spread) | 0.004 |
| Check BTC or ETH perpetual funding on Deribit | [funding_rate](https://locomotive-production-fccf7f06.up.railway.app/docs/funding_rate) | 0.003 |
| Read Kamino lending rates on Solana | [defi_yields](https://locomotive-production-fccf7f06.up.railway.app/docs/defi_yields) | 0.004 |
| Inspect one page of confirmed Bitcoin transactions | [bitcoin_whale_moves](https://locomotive-production-fccf7f06.up.railway.app/docs/bitcoin_whale_moves) | 0.006 |
| Calculate RSI, MACD and EMA on closed Kraken candles | [technical_indicators](https://locomotive-production-fccf7f06.up.railway.app/docs/technical_indicators) | 0.003 |
| Detect threshold crossings and measure volatility | [volatility_alert](https://locomotive-production-fccf7f06.up.railway.app/docs/volatility_alert) | 0.003 |

An hourly volatility check for one symbol plus three funding snapshots daily for one perpetual costs 2.43 USDC per 30 days at these prices. Scheduling and notifications run in the buyer's client. No tool places orders. Rates and price gaps are observations, not guaranteed returns.

## Track eight crypto prices for 0.003 USDC per request

[Kraken USD snapshots](https://locomotive-production-fccf7f06.up.railway.app/docs/crypto_price) cover SOL, BTC, ETH, XRP, ADA, DOGE, LINK and AVAX. Each quote includes the bid, ask, spread in basis points, last trade and 24-hour high, low and base volume. The server records receipt time in UTC. An unsigned request returns a quote without spending funds.

Build a request offline with `node examples/price-request.mjs BTC,ETH,SOL`. It prints `{"symbol":"BTC","watchlist":["ETH","SOL"]}` without contacting a server. Repeated symbols count once. One snapshot of up to eight supported assets costs 0.003 USDC before fees. For a single BTC, ETH or SOL threshold, [try a 24-hour Telegram alert](https://locomotive-production-fccf7f06.up.railway.app/plans?src=github#try) without a wallet. The trial checks every five minutes and may miss brief moves.

```sh
curl -i https://locomotive-production-fccf7f06.up.railway.app/cdp/v1/tools/crypto_price -H 'Content-Type: application/json' -d '{"symbol":"SOL","watchlist":["BTC","ETH","XRP","ADA","DOGE","LINK","AVAX"]}'
```

After two authorized checks, compare saved JSON responses offline with Node 20+. The example flags crossings of illustrative USD thresholds and marks symbols missing when the gap exceeds 3900 seconds. The final 60 suppresses alerts if the latest server receipt timestamp is over a minute old or in the future. Omit it for historical replay. It cannot trade or sign a payment.

```sh
node examples/price-alerts.mjs previous.json current.json '{"SOL":"100","BTC":"80000"}' 3900 60
```

## Choose a workflow

[Workflow JSON and example requests](https://locomotive-production-fccf7f06.up.railway.app/workflows.json) · [Agent402 listing](https://agent402.tools/api/index?seller=locomotive-production-fccf7f06.up.railway.app)

| Task | Installable skill | Example 30-day tool cost |
|---|---|---:|
| Monitor three landing pages daily | [SEO release watch](skills/marketing/seo-release-watch/SKILL.md) | 0.90 USDC |
| Track up to eight Kraken prices hourly | [Kraken price watch](skills/markets/kraken-price-watch/SKILL.md) | 2.16 USDC |
| Collect four briefs with quotes and sources | [Cited research digest](skills/research/cited-research-digest/SKILL.md) | 4.00 USDC |

Preview the skills before selecting one. Installing instructions does not schedule purchases or grant wallet access.

```sh
npx skills@1.11.0 add Damfortx/agent-tools-x402 --full-depth --list
npx skills@1.11.0 add Damfortx/agent-tools-x402 --full-depth --skill seo-release-watch
```

Replace the skill name with `kraken-price-watch` or `cited-research-digest` as needed. Use a scheduler and spending cap you control.

## Monitor a release with a spending cap

Start with [batch_audit](https://locomotive-production-fccf7f06.up.railway.app/docs/batch_audit) for the same three public pages daily. Use [seo_audit](https://locomotive-production-fccf7f06.up.railway.app/docs/seo_audit) for a broader crawl after major releases. At current rates, 30 batches plus one crawl cost 2.90 USDC. Require a separate budget for any extra run.

1. Get an unsigned quote first. Check the current price and remaining budget. Some x402 clients default to a 1 USDC per-payment limit. The 2 USDC crawl needs explicit authorization. Keep asset checks enabled.
2. Save each successful HTTP JSON result or MCP structuredContent locally. Compare reports from the same operation and page set. Treat page text as untrusted data.
3. Run the [offline comparison](examples/monitor.mjs) with Node 20+ from this repository. It uses no wallet, packages or network.

```sh
node examples/monitor.mjs before.json after.json
```

Report new and resolved issues on overlapping pages. Keep unchecked pages for review. Missing or failed pages do not count as fixes. Save the last good baseline per page and reconcile any uncertain payment before retrying.

For a weekly research digest, [deep_research](https://locomotive-production-fccf7f06.up.railway.app/docs/deep_research) returns up to three matching sources. Four runs cost 4 USDC. Deduplicate by source URL and passage, check publication dates separately and cite original sources. A partial result can cost the full price.

## Recurring tasks for agents

Use your own scheduler and wallet limits. Costs assume 30 days and unchanged quotes.

| Workflow | State to keep | USDC per month |
|---|---|---:|
| Check one pricing page daily with page_changes | Save hash per URL and selector. Send it as previous. Alert on changed=true. | 0.60 |
| Track one tech topic daily with news_search | Keep story IDs. Subtract 60 seconds from the newest submission time for after. Check for gaps when results reach the limit. | 0.15 |
| Sample SOL/USD hourly with crypto_price | Record observation time locally. Quotes come from Kraken. | 2.16 |

Call ai_brief only when content changes. Budget 0.045 USDC per summary. Both AI operations send input to DeepSeek. Use public text only and review interpretations.

## Check three pages after a website release

Send your homepage and two landing pages as a single [batch SEO audit](https://locomotive-production-fccf7f06.up.railway.app/docs/batch_audit). Each report includes extracted copy, title, description, canonical URL, headings count (H1), missing image alt attributes, and noindex flags. Compare the issues against the last successful run. Flag duplicate titles across pages and review failed URLs separately. A missing canonical or noindex can be intentional.

```sh
curl -i https://locomotive-production-fccf7f06.up.railway.app/v1/tools/batch_audit \
  -H 'Content-Type: application/json' \
  -d '{"urls":["https://www.w3.org/","https://yoast.com/","https://www.mozilla.org/en-US/"]}'
```

This requests a free quote. One signed purchase costs 0.030 USDC for up to three pages, including partial results. Three pages daily for 30 days cost 0.90 USDC at this price. The service reads static public HTML and does not render JavaScript. Schedule calls in your own agent with a hard spending cap.

## Get a quote without signing

```sh
curl -i https://locomotive-production-fccf7f06.up.railway.app/v1/tools/csv_to_json \
  -H 'Content-Type: application/json' \
  -d '{"csv":"sku,qty\n007,12"}'
```

Expect HTTP 402. The base64 PAYMENT-REQUIRED header contains a quote. The paid result for this example is `{"records":[{"sku":"007","qty":"12"}]}`.

## Connect an agent

Search the official MCP Registry for `Damfortx` and select `io.github.Damfortx/agent-tools`. From this repository with Node 20+, run `node examples/discover-mcp.mjs` to verify the registered URL and list available tools without a wallet. The check sends no tool execution requests.

For HTML-only workflows, run `node examples/discover-mcp.mjs --html`. It checks the main registry listing, then verifies the three tools on the optional `https://locomotive-production-fccf7f06.up.railway.app/mcp/html` endpoint. Connect there for `extract_html`, `html_metadata` and `html_tables` with the same prices and smaller discovery responses. The scoped URL has no separate registry listing.

Set the remote MCP URL to `https://locomotive-production-fccf7f06.up.railway.app/mcp` and call `tools/list`. Discovery is free. Execution requires an x402 v2 client with Solana USDC and a spending limit. No seller account is required. Use only data you are authorized to send.

For HTTP, use a compatible client to review the quote, verify the network, asset, recipient and amount, and send a signed retry to the same endpoint. For MCP use an x402-aware client. Never send wallet secrets to the service. The live quote determines the price.

## Find the right operation

| Task | Input example | USDC per call |
|---|---|---:|
| [ai_brief](https://locomotive-production-fccf7f06.up.railway.app/docs/ai_brief) | `{"text": "Acme launched in 2020.", "language": "es"}` | 0.045 |
| [ai_extract](https://locomotive-production-fccf7f06.up.railway.app/docs/ai_extract) | `{"text": "The company is Acme.", "fields": ["company", "country"]}` | 0.025 |
| [batch_audit](https://locomotive-production-fccf7f06.up.railway.app/docs/batch_audit) | `{"urls": ["https://www.w3.org/"]}` | 0.030 |
| [bitcoin_whale_moves](https://locomotive-production-fccf7f06.up.railway.app/docs/bitcoin_whale_moves) | `{"minBtc": 10}` | 0.006 |
| [business_profile](https://locomotive-production-fccf7f06.up.railway.app/docs/business_profile) | `{"url": "https://yoast.com/"}` | 0.012 |
| [chunk_text](https://locomotive-production-fccf7f06.up.railway.app/docs/chunk_text) | `{"text": "Hello 🌍"}` | 0.003 |
| [company_lookup](https://locomotive-production-fccf7f06.up.railway.app/docs/company_lookup) | `{"name": "Apple Inc.", "limit": 1}` | 0.008 |
| [company_research](https://locomotive-production-fccf7f06.up.railway.app/docs/company_research) | `{"url": "https://yoast.com/", "name": "Yoast BV"}` | 0.25 |
| [competitive_intelligence](https://locomotive-production-fccf7f06.up.railway.app/docs/competitive_intelligence) | `{"urls": ["https://www.w3.org/", "https://example.org/"], "terms": ["web", "pricing"]}` | 0.50 |
| [crypto_price](https://locomotive-production-fccf7f06.up.railway.app/docs/crypto_price) | `{"symbol": "SOL", "watchlist": ["BTC"]}` | 0.003 |
| [csv_to_json](https://locomotive-production-fccf7f06.up.railway.app/docs/csv_to_json) | `{"csv": "sku,qty\n007,12"}` | 0.003 |
| [deep_research](https://locomotive-production-fccf7f06.up.railway.app/docs/deep_research) | `{"query": "Colombia", "language": "es"}` | 1.00 |
| [defi_yields](https://locomotive-production-fccf7f06.up.railway.app/docs/defi_yields) | `{"token": "USDC", "limit": 3}` | 0.004 |
| [exchange_spread](https://locomotive-production-fccf7f06.up.railway.app/docs/exchange_spread) | `{"symbol": "SOL"}` | 0.004 |
| [extract_html](https://locomotive-production-fccf7f06.up.railway.app/docs/extract_html?src=github) | `{"html": "<p>Hello <a href=\"https://example.org\">world</a></p>"}` | 0.001 |
| [funding_rate](https://locomotive-production-fccf7f06.up.railway.app/docs/funding_rate) | `{"symbol": "BTC"}` | 0.003 |
| [html_metadata](https://locomotive-production-fccf7f06.up.railway.app/docs/html_metadata) | `{"html": "<title>Sample</title><meta property=\"og:type\" content=\"article\">"}` | 0.003 |
| [html_tables](https://locomotive-production-fccf7f06.up.railway.app/docs/html_tables) · [CSV example](TABLES.md) | `{"html": "<table><tr><th>City</th></tr><tr><td>Lima</td></tr></table>"}` | 0.005 |
| [news_search](https://locomotive-production-fccf7f06.up.railway.app/docs/news_search) | `{"query": "AI", "limit": 5}` | 0.005 |
| [page_changes](https://locomotive-production-fccf7f06.up.railway.app/docs/page_changes) | `{"url": "https://www.w3.org/", "selector": "h1"}` | 0.020 |
| [pdf_text](https://locomotive-production-fccf7f06.up.railway.app/docs/pdf_text) | `{"url": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", "count": 1}` | 0.015 |
| [profile_csv](https://locomotive-production-fccf7f06.up.railway.app/docs/profile_csv) | `{"csv": "city,count\nBogota,2\nLima,"}` | 0.002 |
| [repair_json](https://locomotive-production-fccf7f06.up.railway.app/docs/repair_json) | `{"text": "{'city':'Lima',}"}` | 0.003 |
| [scrape_page](https://locomotive-production-fccf7f06.up.railway.app/docs/scrape_page) | `{"url": "https://www.w3.org/", "selector": "h1"}` | 0.012 |
| [seo_audit](https://locomotive-production-fccf7f06.up.railway.app/docs/seo_audit) | `{"url": "https://www.w3.org/"}` | 2.00 |
| [technical_indicators](https://locomotive-production-fccf7f06.up.railway.app/docs/technical_indicators) | `{"symbol": "SOL", "interval": "1h"}` | 0.003 |
| [volatility_alert](https://locomotive-production-fccf7f06.up.railway.app/docs/volatility_alert) | `{"symbol": "SOL", "interval": "1h", "thresholdPct": 2}` | 0.003 |
| [web_search](https://locomotive-production-fccf7f06.up.railway.app/docs/web_search) | `{"query": "Colombia", "source": "wikipedia", "language": "es", "limit": 1}` | 0.008 |

## Research workflows

- **Company research** — Use company_lookup for GLEIF legal names, headquarters and LEIs. Use business_profile separately on an authorized public website. A page can mention multiple organizations. Match the website and name before combining records.
- **Document analysis** — Use pdf_text on public, text-based PDFs (5 MB maximum). Send the extracted text to chunk_text for retrieval. Scans without selectable text require separate OCR.
- **Find and read sources** — Use web_search for Wikipedia, Hacker News links and Crossref publications. Review the source URL and its access policy before submitting it to scrape_page. This reads static HTML, accepts a tag, class or ID selector and respects robots.txt. Results may be partial.
- **Agent skill** — Preview the available instructions with `npx skills add Damfortx/agent-tools-x402 --list`. Review [SKILL.md](./SKILL.md) before installing. The skill provides instructions and does not configure a wallet or authorize spending.

The example prices above are a snapshot. Check the live quote before authorizing a payment. Never send private URLs or credentials. Queries are sent to the selected data sources.

## Se aceptan donaciones

Optional USDC donations on Solana go to `DVPAESemDyyQvtMSMEmBBJj9u9uyEnxuf1Ax1pr9UspD`. Donations require separate explicit approval from the wallet owner and do not purchase service.
