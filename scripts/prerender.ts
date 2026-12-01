// Turns the Vite client build + SSR bundle into static pages:
//   dist/{en,az,ru}/index.html   prerendered, hydrated in the browser
//   dist/index.html              redirect to /en/ (or the visitor's saved language)
//   dist/404.html, sitemap.xml, robots.txt
// Env: SITE_URL (default https://nullshii.github.io), VITE_CF_BEACON_TOKEN (optional analytics).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

type ServerEntry = typeof import('../src/entry-server');

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const ssrDir = resolve(root, 'dist-ssr');

async function main() {
  const server: ServerEntry = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);
  const siteUrl = server.normalizeSiteUrl(process.env.SITE_URL || 'https://nullshii.github.io');
  const cfBeaconToken = process.env.VITE_CF_BEACON_TOKEN?.trim() || undefined;
  const template = await readFile(resolve(dist, 'index.html'), 'utf8');

  if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
    throw new Error('dist/index.html is missing the <!--app-head--> / <!--app-html--> placeholders');
  }

  for (const locale of server.LOCALES) {
    const html = template
      .replace('<html lang="en">', `<html lang="${locale}">`)
      .replace('<!--app-head-->', server.buildHead({ locale, siteUrl, cfBeaconToken }))
      .replace('<!--app-html-->', server.render(locale));
    await mkdir(resolve(dist, locale), { recursive: true });
    await writeFile(resolve(dist, locale, 'index.html'), html);
    console.log(`  prerendered /${locale}/`);
  }

  const redirect = server.buildRedirectPage(siteUrl);
  await writeFile(resolve(dist, 'index.html'), redirect);
  await writeFile(resolve(dist, '404.html'), redirect);
  await writeFile(resolve(dist, 'sitemap.xml'), server.buildSitemap(siteUrl));
  await writeFile(resolve(dist, 'robots.txt'), server.buildRobots(siteUrl));
  await rm(ssrDir, { recursive: true, force: true });

  console.log(`  site url ${siteUrl}, analytics ${cfBeaconToken ? 'on' : 'off'}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
