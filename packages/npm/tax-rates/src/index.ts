export {
  getFederalBrackets,
  getStandardDeduction,
  getFICA,
  calculateFederalTax,
  getAvailableBracketYears,
} from './federal';

export {
  getSalesTaxRate,
  getAllSalesTaxRates,
  getAvailableStates,
} from './sales-tax';

export {
  getVATRate,
  getAllVATRates,
  getVATRateByName,
} from './vat';

export type {
  FilingStatus,
  TaxBracket,
  BracketsData,
  FICAYear,
  StandardDeductionYear,
  VATRate,
  SalesTaxState,
} from './types';
