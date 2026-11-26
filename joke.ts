/**
 * The joke itself: its clauses, assembly, and the competition rules it
 * has to satisfy. Kept separate from the I/O in main.ts so the entry
 * text can be checked on its own.
 */

export const MAX_CHARS = 200;

// The three beats of the joke, in delivery order.
export const CLAUSES = [
  'My gym membership and I have an open relationship',
  'I pay, it stays open',
  'and neither of us ever shows up',
] as const;

const DASH = '\u2014'; // em dash

/** Join the clauses into the single finished line. */
export function buildLine(): string {
  const [setup, first, second] = CLAUSES;
  return `${setup} ${DASH} ${first}, ${second}.`;
}

export interface LineCheck {
  ok: boolean;
  reason?: string;
}

/**
 * Competition rules for a one-liner: one line, at most 200 characters,
 * no leading or trailing whitespace. Returns the first failing rule.
 */
export function checkLine(line: string): LineCheck {
  const rules: Array<[boolean, string]> = [
    [line.length > 0, 'line is empty'],
    [line.length <= MAX_CHARS, `line is ${line.length} chars, over the ${MAX_CHARS} limit`],
    [!line.includes('\n') && !line.includes('\r'), 'line must be a single line'],
    [line === line.trim(), 'line has leading or trailing whitespace'],
  ];

  for (const [passed, reason] of rules) {
    if (!passed) return { ok: false, reason };
  }
  return { ok: true };
}
