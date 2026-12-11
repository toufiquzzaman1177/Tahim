import { Award, Calendar, Trophy } from 'lucide-react'
import EmptyState from '../common/EmptyState'
import SectionHeading from '../common/SectionHeading'

export default function AchievementsSection({ achievements = [], loading = false }) {
  return (
    <section id="achievements" className="border-b border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="My Achievements"
          title="Milestones & Real Wins"
          subtitle="Only real, verified achievements live here — never invented awards or pretend certificates."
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
              title="The Trophy Shelf is Currently Under Construction"
              description="No achievements have been added yet — because we only post real ones here! Check back soon as new school and creative milestones get added."
              note="Official Policy: Zero fake trophies allowed"
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {achievements.map((item) => (
                <article
                  key={item.id}
                  className="card-surface card-surface-hover flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-border bg-sky-soft text-navy-800">
                        <Award className="h-5 w-5" />
                      </span>
                      {item.category && (
                        <span className="rounded-full border border-sky-border bg-sky-soft px-3 py-1 text-xs font-semibold text-navy-800">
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
                    <div className="mt-5 flex items-center gap-1.5 border-t border-slate-100 pt-3.5 text-xs font-medium text-slate-500">
                      <Calendar className="h-3.5 w-3.5 text-navy-700" />
                      <span>{item.achieved_date}</span>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
