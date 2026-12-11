import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'

export default function WelcomeIntro({ avatarUrl = '/images/tahim-boss.jpg', name = 'তাহিম' }) {
  const [phase, setPhase] = useState('visible') // 'visible' -> 'exiting' -> 'done'

  useEffect(() => {
    const exitTimer = setTimeout(() => setPhase('exiting'), 1750)
    const doneTimer = setTimeout(() => setPhase('done'), 2150)
    return () => {
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-sky-soft via-white to-sky-tint/85 px-6 transition-all duration-400 ease-out ${
        phase === 'exiting' ? 'pointer-events-none -translate-y-3 opacity-0' : 'opacity-100'
      }`}
    >
      <div className="bg-editorial-dots pointer-events-none absolute inset-0 opacity-70" />

      <div className="animate-splash-pop relative flex flex-col items-center text-center">
        <div className="relative">
          <span className="animate-soft-ring absolute -inset-3 rounded-3xl border-2 border-sky-300" />
          <div className="relative h-24 w-24 overflow-hidden rounded-3xl border-2 border-sky-border bg-white p-1 shadow-lg sm:h-28 sm:w-28">
            <img
              src={avatarUrl || '/images/tahim-boss.jpg'}
              alt={name}
              className="h-full w-full rounded-2xl object-cover object-top"
            />
          </div>
          <span className="absolute -right-2 -bottom-2 flex h-8 w-8 items-center justify-center rounded-xl border border-sky-border bg-white text-base shadow-sm">
            🚀
          </span>
        </div>

        <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-sky-border bg-white/95 px-3.5 py-1 text-xs font-bold text-navy-800 shadow-2xs">
          <Sparkles className="h-3.5 w-3.5 text-navy-700" />
          <span>৩য় শ্রেণির হেডকোয়ার্টার খুলছে...</span>
        </div>

        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
          হ্যালো! আমি {name} <span className="animate-wave-hand">👋</span>
        </h2>

        <p className="mt-1.5 font-serif text-sm text-slate-600 italic sm:text-base">
          হোমওয়ার্ক লুকানো হচ্ছে... ফাঁকিবাজি দুনিয়ায় স্বাগতম! 🤫📚
        </p>

        <div className="mt-5 h-2 w-52 overflow-hidden rounded-full border border-sky-border bg-white/90 p-0.5 shadow-2xs">
          <div className="animate-splash-progress h-full rounded-full bg-gradient-to-r from-navy-800 via-sky-500 to-navy-700" />
        </div>
      </div>
    </div>
  )
}
