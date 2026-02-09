/**
 * Generates CSV seed files from JSON source data.
 * Run: npx ts-node scripts/generate-seeds.ts
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_ROOT = path.resolve(__dirname, '../../../../data');
const SEEDS_DIR = path.resolve(__dirname, '../seeds');

function writeCsv(filename: string, headers: string[], rows: string[][]) {
  const content = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const filePath = path.join(SEEDS_DIR, filename);
  fs.writeFileSync(filePath, content);
  console.log(`  Generated ${filename}`);
}

function escapeValue(val: unknown): string {
  if (val === null || val === undefined) return '';
  const str = String(val);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function generateFederalBrackets() {
  const dir = path.join(DATA_ROOT, 'us-federal-tax');
  const files = fs.readdirSync(dir).filter(f => f.startsWith('brackets-') && f.endsWith('.json'));

  for (const file of files) {
    const year = file.replace('brackets-', '').replace('.json', '');
    const data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf-8'));

    const headers = ['tax_year', 'filing_status', 'bracket_order', 'rate', 'min_income', 'max_income'];
    const rows: string[][] = [];

    for (const [status, brackets] of Object.entries(data.brackets)) {
      (brackets as any[]).forEach((b, idx) => {
        rows.push([
          year,
          status,
          String(idx + 1),
          String(b.rate),
          String(b.min),
          b.max === null ? '' : String(b.max),
        ]);
      });
    }

    writeCsv(`us_federal_brackets_${year}.csv`, headers, rows);
  }
}

function generateFICA() {
  const data = JSON.parse(fs.readFileSync(path.join(DATA_ROOT, 'us-federal-tax/fica.json'), 'utf-8'));

  const headers = [
    'tax_year',
    'ss_employee_rate', 'ss_employer_rate', 'ss_self_employed_rate', 'ss_wage_base',
    'medicare_employee_rate', 'medicare_employer_rate', 'medicare_self_employed_rate',
    'additional_medicare_rate', 'additional_medicare_threshold_single',
    'additional_medicare_threshold_joint', 'additional_medicare_threshold_separate',
  ];
  const rows: string[][] = [];

  for (const [year, fica] of Object.entries(data.fica) as [string, any][]) {
    rows.push([
      year,
      String(fica.social_security.employee_rate),
      String(fica.social_security.employer_rate),
      String(fica.social_security.self_employed_rate),
      String(fica.social_security.wage_base),
      String(fica.medicare.employee_rate),
      String(fica.medicare.employer_rate),
      String(fica.medicare.self_employed_rate),
      String(fica.medicare.additional_medicare_tax.rate),
      String(fica.medicare.additional_medicare_tax.thresholds.single),
      String(fica.medicare.additional_medicare_tax.thresholds.married_filing_jointly),
      String(fica.medicare.additional_medicare_tax.thresholds.married_filing_separately),
    ]);
  }

  writeCsv('us_fica.csv', headers, rows);
}

function generateDeductions() {
  const data = JSON.parse(fs.readFileSync(path.join(DATA_ROOT, 'us-federal-tax/standard-deductions.json'), 'utf-8'));

  const headers = [
    'tax_year', 'single', 'married_filing_jointly', 'married_filing_separately',
    'head_of_household', 'additional_65_or_blind_single', 'additional_65_or_blind_married',
  ];
  const rows: string[][] = [];

  for (const [year, ded] of Object.entries(data.deductions) as [string, any][]) {
    rows.push([
      year,
      String(ded.single),
      String(ded.married_filing_jointly),
      String(ded.married_filing_separately),
      String(ded.head_of_household),
      String(ded.additional_65_or_blind_single),
      String(ded.additional_65_or_blind_married),
    ]);
  }

  writeCsv('us_standard_deductions.csv', headers, rows);
}

function generateVAT() {
  const data = JSON.parse(fs.readFileSync(path.join(DATA_ROOT, 'eu-vat/rates.json'), 'utf-8'));

  const headers = ['country_code', 'country_name', 'standard', 'reduced_rates', 'super_reduced', 'parking'];
  const rows: string[][] = [];

  for (const rate of data.rates) {
    rows.push([
      rate.code,
      escapeValue(rate.country),
      String(rate.standard),
      escapeValue(rate.reduced.join(';')),
      rate.super_reduced === null ? '' : String(rate.super_reduced),
      rate.parking === null ? '' : String(rate.parking),
    ]);
  }

  writeCsv('eu_vat_rates.csv', headers, rows);
}

function generateSalesTax() {
  const dir = path.join(DATA_ROOT, 'us-sales-tax');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.json') && !f.startsWith('_'));

  const headers = [
    'state_code', 'state_name', 'last_updated',
    'state_rate', 'avg_local_rate', 'avg_combined_rate', 'max_combined_rate',
    'exempt_groceries', 'exempt_clothing', 'exempt_prescription_drugs', 'exempt_non_prescription_drugs',
    'notes',
  ];
  const rows: string[][] = [];

  for (const file of files.sort()) {
    const data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf-8'));
    rows.push([
      data.code,
      escapeValue(data.state),
      data.last_updated,
      String(data.state_rate),
      String(data.avg_local_rate),
      String(data.avg_combined_rate),
      String(data.max_combined_rate),
      String(data.exemptions.groceries),
      String(data.exemptions.clothing),
      String(data.exemptions.prescription_drugs),
      String(data.exemptions.non_prescription_drugs),
      escapeValue(data.notes),
    ]);
  }

  writeCsv('us_sales_tax.csv', headers, rows);
}

// Main
console.log('Generating dbt seed CSV files...');

if (!fs.existsSync(SEEDS_DIR)) {
  fs.mkdirSync(SEEDS_DIR, { recursive: true });
}

generateFederalBrackets();
generateFICA();
generateDeductions();
generateVAT();
generateSalesTax();

console.log('Done!');
