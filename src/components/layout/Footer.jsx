import { Link } from 'react-router-dom'
import { Lock } from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ profile }) {
  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-sm font-extrabold text-navy-950">
              T
            </span>
            <span className="text-base font-bold text-white">{profile?.name || 'Tahim'}</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Class {profile?.class_name || '3'} &bull; {profile?.school || 'Pabna Zila School'} &bull;{' '}
            {profile?.location || 'Bansherada, Ishwardi, Pabna'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          <span className="text-slate-400">
            &copy; {CURRENT_YEAR} {profile?.name || 'Tahim'}. Built for big dreams &amp; small breaks.
          </span>
          <Link
            to="/admin/login"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 px-3 py-1.5 font-medium text-slate-300 transition-colors hover:border-sky-300/40 hover:bg-navy-900 hover:text-white"
          >
            <Lock className="h-3.5 w-3.5" />
            Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  )
}
