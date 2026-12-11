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
  },
  {
    icon: Compass,
    emoji: '🔍',
    title: 'কৌতূহলী মন',
    description:
      'সবসময় "কেন?", "কীভাবে?" আর "টিফিন ব্রেক হতে আর কতক্ষণ বাকি?" — এই প্রশ্নগুলো নিয়ে গভীর গবেষণা করি।',
  },
  {
    icon: Rocket,
    emoji: '🎒',
    title: 'অ্যাডভেঞ্চার মেকার',
    description:
      'হাতের কাছে ছোট্ট একটা ঘটনা পেলেই সেটাকে বিশাল গল্পের মতো রোমাঞ্চকর অ্যাডভেঞ্চারে বানিয়ে ফেলি!',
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
                title="পরিচয়পত্র (একদম ১০০% আসল তথ্য!)"
                subtitle="কোনো বাড়িয়ে বলা কথা নেই — স্কুলের খাতা আর মায়ের সাক্ষী অনুযায়ী যা সত্যি, সেটাই এখানে লেখা!"
              />

              <blockquote className="mt-6 rounded-2xl border border-sky-border bg-sky-soft p-6 transition-transform duration-200 hover:-translate-y-0.5">
                <p className="font-serif text-lg leading-relaxed text-navy-950 italic">
                  &ldquo;{aboutDescription}&rdquo;
                </p>
                <footer className="mt-3 text-xs font-bold text-navy-700">
                  &mdash; {profile?.name || 'তাহিম'} (নিজের মুখের বাণী 😄)
                </footer>
              </blockquote>
            </div>

            <div className="lg:col-span-7">
              <div className="card-surface rounded-2xl p-6 sm:p-8">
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
                  {details.map((item) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={item.label}
                        className="rounded-xl border border-slate-200/90 bg-slate-50/75 p-4 transition-colors hover:border-sky-border hover:bg-sky-soft/60"
                      >
                        <dt className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                          <Icon className="h-3.5 w-3.5 text-navy-700" />
                          {item.label}
                        </dt>
                        <dd className="mt-1.5 text-base font-bold text-navy-950">{item.value}</dd>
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
                        className="card-surface-hover rounded-xl border border-sky-border/70 bg-sky-soft/55 p-4"
                      >
                        <div className="flex items-center justify-between">
                          <Icon className="h-5 w-5 text-navy-800" />
                          <span className="text-base">{trait.emoji}</span>
                        </div>
                        <h4 className="mt-2.5 text-sm font-bold text-navy-950">{trait.title}</h4>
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
