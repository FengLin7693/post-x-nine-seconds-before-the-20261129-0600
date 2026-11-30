import { copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR || '.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

try {
  await mkdir(outputDir, { recursive: true });
  await copyFile(join(botDir, 'POST.json'), join(outputDir, 'POST.json'));
} catch (error) {
  console.error('Could not copy POST.json:', error);
  process.exitCode = 1;
}
