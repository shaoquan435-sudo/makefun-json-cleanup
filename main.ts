// Writes the entry text: a Node.js 22 program (standard library only) that
// reads a JSON array from stdin, keeps the first record per id, sorts by
// ascending numeric id, and writes the result to stdout, fields preserved.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PROGRAM = `// JSON cleanup: first record per id wins, sorted by numeric id.
// One pass into a Map (O(n)), then one numeric sort (O(n log n)).
// Records are kept whole, so every field survives untouched.
const fs = require('node:fs');

const input = fs.readFileSync(0, 'utf8').trim();
const records = input ? JSON.parse(input) : [];

const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric subtraction: negatives and large safe integers order correctly,
// never as strings.
const cleaned = [...firstById.values()].sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(cleaned));
`;

if (PROGRAM.length > 1000) throw new Error('entry text over the 1000-character cap');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), PROGRAM);
