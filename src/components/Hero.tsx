import { profile, stats } from "../data/profile"

export function Hero() {
  return (
    <section id="top" className="px-6 pt-36 pb-20 sm:pt-44 sm:pb-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          <span className="text-ink">{profile.name}</span> · {profile.role}
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.12] font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem]">
          {profile.headline}
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">{profile.summary}</p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#experience"
            className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            See my work
          </a>
          <a
            href={profile.resumeUrl}
            download
            className="rounded-md border border-line bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:border-ink/30"
          >
            Download CV
          </a>
          <span className="mx-1 hidden h-5 w-px bg-line sm:block" />
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="px-2 py-2.5 text-sm text-muted hover:text-ink">
            LinkedIn ↗
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="px-2 py-2.5 text-sm text-muted hover:text-ink">
            GitHub ↗
          </a>
        </div>

        <p className="mt-8 text-sm text-subtle">
          {profile.education.degree} · {profile.education.school} · {profile.location}
        </p>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.value} className="bg-card p-5 sm:p-6">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-3xl font-semibold tracking-tight">{stat.value}</dd>
              <dd className="mt-2 text-sm leading-snug text-muted">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
