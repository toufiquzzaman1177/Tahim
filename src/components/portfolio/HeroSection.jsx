import { useEffect, useState } from 'react'
import {
  AlarmClock,
  ArrowRight,
  BookOpen,
  Briefcase,
  Cookie,
  MapPin,
  MessageCircle,
  RefreshCw,
  School,
  Sparkles,
} from 'lucide-react'
import Avatar from '../common/Avatar'

const HERO_NOTICES = [
  '⚠️ গোপন তথ্য: আম্মু ডাকলেই দৌড়ে বই খুলে বসি, আর আম্মু চলে গেলেই আবার খেলা শুরু! 🤫📚',
  '🎒 বিশেষ আপডেট: হোমওয়ার্কের খাতাটা এখনো ব্যাগের ভেতর শান্তিতে ঘুমাচ্ছে! 😴',
  '🍪 জরুরি মিটিং: ১ম পিরিয়ড থেকেই টিফিন ব্রেকের জন্য মন পড়ে থাকে! 🔔',
]

const STATUS_TICKER = [
  '📚 হোমওয়ার্ক: পরের সপ্তাহের জন্য মুলতুবি',
  '🤕 স্কুলে না যাওয়ার নতুন নাটক চলছে...',
  '🔔 ১ম পিরিয়ড থেকেই টিফিনের ঘণ্টার অপেক্ষা',
  '😴 বই খুললেই হাই তোলা অটোমেটিক চালু',
  '💼 বর্তমান পদবি: নিজের কল্পনার সিইও (ছুটি বিভাগ)',
  '🍪 পড়া মুখস্থের চেয়ে বিস্কুটের হিসাব বেশি মনে থাকে',
]

const QUICK_REALITY = [
  { icon: AlarmClock, label: 'সকাল', value: 'স্কুলে না যাওয়ার পেট ব্যথার নাটক 🤕' },
  { icon: Cookie, label: 'টিফিন', value: '১ম পিরিয়ড থেকেই ঘণ্টার অপেক্ষা 🔔' },
  { icon: BookOpen, label: 'পড়াশোনা', value: 'বই খুললেই ঘুম চলে আসে 😴' },
]

export default function HeroSection({ profile }) {
  const [funnyMode, setFunnyMode] = useState(false)
  const [noticeIndex, setNoticeIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setNoticeIndex((prev) => (prev + 1) % HERO_NOTICES.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  const name = profile?.name || 'তাহিম'
  const className = profile?.class_name || '৩য় শ্রেণি'
  const school = profile?.school || 'পাবনা জিলা স্কুল'
  const location = profile?.location || 'Bansherbada, ঈশ্বরদী, পাবনা'
  const tagline =
    profile?.tagline || '৩য় শ্রেণির ছাত্র। ভবিষ্যতের সিইও। আপাতত হোমওয়ার্ক এড়িয়ে চলতে ব্যস্ত! 😅'
  const heroIntro =
    profile?.hero_intro ||
    'আমার নিজের ইন্টারনেট দুনিয়ায় স্বাগতম! সকালবেলা ঘুম থেকে উঠে স্কুলে দৌড়ানো, টিফিনের সেরা পরিকল্পনা করা আর বড় বড় স্বপ্নের মাঝেও আমি এই ওয়েবসাইটটা চালাচ্ছি।'

  const hasCustomUploadedAvatar = Boolean(profile?.avatar_path)
  const displayAvatar =
    !hasCustomUploadedAvatar && funnyMode
      ? '/images/tahim-funny.jpg'
      : profile?.avatar_url || '/images/tahim-boss.jpg'

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-sky-soft via-white to-white"
    >
      <div
        className="bg-editorial-dots pointer-events-none absolute inset-0 opacity-75"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-18 lg:px-8 lg:py-22">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div
              className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-sky-border bg-gradient-to-r from-white via-sky-soft to-white px-4 py-1.5 text-xs font-semibold text-navy-800 shadow-2xs transition-transform duration-200 hover:scale-[1.02]"
              style={{ animationDelay: '0ms' }}
            >
              <Sparkles className="h-3.5 w-3.5 animate-pulse text-navy-600" />
              <span>🎒 ৩য় শ্রেণির ফাঁকিবাজ হেডকোয়ার্টার &bull; {school}</span>
            </div>

            <h1
              className="animate-fade-up mt-5 text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-6xl"
              style={{ animationDelay: '80ms' }}
            >
              হ্যালো, আমি{' '}
              <span className="relative inline-block text-navy-900">
                {name}
                <svg
                  className="pointer-events-none absolute -bottom-2 left-0 w-full text-sky-400"
                  viewBox="0 0 220 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5C58 3.2 146 2.5 217 9.5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    className="animate-draw-line"
                  />
                </svg>
              </span>
              ! <span className="animate-wave-hand">👋</span>
            </h1>

            <p
              className="animate-fade-up mt-6 font-serif text-xl font-medium leading-snug text-navy-800 sm:text-2xl"
              style={{ animationDelay: '150ms' }}
            >
              {tagline}
            </p>

            <p
              className="animate-fade-up mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
              style={{ animationDelay: '220ms' }}
            >
              {heroIntro}
            </p>

            <button
              type="button"
              onClick={() => setNoticeIndex((prev) => (prev + 1) % HERO_NOTICES.length)}
              className="animate-fade-up card-surface-hover mt-6 block w-full rounded-2xl border border-sky-border bg-gradient-to-r from-sky-soft/90 via-white to-indigo-50/70 px-4 py-3.5 text-left text-sm text-navy-950 shadow-2xs"
              style={{ animationDelay: '280ms' }}
              title="পরের মজার তথ্য দেখতে ক্লিক করুন"
            >
              <span key={noticeIndex} className="animate-text-swap block font-medium">
                {HERO_NOTICES[noticeIndex]}
              </span>
            </button>

            <div
              className="animate-fade-up mt-7 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: '340ms' }}
            >
              <a
                href="#about"
                className="group inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-md active:scale-97"
              >
                <span>আমার দুনিয়া দেখো 🚀</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-xl border border-sky-border bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-soft active:scale-97"
              >
                <MessageCircle className="card-icon-motion h-4 w-4 text-navy-700" />
                <span>কথা বলো 💬</span>
              </a>
            </div>

            <div
              className="animate-fade-up mt-7 grid gap-3 sm:grid-cols-3"
              style={{ animationDelay: '390ms' }}
            >
              {QUICK_REALITY.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="card-surface-hover group rounded-xl border border-sky-border/80 bg-white/95 p-3 shadow-2xs"
                  >
                    <div className="flex items-center gap-2 text-[11px] font-bold text-navy-700">
                      <Icon className="card-icon-motion h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-slate-700">{item.value}</p>
                  </div>
                )
              })}
            </div>

            <div
              className="animate-fade-up mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-xs font-semibold text-slate-600 sm:text-sm"
              style={{ animationDelay: '440ms' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <School className="h-4 w-4 text-navy-700" />
                {school}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-navy-700" />
                {location}
              </span>
            </div>
          </div>

          <div className="animate-fade-up relative lg:col-span-5" style={{ animationDelay: '160ms' }}>
            <div
              className="animate-aura-breath pointer-events-none absolute -inset-3 rounded-3xl bg-sky-tint/85 blur-xl"
              aria-hidden="true"
            />

            <div
              className="pointer-events-none absolute inset-0 mx-auto max-w-md translate-x-2.5 translate-y-2.5 rotate-2 rounded-2xl border border-sky-border bg-sky-tint/55"
              aria-hidden="true"
            />

            <div className="animate-float-gentle card-surface relative mx-auto max-w-md overflow-hidden rounded-2xl border-sky-border p-3">
              <div className="absolute top-6 right-6 left-6 z-10 flex items-center justify-between gap-2">
                <span className="rounded-full border border-sky-border bg-white/95 px-3 py-1 text-xs font-bold text-navy-900 shadow-sm backdrop-blur-xs">
                  {funnyMode && !hasCustomUploadedAvatar
                    ? 'দুষ্টুমি মোড 😜'
                    : 'ভবিষ্যতের সিইও 😎'}
                </span>

                {!hasCustomUploadedAvatar && (
                  <button
                    type="button"
                    onClick={() => setFunnyMode((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-navy-900/90 px-3 py-1 text-xs font-semibold text-white shadow-sm backdrop-blur-xs transition-all hover:bg-navy-800 active:scale-95"
                  >
                    <RefreshCw className="h-3 w-3" />
                    {funnyMode ? 'সিরিয়াস হও 😎' : 'আসল রূপ দেখো 😜'}
                  </button>
                )}
              </div>

              <div className="relative aspect-[4/4.3] overflow-hidden rounded-xl border border-slate-200 bg-sky-soft">
                <Avatar
                  key={displayAvatar}
                  src={displayAvatar}
                  alt={`${name}-এর ছবি`}
                  priority
                  className="animate-fade-up"
                />

                {!hasCustomUploadedAvatar && (
                  <div
                    key={funnyMode ? 'bubble-funny' : 'bubble-boss'}
                    className="animate-text-swap absolute right-3 bottom-3 left-3 rounded-xl border border-white/60 bg-white/92 px-3.5 py-2 text-xs font-semibold text-navy-950 shadow-sm backdrop-blur-xs"
                  >
                    {funnyMode
                      ? '💬 "টিচার যখন বলে — আজকে পড়া নিব না, ছুটি! 😜"'
                      : '💬 "আম্মু যখন জিজ্ঞেস করে — আজকের হোমওয়ার্ক হয়েছে?"'}
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-sky-border bg-gradient-to-r from-sky-tint via-sky-soft to-indigo-50 px-4 py-3.5 text-navy-950 transition-colors">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-navy-700">
                    {funnyMode && !hasCustomUploadedAvatar ? 'টিফিন ব্রেক আপডেট' : 'বর্তমান দায়িত্ব'}
                  </p>
                  <p
                    key={funnyMode ? 'status-funny' : 'status-boss'}
                    className="animate-text-swap mt-0.5 text-sm font-bold text-navy-950"
                  >
                    {funnyMode && !hasCustomUploadedAvatar
                      ? 'হোমওয়ার্ক না করেই পালাচ্ছি! 😜🏃'
                      : `টিফিন ব্রেকের চিফ অফিসার (${className}) 🍪`}
                  </p>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-border bg-white text-navy-800 shadow-2xs">
                  <Briefcase className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-sky-border/80 bg-sky-soft/90 py-3">
        <div className="animate-marquee gap-4">
          {[...STATUS_TICKER, ...STATUS_TICKER].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="mx-2 inline-flex shrink-0 items-center rounded-full border border-sky-border bg-white px-4 py-1 text-xs font-semibold text-navy-900 shadow-2xs"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
