import { useEffect, useSyncExternalStore } from 'react';
import type { UiStrings } from '../i18n/ui';
import {
  DARK_QUERY,
  THEME_KEY,
  THEME_PREFS,
  type ThemePref,
  applyTheme,
  readThemePref,
  writeThemePref,
} from '../lib/theme';
import { MonitorIcon, MoonIcon, SunIcon } from './Icons';

const ICONS: Record<ThemePref, () => React.JSX.Element> = {
  light: SunIcon,
  dark: MoonIcon,
  system: MonitorIcon,
};

// Theme preference lives in localStorage; this tiny store lets React subscribe to it.
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => e.key === THEME_KEY && listener();
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

const getSnapshot = () => readThemePref(localStorage);
// Prerendered HTML has no storage access: render "system", then sync on hydration.
const getServerSnapshot = (): ThemePref => 'system';

export function ThemeToggle({ t }: { t: UiStrings['theme'] }) {
  const pref = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    const media = window.matchMedia(DARK_QUERY);
    const sync = () => applyTheme(document.documentElement, pref, media.matches);
    sync();
    if (pref !== 'system') return;
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [pref]);

  const choose = (next: ThemePref) => {
    writeThemePref(localStorage, next);
    notify();
  };

  return (
    <div role="group" aria-label={t.label} className="flex rounded-md border border-border bg-surface p-0.5">
      {THEME_PREFS.map((option) => {
        const Icon = ICONS[option];
        const active = pref === option;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            title={t[option]}
            onClick={() => choose(option)}
            className={`grid size-8 place-items-center rounded transition-colors ${
              active ? 'bg-accent text-black' : 'text-muted hover:text-fg'
            }`}
          >
            <Icon />
            <span className="sr-only">{t[option]}</span>
          </button>
        );
      })}
    </div>
  );
}
