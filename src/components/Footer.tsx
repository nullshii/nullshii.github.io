import { profile } from '../content/profile';
import type { UiStrings } from '../i18n/ui';
import { ExternalLink } from './ExternalLink';

export const REPO_URL = 'https://github.com/nullshii/nullshii.github.io';
const CI_WORKFLOW = `${REPO_URL}/actions/workflows/ci.yml`;

export function Footer({ t }: { t: UiStrings }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="font-mono leading-relaxed">{t.footer.builtWith}</p>
        <div className="flex items-center gap-4">
          <ExternalLink href={CI_WORKFLOW} className="inline-flex shrink-0">
            <img
              src={`${CI_WORKFLOW}/badge.svg`}
              alt={t.footer.ciAlt}
              width="104"
              height="20"
              loading="lazy"
            />
          </ExternalLink>
          <span className="shrink-0">© {profile.name}</span>
        </div>
      </div>
    </footer>
  );
}
