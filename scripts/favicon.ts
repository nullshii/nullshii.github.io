// Renders public/favicon.svg to public/favicon.png (192×192) and public/apple-touch-icon.png (180×180).
// Run after editing the SVG: `pnpm favicon`. The PNGs are committed.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const publicDir = resolve(fileURLToPath(import.meta.url), '../../public');
const svg = await readFile(resolve(publicDir, 'favicon.svg'), 'utf8');

const browser = await chromium.launch();
for (const [file, size] of [
  ['favicon.png', 192],
  ['apple-touch-icon.png', 180],
] as const) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(
    `<!doctype html><style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`,
  );
  await page.screenshot({ path: resolve(publicDir, file), omitBackground: true });
  await page.close();
  console.log(`wrote public/${file}`);
}
await browser.close();
