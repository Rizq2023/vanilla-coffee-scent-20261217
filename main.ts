import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "VANILLA-COFFEE ROOM SCENT (simmer pot, kitchen only)\n500 ml water, 3 tbsp coarse coffee, 2 tsp vanilla extract, 1 tbsp brown sugar, 1 cinnamon stick, 3 orange-peel strips (no pith), 4 crushed cardamom pods, pinch of salt.\n1. All into a small saucepan. Bare simmer only - small edge bubbles, never a rolling boil, which makes coffee bitter and cooks off vanilla.\n2. Lowest heat 20 minutes, lid ajar: warm vanilla first, then dark coffee, then orange.\n3. Add 250 ml hot water, simmer 20 more. Strain, refrigerate up to 3 days, re-simmer once. Room scent only: never on skin, no solvents, never leave unattended.\nToo bitter? Halve coffee, not vanilla. Too sweet? Drop sugar, add a fourth peel. Luxury is the ratio: vanilla leads, coffee is the spine.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || '/output';

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, 'entry.txt');
  writeFileSync(target, entry + '\n', { encoding: 'utf8', mode: 0o644 });
  return target;
}

const written = writeEntry(outDir);
const readBack = readFileSync(written, 'utf8');
if (readBack !== entry + '\n') {
  throw new Error('entry read-back mismatch');
}
if (entry.trim().length === 0) {
  throw new Error('entry must not be blank');
}
function validateScent(text: string): void {
  if (text.length > 800) throw new Error('scent recipe over 800 gate');
  if (!text.includes('2 tsp vanilla')) throw new Error('vanilla quantity missing');
  if (!text.includes('never on skin')) throw new Error('room-scent safety missing');
  if (!text.includes('vanilla leads')) throw new Error('ratio spine missing');
}
function describeScent(text: string): string {
  const steps = (text.match(/^\d\./gm) || []).length;
  return steps + ' simmer steps, corrections=' + text.includes('Too bitter?');
}
console.log('scent check: ' + describeScent(entry));
validateScent(entry);
console.log('wrote ' + written + ' (' + entry.length + ' chars, gate 800)');
