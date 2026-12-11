import { useState } from 'react'
import { CheckCircle2, ExternalLink, Globe, Mail, Send, Share2 } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { submitContactMessage } from '../../lib/portfolioService'
import { isSupabaseConfigured } from '../../lib/supabaseClient'
import { validateContactForm } from '../../lib/validators'
import SectionHeading from '../common/SectionHeading'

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
    'Thanks for visiting my portfolio! Send a note anytime — I reply right after finishing my snacks and pretending to finish my homework.'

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
        'Database is not connected yet. Configure Supabase env variables to receive messages.',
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
      showToast('Message delivered to Tahim’s headquarters!', 'success')
    } catch (err) {
      showToast(err.message || 'Could not send message. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact"
              title="Send a Friendly Message"
              subtitle="Questions, high-fives, or snack recommendations? Drop a message using the form."
            />

            <div className="mt-6 rounded-2xl border border-sky-border bg-sky-soft p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy-950">Friendly Closing Note</h3>
                  <p className="mt-1.5 font-serif text-sm leading-relaxed text-slate-700 italic">
                    &ldquo;{closingMessage}&rdquo;
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 card-surface rounded-2xl p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-navy-950">
                <Share2 className="h-4 w-4 text-navy-700" />
                <span>Connect Elsewhere</span>
              </div>

              {socialLinks.length === 0 ? (
                <p className="mt-3 text-sm text-slate-500">
                  Social links can be added anytime from the Admin Dashboard. For privacy, no
                  private contact details are shared publicly.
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
                  <h3 className="mt-4 text-xl font-bold text-navy-950">Message Received!</h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                    Your note is safely stored in Tahim&apos;s inbox. Thank you for stopping by!
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-sky-soft"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.senderName}
                        onChange={handleChange('senderName')}
                        placeholder="e.g. Friendly Visitor"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
                      />
                      {errors.senderName && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.senderName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900"
                      >
                        Email Address *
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
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange('subject')}
                      placeholder="What's on your mind?"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange('message')}
                      placeholder="Write a kind or funny message for Tahim..."
                      className="mt-1.5 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-500">
                      Messages are reviewed privately inside the Admin Dashboard.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
