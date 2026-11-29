// Functions are not part of dist/, so tests/build/public-facts.test.ts never sees
// them. The retry page (shown exactly when delivery fails) and the LEAD_TO
// fallback hard-code the contact address: pin them to the same source of truth.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { contactEmail } from '../../src/config/contact';

// Not contact addresses: Resend's shared sender used when LEAD_FROM is unset.
const NOT_CONTACT = new Set(['onboarding@resend.dev']);

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : path.endsWith('.ts') ? [path] : [];
  });
}

it('every email address in functions/ is the configured contact address', () => {
  const found: string[] = [];
  for (const file of files('functions')) {
    for (const m of readFileSync(file, 'utf8').matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)) {
      if (NOT_CONTACT.has(m[0])) continue;
      found.push(m[0]);
      expect(m[0], file).toBe(contactEmail);
    }
  }
  expect(found.length).toBeGreaterThanOrEqual(2); // retry page + LEAD_TO fallback
});
