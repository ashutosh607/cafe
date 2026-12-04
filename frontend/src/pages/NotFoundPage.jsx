import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import SeoHead from '../components/SeoHead'
import SectionLabel from '../components/SectionLabel'

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#171612] px-6 py-28 text-[var(--color-ink-dark-body)]">
      <SeoHead
        title="Page Not Found — Slowhour Café"
        description="The page you are looking for could not be found. Return to Slowhour Café or explore our menu."
        path="/404"
      />

      <div className="mx-auto max-w-lg text-center">
        <SectionLabel text="404 ERROR" light centered />
        <h1 className="mt-5 font-serif text-4xl font-normal text-[var(--color-ink-dark-heading)] sm:text-6xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-ink-dark-body)]">
          Looks like this table isn’t set yet. Head back to our homepage or
          browse the menu.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 bg-[#795437] px-6 py-3 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#8E6544] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink-dark-accent)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/menu"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#E6C18E]/50 px-6 py-3 text-[length:var(--text-eyebrow)] font-medium uppercase tracking-[0.16em] text-[var(--color-ink-dark-heading)] transition-colors hover:border-[#E6C18E] hover:text-[var(--color-ink-dark-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink-dark-accent)]"
          >
            <span>Explore Menu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  )
}
