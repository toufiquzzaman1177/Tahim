import { Award, Calendar, Trophy } from 'lucide-react'
import EmptyState from '../common/EmptyState'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'

const ACHIEVEMENT_THEMES = [
  'border-sky-200/90 bg-gradient-to-br from-white via-sky-50/60 to-sky-100/45',
  'border-teal-200/80 bg-gradient-to-br from-white via-teal-50/50 to-sky-50/50',
  'border-amber-200/80 bg-gradient-to-br from-white via-amber-50/50 to-sky-50/45',
]

export default function AchievementsSection({ achievements = [], loading = false }) {
  return (
    <section
      id="achievements"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white py-16 sm:py-24"
    >
      <div
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="আমার অর্জন 🏆"
            title="সত্যিকারের জয় আর মাইলফলক"
            subtitle="এখানে শুধুই আসল অর্জন রাখা হয় — কোনো বানানো সার্টিফিকেট বা নকল ট্রফি এখানে জায়গা পায় না!"
            centered
          />

          <div className="mt-10">
            {loading ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="card-surface rounded-2xl p-6" aria-hidden="true">
                    <div className="h-10 w-10 animate-pulse rounded-xl bg-slate-200/70" />
                    <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-slate-200/70" />
                    <div className="mt-2 h-4 w-full animate-pulse rounded bg-slate-100" />
                  </div>
                ))}
              </div>
            ) : achievements.length === 0 ? (
              <EmptyState
                icon={Trophy}
                title="ট্রফি শেলফ এখনো সাজানোর অপেক্ষায়! 🏆"
                description="এখনো কোনো অর্জন যোগ করা হয়নি — কারণ আমরা ভুয়া কোনো পুরস্কার বানাই না! স্কুল বা সৃজনশীল কাজের আসল অর্জন যুক্ত হলেই এখানে দেখা যাবে।"
                note="অফিসিয়াল নিয়ম: শূন্য ভাগ ভুয়া ট্রফি 🚫"
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {achievements.map((item, idx) => (
                  <article
                    key={item.id}
                    className={`card-surface card-surface-hover group flex flex-col justify-between rounded-2xl p-6 ${
                      ACHIEVEMENT_THEMES[idx % ACHIEVEMENT_THEMES.length]
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="card-icon-motion flex h-10 w-10 items-center justify-center rounded-xl border border-sky-border bg-white text-navy-800 shadow-2xs">
                          <Award className="h-5 w-5" />
                        </span>
                        {item.category && (
                          <span className="rounded-full border border-sky-border bg-white px-3 py-1 text-xs font-semibold text-navy-800 shadow-2xs">
                            {item.category}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 text-lg font-bold tracking-tight text-navy-950">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      )}
                    </div>

                    {item.achieved_date && (
                      <div className="mt-5 flex items-center gap-1.5 border-t border-slate-200/70 pt-3.5 text-xs font-medium text-slate-500">
                        <Calendar className="h-3.5 w-3.5 text-navy-700" />
                        <span>{item.achieved_date}</span>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
