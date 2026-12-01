import { profile } from '../content/profile';
import type { Locale } from '../i18n/locales';
import type { UiStrings } from '../i18n/ui';
import { formatPeriod } from '../lib/format';
import { Section } from './Section';

export function Education({ locale, t }: { locale: Locale; t: UiStrings }) {
  return (
    <Section id="education" index={5} title={t.education.heading}>
      <div className="grid gap-10 sm:grid-cols-2">
        <ul className="space-y-4">
          {profile.education.map((e) => (
            <li key={e.school.en}>
              <p className="font-mono text-xs text-muted">
                {formatPeriod(e.start, e.end, t.experience.present)}
              </p>
              <p className="mt-1 font-semibold">{e.degree[locale]}</p>
              <p className="text-muted">{e.school[locale]}</p>
            </li>
          ))}
        </ul>
        <div>
          <h3 className="mb-3 font-mono text-xs tracking-wider text-accent-strong uppercase">
            {t.education.languages}
          </h3>
          <ul className="space-y-1.5">
            {profile.languages.map((l) => (
              <li key={l.name.en}>
                <span className="font-medium">{l.name[locale]}</span>
                <span className="text-muted"> — {l.level[locale]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
