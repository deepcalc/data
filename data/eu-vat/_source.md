# EU VAT rates data sources

## primary sources

- European Commission VAT rates: https://taxation-customs.ec.europa.eu/vat-rates_en
- Tax Foundation 2026 EU VAT rates: https://taxfoundation.org/data/all/eu/value-added-tax-vat-rates-europe/
- OECD consumption tax trends: https://www.oecd.org/tax/consumption-tax-trends-19990979.htm
- PwC tax summaries (per country): https://taxsummaries.pwc.com/

## notable 2025-2026 changes

- Romania: standard rate increased from 19% to 21% (Aug 2025), reduced rates consolidated to 11%
- Slovakia: standard rate increased from 20% to 23% (Jan 2025), new 19% reduced rate
- Finland: standard rate increased from 25.5% (Sep 2024)
- Estonia: standard rate increased from 22% to 24% (Jul 2025)
- Luxembourg: standard rate back to 17% (2024, temporary 16% was 2023 only)

## data format at source

- European Commission: HTML tables with PDF annexes
- Tax Foundation: HTML article with data tables
- individual country tax authorities: varies (HTML, PDF)

## update frequency

- EU countries may change rates at any time, typically January 1
- Tax Foundation publishes annual update in January
- European Commission updates on a rolling basis

## automation feasibility

- Tax Foundation table is most consistent and scrapeable
- European Commission data is authoritative but harder to parse
- recommend quarterly manual verification

## last verified

- 2026-02-03
