import type { Project } from '../content/projects';
import type { Locale } from '../i18n/locales';
import type { UiStrings } from '../i18n/ui';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ExternalLink } from './ExternalLink';
import { ArrowUpRightIcon, LockIcon } from './Icons';
import { TagList } from './Tag';

interface Props {
  project: Project;
  locale: Locale;
  t: UiStrings['projects'];
}

function Media({ project, t }: { project: Project; t: UiStrings['projects'] }) {
  if (project.diagram) {
    return (
      <figure className="flex justify-center rounded-lg border border-border bg-bg p-4">
        <ArchitectureDiagram title={t.architecture} />
      </figure>
    );
  }
  if (project.screenshot) {
    return (
      <img
        src={project.screenshot}
        alt=""
        loading="lazy"
        className="aspect-video w-full rounded-lg border border-border object-cover"
      />
    );
  }
  return (
    <div
      className="mt-auto grid aspect-[16/6] w-full place-items-center rounded-lg border border-dashed border-border bg-bg font-mono text-xs text-muted"
      role="presentation"
    >
      {t.screenshotPlaceholder}
    </div>
  );
}

export function ProjectCard({ project, locale, t }: Props) {
  const featured = project.featured;
  return (
    <article
      data-testid="project-card"
      data-project={project.id}
      data-featured={String(featured)}
      className={`flex flex-col gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/60 sm:p-6 ${
        featured && project.diagram ? 'lg:col-span-2 lg:grid lg:grid-cols-[1fr_minmax(0,22rem)] lg:gap-8' : ''
      }`}
    >
      <div className="flex flex-col gap-3">
        <header>
          <h3 className={`font-semibold tracking-tight ${featured ? 'text-xl' : 'text-base'}`}>
            {project.title}
          </h3>
          {project.context && <p className="font-mono text-xs text-muted">{project.context[locale]}</p>}
        </header>

        <p className={featured ? 'text-fg' : 'text-sm text-muted'}>{project.summary[locale]}</p>
        {featured && project.details && <p className="text-sm text-muted">{project.details[locale]}</p>}

        {project.metrics && project.metrics.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {project.metrics.map((m) => (
              <li
                key={m.en}
                className="rounded-md border border-accent/50 bg-accent/10 px-2 py-1 font-mono text-xs text-accent-strong"
              >
                {m[locale]}
              </li>
            ))}
          </ul>
        )}

        <TagList tags={project.tags} />

        <div className="mt-auto flex flex-wrap items-center gap-4 pt-1 text-sm">
          {project.closedSource && (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
              <LockIcon />
              {t.closedSource}
            </span>
          )}
          {project.links.map((link) => (
            <ExternalLink
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1 font-medium text-accent-strong underline-offset-4 hover:underline"
            >
              {link.kind === 'source' ? t.source : t.telegram}
              <span className="sr-only">: {project.title}</span>
              <ArrowUpRightIcon />
            </ExternalLink>
          ))}
        </div>
      </div>

      {featured && <Media project={project} t={t} />}
    </article>
  );
}
