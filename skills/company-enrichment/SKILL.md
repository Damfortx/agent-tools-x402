---
name: company-enrichment
description: Enrich a company record from a public website using business_profile and review linked organizations by hostname offline before CRM import.
---

# Company enrichment from a public website

Use this when you have a company website and want to review organization metadata. If you only have legal names, use [Lead Hunter](https://github.com/Damfortx/agent-tools-x402/blob/main/skills/lead-hunter/SKILL.md) to find GLEIF candidates instead.

## Try the review locally

From the directory containing this SKILL.md with Node 20+, run this synthetic example without network access or payment.

```sh
echo '{"url":"https://example.org/about","companies":[{"website":"https://example.org/"},{"website":"https://partner.example/"},{"website":""}]}' | node scripts/company-match.mjs
```

The example puts index 0 in `sameHost` and indexes 1 and 2 in `review`. Indexes start at zero. The command writes positions and reasons without copying contact details. An empty array produces `empty: true`.

## Review an authorized result

1. Choose a permitted public HTTPS page. For a domain alone, confirm the canonical website first. Exclude credentials and private URLs.
2. Check the [business_profile schema](https://locomotive-production-fccf7f06.up.railway.app/docs/business_profile). With an approved budget and verified x402 quote, call `business_profile` via MCP or POST `{"url":"https://example.org/"}` to `https://locomotive-production-fccf7f06.up.railway.app/v1/tools/business_profile`. Replace the example URL. Budget 0.012 USDC per page plus fees, including pages with no organization data. Use one route per purchase.
3. Save the JSON result privately. Run `node scripts/company-match.mjs < result.json`. Keep the source URL and retrieval date alongside the result for review.
4. Check names, legal identifiers and source evidence before merging records. The page can mention third parties. A shared hosting domain may contain unrelated companies. Even an exact hostname match cannot verify ownership or legal identity. Separate hosts such as www and regional subdomains need review. Missing JSON-LD does not establish that a business is absent.

## Interpret optional publisher claims

For each organization in `companies`, read `publisherJsonLd` only when present. For `company_research`, the corresponding list is `website.companies`. Keep the claims attached to their original organization and page. A page may describe several companies.

Synthetic example of a single organization's optional fields

```json
{"publisherJsonLd":{"industry":"Software","naics":"541511","numberOfEmployees":{"minValue":10,"maxValue":25}}}
```

Store `naics` and `isicV4` as strings to preserve leading zeros. Check codes against an authoritative source before categorizing a business. For headcount, preserve an explicit `value` of zero. Keep `minValue` and `maxValue` as bounds and leave missing bounds unknown. Do not estimate employee counts from a midpoint. Missing, unsupported or inconsistent claims may be omitted.
