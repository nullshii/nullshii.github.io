import { type Skill, skills } from '../content/skills';
import type { Locale } from '../i18n/locales';
import type { UiStrings } from '../i18n/ui';
import { Section } from './Section';

const text = (skill: Skill, locale: Locale) => (typeof skill === 'string' ? skill : skill[locale]);

export function Skills({ locale, t }: { locale: Locale; t: UiStrings }) {
  return (
    <Section id="skills" index={4} title={t.skills.heading}>
      <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.id}>
            <dt className="mb-2 font-mono text-xs tracking-wider text-accent-strong uppercase">
              {group.label[locale]}
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-x-1 gap-y-1 text-sm text-fg">
                {group.items.map((skill, i) => (
                  <li key={text(skill, 'en')}>
                    {text(skill, locale)}
                    {i < group.items.length - 1 && (
                      <span className="text-muted" aria-hidden="true">
                        {' '}
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
