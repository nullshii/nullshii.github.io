import { describe, expect, it } from 'vitest';
import { DEFAULT_LOCALE, LOCALES, isLocale, localePath, pick } from './locales';

describe('locales', () => {
  it('supports English, Azerbaijani and Russian with English as default', () => {
    expect(LOCALES).toEqual(['en', 'az', 'ru']);
    expect(DEFAULT_LOCALE).toBe('en');
  });

  it('recognises only supported locale codes', () => {
    expect(isLocale('az')).toBe(true);
    expect(isLocale('de')).toBe(false);
    expect(isLocale(undefined)).toBe(false);
    expect(isLocale('EN')).toBe(false);
  });

  it('builds a trailing-slash path per locale', () => {
    expect(localePath('ru')).toBe('/ru/');
  });

  it('picks the value for the requested locale', () => {
    expect(pick({ en: 'Hi', az: 'Salam', ru: 'Привет' }, 'az')).toBe('Salam');
  });
});
