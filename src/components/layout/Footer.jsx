import { Link } from 'react-router-dom'
import { Lock } from 'lucide-react'
import BrandLogo from '../common/BrandLogo'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ profile }) {
  return (
    <footer className="border-t border-sky-border bg-gradient-to-b from-sky-soft to-sky-tint/85 text-slate-700">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 pt-10 pb-24 sm:flex-row sm:items-center sm:px-6 md:py-10 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <BrandLogo
              src={profile?.avatar_url || '/images/tahim-boss.jpg'}
              alt={`${profile?.name || 'তাহিম'} লোগো`}
              sizeClass="h-8 w-8"
            />
            <span className="text-base font-bold text-navy-950">
              {profile?.name || 'তাহিম'} 🚀
            </span>
          </div>
          <p className="mt-2 text-xs font-medium text-slate-600">
            {profile?.class_name || '৩য় শ্রেণি'} &bull; {profile?.school || 'পাবনা জিলা স্কুল'} &bull;{' '}
            {profile?.location || 'Bansherbada, ঈশ্বরদী, পাবনা'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span className="text-slate-600">
            &copy; {CURRENT_YEAR} {profile?.name || 'তাহিম'}। বড় স্বপ্ন আর ছোট টিফিন ব্রেকের জন্য
            তৈরি! 🍪
          </span>
          <Link
            to="/admin/login"
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-border bg-white px-3.5 py-1.5 font-semibold text-navy-900 shadow-2xs transition-all hover:bg-sky-soft"
          >
            <Lock className="h-3.5 w-3.5 text-navy-700" />
            অ্যাডমিন পোর্টাল
          </Link>
        </div>
      </div>
    </footer>
  )
}
