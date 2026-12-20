import { experience } from "../data/profile"
import { Section } from "./Section"

export function Experience() {
  return (
    <Section id="experience" label="Experience">
      <ol className="space-y-10">
        {experience.map((job) => (
          <li key={job.company} className="grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-8">
            <p className="pt-0.5 text-sm text-subtle">{job.period}</p>
            <article>
              <h3 className="font-semibold">
                {job.company}
                <span className="font-normal text-muted"> · {job.role}</span>
              </h3>
              <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-muted">{job.summary}</p>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  )
}
