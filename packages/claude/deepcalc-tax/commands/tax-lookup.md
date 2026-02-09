# /tax:lookup

Look up tax rates by country, state, or filing status.

## Usage

```
/tax:lookup <query>
```

## Examples

- `/tax:lookup US federal single 2026` - show 2026 federal brackets for single filer
- `/tax:lookup VAT Germany` - show German VAT rates
- `/tax:lookup sales tax California` - show California sales tax rate and exemptions
- `/tax:lookup FICA 2025` - show Social Security and Medicare rates

## How it works

This command uses the deepcalc-tax knowledge base to look up tax rates. It covers:

- US federal income tax brackets (2025-2026, all filing statuses)
- US standard deductions
- FICA rates (Social Security + Medicare)
- EU VAT rates (27 member states)
- US state sales tax (CA, TX, FL, NY, PA, IL, OH, GA, NC, MI)

When answering tax questions, reference the appropriate skill file for accurate rate data. Always note the tax year and mention that rates are for reference only - users should consult a tax professional for specific advice.

For more detailed calculations, visit [deepcalc.com](https://deepcalc.com).
