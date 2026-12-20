import ProjectCover from './ProjectCover.jsx'

export default function ProjectCard({ project, number, onOpen }) {
  const badge = [project.year, project.role].filter(Boolean).join(' • ')

  return (
    <article className="fade-up relative flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:border-ink hover:shadow-[4px_4px_0_#18181B] dark:hover:!border-zinc-400 dark:hover:shadow-[4px_4px_0_rgb(255_255_255/0.25)]">
      <ProjectCover project={project} />

      <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
        {badge && (
          <span className="rounded border border-ink bg-white px-2 py-1 font-mono text-[11px] dark:!border-white/15 dark:!bg-zinc-950/90 dark:!text-zinc-100">
            {badge}
          </span>
        )}
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Repositori GitHub ${project.title}`}
            className="ml-auto flex min-h-11 shrink-0 items-center rounded border border-ink bg-white px-3 text-xs font-semibold hover:bg-ink hover:text-white dark:!border-white/15 dark:!bg-zinc-950/90 dark:!text-zinc-100 dark:hover:!bg-zinc-100 dark:hover:!text-zinc-950"
          >
            ↗ GitHub
          </a>
        )}
      </div>

      <div className="flex-1 p-4">
        <div className="mb-2 flex items-center justify-between gap-2 font-mono text-xs">
          <span className={`rounded px-2.5 py-0.5 font-semibold !text-zinc-950 ${project.color}`}>{project.categoryLabel}</span>
          <span className="text-muted">{String(number).padStart(2, '0')}</span>
        </div>
        <h3 className="font-bold uppercase dark:text-zinc-100">{project.title}</h3>
        <p className="mb-2 text-sm font-semibold dark:text-zinc-100">{project.subtitle}</p>
        <p className="mb-3 text-sm leading-6 text-muted">{project.summary}</p>
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => <li key={t} className="tag">{t}</li>)}
        </ul>
      </div>

      <button
        type="button"
        onClick={onOpen}
        className="mx-4 flex min-h-11 items-center justify-between border-t border-line text-xs font-semibold hover:text-accent"
      >
        Lihat Detail <span aria-hidden="true">→</span>
      </button>
    </article>
  )
}