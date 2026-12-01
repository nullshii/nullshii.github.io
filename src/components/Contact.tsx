import { profile } from '../content/profile';
import type { UiStrings } from '../i18n/ui';
import { ExternalLink } from './ExternalLink';
import { ArrowUpRightIcon, MailIcon } from './Icons';
import { Section } from './Section';

const card =
  'group flex items-center justify-between gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent';

export function Contact({ t }: { t: UiStrings }) {
  return (
    <Section id="contact" index={6} title={t.contact.heading}>
      <p className="mb-6 max-w-2xl text-muted">{t.contact.intro}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <a href={`mailto:${profile.email}`} className={card}>
          <span className="min-w-0">
            <span className="block font-mono text-xs text-muted">{t.contact.email}</span>
            <span className="block truncate font-medium">{profile.email}</span>
          </span>
          <span className="text-accent-strong">
            <MailIcon />
          </span>
        </a>
        <ExternalLink href={profile.linkedin} className={card}>
          <span className="min-w-0">
            <span className="block font-mono text-xs text-muted">{t.contact.linkedin}</span>
            <span className="block truncate font-medium">in/fuadmammadov000</span>
          </span>
          <span className="text-accent-strong">
            <ArrowUpRightIcon />
          </span>
        </ExternalLink>
      </div>
    </Section>
  );
}
