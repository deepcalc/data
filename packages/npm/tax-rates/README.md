# @deepcalc/tax-rates

US federal tax brackets, EU VAT rates, and US state sales tax data as a simple npm package.

Part of [deepcalc.com](https://deepcalc.com) - tax and financial calculators.

## install

```bash
npm install @deepcalc/tax-rates
```

## usage

```typescript
import {
  getFederalBrackets,
  calculateFederalTax,
  getStandardDeduction,
  getFICA,
  getSalesTaxRate,
  getVATRate,
} from '@deepcalc/tax-rates';

// federal tax brackets (supports multiple years)
const brackets = getFederalBrackets(2026, 'single');
const tax = calculateFederalTax(2026, 'single', 85000);
const deduction = getStandardDeduction(2026, 'single');
const fica = getFICA(2026);

// US state sales tax
const ca = getSalesTaxRate('CA');
console.log(ca.avg_combined_rate); // 8.82

// EU VAT rates
const de = getVATRate('DE');
console.log(de.standard); // 19
```

## available data

- US federal income tax brackets: 2025, 2026
- US standard deductions: 2025, 2026
- FICA (Social Security + Medicare): 2025, 2026
- EU VAT rates: all 27 member states
- US sales tax: CA, TX, FL, NY, PA, IL, OH, GA, NC, MI

## data sources

all data sourced from official government publications (IRS, European Commission, state departments of revenue). see `_source.md` files in each data directory for specific URLs and update cadence.

## license

MIT
