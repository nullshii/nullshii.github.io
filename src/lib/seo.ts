// Pure helpers that build the static <head>, sitemap, robots.txt and root redirect.
// Used at build time by scripts/prerender.ts.
import { profile } from '../content/profile';
import { DEFAULT_LOCALE, LOCALES, LOCALE_TAGS, type Locale, localePath } from '../i18n/locales';
import { ui } from '../i18n/ui';
import { themeBootScript } from './theme';

export const LOCALE_KEY = 'locale';
export const OG_IMAGE = { path: '/og.png', width: 1200, height: 630 };
export const THEME_COLOR = { light: '#fafaf9', dark: '#0c0f0e' };

export function normalizeSiteUrl(raw: string): string {
  const url = new URL(raw);
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error(`SITE_URL must be http(s), got ${raw}`);
  }
  return url.toString().replace(/\/+$/, '');
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function pageUrl(siteUrl: string, locale: Locale): string {
  return `${siteUrl}${localePath(locale)}`;
}

/** Cloudflare Web Analytics beacon. Empty unless a well-formed token is configured. */
export function analyticsSnippet(token: string | undefined): string {
  if (!token || !/^[A-Za-z0-9]{8,64}$/.test(token)) return '';
  const config = escapeHtml(JSON.stringify({ token }));
  return `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon="${config}"></script>`;
}

function personJsonLd(siteUrl: string, locale: Locale): string {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title[locale],
    url: pageUrl(siteUrl, locale),
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Ganja', addressCountry: 'AZ' },
    sameAs: [profile.linkedin, profile.github],
  };
  // Escape "<" so the JSON can never close the script tag.
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export interface HeadOptions {
  locale: Locale;
  siteUrl: string;
  cfBeaconToken?: string;
}

export function buildHead({ locale, siteUrl, cfBeaconToken }: HeadOptions): string {
  const t = ui[locale];
  const url = pageUrl(siteUrl, locale);
  const image = `${siteUrl}${OG_IMAGE.path}`;
  const title = escapeHtml(t.meta.title);
  const description = escapeHtml(t.meta.description);

  const alternates = [
    ...LOCALES.map((l) => `<link rel="alternate" hreflang="${l}" href="${pageUrl(siteUrl, l)}">`),
    `<link rel="alternate" hreflang="x-default" href="${pageUrl(siteUrl, DEFAULT_LOCALE)}">`,
  ];
  const ogAlternates = LOCALES.filter((l) => l !== locale).map(
    (l) => `<meta property="og:locale:alternate" content="${LOCALE_TAGS[l].og}">`,
  );

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta name="author" content="${escapeHtml(profile.name)}">`,
    `<link rel="canonical" href="${url}">`,
    ...alternates,
    `<meta name="theme-color" media="(prefers-color-scheme: light)" content="${THEME_COLOR.light}">`,
    `<meta name="theme-color" media="(prefers-color-scheme: dark)" content="${THEME_COLOR.dark}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${escapeHtml(profile.name)}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}">`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}">`,
    `<meta property="og:image:alt" content="${title}">`,
    `<meta property="og:locale" content="${LOCALE_TAGS[locale].og}">`,
    ...ogAlternates,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${image}">`,
    `<script>${themeBootScript}</script>`,
    `<script type="application/ld+json">${personJsonLd(siteUrl, locale)}</script>`,
    analyticsSnippet(cfBeaconToken),
  ]
    .filter(Boolean)
    .join('\n    ');
}

export function buildSitemap(siteUrl: string): string {
  const alternates = LOCALES.map(
    (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${pageUrl(siteUrl, l)}"/>`,
  ).join('\n');
  const urls = LOCALES.map(
    (l) => `  <url>\n    <loc>${pageUrl(siteUrl, l)}</loc>\n${alternates}\n  </url>`,
  ).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

export function buildRobots(siteUrl: string): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}

/** Root page: English by default, or the locale the visitor picked earlier. Works without JS. */
export function buildRedirectPage(siteUrl: string): string {
  const fallback = localePath(DEFAULT_LOCALE);
  const allowed = JSON.stringify(LOCALES);
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(profile.name)}</title>
    <meta name="robots" content="noindex">
    <link rel="canonical" href="${pageUrl(siteUrl, DEFAULT_LOCALE)}">
    <script>(function(){try{var l=localStorage.getItem('${LOCALE_KEY}');if(${allowed}.indexOf(l)>-1){location.replace('/'+l+'/');}}catch(e){}})();</script>
    <meta http-equiv="refresh" content="0; url=${fallback}">
  </head>
  <body>
    <p><a href="${fallback}">${escapeHtml(profile.name)}</a></p>
  </body>
</html>
`;
}
