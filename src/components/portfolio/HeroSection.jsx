import { ArrowRight, Briefcase, MapPin, MessageCircle, School, Sparkles } from 'lucide-react'
import Avatar from '../common/Avatar'

export default function HeroSection({ profile }) {
  const name = profile?.name || 'তাহিম'
  const className = profile?.class_name || '৩য় শ্রেণি'
  const school = profile?.school || 'পাবনা জিলা স্কুল'
  const location = profile?.location || 'Bansherbada, ঈশ্বরদী, পাবনা'
  const tagline =
    profile?.tagline || '৩য় শ্রেণির ছাত্র। ভবিষ্যতের সিইও। আপাতত হোমওয়ার্ক এড়িয়ে চলতে ব্যস্ত! 😅'
  const heroIntro =
    profile?.hero_intro ||
    'আমার নিজের ইন্টারনেট দুনিয়ায় স্বাগতম! সকালবেলা ঘুম থেকে উঠে স্কুলে দৌড়ানো, টিফিনের সেরা পরিকল্পনা করা আর বড় বড় স্বপ্নের মাঝেও আমি এই ওয়েবসাইটটা চালাচ্ছি।'

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-sky-soft via-white to-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="animate-fade-up lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-border bg-white px-3.5 py-1.5 text-xs font-semibold text-navy-800 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-navy-600" />
              <span>🎒 তাহিমের অফিসিয়াল দুনিয়া &bull; {className} হেডকোয়ার্টার</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-6xl">
              হ্যালো, আমি {name}! 👋
            </h1>

            <p className="mt-4 font-serif text-xl font-medium leading-snug text-navy-800 sm:text-2xl">
              {tagline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {heroIntro}
            </p>

            <div className="mt-6 rounded-xl border border-sky-border bg-sky-soft/80 px-4 py-3 text-sm text-navy-900">
              <span className="font-bold">⚠️ জরুরি ঘোষণা:</span> এই ওয়েবসাইট বানানোর সময় কোনো
              হোমওয়ার্কের ক্ষতি করা হয়নি — কারণ খাতাটা এখনো টেবিলেই পড়ে আছে! 📚
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-800"
              >
                আমার দুনিয়া দেখো 🚀
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-border hover:bg-sky-soft"
              >
                <MessageCircle className="h-4 w-4 text-navy-700" />
                কথা বলো 💬
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-6 text-xs font-semibold text-slate-600 sm:text-sm">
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

          <div className="animate-fade-up lg:col-span-5" style={{ animationDelay: '120ms' }}>
            <div className="animate-float-gentle card-surface relative mx-auto max-w-md overflow-hidden rounded-2xl p-3">
              <span className="absolute top-6 right-6 z-10 rounded-full border border-sky-border bg-white/95 px-3 py-1 text-xs font-bold text-navy-900 shadow-sm">
                ভবিষ্যতের সিইও 😎
              </span>

              <div className="aspect-[4/4.3] overflow-hidden rounded-xl border border-slate-200 bg-sky-soft">
                <Avatar src={profile?.avatar_url} alt={`${name}-এর ছবি`} />
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-navy-950 px-4 py-3.5 text-white">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-200">
                    বর্তমান দায়িত্ব
                  </p>
                  <p className="mt-0.5 text-sm font-bold">
                    টিফিন ব্রেকের চিফ অফিসার ({className}) 🍪
                  </p>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sky-200">
                  <Briefcase className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
