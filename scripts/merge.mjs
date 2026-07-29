#!/usr/bin/env node
// Folds contributed locales/<code>.json back into the game's NinjaRawUiLocalization.json.
//
// Run from the GAME repo, pointing at a checkout of this repository:
//   node <this>/scripts/merge.mjs --contrib <path-to-this-repo> \
//        --target Assets/NinjaPvP/Addressables/Config/NinjaRawUiLocalization.json [--apply]
//
// Default is a dry run that prints what would change. Nothing is written without --apply.
//
// Only the `t` value of an existing key is ever taken. Keys, English sources, and preserve=true
// entries are owned by the generator in the game repo — a contributor cannot add a string, rename a
// key, or reword the English through this path, so a bad PR can at worst produce a bad translation,
// never a structural change to the table.

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FIELD = {
  'es': 'es', 'pt-BR': 'ptBr', 'fr': 'fr', 'de': 'de', 'ja': 'ja',
  'it': 'it', 'ko': 'ko', 'ru': 'ru', 'uk': 'uk', 'tr': 'tr',
};

const PLACEHOLDER = /\{[A-Za-z0-9_]+\}/g;

const arg = (flag, fallback = null) => {
  const i = process.argv.indexOf(flag);
  return i >= 0 ? process.argv[i + 1] : fallback;
};

const contribDir = arg('--contrib');
const targetPath = arg('--target', 'Assets/NinjaPvP/Addressables/Config/NinjaRawUiLocalization.json');
const apply = process.argv.includes('--apply');

if (!contribDir) {
  console.error('usage: merge.mjs --contrib <repo> [--target <json>] [--apply]');
  process.exit(2);
}

const table = JSON.parse(readFileSync(targetPath, 'utf8'));
const byKey = new Map(table.entries.map(entry => [entry.key, entry]));

let changed = 0;
let skipped = 0;
const problems = [];

for (const [code, field] of Object.entries(FIELD)) {
  let contributed;
  try {
    contributed = JSON.parse(readFileSync(join(contribDir, 'locales', `${code}.json`), 'utf8'));
  } catch {
    continue; // language not present in the contribution checkout
  }

  for (const [key, value] of Object.entries(contributed)) {
    const entry = byKey.get(key);
    // Unknown key, or one the generator marks untranslatable: ignore rather than fail. The game
    // repo's table is authoritative about which strings exist.
    if (!entry || entry.preserve) { skipped++; continue; }

    // Compare and assign the RAW value. Trailing space is frequently load-bearing here — "Convidar
    // para " is concatenated with a player name — so trimming silently breaks the UI for whoever
    // reads that language. trim() is only ever used to decide whether a value is blank.
    const next = value?.t ?? '';
    if (next.trim() === '' || next === entry[field]) continue;

    // A translation that drops or renames a placeholder renders the token literally on screen, so
    // reject it here rather than shipping it.
    const want = (entry.source || '').match(PLACEHOLDER) ?? [];
    const got = next.match(PLACEHOLDER) ?? [];
    if ([...want].sort().join(',') !== [...got].sort().join(',')) {
      problems.push(`${code} ${key}: placeholders ${JSON.stringify(want)} -> ${JSON.stringify(got)}`);
      continue;
    }

    entry[field] = next;
    changed++;
  }
}

for (const problem of problems) console.error(`REJECTED ${problem}`);
console.log(`${changed} translation(s) ${apply ? 'applied' : 'would change'}, ${skipped} ignored, ${problems.length} rejected`);

if (apply && changed > 0) {
  writeFileSync(targetPath, `${JSON.stringify(table, null, 2)}\n`);
  console.log(`wrote ${targetPath} — review the diff, then run the game repo's localization validate`);
}

process.exitCode = problems.length > 0 ? 1 : 0;
