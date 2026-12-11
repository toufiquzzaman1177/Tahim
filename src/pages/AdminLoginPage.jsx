import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowLeft, Lock, LogIn, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { isSupabaseConfigured } from '../lib/supabaseClient'
import { isValidEmail } from '../lib/validators'

export default function AdminLoginPage() {
  const { signIn, isAuthenticated, loading } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!loading && isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!isSupabaseConfigured) {
      setError('Supabase এনভায়রনমেন্ট ভেরিয়েবল এখনো সেট করা হয়নি।')
      return
    }
    if (!isValidEmail(email)) {
      setError('সঠিক অ্যাডমিন ইমেইল ঠিকানা লিখুন।')
      return
    }
    if (!password || password.length < 6) {
      setError('দয়া করে আপনার পাসওয়ার্ড লিখুন।')
      return
    }

    try {
      setSubmitting(true)
      await signIn(email, password)
      navigate('/admin/dashboard', { replace: true })
    } catch (err) {
      setError(err.message || 'লগইন সফল হয়নি। ইমেইল ও পাসওয়ার্ড যাচাই করুন।')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col justify-center bg-sky-soft px-4 py-12 sm:px-6">
      <div className="mx-auto w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 transition-colors hover:text-navy-950"
        >
          <ArrowLeft className="h-4 w-4" />
          তাহিমের পোর্টফোলিওতে ফিরে যান
        </Link>

        <div className="card-surface rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-navy-950">অ্যাডমিন পোর্টাল 🔐</h1>
              <p className="text-xs text-slate-500">শুধুমাত্র অনুমোদিত অ্যাডমিনের প্রবেশের জন্য</p>
            </div>
          </div>

          {!isSupabaseConfigured && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <p>
                Supabase এখনো কানেক্ট করা হয়নি। অ্যাডমিন লগইন চালু করতে <code>.env</code> ফাইলে{' '}
                <code>VITE_SUPABASE_URL</code> এবং <code>VITE_SUPABASE_ANON_KEY</code> যোগ করুন।
              </p>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-bold text-navy-900"
              >
                অ্যাডমিন ইমেইল
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
                required
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold text-navy-900"
              >
                পাসওয়ার্ড
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="পাসওয়ার্ড লিখুন"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting || !isSupabaseConfigured}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" />
              {submitting ? 'লগইন হচ্ছে...' : 'ড্যাশবোর্ডে প্রবেশ করুন'}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 shrink-0 text-navy-700" />
            <span>নিরাপত্তার জন্য নতুন অ্যাকাউন্ট রেজিস্ট্রেশন বন্ধ রাখা হয়েছে।</span>
          </div>
        </div>
      </div>
    </div>
  )
}
