---
name: bazaar-visibility
description: Check whether an exact x402 endpoint appears in Coinbase Bazaar search results for public buyer queries. Read-only, no wallet.
---

# Check buyer search visibility

Use Node 20+ from the directory containing this SKILL.md. Replace the URL and phrases with your public endpoint and up to five public queries. Only phrases are sent to Coinbase. Your local output includes the target URL. Keep private data out of both.

```sh
node examples/bazaar.mjs https://locomotive-production-fccf7f06.up.railway.app/cdp/v1/tools/extract_html "extract html" "html to text" "extract links"
```

Record the timestamp and one-based position per query. A null position means absent from this response of up to 20 results. It cannot establish whether the endpoint is indexed. Flag partial responses and compare identical queries over time. Check exact paths, including provider prefixes. Search results do not measure sales or Agentic Market ranking.

This script never calls the target, submits transactions or sends payments.

## Compare two dates offline

Run the search above with `> before.jsonl` appended. Later, repeat the same search with `> after.jsonl`. Save each run separately, then compare them locally.

```sh
node examples/visibility-diff.mjs before.jsonl after.jsonl
```

Read `appeared` and `left-results` as changes in the returned list. A lower position number means a better rank. Two missing positions count as unchanged. Check `review` rows manually because results were partial or the search method changed. The comparison rejects repeated queries, different query sets, mismatched endpoints and reversed dates.
