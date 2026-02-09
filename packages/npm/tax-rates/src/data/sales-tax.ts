// Auto-generated from data/us-sales-tax/*.json
import type { SalesTaxState } from '../types';

export const salesTaxStates: Record<string, SalesTaxState> = {
  "CA": {
    "state": "California",
    "code": "CA",
    "last_updated": "2026-01-01",
    "state_rate": 7.25,
    "avg_local_rate": 1.74,
    "avg_combined_rate": 8.99,
    "max_combined_rate": 10.75,
    "exemptions": {
      "groceries": true,
      "clothing": false,
      "prescription_drugs": true,
      "non_prescription_drugs": false
    },
    "notes": "State rate is 7.25% (includes mandatory 1.25% local add-on). Some cities/counties add up to 3.5% more."
  },
  "FL": {
    "state": "Florida",
    "code": "FL",
    "last_updated": "2026-01-01",
    "state_rate": 6,
    "avg_local_rate": 0.98,
    "avg_combined_rate": 6.98,
    "max_combined_rate": 7.5,
    "exemptions": {
      "groceries": true,
      "clothing": false,
      "prescription_drugs": true,
      "non_prescription_drugs": false
    },
    "notes": "Groceries exempt (unprepared food only). Prepared food sold for immediate consumption is taxable. Sales tax holidays throughout the year may exempt clothing temporarily."
  },
  "GA": {
    "state": "Georgia",
    "code": "GA",
    "last_updated": "2026-01-01",
    "state_rate": 4,
    "avg_local_rate": 3.49,
    "avg_combined_rate": 7.49,
    "max_combined_rate": 9,
    "exemptions": {
      "groceries": "partial",
      "clothing": false,
      "prescription_drugs": true,
      "non_prescription_drugs": false
    },
    "notes": "Groceries exempt from state tax but subject to local taxes. Floating Local Option Sales Tax (FLOST) may add up to 1% in some counties for property tax relief."
  },
  "IL": {
    "state": "Illinois",
    "code": "IL",
    "last_updated": "2026-01-01",
    "state_rate": 6.25,
    "avg_local_rate": 2.71,
    "avg_combined_rate": 8.96,
    "max_combined_rate": 11,
    "exemptions": {
      "groceries": "partial",
      "clothing": false,
      "prescription_drugs": "partial",
      "non_prescription_drugs": "partial"
    },
    "notes": "State eliminated 1% grocery tax Jan 2026, but local jurisdictions may impose their own 1% local grocery tax. Prescription drugs taxed at reduced 1% state rate."
  },
  "MI": {
    "state": "Michigan",
    "code": "MI",
    "last_updated": "2026-01-01",
    "state_rate": 6,
    "avg_local_rate": 0,
    "avg_combined_rate": 6,
    "max_combined_rate": 6,
    "exemptions": {
      "groceries": true,
      "clothing": false,
      "prescription_drugs": true,
      "non_prescription_drugs": false
    },
    "notes": "No local sales taxes in Michigan - uniform 6% statewide. Groceries exempt. Sales tax on interstate motor carriers eliminated Jan 2026."
  },
  "NC": {
    "state": "North Carolina",
    "code": "NC",
    "last_updated": "2026-01-01",
    "state_rate": 4.75,
    "avg_local_rate": 2.27,
    "avg_combined_rate": 7.02,
    "max_combined_rate": 7.5,
    "exemptions": {
      "groceries": "partial",
      "clothing": false,
      "prescription_drugs": true,
      "non_prescription_drugs": false
    },
    "notes": "Groceries exempt from state sales tax but subject to uniform 2% local tax. Corporate income tax rate reduced in 2026."
  },
  "NY": {
    "state": "New York",
    "code": "NY",
    "last_updated": "2026-01-01",
    "state_rate": 4,
    "avg_local_rate": 4.54,
    "avg_combined_rate": 8.54,
    "max_combined_rate": 8.875,
    "exemptions": {
      "groceries": true,
      "clothing": "partial",
      "prescription_drugs": true,
      "non_prescription_drugs": true
    },
    "notes": "Clothing and footwear under $110 per item exempt from state tax (some localities still tax). Both prescription and non-prescription drugs exempt."
  },
  "OH": {
    "state": "Ohio",
    "code": "OH",
    "last_updated": "2026-01-01",
    "state_rate": 5.75,
    "avg_local_rate": 1.26,
    "avg_combined_rate": 7.01,
    "max_combined_rate": 8,
    "exemptions": {
      "groceries": true,
      "clothing": false,
      "prescription_drugs": true,
      "non_prescription_drugs": false
    },
    "notes": "Groceries exempt. Several sales tax exemptions repealed in 2026 (loaner cars, refrigerated vending machine food, advertising materials)."
  },
  "PA": {
    "state": "Pennsylvania",
    "code": "PA",
    "last_updated": "2026-01-01",
    "state_rate": 6,
    "avg_local_rate": 0.34,
    "avg_combined_rate": 6.34,
    "max_combined_rate": 8,
    "exemptions": {
      "groceries": true,
      "clothing": true,
      "prescription_drugs": true,
      "non_prescription_drugs": true
    },
    "notes": "Most clothing exempt (except formalwear, sportswear, some accessories). Philadelphia adds 2%, Allegheny County (Pittsburgh) adds 1%."
  },
  "TX": {
    "state": "Texas",
    "code": "TX",
    "last_updated": "2026-01-01",
    "state_rate": 6.25,
    "avg_local_rate": 2.01,
    "avg_combined_rate": 8.26,
    "max_combined_rate": 8.25,
    "exemptions": {
      "groceries": true,
      "clothing": false,
      "prescription_drugs": true,
      "non_prescription_drugs": true
    },
    "notes": "All medicine (prescription and OTC) exempt. Back-to-school sales tax holiday in August exempts clothing and footwear under $100."
  }
};

export const availableStates = ["CA","FL","GA","IL","MI","NC","NY","OH","PA","TX"];
