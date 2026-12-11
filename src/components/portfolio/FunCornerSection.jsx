import { useState } from 'react'
import {
  AlertTriangle,
  BatteryCharging,
  BookOpen,
  Brain,
  Gamepad2,
  Quote,
  RefreshCw,
  ShieldCheck,
  Smile,
  Sparkles,
  Wand2,
} from 'lucide-react'
import EmptyState from '../common/EmptyState'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'

const QUICK_MOODS = [
  '🤔 "হোমওয়ার্ক কি নিজে নিজে হয়ে যাওয়ার কোনো AI আপডেট আসছে?"',
  '🥪 "পড়া মুখস্থের চেয়ে টিফিনের রুটিনটাই বেশি ভালো মুখস্থ!"',
  '⚽ "আম্মুর কাছে ৫ মিনিট মানে আমার ঘড়িতে ২ ঘণ্টা!"',
  '😴 "বইয়ের মলাট খুললেই চোখে ঘুম আসার রোগটা কবে সারবে?"',
  '💼 "সিইও হতে গেলে কি সত্যিই অঙ্ক করতে হয়? 😰"',
]

const EXCUSES = [
  '🍃 "স্যার, খাতাটা কাল টেবিলেই ছিল — মনে হয় বাতাসে উড়ে গেছে!"',
  '🐈 "একটা বিড়াল আমার পেন্সিল নিয়ে দৌড় দিয়েছে, তাই লেখা হয়নি!"',
  '🛸 "হোমওয়ার্ক খাতাটা রহস্যজনকভাবে ব্যাগের ভেতর অদৃশ্য হয়ে গেছে!"',
  '🔋 "আমার মস্তিষ্ক এখন সফটওয়্যার আপডেট নিচ্ছে — কাল হোমওয়ার্ক হবে!"',
  '📅 "আজকে মনে হচ্ছে শনিবার, তাই আজকে পড়ার মুড নেই!"',
]

const FUN_CARD_PALETTES = [
  {
    bg: 'border-sky-200/90 bg-gradient-to-br from-white via-sky-50/70 to-sky-100/55',
    badge: 'border-sky-200 bg-sky-100/80 text-navy-900',
    accent: 'bg-sky-400',
  },
  {
    bg: 'border-indigo-200/80 bg-gradient-to-br from-white via-indigo-50/55 to-sky-50/60',
    badge: 'border-indigo-200 bg-indigo-100/70 text-navy-900',
    accent: 'bg-indigo-400',
  },
  {
    bg: 'border-amber-200/80 bg-gradient-to-br from-white via-amber-50/60 to-orange-50/45',
    badge: 'border-amber-200 bg-amber-100/75 text-navy-900',
    accent: 'bg-amber-400',
  },
  {
    bg: 'border-teal-200/80 bg-gradient-to-br from-white via-teal-50/55 to-sky-50/55',
    badge: 'border-teal-200 bg-teal-100/75 text-navy-900',
    accent: 'bg-teal-400',
  },
]

function getMeterFeedback(energy) {
  if (energy >= 80) {
    return 'সুপারচার্জড! ⚽ এখন ২ ঘণ্টা টানা ফাঁকিবাজি ও খেলার জন্য রেডি!'
  }
  if (energy >= 50) {
    return 'মুড দারুণ 😎 — একটা বিস্কুট দিলেই পড়ার ভান করতে পারবো!'
  }
  if (energy >= 25) {
    return 'সতর্কতা ⚠️: হোমওয়ার্কের কথা শুনেই ব্যাটারি নেমে যাচ্ছে...'
  }
  return 'বিপদ সংকেত 😴: বই দেখে চোখ বন্ধ হয়ে আসছে! দ্রুত খেলাধুলা দরকার!'
}

export default function FunCornerSection({ funContents = [] }) {
  const [spotlightIndex, setSpotlightIndex] = useState(0)
  const [moodIndex, setMoodIndex] = useState(0)
  const [excuseIndex, setExcuseIndex] = useState(0)
  const [energy, setEnergy] = useState(75)
  const [ammuMode, setAmmuMode] = useState(false)

  const safeIndex = funContents.length > 0 ? spotlightIndex % funContents.length : 0
  const spotlightItem = funContents[safeIndex]

  const handleNextQuote = () => {
    if (funContents.length <= 1) return
    setSpotlightIndex((prev) => (prev + 1) % funContents.length)
  }

  return (
    <section
      id="fun-corner"
      className="relative overflow-hidden border-b border-slate-200/80 bg-sky-soft/60 py-16 sm:py-24"
    >
      <div
        className="bg-editorial-dots pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="মজার কর্নার 🎉"
            title="ফাঁকিবাজি বিভাগ থেকে গুরুত্বপূর্ণ(!) ঘোষণা"
            subtitle="হোমওয়ার্ক বাঁচানোর গোপন কৌশল, অফিশিয়াল অজুহাত আর ৩য় শ্রেণির হাস্যকর সব আপডেট!"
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
              <div className="card-surface card-surface-hover mx-auto max-w-3xl overflow-hidden rounded-2xl border-sky-border bg-gradient-to-br from-sky-100/85 via-white to-indigo-100/75 p-6 text-navy-950 shadow-sm sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-sky-border bg-white px-3.5 py-1 text-xs font-semibold text-navy-800 shadow-2xs">
                    <Quote className="h-3.5 w-3.5 text-navy-700" />
                    {spotlightItem.label}
                  </span>
                  {funContents.length > 1 && (
                    <button
                      type="button"
                      onClick={handleNextQuote}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-navy-800 active:scale-95"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      আরেকটা মজার কথা 🎲 ({safeIndex + 1}/{funContents.length})
                    </button>
                  )}
                </div>

                <p
                  key={spotlightItem.id || safeIndex}
                  className="animate-text-swap mt-5 font-serif text-xl leading-relaxed text-navy-950 sm:text-2xl"
                >
                  &ldquo;{spotlightItem.content}&rdquo;
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {funContents.map((item, idx) => {
                  const palette = FUN_CARD_PALETTES[idx % FUN_CARD_PALETTES.length]
                  const isSelected = idx === safeIndex

                  return (
                    <article
                      key={item.id}
                      onClick={() => setSpotlightIndex(idx)}
                      className={`card-surface card-surface-hover group relative cursor-pointer overflow-hidden rounded-2xl p-5 ${
                        palette.bg
                      } ${isSelected ? 'ring-2 ring-navy-800/25' : ''}`}
                    >
                      <span
                        className={`absolute top-0 right-0 left-0 h-1 transition-transform duration-300 ${
                          palette.accent
                        } ${
                          isSelected
                            ? 'scale-x-100'
                            : 'origin-left scale-x-35 group-hover:scale-x-100'
                        }`}
                        aria-hidden="true"
                      />

                      <span
                        className={`mt-1 inline-block rounded-full border px-3 py-1 text-xs font-semibold transition-transform duration-200 group-hover:scale-105 ${palette.badge}`}
                      >
                        {item.label}
                      </span>
                      <p className="mt-4 font-serif text-base leading-relaxed text-navy-950">
                        {item.content}
                      </p>
                    </article>
                  )
                })}
              </div>

              <div className="grid gap-5 lg:grid-cols-3">
                <div className="card-surface card-surface-hover group flex flex-col justify-between gap-4 rounded-2xl border-sky-200/90 bg-gradient-to-br from-white via-sky-50/75 to-sky-100/50 p-6">
                  <div className="flex items-start gap-3">
                    <div className="card-icon-motion flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-navy-900">
                      <Brain className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-navy-700">
                        তাহিমের মাথায় এখন কী চলছে? ⚡
                      </p>
                      <p
                        key={moodIndex}
                        className="animate-text-swap mt-1.5 font-serif text-sm font-medium leading-relaxed text-navy-950"
                      >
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

                <div className="card-surface card-surface-hover group flex flex-col justify-between gap-4 rounded-2xl border-indigo-200/85 bg-gradient-to-br from-white via-indigo-50/55 to-sky-50/60 p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-700">
                        <BatteryCharging className="card-icon-motion h-4 w-4" />
                        তাহিমের এনার্জি মিটার 📊
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-navy-900 shadow-2xs">
                        {energy}%
                      </span>
                    </div>

                    <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-white/90 ring-1 ring-slate-200/80">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ease-out ${
                          energy >= 50
                            ? 'bg-gradient-to-r from-navy-900 to-navy-600'
                            : 'bg-gradient-to-r from-amber-500 to-orange-400'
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
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-navy-900 transition-all hover:bg-slate-50 active:scale-97"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      হোমওয়ার্ক 📚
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

                <div className="card-surface card-surface-hover group flex flex-col justify-between gap-4 rounded-2xl border-amber-200/85 bg-gradient-to-br from-white via-amber-50/55 to-orange-50/40 p-6">
                  <div className="flex items-start gap-3">
                    <div className="card-icon-motion flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-navy-900">
                      <Wand2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-navy-700">
                        ফাঁকিবাজি অজুহাত জেনারেটর 🎭
                      </p>
                      <p
                        key={excuseIndex}
                        className="animate-text-swap mt-1.5 font-serif text-sm font-medium leading-relaxed text-navy-950"
                      >
                        {EXCUSES[excuseIndex]}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setExcuseIndex((prev) => (prev + 1) % EXCUSES.length)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-navy-800 active:scale-97"
                  >
                    <Wand2 className="h-3.5 w-3.5" />
                    নতুন অজুহাত বানাও 🎲
                  </button>
                </div>
              </div>

              <div
                className={`card-surface card-surface-hover mx-auto flex max-w-3xl flex-col items-start justify-between gap-4 rounded-2xl p-5 transition-colors duration-300 sm:flex-row sm:items-center sm:p-6 ${
                  ammuMode
                    ? 'border-emerald-200 bg-gradient-to-r from-emerald-50/90 via-white to-teal-50/80'
                    : 'border-rose-200/80 bg-gradient-to-r from-rose-50/75 via-white to-amber-50/70'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      ammuMode
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {ammuMode ? (
                      <ShieldCheck className="h-5 w-5" />
                    ) : (
                      <AlertTriangle className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-navy-800">
                      {ammuMode
                        ? 'সুশীল ও মনোযোগী ছাত্র মোড চালু 😇📚'
                        : 'ফাঁকিবাজ সেফটি বাটন (হঠাৎ আম্মু রুমে ঢুকলে চাপুন!) 🚨'}
                    </p>
                    <p
                      key={ammuMode ? 'ammu-on' : 'ammu-off'}
                      className="animate-text-swap mt-1 font-serif text-sm font-medium text-navy-950"
                    >
                      {ammuMode
                        ? '"২+২=৪, ৪+৪=৮... দেখো আম্মু, আমি একদম মন দিয়ে পড়ছি! 📖😇"'
                        : '"আপাতত বই বন্ধ! খেলা, টিফিন আর গল্পগুজব মোড চলছে... 🎮⚽"'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setAmmuMode((prev) => !prev)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all active:scale-96 ${
                    ammuMode
                      ? 'bg-emerald-600 hover:bg-emerald-700'
                      : 'bg-rose-500 hover:bg-rose-600'
                  }`}
                >
                  {ammuMode ? 'আম্মু চলে গেছে 😮‍💨' : 'আম্মু আসছে! 🚨'}
                </button>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
