import type { SalesTaxState } from './types';
import { salesTaxStates, availableStates } from './data';

export function getAvailableStates(): string[] {
  return availableStates;
}

export function getSalesTaxRate(stateCode: string): SalesTaxState {
  const state = salesTaxStates[stateCode.toUpperCase()];
  if (!state) {
    throw new Error(`Sales tax data not available for state ${stateCode}. Available states: ${availableStates.join(', ')}`);
  }
  return state;
}

export function getAllSalesTaxRates(): Record<string, SalesTaxState> {
  return salesTaxStates;
}
