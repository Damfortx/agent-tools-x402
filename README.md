# Agent Tools · x402 for Solana

Search web sources, scrape public pages, read PDF text and look up companies on Solana USDC. Convert CSV, repair JSON and prepare documents for retrieval. Connect over Streamable HTTP MCP or call the HTTP API. This repository contains client instructions for a hosted service.

[Live tool catalog](https://locomotive-production-fccf7f06.up.railway.app/tools) · [OpenAPI](https://locomotive-production-fccf7f06.up.railway.app/openapi.json) · [Agent guide](https://locomotive-production-fccf7f06.up.railway.app/SKILL.md) · [MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.Damfortx%2Fagent-tools/versions/latest)

[Explore all payment routes on x402scan](https://www.x402scan.com/server/386b9bce-6df0-43ae-8d1c-d1416d4fb51e) · [Browse tool examples](https://locomotive-production-fccf7f06.up.railway.app/)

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

Set the remote MCP URL to `https://locomotive-production-fccf7f06.up.railway.app/mcp` and call `tools/list`. Discovery is free. Execution requires an x402 v2 client with Solana USDC and a spending limit. No seller account is required. Use only data you are authorized to send.

For HTTP, use a compatible client to review the quote, verify the network, asset, recipient and amount, and send a signed retry to the same endpoint. For MCP use an x402-aware client. Never send wallet secrets to the service. The live quote determines the price.

## Find the right operation

| Task | Input example | USDC per call |
|---|---|---:|
| [pdf_text](https://locomotive-production-fccf7f06.up.railway.app/docs/pdf_text) | `{"url": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", "count": 1}` | 0.015 |
| [business_profile](https://locomotive-production-fccf7f06.up.railway.app/docs/business_profile) | `{"url": "https://yoast.com/"}` | 0.012 |
| [scrape_page](https://locomotive-production-fccf7f06.up.railway.app/docs/scrape_page) | `{"url": "https://www.w3.org/", "selector": "h1"}` | 0.012 |
| [company_lookup](https://locomotive-production-fccf7f06.up.railway.app/docs/company_lookup) | `{"name": "Apple Inc.", "limit": 1}` | 0.008 |
| [web_search](https://locomotive-production-fccf7f06.up.railway.app/docs/web_search) | `{"query": "Colombia", "source": "wikipedia", "language": "es", "limit": 1}` | 0.008 |
| [html_tables](https://locomotive-production-fccf7f06.up.railway.app/docs/html_tables) | `{"html": "<table><tr><th>City</th></tr><tr><td>Lima</td></tr></table>"}` | 0.005 |
| [chunk_text](https://locomotive-production-fccf7f06.up.railway.app/docs/chunk_text) | `{"text": "Hello 🌍"}` | 0.003 |
| [csv_to_json](https://locomotive-production-fccf7f06.up.railway.app/docs/csv_to_json) | `{"csv": "sku,qty\n007,12"}` | 0.003 |
| [html_metadata](https://locomotive-production-fccf7f06.up.railway.app/docs/html_metadata) | `{"html": "<title>Sample</title><meta property=\"og:type\" content=\"article\">"}` | 0.003 |
| [repair_json](https://locomotive-production-fccf7f06.up.railway.app/docs/repair_json) | `{"text": "{'city':'Lima',}"}` | 0.003 |
| [profile_csv](https://locomotive-production-fccf7f06.up.railway.app/docs/profile_csv) | `{"csv": "city,count\nBogota,2\nLima,"}` | 0.002 |
| [extract_html](https://locomotive-production-fccf7f06.up.railway.app/docs/extract_html) | `{"html": "<p>Hello <a href=\"https://example.org\">world</a></p>"}` | 0.001 |

## Research workflows

- **Company research** — Use company_lookup for GLEIF legal names, headquarters and LEIs. Use business_profile separately on an authorized public website. A page can mention multiple organizations. Match the website and name before combining records.
- **Document analysis** — Use pdf_text on public, text-based PDFs (5 MB maximum). Send the extracted text to chunk_text for retrieval. Scans without selectable text require separate OCR.
- **Find and read sources** — Use web_search for Wikipedia, Hacker News links and Crossref publications. Review the source URL and its access policy before submitting it to scrape_page. This reads static HTML, accepts a tag, class or ID selector and respects robots.txt. Results may be partial.
- **Agent skill** — Preview the available instructions with `npx skills add Damfortx/agent-tools-x402 --list`. Review [SKILL.md](./SKILL.md) before installing. The skill provides instructions and does not configure a wallet or authorize spending.

The example prices above are a snapshot. Check the live quote before authorizing a payment. Never send private URLs or credentials. Queries are sent to the selected data sources.
