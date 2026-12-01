import { test as base, expect } from '@playwright/test';

const BADGE_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="104" height="20"><rect width="104" height="20" fill="#4c1"/></svg>';

/**
 * Every test runs offline-safe: the external CI badge is stubbed, and console errors fail the test.
 */
export const test = base.extend<{ consoleErrors: string[] }>({
  consoleErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()));
      page.on('pageerror', (err) => errors.push(err.message));
      await page.route('https://github.com/**/badge.svg', (route) =>
        route.fulfill({ contentType: 'image/svg+xml', body: BADGE_SVG }),
      );
      await use(errors);
      expect(errors, 'console errors').toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
