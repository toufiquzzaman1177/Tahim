import {
  Compass,
  Gamepad2,
  GraduationCap,
  Lightbulb,
  MapPin,
  Moon,
  Rocket,
  School,
  Sun,
  User,
  Utensils,
} from 'lucide-react'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'

const TRAITS = [
  {
    icon: Lightbulb,
    emoji: '🤫',
    title: 'ফাঁকিবাজি মেধা',
    description:
      'পড়া না পারার ১০১টা নিরীহ মুখভঙ্গি মুখস্থ — এমনভাবে তাকিয়ে থাকি যে স্যারও মাফ করে দেন!',
    cardTheme: 'border-sky-200/90 bg-gradient-to-br from-white via-sky-50/70 to-sky-100/50',
    iconBg: 'bg-sky-100 text-navy-900',
    accentBar: 'bg-sky-400',
  },
  {
    icon: Compass,
    emoji: '🔍',
    title: 'ক্লাস কৌতূহল',
    description:
      'অঙ্কের চেয়ে জানালার বাইরে কয়টা পাখি উড়ে গেল আর টিফিনের বেল কখন বাজবে, সেটাই বেশি জরুরি!',
    cardTheme: 'border-indigo-200/80 bg-gradient-to-br from-white via-indigo-50/55 to-sky-50/60',
    iconBg: 'bg-indigo-100/80 text-navy-900',
    accentBar: 'bg-indigo-400',
  },
  {
    icon: Rocket,
    emoji: '🎒',
    title: 'হোমওয়ার্ক ফাঁকি',
    description:
      'ব্যাগ থেকে খাতা বের করতে করতেই ৫ মিনিট সময় নষ্ট করা আমার সবচেয়ে কার্যকর বিশেষ কৌশল!',
    cardTheme: 'border-teal-200/80 bg-gradient-to-br from-white via-teal-50/50 to-sky-50/55',
    iconBg: 'bg-teal-100/80 text-navy-900',
    accentBar: 'bg-teal-400',
  },
]

const DETAIL_THEMES = [
  'border-sky-200/80 bg-sky-soft/80 hover:bg-sky-tint/65',
  'border-indigo-200/70 bg-indigo-50/55 hover:bg-indigo-50/90',
  'border-teal-200/70 bg-teal-50/45 hover:bg-teal-50/80',
  'border-amber-200/70 bg-amber-50/50 hover:bg-amber-50/85',
]

const DAILY_ROUTINE = [
  {
    icon: Sun,
    time: 'সকাল',
    text: '"আরও ৫ মিনিট" বলে ৩০ মিনিট ঘুম 😴',
    bg: 'border-amber-200/75 bg-amber-50/60',
  },
  {
    icon: Utensils,
    time: 'দুপুর',
    text: 'লাস্ট বেঞ্চে বসে টিফিনের গন্ধ খোঁজা 🍱',
    bg: 'border-sky-200/80 bg-sky-50/75',
  },
  {
    icon: Gamepad2,
    time: 'বিকাল',
    text: 'হোমওয়ার্ক কাল করবো বলে মাঠে দৌড় ⚽',
    bg: 'border-teal-200/75 bg-teal-50/55',
  },
  {
    icon: Moon,
    time: 'রাত',
    text: 'খাতা সামনে রেখে কলম ঘোরানোর নাটক 🖊️',
    bg: 'border-indigo-200/75 bg-indigo-50/55',
  },
]

export default function AboutSection({ profile }) {
  const details = [
    { icon: User, label: 'নাম', value: profile?.name || 'তাহিম' },
    { icon: GraduationCap, label: 'শ্রেণি', value: profile?.class_name || '৩য় শ্রেণি' },
    { icon: School, label: 'স্কুল', value: profile?.school || 'পাবনা জিলা স্কুল' },
    {
      icon: MapPin,
      label: 'ঠিকানা',
      value: profile?.location || 'Bansherbada, ঈশ্বরদী, পাবনা',
    },
  ]

  const aboutDescription =
    profile?.about_description ||
    'আমি বড় স্বপ্ন দেখা একজন ছাত্র, মাথায় সবসময় কৌতূহল, আর ছোটখাটো সমস্যাকে বড় অ্যাডভেঞ্চারে বানিয়ে ফেলার বিশেষ প্রতিভা আছে!'

  return (
    <section id="about" className="border-b border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="আমার কথা 📘"
                title="খাঁটি ফাঁকিবাজ ছাত্রের পরিচয়পত্র!"
                subtitle="১০০% সত্যি তথ্য — আম্মু আর স্কুলের স্যাররা নিজেরাই এটার সাক্ষী! 😄"
              />

              <blockquote className="card-surface-hover relative mt-6 overflow-hidden rounded-2xl border border-sky-border bg-gradient-to-br from-sky-soft via-white to-sky-tint/60 p-6">
                <span
                  className="pointer-events-none absolute top-3 right-4 font-serif text-5xl text-sky-200 select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <p className="relative font-serif text-lg leading-relaxed text-navy-950 italic">
                  &ldquo;{aboutDescription}&rdquo;
                </p>
                <footer className="mt-3 text-xs font-bold text-navy-700">
                  &mdash; {profile?.name || 'তাহিম'} (নিজের মুখের বাণী 😄)
                </footer>
              </blockquote>

              <div className="card-surface mt-6 rounded-2xl border-sky-border/80 bg-gradient-to-b from-white to-sky-soft/45 p-5">
                <p className="text-xs font-bold text-navy-900">
                  ⏰ তাহিমের ১ দিনের সত্যিকারের টাইমটেবিল
                </p>
                <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                  {DAILY_ROUTINE.map((slot) => {
                    const Icon = slot.icon
                    return (
                      <div
                        key={slot.time}
                        className={`card-surface-hover group rounded-xl border p-3 ${slot.bg}`}
                      >
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-navy-800">
                          <Icon className="card-icon-motion h-3.5 w-3.5" />
                          <span>{slot.time}</span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-slate-700">{slot.text}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="card-surface relative rounded-2xl border-sky-border/80 bg-gradient-to-b from-white to-sky-soft/35 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div className="flex items-center gap-3">
                    <svg
                      viewBox="0 0 44 44"
                      className="h-11 w-11 shrink-0 text-navy-900 transition-transform duration-300 hover:rotate-12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        cx="22"
                        cy="22"
                        r="19"
                        fill="#E3F1FC"
                        stroke="#0F294A"
                        strokeWidth="1.5"
                        strokeDasharray="3 2"
                      />
                      <circle cx="22" cy="22" r="13" fill="#0F294A" />
                      <path
                        d="M16.5 22.5L20 26L27.5 18"
                        stroke="#FFFFFF"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div>
                      <h3 className="text-base font-bold text-navy-950">ব্যক্তিগত পরিচিতি 🪪</h3>
                      <p className="text-xs text-slate-500">আসল তথ্য, শূন্য ভাগ বানোয়াট!</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-white">
                    প্রফেশনাল ফাঁকিবাজ 😜
                  </span>
                </div>

                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  {details.map((item, idx) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={item.label}
                        className={`card-surface-hover group rounded-xl border p-4 ${
                          DETAIL_THEMES[idx % DETAIL_THEMES.length]
                        }`}
                      >
                        <dt className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                          <span className="card-icon-motion inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white text-navy-800 shadow-2xs">
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          {item.label}
                        </dt>
                        <dd className="mt-2 text-base font-bold text-navy-950">{item.value}</dd>
                      </div>
                    )
                  })}
                </dl>

                <div className="mt-6 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
                  {TRAITS.map((trait) => {
                    const Icon = trait.icon
                    return (
                      <div
                        key={trait.title}
                        className={`card-surface-hover group relative overflow-hidden rounded-xl border p-4 ${trait.cardTheme}`}
                      >
                        <span
                          className={`absolute top-0 right-0 left-0 h-1 origin-left scale-x-45 transition-transform duration-300 group-hover:scale-x-100 ${trait.accentBar}`}
                          aria-hidden="true"
                        />
                        <div className="flex items-center justify-between pt-1">
                          <span
                            className={`card-icon-motion inline-flex h-9 w-9 items-center justify-center rounded-xl ${trait.iconBg}`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="card-icon-motion text-lg">{trait.emoji}</span>
                        </div>
                        <h4 className="mt-3 text-sm font-bold text-navy-950">{trait.title}</h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {trait.description}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
