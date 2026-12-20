import { projects } from "../data/profile"
import { Section, Tag } from "./Section"

export function Projects() {
  return (
    <Section id="projects" label="Projects">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.name} className="flex flex-col rounded-lg border border-line bg-card p-5">
            <h3 className="font-semibold">{project.name}</h3>
            <p className="text-sm text-subtle">{project.kind}</p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-4">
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
          </article>
        ))}
      </div>
    </Section>
  )
}
