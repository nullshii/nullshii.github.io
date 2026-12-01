import { orderProjects, projects } from '../content/projects';
import type { Locale } from '../i18n/locales';
import type { UiStrings } from '../i18n/ui';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

export function Projects({ locale, t }: { locale: Locale; t: UiStrings }) {
  const ordered = orderProjects(projects);
  const featured = ordered.filter((p) => p.featured);
  const other = ordered.filter((p) => !p.featured);
  return (
    <Section id="projects" index={3} title={t.projects.heading}>
      <h3 className="mb-4 font-mono text-xs tracking-wider text-muted uppercase">{t.projects.featured}</h3>
      <div className="grid gap-5 lg:grid-cols-2">
        {featured.map((p) => (
          <ProjectCard key={p.id} project={p} locale={locale} t={t.projects} />
        ))}
      </div>

      <h3 className="mt-12 mb-4 font-mono text-xs tracking-wider text-muted uppercase">{t.projects.other}</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {other.map((p) => (
          <ProjectCard key={p.id} project={p} locale={locale} t={t.projects} />
        ))}
      </div>
    </Section>
  );
}
