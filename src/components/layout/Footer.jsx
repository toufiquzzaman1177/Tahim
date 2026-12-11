import { Link } from 'react-router-dom'
import { Lock } from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ profile }) {
  return (
    <footer className="border-t border-sky-border bg-gradient-to-b from-sky-soft to-sky-tint/85 text-slate-700">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 pt-10 pb-24 sm:flex-row sm:items-center sm:px-6 md:py-10 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-navy-950">
              {profile?.name || 'তাহিম'} 🚀
            </span>
            <Link
              to="/admin/login"
              aria-label="অ্যাডমিন লগইন"
              title="অ্যাডমিন লগইন"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-sky-border/80 bg-white/85 text-navy-700 transition-all hover:bg-white hover:text-navy-950 active:scale-95"
            >
              <Lock className="h-3.5 w-3.5" />
            </Link>
          </div>
          <p className="mt-2 text-xs font-medium text-slate-600">
            {profile?.class_name || '৩য় শ্রেণি'} &bull; {profile?.school || 'পাবনা জিলা স্কুল'} &bull;{' '}
            {profile?.location || 'Bansherbada, ঈশ্বরদী, পাবনা'}
          </p>
        </div>

        <div className="text-xs text-slate-600">
          &copy; {CURRENT_YEAR} {profile?.name || 'তাহিম'}। বড় স্বপ্ন আর ছোট টিফিন ব্রেকের জন্য তৈরি! 🍪
        </div>
      </div>
    </footer>
  )
}
