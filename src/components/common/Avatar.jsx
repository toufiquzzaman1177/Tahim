import { useState } from 'react'

export default function Avatar({ src, alt = 'তাহিম', className = '', priority = false }) {
  const [failed, setFailed] = useState(false)

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover object-top transition-all duration-500 ${className}`}
      />
    )
  }

  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center bg-sky-soft p-6 text-navy-900"
      aria-label={alt}
    >
      <div className="flex h-22 w-22 items-center justify-center rounded-2xl bg-navy-900 text-4xl font-extrabold text-white shadow-sm">
        ত
      </div>
      <p className="mt-4 text-sm font-bold tracking-wide text-navy-900">
        তাহিম &bull; ৩য় শ্রেণি 🎒
      </p>
      <p className="mt-1.5 max-w-[220px] text-center font-serif text-xs italic leading-relaxed text-slate-500">
        অফিসিয়াল ছবি এখনো আপলোড হয়নি — আপাতত খেলতে ব্যস্ত! ⚽
      </p>
    </div>
  )
}
