export default function EmptyState({ icon: Icon, title, description, note }) {
  return (
    <div className="card-surface card-surface-hover group mx-auto max-w-2xl rounded-2xl border-sky-border/80 bg-gradient-to-b from-white via-sky-soft/45 to-sky-tint/40 px-6 py-12 text-center sm:px-10">
      {Icon && (
        <div className="animate-float-gentle mx-auto mb-4 flex h-13 w-13 items-center justify-center rounded-2xl border border-sky-border bg-white text-navy-800 shadow-xs">
          <Icon className="card-icon-motion h-6 w-6" />
        </div>
      )}
      <h3 className="text-lg font-bold tracking-tight text-navy-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">{description}</p>
      {note && (
        <p className="mt-4 inline-block rounded-full border border-sky-border bg-white px-4 py-1.5 font-serif text-xs italic text-navy-800 shadow-2xs">
          {note}
        </p>
      )}
    </div>
  )
}
