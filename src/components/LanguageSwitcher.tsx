import { LOCALES, LOCALE_NAMES, LOCALE_TAGS, type Locale, localePath } from '../i18n/locales';
import { LOCALE_KEY } from '../lib/seo';

function remember(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_KEY, locale);
  } catch {
    // Storage blocked: the switch still works, it just is not remembered.
  }
}

export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  return (
    <nav aria-label={label}>
      <ul className="flex rounded-md border border-border bg-surface p-0.5 font-mono text-xs">
        {LOCALES.map((locale) => {
          const active = locale === current;
          return (
            <li key={locale}>
              <a
                href={localePath(locale)}
                hrefLang={LOCALE_TAGS[locale].lang}
                lang={LOCALE_TAGS[locale].lang}
                aria-current={active ? 'page' : undefined}
                onClick={() => remember(locale)}
                className={`grid h-8 min-w-9 place-items-center rounded px-2 uppercase transition-colors ${
                  active ? 'bg-accent text-black' : 'text-muted hover:text-fg'
                }`}
              >
                <span aria-hidden="true">{locale}</span>
                <span className="sr-only">{LOCALE_NAMES[locale]}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
