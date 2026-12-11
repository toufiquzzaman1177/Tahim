export default function EmptyState({ icon: Icon, title, description, note }) {
  return (
    <div className="card-surface mx-auto max-w-2xl rounded-2xl px-6 py-12 text-center sm:px-10">
      {Icon && (
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-sky-border bg-sky-soft text-navy-800">
          <Icon className="h-6 w-6" />
        </div>
      )}
      <h3 className="text-lg font-bold tracking-tight text-navy-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">{description}</p>
      {note && (
        <p className="mt-4 inline-block rounded-full border border-sky-border bg-sky-soft px-3.5 py-1 font-serif text-xs italic text-navy-800">
          {note}
        </p>
      )}
    </div>
  )
}
