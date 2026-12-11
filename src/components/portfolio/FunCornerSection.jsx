import { useState } from 'react'
import { Quote, RefreshCw, Smile } from 'lucide-react'
import EmptyState from '../common/EmptyState'
import SectionHeading from '../common/SectionHeading'

export default function FunCornerSection({ funContents = [] }) {
  const [spotlightIndex, setSpotlightIndex] = useState(0)

  const safeIndex = funContents.length > 0 ? spotlightIndex % funContents.length : 0
  const spotlightItem = funContents[safeIndex]

  const handleNextQuote = () => {
    if (funContents.length <= 1) return
    setSpotlightIndex((prev) => (prev + 1) % funContents.length)
  }

  return (
    <section
      id="fun-corner"
      className="border-b border-slate-200/80 bg-sky-soft/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Fun Corner"
          title="Serious Executive Thoughts from Class 3"
          subtitle="A small collection of very important life updates, official titles, and homework survival strategies."
          centered
        />

        {funContents.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              icon={Smile}
              title="Comedy Department on Tiffin Break"
              description="New humorous notes are being drafted in the Admin Dashboard."
            />
          </div>
        ) : (
          <div className="mt-10 space-y-8">
            <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl bg-navy-950 p-6 text-white shadow-lg sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
                  <Quote className="h-3.5 w-3.5" />
                  {spotlightItem.label}
                </span>
                {funContents.length > 1 && (
                  <button
                    type="button"
                    onClick={handleNextQuote}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Next Fun Note ({safeIndex + 1}/{funContents.length})
                  </button>
                )}
              </div>

              <p className="mt-5 font-serif text-xl leading-relaxed text-white sm:text-2xl">
                &ldquo;{spotlightItem.content}&rdquo;
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {funContents.map((item, idx) => (
                <article
                  key={item.id}
                  onClick={() => setSpotlightIndex(idx)}
                  className={`card-surface card-surface-hover cursor-pointer rounded-2xl p-6 ${
                    idx === safeIndex ? 'ring-2 ring-navy-700/20 border-sky-border' : ''
                  }`}
                >
                  <span className="inline-block rounded-full border border-sky-border bg-sky-soft px-3 py-1 text-xs font-semibold text-navy-800">
                    {item.label}
                  </span>
                  <p className="mt-4 font-serif text-base leading-relaxed text-navy-950">
                    {item.content}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
