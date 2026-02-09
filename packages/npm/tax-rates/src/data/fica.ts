// Auto-generated from data/us-federal-tax/fica.json
import type { FICAYear } from '../types';

export const ficaData: Record<number, FICAYear> = {
  2025: {
    "social_security": {
      "employee_rate": 0.062,
      "employer_rate": 0.062,
      "self_employed_rate": 0.124,
      "wage_base": 176100
    },
    "medicare": {
      "employee_rate": 0.0145,
      "employer_rate": 0.0145,
      "self_employed_rate": 0.029,
      "additional_medicare_tax": {
        "rate": 0.009,
        "thresholds": {
          "single": 200000,
          "married_filing_jointly": 250000,
          "married_filing_separately": 125000,
          "head_of_household": 200000,
          "qualifying_surviving_spouse": 200000
        },
        "note": "Not indexed for inflation. No employer match on additional tax."
      }
    }
  },
  2026: {
    "social_security": {
      "employee_rate": 0.062,
      "employer_rate": 0.062,
      "self_employed_rate": 0.124,
      "wage_base": 184500
    },
    "medicare": {
      "employee_rate": 0.0145,
      "employer_rate": 0.0145,
      "self_employed_rate": 0.029,
      "additional_medicare_tax": {
        "rate": 0.009,
        "thresholds": {
          "single": 200000,
          "married_filing_jointly": 250000,
          "married_filing_separately": 125000,
          "head_of_household": 200000,
          "qualifying_surviving_spouse": 200000
        },
        "note": "Not indexed for inflation. No employer match on additional tax."
      }
    }
  }
} as Record<number, FICAYear>;
