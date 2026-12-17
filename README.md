# Agent Tools · x402 for Solana

Turn CSV exports into JSON, repair malformed LLM responses, extract HTML tables, or split a document for retrieval. Connect over Streamable HTTP MCP or call the HTTP API. This repository contains client instructions for a hosted service.

[Live tool catalog](https://locomotive-production-fccf7f06.up.railway.app/tools) · [OpenAPI](https://locomotive-production-fccf7f06.up.railway.app/openapi.json) · [Agent guide](https://locomotive-production-fccf7f06.up.railway.app/SKILL.md) · [MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.Damfortx%2Fagent-tools/versions/latest)

[Explore all payment routes on x402scan](https://www.x402scan.com/server/386b9bce-6df0-43ae-8d1c-d1416d4fb51e) · [Browse tool examples](https://locomotive-production-fccf7f06.up.railway.app/)

## Get a quote without signing

```sh
curl -i https://locomotive-production-fccf7f06.up.railway.app/v1/tools/csv_to_json \
  -H 'Content-Type: application/json' \
  -d '{"csv":"sku,qty\n007,12"}'
```

Expect HTTP 402. The base64 PAYMENT-REQUIRED header contains a quote. The paid result for this example is `{"records":[{"sku":"007","qty":"12"}]}`.

## Connect an agent

Set the remote MCP URL to `https://locomotive-production-fccf7f06.up.railway.app/mcp` and call `tools/list`. Discovery is free. Execution requires an x402 v2 client with Solana USDC and a spending limit. No seller account is required. Use only data you are authorized to send.

For HTTP, use a compatible client to review the quote, verify the network, asset, recipient and amount, and send a signed retry to the same endpoint. For MCP use an x402-aware client. Never send wallet secrets to the service. The live quote determines the price.

## Examples by task

- [chunk_text](https://locomotive-production-fccf7f06.up.railway.app/docs/chunk_text) — Split text into overlapping chunks for retrieval, embeddings and RAG. Zero-based start and exclusive end offsets count Unicode code points. Defaults to 1000 characters and 50 overlap.
- [csv_to_json](https://locomotive-production-fccf7f06.up.railway.app/docs/csv_to_json) — Convert CSV or TSV with unique headers into JSON records. Preserve leading zeros, quoted fields and blank strings. Up to 100 columns and 2000 rows.
- [extract_html](https://locomotive-production-fccf7f06.up.railway.app/docs/extract_html) — Extract plain text and up to 100 unique absolute HTTP links from supplied HTML. No network requests.
- [html_metadata](https://locomotive-production-fccf7f06.up.railway.app/docs/html_metadata) — Extract SEO title, description, canonical URL and Open Graph metadata from supplied HTML for link previews. Returns URLs as written without fetching them.
- [html_tables](https://locomotive-production-fccf7f06.up.railway.app/docs/html_tables) — Extract tables from supplied HTML into JSON row arrays. Keep header cells and blanks, list nested tables separately and leave merged cells unexpanded.
- [profile_csv](https://locomotive-production-fccf7f06.up.railway.app/docs/profile_csv) — Count data rows, blank cells and distinct nonempty trimmed values per column. Comma-separated CSV with header, up to 200 columns.
- [repair_json](https://locomotive-production-fccf7f06.up.railway.app/docs/repair_json) — Repair malformed JSON from LLM output, including code fences, single quotes and trailing commas. Returns JSON text for review.
