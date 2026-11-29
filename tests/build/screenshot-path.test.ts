import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { expect, it } from 'vitest';
import { screenshotPath } from '../../scripts/screenshot-path.mjs';

it('resolves screenshot paths in an output directory containing spaces', () => {
  const dir = mkdtempSync(join(tmpdir(), 'cs screenshots '));
  try {
    const output = pathToFileURL(dir + sep);
    expect(screenshotPath(output, 'roadmap-375.png')).toBe(join(dir, 'roadmap-375.png'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
