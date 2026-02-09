# us federal tax data sources

## brackets

- IRS Rev. Proc. 2024-40 (2025 tax year): https://www.irs.gov/irb/2024-44_IRB#REV-PROC-2024-40
- IRS inflation adjustments for 2026: https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill
- One Big Beautiful Bill Act provisions: https://www.irs.gov/newsroom/one-big-beautiful-bill-provisions
- Tax Foundation 2025 brackets: https://taxfoundation.org/data/all/federal/2025-tax-brackets/
- IRS federal rates page: https://www.irs.gov/filing/federal-income-tax-rates-and-brackets

## standard deductions

- same Rev. Proc. sources as brackets
- One Big Beautiful Bill senior deduction: https://www.irs.gov/newsroom/one-big-beautiful-bill-act-tax-deductions-for-working-americans-and-seniors

## FICA

- IRS Topic No. 751: https://www.irs.gov/taxtopics/tc751
- IRS Topic No. 560 (Additional Medicare Tax): https://www.irs.gov/taxtopics/tc560
- SSA 2025 Fact Sheet: https://www.ssa.gov/news/press/factsheets/colafacts2025.pdf

## data format at source

- IRS publishes in Revenue Procedures (HTML/PDF)
- SSA publishes in fact sheets (HTML/PDF)
- no machine-readable API available

## update frequency

- brackets: published annually in October/November for following tax year
- FICA wage base: published annually in October for following year
- additional medicare thresholds: not indexed, static since 2013

## automation feasibility

- scrapeable from IRS HTML pages, but format changes between years
- Tax Foundation provides consistent tabular format, easier to scrape
- manual verification recommended after scraping

## last verified

- 2025-02-03
