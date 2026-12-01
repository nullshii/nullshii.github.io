export const THEME_PREFS = ['light', 'dark', 'system'] as const;
export type ThemePref = (typeof THEME_PREFS)[number];
export type ResolvedTheme = 'light' | 'dark';

export const THEME_KEY = 'theme';
export const DARK_QUERY = '(prefers-color-scheme: dark)';

export function isThemePref(value: unknown): value is ThemePref {
  return typeof value === 'string' && (THEME_PREFS as readonly string[]).includes(value);
}

export function resolveTheme(pref: ThemePref, systemDark: boolean): ResolvedTheme {
  if (pref === 'system') return systemDark ? 'dark' : 'light';
  return pref;
}

export function readThemePref(storage: Storage): ThemePref {
  try {
    const value = storage.getItem(THEME_KEY);
    return isThemePref(value) ? value : 'system';
  } catch {
    return 'system';
  }
}

export function writeThemePref(storage: Storage, pref: ThemePref): void {
  try {
    storage.setItem(THEME_KEY, pref);
  } catch {
    // Storage unavailable (private mode, blocked cookies): the choice lasts for this page only.
  }
}

export function applyTheme(root: HTMLElement, pref: ThemePref, systemDark: boolean): void {
  const theme = resolveTheme(pref, systemDark);
  root.classList.toggle('dark', theme === 'dark');
  root.dataset.theme = pref;
  root.style.colorScheme = theme;
}

/**
 * Inline script placed in <head> so the right theme is applied before first paint (no flash).
 * Must stay in sync with readThemePref/applyTheme; covered by theme.test.ts.
 */
export const themeBootScript = `(function(){try{var p=localStorage.getItem('${THEME_KEY}');}catch(e){}if(p!=='light'&&p!=='dark')p='system';var d=p==='dark'||(p==='system'&&window.matchMedia('${DARK_QUERY}').matches);var r=document.documentElement;r.classList.toggle('dark',d);r.dataset.theme=p;r.style.colorScheme=d?'dark':'light';})();`;
