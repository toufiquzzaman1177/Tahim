import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import BrandLogo from '../common/BrandLogo'

const NAV_ITEMS = [
  { label: 'হোম', href: '#home' },
  { label: 'আমার কথা', href: '#about' },
  { label: 'গ্যালারি', href: '#gallery' },
  { label: 'অর্জন', href: '#achievements' },
  { label: 'মজার কর্নার', href: '#fun-corner' },
  { label: 'যোগাযোগ', href: '#contact' },
]

export default function Navbar({
  name = 'তাহিম',
  school = 'পাবনা জিলা স্কুল',
  className = '৩য় শ্রেণি',
  avatarUrl = '/images/tahim-boss.jpg',
  canPromptInstall = false,
  onInstallClick,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) {
        setScrollProgress(0)
        return
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-2.5 text-navy-950 transition-transform duration-200 hover:scale-[1.02]"
        >
          <BrandLogo src={avatarUrl || '/images/tahim-boss.jpg'} alt={`${name} লোগো`} />
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-navy-950">{name}</span>
            <span className="block text-[11px] font-medium text-slate-500">
              {className} &bull; {school}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="প্রধান নেভিগেশন">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-sky-soft hover:text-navy-900"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {canPromptInstall && (
            <button
              type="button"
              onClick={onInstallClick}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-border bg-sky-soft px-3.5 py-2 text-xs font-bold text-navy-900 transition-colors hover:bg-sky-tint"
            >
              <Download className="h-3.5 w-3.5" />
              অ্যাপ ইনস্টল
            </button>
          )}
          <a
            href="#contact"
            className="rounded-xl bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-800"
          >
            হ্যালো বলো 👋
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {canPromptInstall && (
            <button
              type="button"
              onClick={onInstallClick}
              className="inline-flex items-center gap-1 rounded-xl border border-sky-border bg-sky-soft px-2.5 py-1.5 text-xs font-bold text-navy-900 active:scale-95"
            >
              <Download className="h-3.5 w-3.5" />
              ইনস্টল
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy-900 transition-colors hover:bg-sky-soft active:scale-95"
            aria-label={mobileOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="মোবাইল নেভিগেশন">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-sky-soft hover:text-navy-900"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-xl bg-navy-900 px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              হ্যালো বলো 👋
            </a>
          </nav>
        </div>
      )}

      <div
        className="h-[2.5px] bg-navy-800/85 transition-all duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
    </header>
  )
}
