import { useState } from "react"
import { profile } from "../data/profile"
import { Section } from "./Section"

export function Resume() {
  const [showPreview, setShowPreview] = useState(false)

  return (
    <Section id="resume" label="Resume">
      <div className="overflow-hidden rounded-lg border border-line bg-card">
        <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-9 items-center justify-center rounded border border-line bg-paper text-[10px] font-semibold text-subtle">
              PDF
            </span>
            <div>
              <p className="font-medium">Prakhar Garg, Resume (PDF)</p>
              <p className="text-sm text-subtle">One page · experience, projects and skills</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className="rounded-md border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-ink/30"
            >
              {showPreview ? "Hide preview" : "Preview"}
            </button>
            <a
              href={profile.resumeUrl}
              download
              className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper transition-opacity hover:opacity-85"
            >
              Download PDF
            </a>
          </div>
        </div>

        {showPreview && (
          <iframe
            src={`${profile.resumeUrl}#toolbar=0&navpanes=0&view=FitH`}
            title="Resume preview"
            className="h-[min(80vh,900px)] w-full border-t border-line bg-white"
          />
        )}
      </div>
    </Section>
  )
}
