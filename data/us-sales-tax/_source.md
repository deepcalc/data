# US sales tax data sources

## primary sources

- Tax Foundation 2026 sales tax rates: https://taxfoundation.org/data/all/state/sales-tax-rates/
- Tax Foundation 2026 state tax changes: https://taxfoundation.org/research/all/state/2026-state-tax-changes/
- Sales Tax Handbook (per state): https://www.salestaxhandbook.com/
- TaxJar grocery tax guide: https://www.taxjar.com/sales-tax/grocery-items

## state-specific sources

- CA: https://taxes.ca.gov/sales-and-use-tax/whats-taxable/
- TX: https://comptroller.texas.gov/taxes/sales/
- FL: https://floridarevenue.com/taxes/taxesfees/Pages/sales_tax.aspx
- NY: https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/quick_reference_guide_for_taxable_and_exempt_property_and_services.htm
- PA: https://www.pa.gov/agencies/revenue/resources/tax-rates
- IL: https://tax.illinois.gov/taxes/sales.html
- OH: https://tax.ohio.gov/sales-and-use-tax
- GA: https://dor.georgia.gov/sales-tax
- NC: https://www.ncdor.gov/taxes-forms/sales-and-use-tax
- MI: https://www.michigan.gov/taxes/sales

## data format at source

- Tax Foundation: HTML tables (most consistent format)
- state DOR sites: HTML with PDF guides, varies by state
- Sales Tax Handbook: structured HTML, consistent format

## update frequency

- state rates: change infrequently (years between changes)
- local rates: can change quarterly in some states
- exemptions: typically change with legislative sessions
- Tax Foundation publishes comprehensive update annually in January

## automation feasibility

- Tax Foundation table is most scrapeable for rates
- state-specific exemptions require manual verification
- Sales Tax Handbook provides structured per-state data
- local rate averages require Tax Foundation population-weighted data

## last verified

- 2026-02-03
