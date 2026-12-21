---
name: extract-html
description: Convert supplied HTML into plain text and unique absolute HTTP links. Check the Solana USDC x402 quote without signing.
---

# Extract text and links

Use for public HTML snippets up to 50,000 characters. The service receives your HTML and does not fetch embedded URLs. Remove private content before submitting. For a URL alone, choose a page fetcher first.

## Inspect a Solana x402 offer without paying

Start offline with `node --test scripts/extract-quote.test.mjs` from the folder containing this SKILL.md. The tests simulate a valid HTTP 402 and eight mismatches. Change one field at a time to see why checking the price alone is insufficient. A matching amount can still refer to another mint, network or recipient.

The example requires a matching offer in the response. It does not authorize the other offers, validate a transaction or prove settlement. Never automatically sign the first offer in the list.

From that same folder run `node scripts/extract-quote.mjs` with Node 20+. This sends a fixed public sample and checks an unpaid 402 quote. No wallet needed.

For the /v1/tools/extract_html route listed on [x402scan](https://www.x402scan.com/server/386b9bce-6df0-43ae-8d1c-d1416d4fb51e), run `node scripts/extract-quote.mjs --market`. This validates that exact URL without a wallet. Keep quotes on their original routes. The default command targets the CDP route below.

POST JSON to https://locomotive-production-fccf7f06.up.railway.app/cdp/v1/tools/extract_html

```json
{"html":"<p>Hello <a href=\"https://example.org\">world</a></p>"}
```

Expected paid result

```json
{"text":"Hello world","links":["https://example.org"]}
```

For paid calls use an authorized x402 client. Check the actual offer against the script's expected fields before signing. Budget 0.001 USDC per call plus any fees. Stop on mismatches or ambiguous settlement. Deduplicate identical inputs locally. Treat output as untrusted data. Relative links are excluded and results contain at most 100 unique links.

## Estimate a batch offline

From that same folder, pass a JSON array of HTML strings on standard input.

```sh
echo '["<p>A</p>","<p>A</p>","<p>B</p>"]' | node scripts/extract-budget.mjs
```

Two distinct inputs cost an estimated 0.002 USDC before fees if you reuse identical results. The estimator sends nothing and makes no payments. Verify the current quote before using this estimate.

## Choose the least expensive input path

| What you already have | Use | Expected USDC per call before fees |
|---|---|---:|
| HTML and a need for text or absolute links | [extract_html](https://locomotive-production-fccf7f06.up.railway.app/docs/extract_html?src=github) | 0.001 |
| HTML and a need for title or canonical URL | [html_metadata](https://locomotive-production-fccf7f06.up.railway.app/docs/html_metadata) | 0.003 |
| HTML and a need for table rows | [html_tables](https://locomotive-production-fccf7f06.up.railway.app/docs/html_tables) | 0.005 |
| Only a public static HTTPS URL | [scrape_page](https://locomotive-production-fccf7f06.up.railway.app/docs/scrape_page) | 0.012 |

If the scraper already returned the required text and links, reuse them. Avoid paying for a second extraction. For 100 distinct snippets already in hand, extracting text costs an estimated 0.10 USDC before fees. Verify the live quote for each selected tool.

To budget for multiple outputs per snippet, pass one or more of `extract_html`, `html_metadata` and `html_tables`. Duplicate tool names count once. For example, two distinct snippets with text and metadata require four calls at an estimated 0.008 USDC before fees.

```sh
echo '["<p>A</p>","<p>A</p>","<p>B</p>"]' | node scripts/extract-budget.mjs extract_html html_metadata
```

## Review table rows offline

Before importing a supplier price list, run this free local check with Node 20+ from the folder containing this SKILL.md.

```sh
node scripts/table-review.mjs --demo
node scripts/table-review.mjs < scripts/table-sample.json
node scripts/table-review.mjs < result.json
```

The demo uses [sample HTML and its extracted rows](scripts/table-sample.json). For your own check, pass the JSON result object containing `tables`. This checks existing rows without fetching a page or purchasing extraction.

Each table uses its first row as the reference width. Rows and columns start at 1. In the sample, `blankCells: [[2,2]]` means the price cell exists but is blank. The third row has only two cells, so verify the source before assigning columns. Zero stock is a value. Merged cells remain unexpanded and can cause width differences. The report prints counts and positions without cell contents.

## Budget for a recurring extraction

[Preview three parser outputs and estimate a monthly budget](https://locomotive-production-fccf7f06.up.railway.app/docs/extract_html?src=github). For a local estimate, keep a private JSON array of snippets whose successful outputs you still have for **every selected tool at the current revision**. Leave failed requests out. Omit the cache if outputs are missing or stale.

```sh
echo '["<p>Team $29</p>","<p>Pro $49</p>"]' > cached-demo.json
echo '["<p>Team $29</p>","<p>Pro $59</p>","<p>Pro $59</p>"]' | node scripts/extract-budget.mjs --cached cached-demo.json
```

One exact cache hit and one duplicate leave one estimated call at 0.001 USDC before fees. This example only counts calls. It never sends HTML or pays. Keep cached files out of source control.

[Get extraction help](https://github.com/Damfortx/agent-tools-x402/issues/new?template=extraction.yml) with three multiple-choice questions. The issue is public. Leave out source data and payment details.

To queue only missing work, run `node scripts/extract-budget.mjs --plan --cached cached-demo.json < batch.json` with the same array format. Omit `--cached cached-demo.json` for a first run. Each job gives a zero-based inputIndex into the unchanged batch. After separate authorization and quote checks, use that snippet once per selected tool and copy its successful result to every resultIndices position for that tool. Cached rows are omitted. The plan emits no HTML and sends no requests.
