import type { ReactNode } from "react"

type SectionProps = {
  id: string
  label: string
  title?: string
  children: ReactNode
}

export function Section({ id, label, title, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-line px-6 py-20 sm:py-24">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[180px_1fr] md:gap-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent md:sticky md:top-24">
            {label}
          </p>
        </div>
        <div>
          {title && (
            <h2 className="mb-10 max-w-2xl font-display text-2xl leading-snug font-semibold sm:text-3xl">
              {title}
            </h2>
          )}
          {children}
        </div>
      </div>
    </section>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-line bg-paper px-2 py-0.5 text-xs text-muted">
      {children}
    </span>
  )
}
