import { profile } from "../data/profile"
import { Section } from "./Section"

export function Education() {
  const { education } = profile
  return (
    <Section id="education" label="Education">
      <div className="grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-8">
        <p className="pt-0.5 text-sm text-subtle">{education.years}</p>
        <div>
          <h3 className="font-semibold">{education.school}</h3>
          <p className="mt-1 text-[0.95rem] text-muted">
            {education.degree} · CGPA {education.cgpa}
          </p>
          <p className="mt-1 text-sm text-subtle">{education.school12}</p>
        </div>
      </div>
    </Section>
  )
}
