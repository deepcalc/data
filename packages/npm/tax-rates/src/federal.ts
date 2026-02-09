import type { FilingStatus, TaxBracket, FICAYear, StandardDeductionYear } from './types';
import { federalBrackets, availableBracketYears, ficaData, deductionsData } from './data';

export function getAvailableBracketYears(): number[] {
  return availableBracketYears;
}

export function getFederalBrackets(year: number, filingStatus?: FilingStatus): TaxBracket[] | Record<FilingStatus, TaxBracket[]> {
  const data = federalBrackets[year];
  if (!data) {
    throw new Error(`Tax brackets not available for year ${year}. Available years: ${availableBracketYears.join(', ')}`);
  }
  if (filingStatus) {
    return data.brackets[filingStatus];
  }
  return data.brackets;
}

export function getStandardDeduction(year: number, filingStatus?: FilingStatus): number | StandardDeductionYear {
  const yearData = deductionsData[year];
  if (!yearData) {
    throw new Error(`Standard deduction not available for year ${year}`);
  }
  if (filingStatus) {
    return yearData[filingStatus];
  }
  return yearData;
}

export function getFICA(year: number): FICAYear {
  const yearData = ficaData[year];
  if (!yearData) {
    throw new Error(`FICA data not available for year ${year}`);
  }
  return yearData;
}

export function calculateFederalTax(year: number, filingStatus: FilingStatus, taxableIncome: number): number {
  const brackets = getFederalBrackets(year, filingStatus) as TaxBracket[];
  let tax = 0;
  let remaining = taxableIncome;

  for (const bracket of brackets) {
    if (remaining <= 0) break;
    const bracketSize = bracket.max !== null ? bracket.max - bracket.min + 1 : remaining;
    const taxableInBracket = Math.min(remaining, bracketSize);
    tax += taxableInBracket * bracket.rate;
    remaining -= taxableInBracket;
  }

  return Math.round(tax * 100) / 100;
}
