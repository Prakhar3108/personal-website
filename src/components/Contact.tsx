import { useState, type FormEvent } from "react"
import { profile } from "../data/profile"
import { Section } from "./Section"

type FormStatus = "idle" | "sending" | "sent" | "error"

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setErrorMessage("")

    if (!ACCESS_KEY) {
      setStatus("error")
      setErrorMessage("Contact form is not configured yet. Email me directly below.")
      return
    }

    setStatus("sending")

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `Portfolio message from ${form.name}`,
          from_name: "Portfolio Contact Form",
        }),
      })

      const data = (await response.json()) as { success?: boolean; message?: string }

      if (!response.ok || !data.success) {
        throw new Error(data.message ?? "Something went wrong. Please try again.")
      }

      setStatus("sent")
      setForm({ name: "", email: "", message: "" })
    } catch (err) {
      setStatus("error")
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to send. Please try again or email directly."
      )
    }
  }

  const inputClass =
    "w-full rounded-md border border-line bg-paper px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-subtle focus:border-accent"

  return (
    <Section id="contact" label="Contact" title="Hiring for a product or AI role, or building something interesting? I'd like to hear about it.">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-5">
          <p className="leading-relaxed text-muted">
            Email is the fastest way to reach me. You can also use the form — it lands straight in my inbox.
          </p>
          <dl className="divide-y divide-line rounded-lg border border-line bg-card">
            <div className="p-4">
              <dt className="text-xs uppercase tracking-wider text-subtle">Email</dt>
              <dd className="mt-0.5">
                <a href={`mailto:${profile.email}`} className="font-medium hover:text-accent">{profile.email}</a>
              </dd>
            </div>
            <div className="p-4">
              <dt className="text-xs uppercase tracking-wider text-subtle">Phone</dt>
              <dd className="mt-0.5">
                <a href={`tel:${profile.phone.replace(/-/g, "")}`} className="font-medium hover:text-accent">{profile.phone}</a>
              </dd>
            </div>
            <div className="p-4">
              <dt className="text-xs uppercase tracking-wider text-subtle">Elsewhere</dt>
              <dd className="mt-0.5 flex gap-4">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-accent">LinkedIn ↗</a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-accent">GitHub ↗</a>
              </dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="rounded-lg border border-line bg-card p-6 sm:p-7">
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Name</label>
                <input id="name" type="text" required value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass} placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label>
                <input id="email" type="email" required value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass} placeholder="you@email.com" />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message</label>
              <textarea id="message" required rows={5} value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClass} resize-none`} placeholder="A few lines about the role or project" />
            </div>
          </div>

          <button type="submit" disabled={status === "sending"}
            className="mt-5 w-full rounded-md bg-accent py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          {status === "sent" && (
            <p className="mt-3 text-center text-sm text-accent">Thanks — your message is on its way. I'll reply soon.</p>
          )}
          {status === "error" && <p className="mt-3 text-center text-sm text-red-600">{errorMessage}</p>}
        </form>
      </div>
    </Section>
  )
}
