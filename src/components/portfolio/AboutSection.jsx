import { Compass, GraduationCap, Lightbulb, MapPin, School, User } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'

const TRAITS = [
  {
    icon: Lightbulb,
    title: 'Big Dreams',
    description:
      'Every morning starts with a brand-new master plan — right after figuring out where my other shoe went.',
  },
  {
    icon: Compass,
    title: 'Curious Mind',
    description:
      'Always asking "why?", "how?", and "is it tiffin time yet?" with serious scientific dedication.',
  },
  {
    icon: School,
    title: 'Problem-to-Adventure Converter',
    description:
      'Give me a tiny everyday situation and I will somehow turn it into a full-length story worth telling.',
  },
]

export default function AboutSection({ profile }) {
  const details = [
    { icon: User, label: 'Name', value: profile?.name || 'Tahim' },
    { icon: GraduationCap, label: 'Class', value: profile?.class_name || '3' },
    { icon: School, label: 'School', value: profile?.school || 'Pabna Zila School' },
    {
      icon: MapPin,
      label: 'Location',
      value: profile?.location || 'Bansherada, Ishwardi, Pabna',
    },
  ]

  const aboutDescription =
    profile?.about_description ||
    "I'm a student with big dreams, a curious mind, and a special talent for turning small problems into big adventures."

  return (
    <section id="about" className="border-b border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="About Me"
              title="The Official Student Dossier"
              subtitle="Just the verified facts — presented neatly so it looks very serious."
            />

            <blockquote className="mt-6 rounded-2xl border border-sky-border bg-sky-soft p-6">
              <p className="font-serif text-lg leading-relaxed text-navy-950 italic">
                &ldquo;{aboutDescription}&rdquo;
              </p>
              <footer className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy-700">
                &mdash; {profile?.name || 'Tahim'}, Official Bio Statement
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-7">
            <div className="card-surface rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                  <h3 className="text-base font-bold text-navy-950">Personal Profile</h3>
                  <p className="text-xs text-slate-500">100% real details, zero made-up titles</p>
                </div>
                <span className="rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-white">
                  Active Student
                </span>
              </div>

              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                {details.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4"
                    >
                      <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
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
                    <div key={trait.title} className="rounded-xl border border-sky-border/70 bg-sky-soft/50 p-4">
                      <Icon className="h-5 w-5 text-navy-800" />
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
      </div>
    </section>
  )
}
