import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import type { Locale } from './i18n/locales';

export { LOCALES } from './i18n/locales';
export { buildHead, buildRedirectPage, buildRobots, buildSitemap, normalizeSiteUrl } from './lib/seo';

export function render(locale: Locale): string {
  return renderToString(
    <StrictMode>
      <App locale={locale} />
    </StrictMode>,
  );
}
