import type { Locale } from '../i18n/locales';
import type { UiStrings } from '../i18n/ui';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

export const SECTION_IDS = ['about', 'experience', 'projects', 'skills', 'education', 'contact'] as const;

export function Header({ locale, t }: { locale: Locale; t: UiStrings }) {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-bg/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2 sm:flex-nowrap sm:px-6">
        <a href="#top" className="font-mono text-sm font-semibold tracking-tight text-fg">
          <span aria-hidden="true">
            fm<span className="text-accent-strong">_</span>
          </span>
          <span className="sr-only">Fuad Mammadov</span>
        </a>
        <nav
          aria-label={t.navLabel}
          className="order-last -mx-1 w-full min-w-0 overflow-x-auto sm:order-none sm:w-auto sm:flex-1"
        >
          <ul className="flex gap-1 px-1 text-sm whitespace-nowrap">
            {SECTION_IDS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-block rounded px-2 py-1.5 text-muted transition-colors hover:text-fg"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <LanguageSwitcher current={locale} label={t.language.label} />
          <ThemeToggle t={t.theme} />
        </div>
      </div>
    </header>
  );
}
