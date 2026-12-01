import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { DEFAULT_LOCALE, isLocale, type Locale } from './i18n/locales';
import './index.css';

function currentLocale(): Locale {
  const fromPath = window.location.pathname.split('/')[1];
  if (isLocale(fromPath)) return fromPath;
  const fromHtml = document.documentElement.lang;
  return isLocale(fromHtml) ? fromHtml : DEFAULT_LOCALE;
}

const container = document.getElementById('root')!;
const locale = currentLocale();
const app = (
  <StrictMode>
    <App locale={locale} />
  </StrictMode>
);

// Prerendered pages hydrate; `pnpm dev` serves an empty shell and renders from scratch.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  document.documentElement.lang = locale;
  createRoot(container).render(app);
}
