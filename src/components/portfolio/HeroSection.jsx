import { ArrowRight, Briefcase, MapPin, School, Sparkles } from 'lucide-react'
import Avatar from '../common/Avatar'

export default function HeroSection({ profile }) {
  const name = profile?.name || 'Tahim'
  const className = profile?.class_name || '3'
  const school = profile?.school || 'Pabna Zila School'
  const location = profile?.location || 'Bansherada, Ishwardi, Pabna'
  const tagline =
    profile?.tagline || 'Class 3 Student. Future CEO. Currently Busy Avoiding Homework.'
  const heroIntro =
    profile?.hero_intro ||
    'Welcome to my official corner of the internet. Between surviving school mornings, negotiating extra playtime, and inventing grand plans, I still find time to run this website.'

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-sky-soft via-white to-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-border bg-white px-3.5 py-1.5 text-xs font-semibold text-navy-800 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-navy-600" />
              <span>Official Portfolio &bull; Class {className} Headquarters</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-6xl">
              Hi, I&apos;m {name}!
            </h1>

            <p className="mt-4 font-serif text-xl font-medium leading-snug text-navy-800 sm:text-2xl">
              {tagline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {heroIntro}
            </p>

            <div className="mt-6 rounded-xl border border-sky-border bg-sky-soft/75 px-4 py-3 text-sm text-navy-900">
              <span className="font-semibold">Quick Disclaimer:</span> No homework was harmed in
              the making of this website (mostly because it is still waiting on my desk).
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-navy-800"
              >
                Explore My World
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-sky-border hover:bg-sky-soft"
              >
                Contact Me
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-6 text-xs font-medium text-slate-600 sm:text-sm">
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

          <div className="lg:col-span-5">
            <div className="card-surface mx-auto max-w-md overflow-hidden rounded-2xl p-3">
              <div className="aspect-[4/4.3] overflow-hidden rounded-xl border border-slate-200 bg-sky-soft">
                <Avatar src={profile?.avatar_url} alt={`${name} portrait`} />
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-navy-950 px-4 py-3.5 text-white">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-sky-200">
                    Current Title
                  </p>
                  <p className="mt-0.5 text-sm font-bold">
                    Chief Recess Officer (Class {className})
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
