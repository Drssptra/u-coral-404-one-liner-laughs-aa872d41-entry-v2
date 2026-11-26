/**
 * One-Liner Laughs — make.fun entry v2 (revised).
 *
 * Thin entry point: the joke lives in joke.ts; this file only owns the
 * output — writing the line to /output/entry.txt with no trailing
 * newline, then reading it back to prove the file is byte-identical
 * to what was validated.
 */

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { buildLine, checkLine } from './joke.ts';

const OUT_PATH = '/output/entry.txt';

function writeAndVerify(line: string): void {
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  // The exact string and nothing else — no trailing newline.
  writeFileSync(OUT_PATH, line, 'utf8');

  const roundTrip = readFileSync(OUT_PATH, 'utf8');
  if (roundTrip !== line) {
    throw new Error('round-trip check failed: file contents differ from the line');
  }
  if (Buffer.byteLength(roundTrip, 'utf8') !== Buffer.byteLength(line, 'utf8')) {
    throw new Error('round-trip check failed: byte length mismatch');
  }
}

function main(): void {
  const line = buildLine();

  const check = checkLine(line);
  if (!check.ok) {
    throw new Error(`invalid entry line: ${check.reason}`);
  }

  writeAndVerify(line);
  console.log(line);
}

main();
