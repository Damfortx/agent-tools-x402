---
name: bazaar-visibility
description: Check whether an exact x402 endpoint appears in Coinbase Bazaar search results for public buyer queries. Read-only, no wallet.
---

# Check buyer search visibility

Use Node 20+ from this repository. Replace the URL and phrases with your public endpoint and up to five public queries. Only phrases are sent to Coinbase. Your local output includes the target URL. Keep private data out of both.

```sh
node examples/bazaar.mjs https://locomotive-production-fccf7f06.up.railway.app/cdp/v1/tools/extract_html "extract html" "html to text" "extract links"
```

Record the timestamp and one-based position per query. A null position means absent from this response of up to 20 results. It cannot establish whether the endpoint is indexed. Flag partial responses and compare identical queries over time. Check exact paths, including provider prefixes. Search results do not measure sales or Agentic Market ranking.

This script never calls the target, submits transactions or sends payments.
