# dbt_tax_rates

US federal tax brackets, EU VAT rates, and US state sales tax data as dbt seed files.

Part of [deepcalc.com](https://deepcalc.com) - tax and financial calculators.

## install

Add to your `packages.yml`:

```yaml
packages:
  - git: "https://github.com/deepcalc/data"
    subdirectory: "packages/dbt/tax-rates"
    revision: v0.1.0
```

Then run:

```bash
dbt deps
dbt seed
```

## seeds

| Seed | Description |
|------|-------------|
| us_federal_brackets_2025 | Federal income tax brackets by filing status (2025) |
| us_federal_brackets_2026 | Federal income tax brackets by filing status (2026) |
| us_sales_tax | State sales tax rates and exemptions (10 states) |
| eu_vat_rates | VAT rates for all 27 EU member states |
| us_fica | Social Security and Medicare rates (2025-2026) |
| us_standard_deductions | Standard deduction amounts (2025-2026) |

## usage

```sql
-- get California sales tax
select * from {{ ref('us_sales_tax') }} where state_code = 'CA'

-- get 2026 brackets for single filers
select * from {{ ref('us_federal_brackets_2026') }} where filing_status = 'single'

-- get German VAT rate
select * from {{ ref('eu_vat_rates') }} where country_code = 'DE'
```

## data sources

All data sourced from official government publications:
- IRS (Rev. Proc. 2024-40, One Big Beautiful Bill Act)
- European Commission
- State departments of revenue

See [data.deepcalc.com](https://data.deepcalc.com) for the full reference site.

## license

MIT
