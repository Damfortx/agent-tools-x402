# Track competitor pricing across client accounts

[See a fictional weekly brief](SAMPLE.md) · [Request a feasibility check](https://github.com/Damfortx/agent-tools-x402/issues/new?template=agency.yml)

**Proposed pilot · 250 USDC for 30 days.** Up to ten public, static pricing sections. One daily snapshot per section, four weekly Markdown briefs and a final handoff with the comparison files. Each brief separates changes to verify from collection failures and unchanged amounts. Confirm discounts and billing periods before advising clients.

Only permitted pages with stable selectors and explicit currency amounts qualify. No logins, JavaScript-only prices or real-time guarantees. Scope and delivery must be agreed before activation. No automatic renewal. Requests are public. Share counts only.

## Run the comparison yourself

With Node 20+ run `node examples/portfolio.mjs --demo`. For real data use `node examples/portfolio.mjs pairs.json > brief.md`. Each pair needs the same URL and selector across captures. Use a unique alias per selector. Keep snapshots private.

```json
[{"id":"Pro","before":{"url":"https://example.org/pricing","text":"Pro $49","truncated":false},"after":{"url":"https://example.org/pricing","text":"Pro $59","truncated":false}}]
```

The report runs locally without payments. [Collect snapshots with the API](skills/pricing/SKILL.md) or [try the web comparison](https://locomotive-production-fccf7f06.up.railway.app/watch?src=github). At 0.02 USDC per call, 300 successful calls cost 6 USDC before fees and labor.
