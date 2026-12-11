import { useState } from 'react'

export default function BrandLogo({
  src = '/images/tahim-boss.jpg',
  alt = 'তাহিম লোগো',
  sizeClass = 'h-9 w-9',
}) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <span
        className={`flex ${sizeClass} shrink-0 items-center justify-center rounded-xl bg-navy-900 text-base font-extrabold text-white shadow-xs`}
      >
        ত
      </span>
    )
  }

  return (
    <span
      className={`relative block ${sizeClass} shrink-0 overflow-hidden rounded-xl border border-sky-border bg-sky-soft shadow-xs ring-2 ring-sky-tint/70`}
    >
      <img
        src={src}
        alt={alt}
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-top"
      />
    </span>
  )
}
