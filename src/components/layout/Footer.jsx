import { Link } from 'react-router-dom'
import { Lock } from 'lucide-react'
import BrandLogo from '../common/BrandLogo'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ profile }) {
  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 pt-10 pb-24 sm:flex-row sm:items-center sm:px-6 md:py-10 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <BrandLogo
              src={profile?.avatar_url || '/images/tahim-boss.jpg'}
              alt={`${profile?.name || 'তাহিম'} লোগো`}
              sizeClass="h-8 w-8"
            />
            <span className="text-base font-bold text-white">{profile?.name || 'তাহিম'} 🚀</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            {profile?.class_name || '৩য় শ্রেণি'} &bull; {profile?.school || 'পাবনা জিলা স্কুল'} &bull;{' '}
            {profile?.location || 'Bansherbada, ঈশ্বরদী, পাবনা'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          <span className="text-slate-400">
            &copy; {CURRENT_YEAR} {profile?.name || 'তাহিম'}। বড় স্বপ্ন আর ছোট টিফিন ব্রেকের জন্য তৈরি! 🍪
          </span>
          <Link
            to="/admin/login"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 px-3 py-1.5 font-medium text-slate-300 transition-colors hover:border-sky-300/40 hover:bg-navy-900 hover:text-white"
          >
            <Lock className="h-3.5 w-3.5" />
            অ্যাডমিন পোর্টাল
          </Link>
        </div>
      </div>
    </footer>
  )
}
