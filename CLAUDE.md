# CLAUDE.md

internal docs for maintainers.

## public site

[data.deepcalc.com](https://data.deepcalc.com) - hosted on tinydot.

local site files: `~/Library/CloudStorage/tinydot/deepcalc-data/`

## publishing workflow

1. update JSON data in `data/`
2. update corresponding site pages in tinydot folder
3. tinydot syncs automatically (no deploy needed)

## what's generated vs hand-written

most site pages are hand-written markdown that references the JSON data. when data changes, pages need manual updates.

pages that could be auto-generated:
- `tax/us/federal/{year}/brackets.csv` - from `data/us-federal-tax/brackets-{year}.json`
- `tax/us/sales-tax/rates.csv` - from `data/us-sales-tax/*.json`
- `tax/eu/vat/rates.csv` - from `data/eu-vat/rates.json`

pages that need manual writing:
- index pages at each level
- individual state/country pages
- federal bracket pages per filing status
- deductions.md, fica.md

## when to update

- annually: when IRS publishes new year brackets (Oct/Nov)
- as needed: when state sales tax or EU VAT rates change

## site structure

```
tinydot/deepcalc-data/
  index.md
  tax/
    index.md
    us/
      federal/
        index.md, deductions.md, fica.md
        2025/, 2026/
      sales-tax/
        index.md, rates.csv, exemptions.csv
        california.md, texas.md, ...
    eu/
      vat/
        index.md, rates.csv
        germany.md, france.md, ...
```
