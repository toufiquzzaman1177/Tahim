import { useState } from 'react'
import { CheckCircle2, ExternalLink, Globe, Mail, Send, Share2 } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { submitContactMessage } from '../../lib/portfolioService'
import { isSupabaseConfigured } from '../../lib/supabaseClient'
import { validateContactForm } from '../../lib/validators'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'

const SUBJECT_CHIPS = [
  'হ্যালো বলতে চাই 👋',
  'টিফিনের সেরা আইডিয়া 🍪',
  'দারুণ ওয়েবসাইট হয়েছে! 🚀',
]

export default function ContactSection({ profile, socialLinks = [] }) {
  const { showToast } = useToast()
  const [form, setForm] = useState({
    senderName: '',
    senderEmail: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const closingMessage =
    profile?.closing_message ||
    'আমার ওয়েবসাইটে আসার জন্য অনেক ধন্যবাদ! যেকোনো সময় একটা মেসেজ পাঠাও — নাস্তা শেষ করে আর হোমওয়ার্ক করার ভান করেই উত্তর দেব। 😄'

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validation = validateContactForm(form)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    if (!isSupabaseConfigured) {
      showToast(
        'ডাটাবেস এখনো যুক্ত করা হয়নি। মেসেজ পেতে Supabase env ভেরিয়েবল সেট করুন।',
        'error'
      )
      return
    }

    try {
      setSubmitting(true)
      await submitContactMessage(validation.cleaned)
      setSubmitted(true)
      setForm({ senderName: '', senderEmail: '', subject: '', message: '' })
      setErrors({})
      showToast('দারুণ! তোমার মেসেজ তাহিমের ইনবক্সে পৌঁছে গেছে! 🎉', 'success')
    } catch (err) {
      showToast(err.message || 'মেসেজ পাঠানো যায়নি। আবার চেষ্টা করুন।', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="যোগাযোগ ✉️"
                title="বন্ধুত্বপূর্ণ একটা মেসেজ পাঠাও"
                subtitle="শুভেচ্ছা, মজার প্রশ্ন কিংবা টিফিনের নতুন আইডিয়া? নিচের ফর্মে লিখে পাঠিয়ে দাও!"
              />

              <div className="card-surface-hover group mt-6 rounded-2xl border border-sky-border bg-gradient-to-br from-sky-soft via-white to-sky-tint/55 p-6">
                <div className="flex items-start gap-3">
                  <div className="card-icon-motion flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-navy-950">বিদায়ী মজার বার্তা 💬</h3>
                    <p className="mt-1.5 font-serif text-sm leading-relaxed text-slate-700 italic">
                      &ldquo;{closingMessage}&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              <div className="card-surface card-surface-hover group mt-6 rounded-2xl border-indigo-200/75 bg-gradient-to-br from-white to-indigo-50/45 p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-navy-950">
                  <Share2 className="h-4 w-4 text-navy-700" />
                  <span>অন্যান্য সোশ্যাল লিংক 🌐</span>
                </div>

                {socialLinks.length === 0 ? (
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    অ্যাডমিন ড্যাশবোর্ড থেকে যেকোনো সময় সোশ্যাল লিংক যোগ করা যাবে। নিরাপত্তার জন্য
                    কোনো ব্যক্তিগত নম্বর বা প্রাইভেট তথ্য প্রকাশ করা হয়নি।
                  </p>
                ) : (
                  <ul className="mt-4 space-y-2.5">
                    {socialLinks.map((link) => (
                      <li key={link.id}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-navy-900 transition-colors hover:border-sky-border hover:bg-sky-soft"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Globe className="h-4 w-4 text-navy-700" />
                            <span>
                              <strong className="font-semibold">{link.platform}</strong>
                              {link.label && link.label !== link.platform && (
                                <span className="ml-1.5 text-slate-500">&bull; {link.label}</span>
                              )}
                            </span>
                          </span>
                          <ExternalLink className="h-4 w-4 text-slate-400" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="card-surface rounded-2xl p-6 sm:p-8">
                {submitted ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-navy-950">
                      মেসেজ পৌঁছে গেছে! 🎉
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                      তোমার মেসেজটি তাহিমের ইনবক্সে জমা হয়েছে। ভিজিট করার জন্য ধন্যবাদ!
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-sky-soft"
                    >
                      আরেকটি মেসেজ পাঠাও ✉️
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold text-navy-900"
                        >
                          তোমার নাম *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.senderName}
                          onChange={handleChange('senderName')}
                          placeholder="যেমন: বন্ধু রাফি"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
                        />
                        {errors.senderName && (
                          <p className="mt-1 text-xs font-medium text-red-600">
                            {errors.senderName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-bold text-navy-900"
                        >
                          ইমেইল ঠিকানা *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.senderEmail}
                          onChange={handleChange('senderEmail')}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
                        />
                        {errors.senderEmail && (
                          <p className="mt-1 text-xs font-medium text-red-600">
                            {errors.senderEmail}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-bold text-navy-900"
                        >
                          বিষয়
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {SUBJECT_CHIPS.map((chip) => (
                            <button
                              key={chip}
                              type="button"
                              onClick={() => setForm((prev) => ({ ...prev, subject: chip }))}
                              className="rounded-full border border-sky-border bg-sky-soft px-2.5 py-0.5 text-[11px] font-semibold text-navy-800 transition-colors hover:bg-sky-tint"
                            >
                              {chip}
                            </button>
                          ))}
                        </div>
                      </div>
                      <input
                        id="contact-subject"
                        type="text"
                        value={form.subject}
                        onChange={handleChange('subject')}
                        placeholder="কী নিয়ে কথা বলতে চাও?"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
                      />
                      {errors.subject && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.subject}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-bold text-navy-900"
                      >
                        বার্তা *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange('message')}
                        placeholder="তাহিমের জন্য মজার বা সুন্দর কিছু লিখো..."
                        className="mt-1.5 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <p className="text-xs text-slate-500">
                        সব মেসেজ শুধু অ্যাডমিন ড্যাশবোর্ডে গোপনে দেখা যায়। 🔒
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                            পাঠানো হচ্ছে...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            মেসেজ পাঠাও 🚀
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
