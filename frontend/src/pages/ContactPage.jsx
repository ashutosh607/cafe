import { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'
import VisitUsSection from '../components/home/VisitUsSection'
import SectionLabel from '../components/SectionLabel'
import RevealHeading from '../components/RevealHeading'
import SeoHead from '../components/SeoHead'
import { siteConfig } from '../data/siteConfig'
import { buildContactEmail } from '../utils/contactEmail'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return
    setSubmitted(true)
  }

  return (
    <main className="pt-20 bg-[#F4EFE6]">
      <SeoHead
        title="Visit & Contact Us — Slowhour Café"
        description="Find Slowhour Café’s address, opening hours, phone, email, and directions, or send us a quick message."
        path="/contact"
      />
      <VisitUsSection headingTag="h1" />

      {/* Simple Neighbourhood Note Form */}
      <section className="bg-[#FAF7F2] text-[#30251E] border-t border-[#30251E]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          <div className="text-center">
            <SectionLabel text="DROP A NOTE" centered />
            <RevealHeading
              lines={['Questions or Group Visits?']}
              className="mt-4 font-serif text-3xl font-normal text-[#30251E] sm:text-4xl"
            />
            <p className="mt-3 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-light-body)]">
              Write a note, then open it in your email app to send it to the café.
            </p>
          </div>

          {submitted ? (
            <div className="mt-10 border border-[#795437]/30 bg-[#F4EFE6] p-8 text-center" role="status">
              <CheckCircle2 className="mx-auto h-8 w-8 text-[var(--color-ink-light-accent)]" />
              <h3 className="mt-3 font-serif text-2xl text-[var(--color-ink-light-heading)]">
                Your email draft is ready, {form.name}
              </h3>
              <p className="mt-2 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-light-body)]">
                Your message hasn’t been sent yet. Open your email app to review
                and send it. You can also email {siteConfig.contact.email} directly.
              </p>
              <a className="contact-email-action" href={buildContactEmail(siteConfig.contact.email, form)}>Open email app <Send size={16} aria-hidden="true" /></a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false)
                }}
                className="mt-6 border border-[#795437] px-5 py-2 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-wider text-[var(--color-ink-light-accent)] hover:bg-[#795437] hover:text-[#FAF7F2] transition-colors"
              >
                Edit your note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[length:var(--text-eyebrow)] font-medium uppercase tracking-wider text-[var(--color-ink-light-accent)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    pattern=".*\S.*"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ananya Sharma"
                    className="mt-2 w-full border border-[#30251E]/25 bg-[#F4EFE6] px-4 py-3 text-[length:var(--text-body)] text-[var(--color-ink-light-heading)] placeholder:text-[var(--color-ink-light-muted)] focus:border-[#795437] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[length:var(--text-eyebrow)] font-medium uppercase tracking-wider text-[var(--color-ink-light-accent)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="mt-2 w-full border border-[#30251E]/25 bg-[#F4EFE6] px-4 py-3 text-[length:var(--text-body)] text-[var(--color-ink-light-heading)] placeholder:text-[var(--color-ink-light-muted)] focus:border-[#795437] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-msg"
                  className="block text-[length:var(--text-eyebrow)] font-medium uppercase tracking-wider text-[var(--color-ink-light-accent)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  maxLength={2000}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Ask about menu items, group seating, or anything else..."
                  className="mt-2 w-full border border-[#30251E]/25 bg-[#F4EFE6] px-4 py-3 text-[length:var(--text-body)] text-[var(--color-ink-light-heading)] placeholder:text-[var(--color-ink-light-muted)] focus:border-[#795437] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 bg-[#795437] px-6 py-3.5 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#5E4029]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Prepare email</span>
              </button>
              <p className="contact-form-note">This opens a draft in your email app. Nothing is sent from this form.</p>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
