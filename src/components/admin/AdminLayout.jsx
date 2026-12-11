import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Award,
  ExternalLink,
  FolderKanban,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Share2,
  Smile,
  UserCheck,
  X,
} from 'lucide-react'
import BrandLogo from '../common/BrandLogo'

const TABS = [
  { id: 'overview', label: 'ওভারভিউ', icon: LayoutDashboard },
  { id: 'profile', label: 'প্রোফাইল ও ছবি', icon: UserCheck },
  { id: 'gallery', label: 'গ্যালারি ছবি', icon: ImageIcon },
  { id: 'categories', label: 'ক্যাটাগরি', icon: FolderKanban },
  { id: 'achievements', label: 'অর্জন', icon: Award },
  { id: 'fun', label: 'মজার কর্নার', icon: Smile },
  { id: 'social', label: 'সোশ্যাল লিংক', icon: Share2 },
  { id: 'messages', label: 'মেসেজ ইনবক্স', icon: Mail },
]

export default function AdminLayout({
  activeTab,
  onTabChange,
  adminUser,
  unreadCount = 0,
  onSignOut,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleSelect = (tabId) => {
    onTabChange(tabId)
    setSidebarOpen(false)
  }

  const navContent = (
    <div className="flex h-full flex-col justify-between border-r border-sky-border bg-gradient-to-b from-sky-soft via-white to-sky-tint/55 p-4 text-slate-700">
      <div>
        <div className="flex items-center justify-between border-b border-sky-border/80 pb-4">
          <div className="flex items-center gap-2.5">
            <BrandLogo src="/images/tahim-boss.jpg" alt="তাহিম অ্যাডমিন লোগো" />
            <div>
              <p className="text-sm font-bold text-navy-950">তাহিম অ্যাডমিন</p>
              <p className="text-[11px] font-medium text-navy-700">পোর্টফোলিও ম্যানেজার</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-slate-500 hover:bg-sky-tint hover:text-navy-950 lg:hidden"
            aria-label="সাইডবার বন্ধ করুন"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-5 space-y-1" aria-label="অ্যাডমিন সেকশন">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelect(tab.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-navy-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-sky-tint/75 hover:text-navy-950'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                </span>
                {tab.id === 'messages' && unreadCount > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      isActive ? 'bg-white text-navy-950' : 'bg-navy-900 text-white'
                    }`}
                  >
                    {unreadCount}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-sky-border/80 pt-4">
        <div className="rounded-xl border border-sky-border bg-white/85 px-3.5 py-2.5">
          <p className="text-[11px] font-medium text-navy-700">লগইন করা আছেন</p>
          <p className="truncate text-xs font-bold text-navy-950">
            {adminUser?.full_name || adminUser?.email || 'অ্যাডমিন'}
          </p>
          {adminUser?.email && (
            <p className="truncate text-[11px] text-slate-500">{adminUser.email}</p>
          )}
        </div>

        <Link
          to="/"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-sky-border bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:bg-sky-soft"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          পাবলিক সাইট দেখুন
        </Link>

        <button
          type="button"
          onClick={onSignOut}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100"
        >
          <LogOut className="h-3.5 w-3.5" />
          লগআউট
        </button>
      </div>
    </div>
  )

  const currentTab = TABS.find((t) => t.id === activeTab)

  return (
    <div className="flex min-h-screen bg-sky-soft/50">
      <aside className="hidden w-64 shrink-0 lg:block">{navContent}</aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-navy-950/60" onClick={() => setSidebarOpen(false)} />
          <aside className="relative z-10 w-72 max-w-[85vw]">{navContent}</aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-200 p-2 text-navy-900 hover:bg-sky-soft lg:hidden"
              aria-label="নেভিগেশন খুলুন"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg font-bold text-navy-950">
                {currentTab?.label || 'ড্যাশবোর্ড'}
              </h1>
            </div>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-sky-soft"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            পাবলিক পোর্টফোলিও
          </Link>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
