import { fileURLToPath } from 'node:url';

export function screenshotPath(output, filename) {
  return fileURLToPath(new URL(filename, output));
}
