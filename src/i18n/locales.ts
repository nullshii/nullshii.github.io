export const LOCALES = ['en', 'az', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

/** A value provided in every supported language. */
export type Localized<T = string> = Record<Locale, T>;

export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  az: 'Azərbaycanca',
  ru: 'Русский',
};

/** BCP 47 tags used for <html lang>, hreflang and og:locale. */
export const LOCALE_TAGS: Record<Locale, { lang: string; og: string }> = {
  en: { lang: 'en', og: 'en_US' },
  az: { lang: 'az', og: 'az_AZ' },
  ru: { lang: 'ru', og: 'ru_RU' },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** Path of the prerendered page for a locale, e.g. `/az/`. */
export function localePath(locale: Locale): string {
  return `/${locale}/`;
}

/** Picks the value for `locale` from a localized record. */
export function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}
