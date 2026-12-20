import { experience } from "../data/profile"
import { Section, Tag } from "./Section"

export function Experience() {
  return (
    <Section id="experience" label="Experience" title="Shipping AI into real workflows — at a consulting firm, an enterprise, and a product team.">
      <ol className="space-y-12">
        {experience.map((job) => (
          <li key={job.company} className="grid gap-2 sm:grid-cols-[150px_1fr] sm:gap-8">
            <p className="pt-1 text-sm text-subtle">{job.period}</p>
            <article>
              <h3 className="text-lg font-semibold">
                {job.company}
                <span className="font-normal text-muted"> · {job.role}</span>
              </h3>
              <p className="mt-1 text-sm text-subtle">{job.context}</p>
              <ul className="mt-4 space-y-2.5">
                {job.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 48)} className="relative pl-4 text-[0.95rem] leading-relaxed text-muted">
                    <span className="absolute top-[0.7em] left-0 h-1 w-1 rounded-full bg-subtle" />
                    {bullet}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  )
}
