#!/usr/bin/env node

/**
 * Sample Setup Script
 *
 * Scans the public/samples directory for WAV files and auto-generates
 * the src/utils/constants.ts file with instrument definitions.
 *
 * File naming conventions:
 *
 * Option 1 - With categories: {category}-{variant}.wav
 *   Examples: kick-808.wav, snare-acoustic01.wav, bass-deep.wav
 *   Categories are dynamically discovered from filenames.
 *
 * Option 2 - Without categories: {name}.wav
 *   Examples: kick.wav, snare.wav, hihat.wav
 *   All samples go into a single 'sample' category.
 */

import { readdirSync, existsSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configuration
const SAMPLES_DIR = join(__dirname, '..', 'public', 'samples');
const CONSTANTS_FILE = join(__dirname, '..', 'src', 'utils', 'constants.ts');

// Color palette for auto-assigning colors to categories
const COLOR_PALETTE = [
  '#ef4444', // red
  '#34d399', // green
  '#fbbf24', // amber
  '#f59e0b', // orange
  '#60a5fa', // blue
  '#06b6d4', // cyan
  '#ec4899', // pink
  '#a78bfa', // purple
  '#84cc16', // lime
  '#22d3ee', // cyan/teal
  '#f97316', // orange/red
  '#8b5cf6', // violet
  '#10b981', // emerald
  '#f472b6', // pink/rose
  '#14b8a6', // teal
];

/**
 * Converts a category name to a display label
 * Examples:
 *   'kick' -> 'Kick'
 *   'hihat' -> 'Hihat'
 *   'bass' -> 'Bass'
 */
function toCategoryLabel(category) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

/**
 * Converts a variant name to a display name
 * Examples:
 *   '808' -> '808'
 *   'acoustic01' -> 'Acoustic 1'
 *   'dist02' -> 'Distorted 2'
 *   'lofi' -> 'Lo-Fi'
 */
function toDisplayName(variant) {
  // Special cases
  const specialCases = {
    '808': '808',
    'lofi': 'Lo-Fi',
    'hifi': 'Hi-Fi',
    'fm': 'FM',
  };

  if (specialCases[variant.toLowerCase()]) {
    return specialCases[variant.toLowerCase()];
  }

  // Handle numbered variants (acoustic01 -> Acoustic 1)
  const match = variant.match(/^([a-z]+?)(\d+)$/i);
  if (match) {
    const [, base, num] = match;
    const baseCapitalized = base.charAt(0).toUpperCase() + base.slice(1);
    return `${baseCapitalized} ${parseInt(num, 10)}`;
  }

  // Default: capitalize first letter
  return variant.charAt(0).toUpperCase() + variant.slice(1);
}

/**
 * Scans the samples directory and organizes samples by category
 */
function scanSamples() {
  if (!existsSync(SAMPLES_DIR)) {
    console.error(`Error: Samples directory not found at ${SAMPLES_DIR}`);
    process.exit(1);
  }

  const files = readdirSync(SAMPLES_DIR);
  const samples = {};
  let hasCategorizedSamples = false;
  let hasUncategorizedSamples = false;

  // First pass: detect if we have categorized samples
  for (const file of files) {
    if (!file.endsWith('.wav')) continue;
    if (file.match(/^([a-z]+)-([a-z0-9]+)\.wav$/i)) {
      hasCategorizedSamples = true;
      break;
    }
  }

  // Second pass: process files
  for (const file of files) {
    // Only process .wav files
    if (!file.endsWith('.wav')) {
      continue;
    }

    // Try to parse as {category}-{variant}.wav
    const categorizedMatch = file.match(/^([a-z]+)-([a-z0-9]+)\.wav$/i);

    if (categorizedMatch && hasCategorizedSamples) {
      // File follows category-variant pattern
      const [, category, variant] = categorizedMatch;
      const categoryLower = category.toLowerCase();

      if (!samples[categoryLower]) {
        samples[categoryLower] = [];
      }

      samples[categoryLower].push({
        name: variant.toLowerCase(),
        displayName: toDisplayName(variant),
        path: `/samples/${file}`,
      });
    } else {
      // File doesn't follow pattern, or no categorized samples exist
      hasUncategorizedSamples = true;
      const nameWithoutExt = file.replace(/\.wav$/i, '');
      const category = 'sample'; // Default category for uncategorized samples

      if (!samples[category]) {
        samples[category] = [];
      }

      samples[category].push({
        name: nameWithoutExt.toLowerCase(),
        displayName: toDisplayName(nameWithoutExt),
        path: `/samples/${file}`,
      });
    }
  }

  // Log detection results
  if (hasCategorizedSamples && hasUncategorizedSamples) {
    console.log('\nNote: Detected both categorized and uncategorized samples.');
    console.log('  Categorized: {category}-{variant}.wav format');
    console.log('  Uncategorized: Files without dashes are in "sample" category');
  } else if (!hasCategorizedSamples) {
    console.log('\nNote: No categorized samples detected. Using simple naming.');
    console.log('  All samples will be available in the "sample" category.');
  }

  return samples;
}

/**
 * Generates the TypeScript constants file
 */
function generateConstantsFile(samples) {
  const categories = Object.keys(samples);

  if (categories.length === 0) {
    console.error('Error: No valid samples found in the samples directory.');
    console.error('Please add WAV files following the naming convention: {category}-{variant}.wav');
    process.exit(1);
  }

  // Build the TypeScript type union for InstrumentCategory
  const categoryUnion = categories.map(c => `'${c}'`).join(' | ');

  // Build the INSTRUMENTS object
  const instrumentsEntries = categories.map((category, index) => {
    const variants = samples[category];

    // Sort variants: '808' first, then alphabetically
    variants.sort((a, b) => {
      if (a.name === '808') return -1;
      if (b.name === '808') return 1;
      return a.name.localeCompare(b.name);
    });

    // Auto-generate category configuration
    const label = toCategoryLabel(category);
    const color = COLOR_PALETTE[index % COLOR_PALETTE.length];
    const defaultVariant = variants[0].name; // First variant is default

    // Format variant entries
    const variantsCode = variants
      .map(v => `      { name: '${v.name}', displayName: '${v.displayName}', path: '${v.path}' }`)
      .join(',\n');

    return `  ${category}: {
    category: '${category}',
    label: '${label}',
    color: '${color}',
    defaultVariant: '${defaultVariant}',
    variants: [
${variantsCode},
    ],
  }`;
  }).join(',\n');

  // Generate the file content
  const fileContent = `import { InstrumentCategory, InstrumentDefinition } from '../types';

// Default sequencer settings
export const DEFAULT_BPM = 120;
export const DEFAULT_SUBDIVISIONS = 16;
export const DEFAULT_MEASURES = 2;
export const DEFAULT_VELOCITY = 0.7;

// BPM range
export const MIN_BPM = 40;
export const MAX_BPM = 240;

// Scheduler timing constants
export const LOOK_AHEAD_TIME = 0.1;  // 100ms look-ahead
export const SCHEDULE_INTERVAL = 25; // 25ms scheduling interval

// Instrument definitions with full sample library
// Auto-generated by scripts/setup-samples.js
export const INSTRUMENTS: Record<InstrumentCategory, InstrumentDefinition> = {
${instrumentsEntries},
};

// Default instrument categories for initial tracks (first 4 categories found)
export const DEFAULT_CATEGORIES: InstrumentCategory[] = [${categories.slice(0, 4).map(c => `'${c}'`).join(', ')}];
`;

  return fileContent;
}

/**
 * Main function
 */
function main() {
  console.log('🥁 Drum Loop Sample Setup');
  console.log('========================\n');

  console.log(`Scanning samples directory: ${SAMPLES_DIR}`);
  const samples = scanSamples();

  console.log('\nFound samples:');
  for (const [category, variants] of Object.entries(samples)) {
    console.log(`  ${category}: ${variants.length} variant(s)`);
  }

  console.log(`\nGenerating constants file: ${CONSTANTS_FILE}`);
  const fileContent = generateConstantsFile(samples);

  writeFileSync(CONSTANTS_FILE, fileContent, 'utf8');

  console.log('\n✅ Setup complete!');
  console.log('\nNext steps:');
  console.log('  1. Run "npm run dev" to start the development server');
  console.log('  2. Your custom samples are now available in the app');
  console.log('\nTo add more samples:');
  console.log('  1. Add WAV files to public/samples/ (format: {category}-{variant}.wav)');
  console.log('  2. Run "npm run setup-samples" again');
}

main();
