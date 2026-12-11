import { useState } from 'react'
import { Brain, Quote, RefreshCw, Smile, Sparkles } from 'lucide-react'
import EmptyState from '../common/EmptyState'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'

const QUICK_MOODS = [
  '🤔 "হোমওয়ার্ক কি নিজে নিজে শেষ হয়ে যাওয়ার কোনো আপডেট আসছে?"',
  '🥪 "টিফিনে আজ কী আছে, সেটাই আজকের সবচেয়ে বড় গবেষণা!"',
  '⚽ "৫ মিনিট খেলা মানে আসলে কমপক্ষে ২ ঘণ্টা!"',
  '💼 "ভবিষ্যতের সিইও হতে গেলে কি নামতা মুখস্থ করা বাধ্যতামূলক?"',
  '😴 "বই খুললেই চোখে ঘুম আসার কারণ এখনো বিজ্ঞানীরা খুঁজে পায়নি!"',
]

export default function FunCornerSection({ funContents = [] }) {
  const [spotlightIndex, setSpotlightIndex] = useState(0)
  const [moodIndex, setMoodIndex] = useState(0)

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
        <Reveal>
          <SectionHeading
            eyebrow="মজার কর্নার 🎉"
            title="৩য় শ্রেণি থেকে কিছু অত্যন্ত গুরুত্বপূর্ণ(!) চিন্তা"
            subtitle="হোমওয়ার্ক বাঁচানোর কৌশল, অফিশিয়াল কল্পনা আর প্রতিদিনের হাস্যকর সব আপডেট!"
            centered
          />

          {funContents.length === 0 ? (
            <div className="mt-10">
              <EmptyState
                icon={Smile}
                title="কমেডি বিভাগ এখন টিফিন ব্রেকে আছে! 🍪"
                description="অ্যাডমিন ড্যাশবোর্ড থেকে নতুন মজার কথা যোগ করা হচ্ছে।"
              />
            </div>
          ) : (
            <div className="mt-10 space-y-8">
              <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl bg-navy-950 p-6 text-white shadow-lg sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-sky-200">
                    <Quote className="h-3.5 w-3.5" />
                    {spotlightItem.label}
                  </span>
                  {funContents.length > 1 && (
                    <button
                      type="button"
                      onClick={handleNextQuote}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:bg-white/20 active:scale-97"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      আরেকটা মজার কথা 🎲 ({safeIndex + 1}/{funContents.length})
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

              <div className="card-surface mx-auto flex max-w-3xl flex-col items-start justify-between gap-4 rounded-2xl border-sky-border bg-white p-5 sm:flex-row sm:items-center sm:p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-tint text-navy-900">
                    <Brain className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-navy-700">
                      তাহিমের মাথায় এখন কী চলছে? ⚡
                    </p>
                    <p className="mt-1 font-serif text-sm font-medium text-navy-950 sm:text-base">
                      {QUICK_MOODS[moodIndex]}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMoodIndex((prev) => (prev + 1) % QUICK_MOODS.length)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-navy-800 active:scale-97"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  মাথার খবর দেখো 🔄
                </button>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
