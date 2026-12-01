import { expect, test } from './fixtures';

const LOCALES = [
  { code: 'en', h1: 'Fuad Mammadov', nav: 'Main', projects: 'Projects' },
  { code: 'az', h1: 'Fuad Mammadov', nav: 'Əsas', projects: 'Layihələr' },
  { code: 'ru', h1: 'Fuad Mammadov', nav: 'Основная', projects: 'Проекты' },
] as const;

test.describe('page load', () => {
  for (const l of LOCALES) {
    test(`/${l.code}/ loads with the right language and metadata`, async ({ page }) => {
      const res = await page.goto(`/${l.code}/`);
      expect(res?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', l.code);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(l.h1);
      await expect(page).toHaveTitle(/Fuad Mammadov/);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', new RegExp(`/${l.code}/$`));
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\.png$/);
      await expect(page.getByRole('heading', { level: 2, name: l.projects })).toBeVisible();
    });
  }

  test('serves the prerendered HTML without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/en/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Fuad Mammadov');
    await expect(page.getByTestId('project-card')).toHaveCount(8);
    await context.close();
  });

  test('links every favicon variant that it ships', async ({ page, request }) => {
    await page.goto('/en/');
    const hrefs = await page
      .locator('link[rel="icon"], link[rel="apple-touch-icon"]')
      .evaluateAll((els) => els.map((e) => e.getAttribute('href')!));
    expect(hrefs).toEqual(['/favicon.svg', '/favicon.png', '/apple-touch-icon.png']);
    for (const href of hrefs) expect((await request.get(href)).ok(), href).toBe(true);
  });

  test('ships sitemap, robots and OG image', async ({ request }) => {
    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.ok()).toBe(true);
    expect(await sitemap.text()).toContain('/az/</loc>');
    const robots = await request.get('/robots.txt');
    expect(await robots.text()).toContain('Sitemap:');
    const og = await request.get('/og.png');
    expect(og.headers()['content-type']).toContain('image/png');
  });
});

test.describe('root redirect', () => {
  test('sends first-time visitors to English', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/en\/$/);
  });

  test('sends returning visitors to their saved language', async ({ page }) => {
    await page.goto('/en/');
    await page.evaluate(() => localStorage.setItem('locale', 'ru'));
    await page.goto('/');
    await expect(page).toHaveURL(/\/ru\/$/);
  });
});

test.describe('navigation', () => {
  test('every nav anchor scrolls to its section', async ({ page }) => {
    await page.goto('/en/');
    const links = page.getByRole('navigation', { name: 'Main' }).getByRole('link');
    await expect(links).toHaveCount(6);
    for (const link of await links.all()) {
      const href = (await link.getAttribute('href'))!;
      await link.click();
      await expect(page).toHaveURL(new RegExp(`${href}$`));
      await expect(page.locator(`section${href}`)).toBeInViewport();
    }
  });

  test('language switcher navigates and is remembered', async ({ page }) => {
    await page.goto('/en/');
    await page
      .getByRole('navigation', { name: 'Language' })
      .getByRole('link', { name: 'Azərbaycanca' })
      .click();
    await expect(page).toHaveURL(/\/az\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'az');
    await expect(page.getByRole('heading', { level: 2, name: 'Layihələr' })).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem('locale'))).toBe('az');
  });
});

test.describe('projects', () => {
  test('renders all project cards with featured ones first', async ({ page }) => {
    await page.goto('/en/');
    const cards = page.getByTestId('project-card');
    await expect(cards).toHaveCount(8);
    const featured = await cards.evaluateAll((els) => els.map((e) => e.getAttribute('data-featured')));
    expect(featured).toEqual(['true', 'true', 'true', 'false', 'false', 'false', 'false', 'false']);
    await expect(cards.first()).toContainText('Finance Reports');
    await expect(cards.first().getByRole('img', { name: /Architecture/ })).toBeVisible();
  });

  test('project links point to https GitHub or Telegram and open in a new tab', async ({ page }) => {
    await page.goto('/en/');
    const links = page.getByTestId('project-card').getByRole('link');
    expect(await links.count()).toBeGreaterThanOrEqual(8);
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('href', /^https:\/\/(github\.com|t\.me)\//);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
  });
});

test.describe('contact', () => {
  test('has a valid mailto and LinkedIn link, and no phone number', async ({ page }) => {
    await page.goto('/en/');
    const contact = page.locator('section#contact');
    const hrefs = await contact
      .getByRole('link')
      .evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    expect(hrefs).toHaveLength(2);
    expect(hrefs[0]).toMatch(/^mailto:[^@\s]+@[^@\s]+\.[a-z]{2,}$/);
    expect(hrefs[1]).toBe('https://www.linkedin.com/in/fuadmammadov000/');
    await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText('+994');
  });
});

test.describe('theme', () => {
  test('toggles dark mode and keeps it after reload without a flash', async ({ page, consoleErrors }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/en/');
    const html = page.locator('html');
    await expect(html).not.toHaveClass(/dark/);

    await page.getByRole('group', { name: 'Theme' }).getByRole('button', { name: 'Dark' }).click();
    await expect(html).toHaveClass(/dark/);

    // The inline boot script must apply the theme before React hydrates.
    await page.route('**/assets/*.js', (route) => route.abort());
    await page.reload();
    await expect(html).toHaveClass(/dark/);

    // Drop only the errors caused by the deliberately aborted bundle.
    const unexpected = consoleErrors.filter((e) => !e.includes('net::ERR_FAILED'));
    consoleErrors.splice(0, consoleErrors.length, ...unexpected);
  });

  test('system mode follows the OS preference', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/en/');
    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(
      page.getByRole('group', { name: 'Theme' }).getByRole('button', { name: 'System' }),
    ).toHaveAttribute('aria-pressed', 'true');
    await page.emulateMedia({ colorScheme: 'light' });
    await expect(page.locator('html')).not.toHaveClass(/dark/);
  });
});

test.describe('responsive', () => {
  for (const l of LOCALES) {
    test(`/${l.code}/ has no horizontal scroll at 360px`, async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.goto(`/${l.code}/`);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
