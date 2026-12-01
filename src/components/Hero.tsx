import { profile } from '../content/profile';
import type { Locale } from '../i18n/locales';
import type { UiStrings } from '../i18n/ui';
import { ExternalLink } from './ExternalLink';
import { ArrowUpRightIcon, MailIcon } from './Icons';

const buttonBase =
  'inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium transition-colors focus-visible:outline-offset-2';

export function Hero({ locale, t }: { locale: Locale; t: UiStrings }) {
  const [role, ...rest] = profile.headline[locale].split(' | ');
  return (
    <section id="top" aria-labelledby="hero-name" className="scroll-mt-24 py-16 sm:py-24">
      <p className="mb-4 font-mono text-xs text-muted">
        {profile.location[locale]} · {profile.timezone}
      </p>
      <h1 id="hero-name" className="text-4xl font-semibold tracking-tight sm:text-6xl">
        {profile.name}
      </h1>
      <p className="mt-3 text-xl text-fg sm:text-2xl">{role ?? profile.title[locale]}</p>
      {/* Full headline kept intact for search engines and screen readers. */}
      <p className="sr-only">{profile.headline[locale]}</p>
      <p className="mt-4 max-w-2xl font-mono text-sm leading-relaxed text-muted" aria-hidden="true">
        {rest.join(' · ')}
      </p>

      <p className="mt-8 flex max-w-2xl items-start gap-2.5 text-sm">
        <span className="relative mt-1.5 flex size-2.5 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex size-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
          <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
        </span>
        <span>
          <span className="sr-only">{t.hero.availableFor}: </span>
          {profile.availability[locale]}
        </span>
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#contact" className={`${buttonBase} bg-accent text-black hover:bg-accent/85`}>
          <MailIcon />
          {t.hero.contact}
        </a>
        <ExternalLink
          href={profile.linkedin}
          className={`${buttonBase} border border-border bg-surface hover:border-accent`}
        >
          LinkedIn
          <ArrowUpRightIcon />
        </ExternalLink>
        <ExternalLink
          href={profile.github}
          className={`${buttonBase} border border-border bg-surface hover:border-accent`}
        >
          GitHub
          <ArrowUpRightIcon />
        </ExternalLink>
      </div>
    </section>
  );
}
