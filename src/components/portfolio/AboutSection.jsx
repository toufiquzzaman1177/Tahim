import { Compass, GraduationCap, Lightbulb, MapPin, Rocket, School, User } from 'lucide-react'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'

const TRAITS = [
  {
    icon: Lightbulb,
    emoji: '💡',
    title: 'বড় স্বপ্ন',
    description:
      'প্রতিটা সকাল শুরু হয় দারুণ সব মাস্টারপ্ল্যান দিয়ে — অবশ্য তার আগে আরেকটা জুতা কোথায় আছে সেটা খুঁজে বের করতে হয়!',
    cardTheme: 'border-sky-200/90 bg-gradient-to-br from-white via-sky-50/70 to-sky-100/50',
    iconBg: 'bg-sky-100 text-navy-900',
    accentBar: 'bg-sky-400',
  },
  {
    icon: Compass,
    emoji: '🔍',
    title: 'কৌতূহলী মন',
    description:
      'সবসময় "কেন?", "কীভাবে?" আর "টিফিন ব্রেক হতে আর কতক্ষণ বাকি?" — এই প্রশ্নগুলো নিয়ে গভীর গবেষণা করি।',
    cardTheme: 'border-indigo-200/80 bg-gradient-to-br from-white via-indigo-50/55 to-sky-50/60',
    iconBg: 'bg-indigo-100/80 text-navy-900',
    accentBar: 'bg-indigo-400',
  },
  {
    icon: Rocket,
    emoji: '🎒',
    title: 'অ্যাডভেঞ্চার মেকার',
    description:
      'হাতের কাছে ছোট্ট একটা ঘটনা পেলেই সেটাকে বিশাল গল্পের মতো রোমাঞ্চকর অ্যাডভেঞ্চারে বানিয়ে ফেলি!',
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
                title="পরিচয়পত্র (একদম ১০০% আসল তথ্য!)"
                subtitle="কোনো বাড়িয়ে বলা কথা নেই — স্কুলের খাতা আর মায়ের সাক্ষী অনুযায়ী যা সত্যি, সেটাই এখানে লেখা!"
              />

              <blockquote className="card-surface-hover mt-6 rounded-2xl border border-sky-border bg-gradient-to-br from-sky-soft via-white to-sky-tint/60 p-6">
                <p className="font-serif text-lg leading-relaxed text-navy-950 italic">
                  &ldquo;{aboutDescription}&rdquo;
                </p>
                <footer className="mt-3 text-xs font-bold text-navy-700">
                  &mdash; {profile?.name || 'তাহিম'} (নিজের মুখের বাণী 😄)
                </footer>
              </blockquote>
            </div>

            <div className="lg:col-span-7">
              <div className="card-surface rounded-2xl border-sky-border/80 bg-gradient-to-b from-white to-sky-soft/35 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                  <div>
                    <h3 className="text-base font-bold text-navy-950">ব্যক্তিগত পরিচিতি 🪪</h3>
                    <p className="text-xs text-slate-500">আসল তথ্য, শূন্য ভাগ বানোয়াট!</p>
                  </div>
                  <span className="rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-white">
                    সক্রিয় ছাত্র ✅
                  </span>
                </div>

                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  {details.map((item, idx) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={item.label}
                        className={`card-surface-hover group rounded-xl border p-4 ${DETAIL_THEMES[idx % DETAIL_THEMES.length]}`}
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
