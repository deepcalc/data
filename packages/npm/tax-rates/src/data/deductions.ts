// Auto-generated from data/us-federal-tax/standard-deductions.json
import type { StandardDeductionYear } from '../types';

export const deductionsData: Record<number, StandardDeductionYear> = {
  2025: {
    "single": 15750,
    "married_filing_jointly": 31500,
    "married_filing_separately": 15750,
    "head_of_household": 23625,
    "additional_65_or_blind_single": 2000,
    "additional_65_or_blind_married": 1650,
    "additional_senior_deduction": {
      "amount": 6000,
      "per_person": true,
      "max_married": 12000,
      "phase_out_single": 75000,
      "phase_out_joint": 150000,
      "effective_years": [
        2025,
        2026,
        2027,
        2028
      ],
      "note": "New under One Big Beautiful Bill Act, in addition to existing senior deduction"
    }
  },
  2026: {
    "single": 16100,
    "married_filing_jointly": 32200,
    "married_filing_separately": 16100,
    "head_of_household": 24150,
    "additional_65_or_blind_single": 2000,
    "additional_65_or_blind_married": 1650,
    "additional_senior_deduction": {
      "amount": 6000,
      "per_person": true,
      "max_married": 12000,
      "phase_out_single": 75000,
      "phase_out_joint": 150000,
      "effective_years": [
        2025,
        2026,
        2027,
        2028
      ],
      "note": "New under One Big Beautiful Bill Act, in addition to existing senior deduction"
    }
  }
} as Record<number, StandardDeductionYear>;
