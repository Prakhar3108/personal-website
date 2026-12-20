import { principles, profile } from "../data/profile"

export function About() {
  return (
    <section id="about" className="border-t border-line px-6 py-20 sm:py-24">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[180px_1fr] md:gap-12">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">About</p>
        <div>
          <h2 className="max-w-2xl font-display text-2xl leading-snug font-semibold sm:text-3xl">
            Somewhere between the user's problem and the model's output.
          </h2>
          <div className="mt-6 max-w-2xl space-y-4 leading-relaxed text-muted">
            <p>
              My background is mathematics and computing, and most of my work so far has been turning
              repetitive, manual workflows into AI products: a benchmarking agent and a deck-search
              assistant for consulting teams, form auto-fill from uploaded documents, and invoice
              matching for finance users.
            </p>
            <p>
              I like working close to both sides — understanding what users actually do day to day and
              what's worth building, and being technical enough to build it with engineering teams,
              measure it, and make it reliable.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {principles.map((p, i) => (
              <div key={p.title}>
                <p className="font-display text-sm font-semibold text-subtle">0{i + 1}</p>
                <h3 className="mt-1 font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 rounded-lg border border-line bg-card p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-semibold">{profile.education.school}</p>
              <p className="mt-0.5 text-sm text-muted">
                {profile.education.degree} · CGPA {profile.education.cgpa}
              </p>
              <p className="mt-0.5 text-sm text-subtle">{profile.education.school12}</p>
            </div>
            <p className="shrink-0 text-sm text-subtle">{profile.education.years}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
