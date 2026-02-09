/**
 * Generates TypeScript data files from JSON source data.
 * Run: npx ts-node scripts/generate-data.ts
 */

import * as fs from 'fs';
import * as path from 'path';

const DATA_ROOT = path.resolve(__dirname, '../../../../data');
const OUTPUT_DIR = path.resolve(__dirname, '../src/data');

function readJson<T>(filePath: string): T {
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

function writeTs(filename: string, content: string) {
  const filePath = path.join(OUTPUT_DIR, filename);
  fs.writeFileSync(filePath, content);
  console.log(`  Generated ${filename}`);
}

function generateFederalBrackets() {
  const dir = path.join(DATA_ROOT, 'us-federal-tax');
  const files = fs.readdirSync(dir).filter(f => f.startsWith('brackets-') && f.endsWith('.json'));

  const brackets: Record<string, unknown> = {};
  for (const file of files) {
    const year = file.replace('brackets-', '').replace('.json', '');
    brackets[year] = readJson(path.join(dir, file));
  }

  const content = `// Auto-generated from data/us-federal-tax/brackets-*.json
import type { BracketsData } from '../types';

export const federalBrackets: Record<number, BracketsData> = ${JSON.stringify(brackets, null, 2)
  .replace(/"(\d+)":/g, '$1:')} as Record<number, BracketsData>;

export const availableBracketYears = [${Object.keys(brackets).sort().join(', ')}];
`;

  writeTs('federal-brackets.ts', content);
}

function generateFICA() {
  const data = readJson<{ fica: Record<string, unknown> }>(
    path.join(DATA_ROOT, 'us-federal-tax/fica.json')
  );

  const content = `// Auto-generated from data/us-federal-tax/fica.json
import type { FICAYear } from '../types';

export const ficaData: Record<number, FICAYear> = ${JSON.stringify(data.fica, null, 2)
  .replace(/"(\d+)":/g, '$1:')} as Record<number, FICAYear>;
`;

  writeTs('fica.ts', content);
}

function generateDeductions() {
  const data = readJson<{ deductions: Record<string, unknown> }>(
    path.join(DATA_ROOT, 'us-federal-tax/standard-deductions.json')
  );

  const content = `// Auto-generated from data/us-federal-tax/standard-deductions.json
import type { StandardDeductionYear } from '../types';

export const deductionsData: Record<number, StandardDeductionYear> = ${JSON.stringify(data.deductions, null, 2)
  .replace(/"(\d+)":/g, '$1:')} as Record<number, StandardDeductionYear>;
`;

  writeTs('deductions.ts', content);
}

function generateVAT() {
  const data = readJson<{ rates: unknown[] }>(
    path.join(DATA_ROOT, 'eu-vat/rates.json')
  );

  const content = `// Auto-generated from data/eu-vat/rates.json
import type { VATRate } from '../types';

export const vatRates: VATRate[] = ${JSON.stringify(data.rates, null, 2)};
`;

  writeTs('vat.ts', content);
}

function generateSalesTax() {
  const dir = path.join(DATA_ROOT, 'us-sales-tax');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.json') && !f.startsWith('_'));

  const states: Record<string, unknown> = {};
  for (const file of files) {
    const code = file.replace('.json', '');
    states[code] = readJson(path.join(dir, file));
  }

  const content = `// Auto-generated from data/us-sales-tax/*.json
import type { SalesTaxState } from '../types';

export const salesTaxStates: Record<string, SalesTaxState> = ${JSON.stringify(states, null, 2)};

export const availableStates = ${JSON.stringify(Object.keys(states).sort())};
`;

  writeTs('sales-tax.ts', content);
}

function generateIndex() {
  const content = `// Auto-generated - re-exports all data
export { federalBrackets, availableBracketYears } from './federal-brackets';
export { ficaData } from './fica';
export { deductionsData } from './deductions';
export { vatRates } from './vat';
export { salesTaxStates, availableStates } from './sales-tax';
`;

  writeTs('index.ts', content);
}

// Main
console.log('Generating TypeScript data files...');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

generateFederalBrackets();
generateFICA();
generateDeductions();
generateVAT();
generateSalesTax();
generateIndex();

console.log('Done!');
