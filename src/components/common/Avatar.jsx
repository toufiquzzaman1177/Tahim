import { useState } from 'react'

export default function Avatar({ src, alt = 'Tahim', className = '' }) {
  const [failed, setFailed] = useState(false)

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center bg-sky-soft text-navy-900 ${className}`}
      aria-label={alt}
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-navy-900 text-3xl font-bold tracking-tight text-white shadow-sm">
        T
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-navy-700">
        Tahim &bull; Class 3
      </p>
      <p className="mt-1 px-6 text-center font-serif text-xs italic text-slate-500">
        Official portrait awaiting upload from headquarters
      </p>
    </div>
  )
}
