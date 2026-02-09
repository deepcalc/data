export type FilingStatus =
  | 'single'
  | 'married_filing_jointly'
  | 'married_filing_separately'
  | 'head_of_household';

export interface TaxBracket {
  rate: number;
  min: number;
  max: number | null;
}

export interface BracketsData {
  tax_year: number;
  source: string;
  brackets: Record<FilingStatus, TaxBracket[]>;
}

export interface FICAYear {
  social_security: {
    employee_rate: number;
    employer_rate: number;
    self_employed_rate: number;
    wage_base: number;
  };
  medicare: {
    employee_rate: number;
    employer_rate: number;
    self_employed_rate: number;
    additional_medicare_tax: {
      rate: number;
      thresholds: Record<string, number>;
      note: string;
    };
  };
}

export interface StandardDeductionYear {
  single: number;
  married_filing_jointly: number;
  married_filing_separately: number;
  head_of_household: number;
  additional_65_or_blind_single: number;
  additional_65_or_blind_married: number;
  additional_senior_deduction?: {
    amount: number;
    per_person: boolean;
    max_married: number;
    phase_out_single: number;
    phase_out_joint: number;
    effective_years: number[];
    note: string;
  };
}

export interface VATRate {
  country: string;
  code: string;
  standard: number;
  reduced: number[];
  super_reduced: number | null;
  parking: number | null;
}

export interface SalesTaxState {
  state: string;
  code: string;
  last_updated: string;
  state_rate: number;
  avg_local_rate: number;
  avg_combined_rate: number;
  max_combined_rate: number;
  exemptions: {
    groceries: boolean | string;
    clothing: boolean | string;
    prescription_drugs: boolean | string;
    non_prescription_drugs: boolean | string;
  };
  notes: string;
}
