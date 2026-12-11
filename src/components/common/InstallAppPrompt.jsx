import { Download, Share, Smartphone, X } from 'lucide-react'
import { useToast } from '../../context/ToastContext'

export default function InstallAppPrompt({
  showBanner,
  canPromptInstall,
  isIos,
  onInstall,
  onDismiss,
}) {
  const { showToast } = useToast()

  if (!showBanner) return null

  const handleInstallClick = async () => {
    const accepted = await onInstall()
    if (accepted) {
      showToast('তাহিম অ্যাপ ফোনে ইনস্টল হয়ে গেছে! 🎉', 'success')
    }
  }

  return (
    <div
      className="animate-fade-up fixed right-3 bottom-20 left-3 z-40 mx-auto max-w-md md:right-6 md:bottom-6 md:left-auto"
      role="region"
      aria-label="অ্যাপ ইনস্টল অপশন"
    >
      <div className="rounded-2xl border border-sky-border bg-white/97 p-3.5 shadow-xl backdrop-blur-md">
        <div className="flex items-start gap-3">
          <img
            src="/icons/icon-192.png"
            alt="তাহিম অ্যাপ আইকন"
            className="h-12 w-12 shrink-0 rounded-xl border border-sky-border object-cover shadow-2xs"
          />

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-bold text-navy-950">তাহিম অ্যাপ ইনস্টল করো 📱</p>
              <button
                type="button"
                onClick={onDismiss}
                className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                aria-label="বন্ধ করুন"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {canPromptInstall ? (
              <>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  ফোনের হোম স্ক্রিনে রেখে একদম অ্যাপের মতো দ্রুত ও আরামদায়কভাবে চালাও!
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleInstallClick}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-navy-800 active:scale-96"
                  >
                    <Download className="h-3.5 w-3.5" />
                    ইনস্টল করুন 🚀
                  </button>
                  <button
                    type="button"
                    onClick={onDismiss}
                    className="rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100"
                  >
                    পরে
                  </button>
                </div>
              </>
            ) : isIos ? (
              <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-slate-600">
                <Smartphone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy-700" />
                <span>
                  iPhone/iPad-এ অ্যাপ হিসেবে রাখতে Safari-তে{' '}
                  <strong className="inline-flex items-center gap-0.5 text-navy-900">
                    Share <Share className="h-3 w-3" />
                  </strong>{' '}
                  &rarr; <strong>Add to Home Screen</strong> ট্যাপ করুন।
                </span>
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
