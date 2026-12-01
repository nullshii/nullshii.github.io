import { profile } from '../content/profile';
import type { UiStrings } from '../i18n/ui';

export function Footer({ t }: { t: UiStrings }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="font-mono leading-relaxed">{t.footer.builtWith}</p>
        <span className="shrink-0">© {profile.name}</span>
      </div>
    </footer>
  );
}
