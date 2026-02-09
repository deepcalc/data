import type { VATRate } from './types';
import { vatRates } from './data';

export function getVATRate(countryCode: string): VATRate {
  const rate = vatRates.find(r => r.code === countryCode.toUpperCase());
  if (!rate) {
    throw new Error(`VAT data not available for country ${countryCode}`);
  }
  return rate;
}

export function getVATRateByName(countryName: string): VATRate {
  const rate = vatRates.find(r => r.country.toLowerCase() === countryName.toLowerCase());
  if (!rate) {
    throw new Error(`VAT data not available for country ${countryName}`);
  }
  return rate;
}

export function getAllVATRates(): VATRate[] {
  return vatRates;
}
