# Import a pricing table without losing blank cells

Already have a saved `html_tables` JSON response? Run this from the repository root with Node 20+. No network call or second payment is needed.

```sh
node examples/table-review.mjs < result.json
node examples/table-review.mjs --csv 1 < result.json > first-table.csv
```

Choose the one-based table number from the review. Use a fresh output filename. For recurring imports, check the exit status before processing the file. Export rejects uneven rows and potential formula prefixes, including negative numbers. Inspect those cases manually. CSV output includes actual cell values, so keep it private. Import SKU columns as text to preserve leading zeros.

A blank commitment column means the billing terms still need review. Keep the column when exporting to a spreadsheet. This small example uses a [dated observation](pricing-baseline.csv) reformatted as HTML. It runs offline with Python 3 and does not require a wallet.

The input supplied to `html_tables` was

```html
<table><tr><th>Plan</th><th>USD per seat/month</th><th>Commitment</th></tr><tr><td>GitHub Team</td><td>4</td><td></td></tr></table>
```

Copy this Python snippet to export the locally verified result. The final comma in the second row preserves the unknown commitment.

```python
import csv
import sys

result = {"tables":[[["Plan","USD per seat/month","Commitment"],["GitHub Team","4",""]]]}
rows = result["tables"][0]
if not rows or any(len(row) != len(rows[0]) for row in rows):
    raise ValueError("Check missing or merged cells before exporting")
csv.writer(sys.stdout).writerows(rows)
```

```csv
Plan,USD per seat/month,Commitment
GitHub Team,4,
```

For other inputs, use one table per file. Nested tables are listed separately and merged cells are not expanded. Review untrusted values before opening them in a spreadsheet, where formulas may execute. Import columns as text.

[Inspect the html_tables request and response](https://locomotive-production-fccf7f06.up.railway.app/docs/html_tables?src=github). Supply up to 50,000 characters of permitted HTML. The API returns JSON. The CSV conversion above runs locally. At 0.005 USDC per paid call, 100 calls cost 0.50 USDC in service fees.
