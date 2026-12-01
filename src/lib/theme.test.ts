import { describe, expect, it } from 'vitest';
import { THEME_KEY, applyTheme, readThemePref, resolveTheme, themeBootScript, writeThemePref } from './theme';

describe('resolveTheme', () => {
  it('uses the explicit choice when not following the system', () => {
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
  });

  it('follows the system preference in system mode', () => {
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('system', false)).toBe('light');
  });
});

describe('readThemePref / writeThemePref', () => {
  it('defaults to system when nothing is stored', () => {
    expect(readThemePref(localStorage)).toBe('system');
  });

  it('round-trips a valid choice', () => {
    writeThemePref(localStorage, 'dark');
    expect(localStorage.getItem(THEME_KEY)).toBe('dark');
    expect(readThemePref(localStorage)).toBe('dark');
  });

  it('ignores garbage values', () => {
    localStorage.setItem(THEME_KEY, 'purple');
    expect(readThemePref(localStorage)).toBe('system');
  });

  it('survives storage that throws (private mode)', () => {
    const broken = {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('denied');
      },
    } as unknown as Storage;
    expect(readThemePref(broken)).toBe('system');
    expect(() => writeThemePref(broken, 'light')).not.toThrow();
  });
});

describe('applyTheme', () => {
  it('toggles the dark class and records the preference on <html>', () => {
    const root = document.documentElement;
    applyTheme(root, 'dark', false);
    expect(root.classList.contains('dark')).toBe(true);
    expect(root.dataset.theme).toBe('dark');
    expect(root.style.colorScheme).toBe('dark');

    applyTheme(root, 'system', false);
    expect(root.classList.contains('dark')).toBe(false);
    expect(root.dataset.theme).toBe('system');
  });
});

describe('themeBootScript', () => {
  it('applies the stored theme before first paint', () => {
    localStorage.setItem(THEME_KEY, 'dark');
    new Function(themeBootScript)();
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('falls back to the system preference', () => {
    new Function(themeBootScript)();
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(document.documentElement.dataset.theme).toBe('system');
  });
});
