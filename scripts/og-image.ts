// Renders public/og.png (1200×630) from an HTML card using Playwright's Chromium.
// Run manually after changing name/title/accent: `pnpm og`. The PNG is committed.
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { profile } from '../src/content/profile';
import { escapeHtml } from '../src/lib/seo';

const out = resolve(fileURLToPath(import.meta.url), '../../public/og.png');
const tags = ['Python', 'Java', 'TypeScript', 'PostgreSQL', 'TDD', 'QA Automation', 'DevOps'];

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; background: #0c0f0e; color: #e7e5e4;
         font-family: Inter, 'Segoe UI', system-ui, sans-serif; padding: 80px 88px;
         display: flex; flex-direction: column; justify-content: space-between; }
  .mono { font-family: 'JetBrains Mono', Consolas, ui-monospace, monospace; }
  .top { color: #a8a29e; font-size: 26px; }
  .top b { color: #25d77b; font-weight: 400; }
  h1 { font-size: 92px; letter-spacing: -2px; font-weight: 700; }
  h2 { font-size: 40px; font-weight: 500; color: #e7e5e4; margin-top: 12px; }
  .bar { width: 120px; height: 8px; background: #25d77b; border-radius: 4px; margin-bottom: 36px; }
  ul { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 14px; }
  li { border: 2px solid #29312d; border-radius: 8px; padding: 8px 16px; font-size: 24px; color: #a8a29e; }
</style></head><body>
  <div class="top mono">fm<b>_</b> &nbsp;·&nbsp; ${escapeHtml(profile.location.en)} · ${profile.timezone} · open to remote roles</div>
  <div>
    <div class="bar"></div>
    <h1>${escapeHtml(profile.name)}</h1>
    <h2>${escapeHtml(profile.title.en)}</h2>
  </div>
  <ul class="mono">${tags.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.screenshot({ path: out, type: 'png' });
await browser.close();
console.log(`wrote ${out}`);
