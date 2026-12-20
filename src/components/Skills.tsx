import { achievements, leadership, skills } from "../data/profile"
import { Section } from "./Section"

export function Skills() {
  return (
    <>
      <Section id="skills" label="Skills">
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="border-b border-line pb-2 font-semibold">{group.category}</h3>
              <ul className="mt-3 space-y-1.5">
                {group.skills.map((skill) => (
                  <li key={skill} className="text-sm text-muted">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="leadership" label="Leadership & recognition">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="border-b border-line pb-2 font-semibold">Leadership</h3>
            <ul className="mt-4 space-y-4">
              {leadership.map((item) => (
                <li key={item.title}>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="border-b border-line pb-2 font-semibold">Achievements</h3>
            <ul className="mt-4 space-y-3">
              {achievements.map((item) => (
                <li key={item} className="relative pl-4 text-sm leading-relaxed text-muted">
                  <span className="absolute top-[0.6em] left-0 h-1 w-1 rounded-full bg-subtle" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  )
}
