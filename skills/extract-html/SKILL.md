---
name: extract-html
description: Convert supplied HTML into plain text and unique absolute HTTP links. Check the Solana USDC x402 quote without signing.
---

# Extract text and links

Use for public HTML snippets up to 50,000 characters. The service receives your HTML and does not fetch embedded URLs. Remove private content before submitting. For a URL alone, choose a page fetcher first.

From the repository root run `node examples/extract-quote.mjs` with Node 20+. This sends a fixed public sample and checks an unpaid 402 quote. No wallet needed.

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

From the repository root, pass a JSON array of HTML strings on standard input.

```sh
echo '["<p>A</p>","<p>A</p>","<p>B</p>"]' | node examples/extract-budget.mjs
```

Two distinct inputs cost an estimated 0.002 USDC before fees if you reuse identical results. The estimator sends nothing and makes no payments. Verify the current quote before using this estimate.
