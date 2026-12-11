import { useState } from 'react'
import { BatteryCharging, BookOpen, Brain, Gamepad2, Quote, RefreshCw, Smile, Sparkles } from 'lucide-react'
import EmptyState from '../common/EmptyState'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'

const QUICK_MOODS = [
  '🤔 "হোমওয়ার্ক কি নিজে নিজে শেষ হয়ে যাওয়ার কোনো আপডেট আসছে?"',
  '🥪 "টিফিনে আজ কী আছে, সেটাই আজকের সবচেয়ে বড় গবেষণা!"',
  '⚽ "৫ মিনিট খেলা মানে আসলে কমপক্ষে ২ ঘণ্টা!"',
  '💼 "ভবিষ্যতের সিইও হতে গেলে কি নামতা মুখস্থ করতে হয়?"',
  '😴 "বই খুললেই চোখে ঘুম আসার কারণ এখনো বিজ্ঞানীরা খুঁজে পায়নি!"',
]

function getMeterFeedback(energy) {
  if (energy >= 80) {
    return 'সুপারচার্জড! ⚽ এখন ২ ঘণ্টা টানা খেলার জন্য একদম রেডি!'
  }
  if (energy >= 50) {
    return 'মুড ভালো আছে 😎 — একটা চিপস পেলেই সিইও মোডে চলে যাবো!'
  }
  if (energy >= 25) {
    return 'সতর্কতা ⚠️: হোমওয়ার্কের কথা শুনেই ব্যাটারি কমে যাচ্ছে...'
  }
  return 'জরুরি অবস্থা 😴: চোখ বন্ধ হয়ে আসছে! দ্রুত টিফিন ও খেলাধুলা দরকার!'
}

export default function FunCornerSection({ funContents = [] }) {
  const [spotlightIndex, setSpotlightIndex] = useState(0)
  const [moodIndex, setMoodIndex] = useState(0)
  const [energy, setEnergy] = useState(75)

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
              <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl bg-navy-950 p-6 text-white shadow-lg transition-all duration-300 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-sky-200">
                    <Quote className="h-3.5 w-3.5" />
                    {spotlightItem.label}
                  </span>
                  {funContents.length > 1 && (
                    <button
                      type="button"
                      onClick={handleNextQuote}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:bg-white/20 active:scale-95"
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

              <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
                <div className="card-surface flex flex-col justify-between gap-4 rounded-2xl border-sky-border bg-white p-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-tint text-navy-900">
                      <Brain className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-navy-700">
                        তাহিমের মাথায় এখন কী চলছে? ⚡
                      </p>
                      <p className="mt-1.5 font-serif text-sm font-medium leading-relaxed text-navy-950">
                        {QUICK_MOODS[moodIndex]}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMoodIndex((prev) => (prev + 1) % QUICK_MOODS.length)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-navy-800 active:scale-97"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    মাথার খবর বদলাও 🔄
                  </button>
                </div>

                <div className="card-surface flex flex-col justify-between gap-4 rounded-2xl border-sky-border bg-white p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-700">
                        <BatteryCharging className="h-4 w-4" />
                        তাহিমের এনার্জি মিটার 📊
                      </span>
                      <span className="rounded-full bg-sky-soft px-2.5 py-0.5 text-xs font-bold text-navy-900">
                        {energy}%
                      </span>
                    </div>

                    <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ease-out ${
                          energy >= 50 ? 'bg-navy-800' : 'bg-amber-500'
                        }`}
                        style={{ width: `${energy}%` }}
                      />
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                      {getMeterFeedback(energy)}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setEnergy((prev) => Math.max(5, prev - 25))}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-navy-900 transition-all hover:bg-slate-100 active:scale-97"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      হোমওয়ার্ক দাও 📚
                    </button>
                    <button
                      type="button"
                      onClick={() => setEnergy((prev) => Math.min(100, prev + 25))}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-3 py-2 text-xs font-semibold text-white transition-all hover:bg-navy-800 active:scale-97"
                    >
                      <Gamepad2 className="h-3.5 w-3.5" />
                      টিফিন ও খেলা ⚽
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
