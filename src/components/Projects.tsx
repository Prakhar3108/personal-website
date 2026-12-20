import { projects, type Project } from "../data/profile"
import { Section, Tag } from "./Section"

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-5 flex flex-wrap gap-4">
      {project.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-accent hover:underline"
        >
          {link.label} ↗
        </a>
      ))}
    </div>
  )
}

export function Projects() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <Section id="projects" label="Projects" title="Things I've built on my own — live and clickable.">
      <div className="space-y-6">
        {featured.map((project) => (
          <article key={project.name} className="rounded-lg border border-line bg-card p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">Featured</p>
            <h3 className="mt-2 font-display text-2xl font-semibold">
              {project.name}
              <span className="font-body text-base font-normal text-muted"> — {project.kind}</span>
            </h3>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{project.summary}</p>
            {project.bullets && (
              <ul className="mt-4 max-w-2xl space-y-2.5">
                {project.bullets.map((b) => (
                  <li key={b.slice(0, 48)} className="relative pl-4 text-[0.95rem] leading-relaxed text-muted">
                    <span className="absolute top-[0.7em] left-0 h-1 w-1 rounded-full bg-subtle" />
                    {b}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            <ProjectLinks project={project} />
          </article>
        ))}

        <div className="grid gap-6 sm:grid-cols-2">
          {others.map((project) => (
            <article key={project.name} className="flex flex-col rounded-lg border border-line bg-card p-6">
              <h3 className="font-display text-xl font-semibold">{project.name}</h3>
              <p className="text-sm text-subtle">{project.kind}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <ProjectLinks project={project} />
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
