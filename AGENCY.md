# Track competitor pricing across client accounts

[See a fictional weekly brief](SAMPLE.md) · [Request a feasibility check](https://github.com/Damfortx/agent-tools-x402/issues/new?template=agency.yml)

## A real baseline for your spreadsheet

On December 20, 2026, the [GitHub Team pricing page](https://github.com/pricing) displayed USD 4 per user per month and 3,000 included CI/CD minutes per month. For ten users, the listed seat rate works out to USD 40 per month before taxes or extras. The monthly unit alone does not establish the billing commitment.

[Open the CSV template](pricing-baseline.csv). Keep the first row as a reference and append a dated observation after each manual check. If the price stays at USD 4 but the allowance falls, flag the allowance for review. This is a single manual observation. No change has been established. The pilot reports are Markdown and do not automatically track usage allowances.

## Pilot scope

**Proposed pilot · 250 USDC for 30 days.** Up to ten public, static pricing sections. One daily snapshot per section, four weekly Markdown briefs and a final handoff with the comparison files. Each brief separates changes to verify from collection failures and unchanged amounts. Confirm discounts and billing periods before advising clients.

Only permitted pages with stable selectors and explicit currency amounts qualify. No logins, JavaScript-only prices or real-time guarantees. Scope and delivery must be agreed before activation. No automatic renewal. Requests are public. Share counts only.

## What if the displayed price stays the same?

A plan that changes from “$49 per month, billed monthly” to “$49 per month, billed annually” still displays $49. The comparison flags the change for review. Verify the checkout terms before reporting a new commitment to a client. The tool can miss terms outside the captured section or labels in other languages.

[Try the annual billing example](https://locomotive-production-fccf7f06.up.railway.app/watch?sample=billing&src=github)

## Run the comparison yourself

With Node 20+ run `node examples/portfolio.mjs --demo`. For real data use `node examples/portfolio.mjs pairs.json > brief.md`. Each pair needs the same URL and selector across captures. Save the requested CSS selector as `selector` in each snapshot. The report withholds comparisons when selectors differ. If both are omitted, verify the section manually. Use a unique alias per selector. Keep snapshots private.

```json
[{"id":"Pro","before":{"url":"https://example.org/pricing","text":"Pro $49","truncated":false},"after":{"url":"https://example.org/pricing","text":"Pro $59","truncated":false}}]
```

The report runs locally without payments. [Collect snapshots with the API](skills/pricing/SKILL.md) or [try the web comparison](https://locomotive-production-fccf7f06.up.railway.app/watch?src=github). At 0.02 USDC per call, 300 successful calls cost 6 USDC before fees and labor.

## Already collecting HTML?

If you already archive permitted public pricing sections, [extract_html](https://locomotive-production-fccf7f06.up.railway.app/docs/extract_html?src=github) can turn each section into text. It accepts supplied HTML up to 50,000 characters and never fetches the page. Keep a local record of the source URL, selector and capture time. Exclude private data.

Estimate calls offline from the repository root with two identical captures and one price change.

```sh
printf '%s\n' '["<p>Pro $49</p>","<p>Pro $49</p>","<p>Pro $59</p>"]' | node examples/extract-budget.mjs
```

Reusing the identical result leaves two calls at an estimated 0.002 USDC before fees. For ten sections daily over 30 days, 300 distinct snippets would cost 0.30 USDC for extraction alone. Collection, scheduling and human review are separate. Check the live quote before approving any payment.

Use the returned `text` for the pair above. Supply the original URL yourself. Set `truncated` to `false` only after verifying the full section was captured. Keep the last complete baseline if a capture fails.
