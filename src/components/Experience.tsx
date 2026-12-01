import { experience } from '../content/experience';
import type { Locale } from '../i18n/locales';
import type { UiStrings } from '../i18n/ui';
import { formatPeriod } from '../lib/format';
import { Section } from './Section';
import { TagList } from './Tag';

export function Experience({ locale, t }: { locale: Locale; t: UiStrings }) {
  return (
    <Section id="experience" index={2} title={t.experience.heading}>
      <ol className="relative space-y-12 border-l border-border pl-6 sm:pl-8">
        {experience.map((role) => (
          <li key={role.id} className="relative">
            <span
              className="absolute top-2 -left-[29px] size-2.5 rounded-full border-2 border-accent bg-bg sm:-left-[37px]"
              aria-hidden="true"
            />
            <p className="font-mono text-xs text-muted">
              {formatPeriod(role.start, role.end, t.experience.present)}
            </p>
            <h3 className="mt-1 text-lg font-semibold">
              {role.role[locale]}
              {role.company && (
                <>
                  <span className="text-muted"> — </span>
                  {role.company}
                </>
              )}
            </h3>
            {role.companyNote && <p className="text-sm text-muted">{role.companyNote[locale]}</p>}
            <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-4 text-muted marker:text-accent-strong">
              {role.bullets[locale].map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <div className="mt-4">
              <TagList tags={role.stack} />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
