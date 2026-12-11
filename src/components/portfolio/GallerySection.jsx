import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2, X } from 'lucide-react'
import EmptyState from '../common/EmptyState'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'

const GALLERY_CARD_TINTS = [
  'bg-gradient-to-b from-white via-sky-50/45 to-sky-100/55 border-sky-200/90',
  'bg-gradient-to-b from-white via-indigo-50/35 to-sky-50/65 border-indigo-200/80',
  'bg-gradient-to-b from-white via-teal-50/35 to-sky-50/65 border-teal-200/80',
]

export default function GallerySection({ images = [], categories = [], loading = false }) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const activeCategories = useMemo(() => {
    const usedIds = new Set(images.map((img) => img.category_id).filter(Boolean))
    return categories.filter((cat) => usedIds.has(cat.id) || images.length === 0)
  }, [categories, images])

  const filteredImages = useMemo(() => {
    if (selectedCategory === 'all') return images
    return images.filter((img) => img.category_id === selectedCategory)
  }, [images, selectedCategory])

  useEffect(() => {
    if (lightboxIndex === null) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredImages.length)
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIndex, filteredImages.length])

  const activeImage = lightboxIndex !== null ? filteredImages[lightboxIndex] : null

  return (
    <section id="gallery" className="border-b border-slate-200/80 bg-sky-soft/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="আমার গ্যালারি 📸"
              title="ছবি আর মজার সব অ্যাডভেঞ্চার"
              subtitle="ক্যামেরার সামনে দাঁড়িয়ে তোলা সেরা মুহূর্তগুলো — ক্লিক করে বড় করে দেখো! 😄"
            />

            {activeCategories.length > 0 && (
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="গ্যালারি ক্যাটাগরি">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all')
                    setLightboxIndex(null)
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    selectedCategory === 'all'
                      ? 'bg-navy-900 text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-border hover:text-navy-900'
                  }`}
                >
                  সবগুলো ({images.length})
                </button>
                {activeCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id)
                      setLightboxIndex(null)
                    }}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      selectedCategory === cat.id
                        ? 'bg-navy-900 text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-border hover:text-navy-900'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-10">
            {loading ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="card-surface overflow-hidden rounded-2xl p-3"
                    aria-hidden="true"
                  >
                    <div className="aspect-[4/3] animate-pulse rounded-xl bg-slate-200/70" />
                    <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-slate-200/70" />
                    <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-slate-100" />
                  </div>
                ))}
              </div>
            ) : filteredImages.length === 0 ? (
              <EmptyState
                icon={ImageIcon}
                title="গ্যালারির দেয়াল এখন সাজানোর অপেক্ষায়! 📷"
                description="এখনো কোনো ছবি প্রকাশ করা হয়নি। অ্যাডমিন ড্যাশবোর্ড থেকে ছবি আপলোড করলেই এখানে সুন্দরভাবে দেখা যাবে।"
                note="স্ট্যাটাস: সুন্দর পোজ দেওয়ার প্রস্তুতি চলছে 😎"
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredImages.map((item, idx) => (
                  <article
                    key={item.id}
                    className={`card-surface card-surface-hover group relative overflow-hidden rounded-2xl p-3 ${
                      GALLERY_CARD_TINTS[idx % GALLERY_CARD_TINTS.length]
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100 text-left focus:outline-none focus:ring-2 focus:ring-navy-700"
                    >
                      <img
                        src={item.image_url}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <span className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy-950/75 text-white opacity-0 transition-all duration-200 group-hover:opacity-100">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </button>

                    <div className="px-1.5 pt-3.5 pb-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-bold text-navy-950">{item.title}</h3>
                        {item.category?.name && (
                          <span className="shrink-0 rounded-full border border-sky-border bg-white px-2.5 py-0.5 text-[11px] font-semibold text-navy-800 shadow-2xs transition-transform duration-200 group-hover:scale-105">
                            {item.category.name}
                          </span>
                        )}
                      </div>
                      {item.description && (
                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>

      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="animate-modal-pop relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div>
                <h3 className="text-base font-bold text-navy-950">{activeImage.title}</h3>
                {activeImage.category?.name && (
                  <p className="text-xs font-medium text-navy-700">{activeImage.category.name}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-navy-900"
                aria-label="প্রিভিউ বন্ধ করুন"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex max-h-[70vh] items-center justify-center bg-slate-950">
              <img
                src={activeImage.image_url}
                alt={activeImage.title}
                className="max-h-[70vh] w-auto object-contain"
              />

              {filteredImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (prev) => (prev - 1 + filteredImages.length) % filteredImages.length
                      )
                    }
                    className="absolute left-3 rounded-full bg-white/90 p-2 text-navy-950 shadow-md transition-colors hover:bg-white"
                    aria-label="আগের ছবি"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev + 1) % filteredImages.length)
                    }
                    className="absolute right-3 rounded-full bg-white/90 p-2 text-navy-950 shadow-md transition-colors hover:bg-white"
                    aria-label="পরের ছবি"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {(activeImage.description || filteredImages.length > 1) && (
              <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 text-sm text-slate-600">
                <p>{activeImage.description || 'তাহিমের গ্যালারি থেকে নেওয়া ছবি।'}</p>
                <span className="text-xs font-semibold text-slate-400">
                  {lightboxIndex + 1} / {filteredImages.length}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
