import { describe, expect, it } from 'vitest';
import {
  analyticsSnippet,
  buildHead,
  buildRedirectPage,
  buildRobots,
  buildSitemap,
  escapeHtml,
  normalizeSiteUrl,
  pageUrl,
} from './seo';

const SITE = 'https://example.dev';

describe('normalizeSiteUrl', () => {
  it('strips trailing slashes', () => {
    expect(normalizeSiteUrl('https://example.dev///')).toBe(SITE);
  });

  it('rejects non-http(s) or malformed values', () => {
    expect(() => normalizeSiteUrl('ftp://x.dev')).toThrow();
    expect(() => normalizeSiteUrl('not a url')).toThrow();
  });
});

describe('escapeHtml', () => {
  it('escapes markup-significant characters', () => {
    expect(escapeHtml(`<a href="x">'&'</a>`)).toBe('&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
  });
});

describe('buildHead', () => {
  const head = buildHead({ locale: 'az', siteUrl: SITE });

  it('sets a localized title and description', () => {
    expect(head).toContain('<title>Fuad Mammadov — Proqram Mühəndisi</title>');
    expect(head).toMatch(/<meta name="description" content="[^"]+">/);
  });

  it('points canonical to the locale page', () => {
    expect(head).toContain(`<link rel="canonical" href="${SITE}/az/">`);
  });

  it('lists hreflang alternates for all locales plus x-default', () => {
    for (const l of ['en', 'az', 'ru']) {
      expect(head).toContain(`<link rel="alternate" hreflang="${l}" href="${SITE}/${l}/">`);
    }
    expect(head).toContain(`<link rel="alternate" hreflang="x-default" href="${SITE}/en/">`);
  });

  it('includes Open Graph and Twitter card tags with an absolute image', () => {
    expect(head).toContain(`<meta property="og:image" content="${SITE}/og.png">`);
    expect(head).toContain('<meta property="og:locale" content="az_AZ">');
    expect(head).toContain('<meta name="twitter:card" content="summary_large_image">');
  });

  it('inlines the theme boot script and JSON-LD', () => {
    expect(head).toContain("localStorage.getItem('theme')");
    expect(head).toContain('"@type":"Person"');
  });

  it('adds no analytics without a token', () => {
    expect(head).not.toContain('cloudflareinsights');
  });

  it('adds the Cloudflare beacon when a token is given', () => {
    const withCf = buildHead({
      locale: 'en',
      siteUrl: SITE,
      cfBeaconToken: '0123456789abcdef0123456789abcdef',
    });
    expect(withCf).toContain('https://static.cloudflareinsights.com/beacon.min.js');
    expect(withCf).toContain('{&quot;token&quot;:&quot;0123456789abcdef0123456789abcdef&quot;}');
  });
});

describe('analyticsSnippet', () => {
  it('rejects tokens that are not plain hex/alphanumerics', () => {
    expect(analyticsSnippet('"><script>')).toBe('');
    expect(analyticsSnippet('')).toBe('');
    expect(analyticsSnippet(undefined)).toBe('');
  });
});

describe('pageUrl', () => {
  it('joins site and locale path', () => {
    expect(pageUrl(SITE, 'ru')).toBe(`${SITE}/ru/`);
  });
});

describe('buildSitemap', () => {
  const xml = buildSitemap(SITE);

  it('lists every locale page with alternates', () => {
    expect(xml.startsWith('<?xml')).toBe(true);
    expect(xml.match(/<url>/g)).toHaveLength(3);
    expect(xml).toContain(`<loc>${SITE}/ru/</loc>`);
    expect(xml).toContain(`<xhtml:link rel="alternate" hreflang="az" href="${SITE}/az/"/>`);
  });
});

describe('buildRobots', () => {
  it('allows all and points to the sitemap', () => {
    expect(buildRobots(SITE)).toBe(`User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  });
});

describe('buildRedirectPage', () => {
  const html = buildRedirectPage(SITE);

  it('redirects to English by default without JavaScript', () => {
    expect(html).toContain('<meta http-equiv="refresh" content="0; url=/en/">');
    expect(html).toContain(`<link rel="canonical" href="${SITE}/en/">`);
    expect(html).toContain('<a href="/en/">');
  });

  it('honours a locale the visitor picked before', () => {
    expect(html).toContain("localStorage.getItem('locale')");
  });
});
