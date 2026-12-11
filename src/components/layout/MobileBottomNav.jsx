import { useEffect, useState } from 'react'
import { Home, Image as ImageIcon, Mail, Smile, User } from 'lucide-react'

const MOBILE_TABS = [
  { id: 'home', label: 'হোম', icon: Home },
  { id: 'about', label: 'আমার কথা', icon: User },
  { id: 'gallery', label: 'গ্যালারি', icon: ImageIcon },
  { id: 'fun-corner', label: 'মজা', icon: Smile },
  { id: 'contact', label: 'যোগাযোগ', icon: Mail },
]

export default function MobileBottomNav() {
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    const sections = MOBILE_TABS.map((t) => document.getElementById(t.id)).filter(Boolean)
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.15, 0.4, 0.7] }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <nav
      aria-label="মোবাইল অ্যাপ নেভিগেশন"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-sky-border/90 bg-white/95 px-2 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_-12px_rgba(15,41,74,0.14)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon
          const isActive = activeId === tab.id

          return (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              onClick={() => setActiveId(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold transition-all active:scale-95 ${
                isActive
                  ? 'bg-sky-tint text-navy-950'
                  : 'text-slate-500 hover:bg-sky-soft hover:text-navy-900'
              }`}
            >
              <Icon className={`h-4 w-4 ${isActive ? 'text-navy-900' : 'text-slate-500'}`} />
              <span>{tab.label}</span>
            </a>
          )
        })}
      </div>
    </nav>
  )
}
