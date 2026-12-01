import { profile } from '../content/profile';
import type { Locale } from '../i18n/locales';
import type { UiStrings } from '../i18n/ui';
import { Section } from './Section';

export function About({ locale, t }: { locale: Locale; t: UiStrings }) {
  const [lead, ...paragraphs] = profile.about[locale];
  return (
    <Section id="about" index={1} title={t.nav.about}>
      <div className="max-w-3xl space-y-4 leading-relaxed">
        <p className="text-lg font-medium text-fg">{lead}</p>
        {paragraphs.map((p) => (
          <p key={p} className="text-muted">
            {p}
          </p>
        ))}
      </div>
    </Section>
  );
}
