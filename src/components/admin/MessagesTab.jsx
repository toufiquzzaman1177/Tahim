import { Check, MailOpen, Trash2 } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { deleteContactMessage, toggleMessageRead } from '../../lib/portfolioService'

export default function MessagesTab({ messages = [], onChange }) {
  const { showToast } = useToast()

  const handleToggleRead = async (msg) => {
    try {
      const updated = await toggleMessageRead(msg.id, !msg.is_read)
      onChange(messages.map((m) => (m.id === updated.id ? updated : m)))
    } catch (err) {
      showToast(err.message || 'মেসেজের অবস্থা আপডেট করা যায়নি।', 'error')
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteContactMessage(id)
      onChange(messages.filter((m) => m.id !== id))
      showToast('মেসেজ মুছে ফেলা হয়েছে।', 'info')
    } catch (err) {
      showToast(err.message || 'মেসেজ মুছে ফেলা যায়নি।', 'error')
    }
  }

  return (
    <div className="card-surface rounded-2xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-base font-bold text-navy-950">
            ভিজিটর ইনবক্স ({messages.length}) ✉️
          </h2>
          <p className="text-xs text-slate-500">
            পাবলিক যোগাযোগ ফর্ম থেকে আসা মেসেজ — শুধু অনুমোদিত অ্যাডমিনরাই দেখতে পারবেন।
          </p>
        </div>
      </div>

      {messages.length === 0 ? (
        <p className="py-12 text-center text-sm text-slate-500">এখনো কোনো মেসেজ আসেনি।</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {messages.map((msg) => (
            <article
              key={msg.id}
              className={`py-5 ${!msg.is_read ? '-mx-4 my-1 rounded-xl bg-sky-soft/45 px-4' : ''}`}
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-navy-950">{msg.sender_name}</h3>
                    <span className="text-xs text-slate-500">&lt;{msg.sender_email}&gt;</span>
                    {!msg.is_read && (
                      <span className="rounded-full bg-navy-900 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        নতুন
                      </span>
                    )}
                  </div>
                  {msg.subject && (
                    <p className="mt-1 text-sm font-semibold text-navy-800">{msg.subject}</p>
                  )}
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                    {msg.message}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    প্রাপ্তি: {new Date(msg.created_at).toLocaleString('bn-BD')}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleRead(msg)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-sky-soft"
                  >
                    {msg.is_read ? (
                      <>
                        <MailOpen className="h-3.5 w-3.5" /> অপঠিত রাখুন
                      </>
                    ) : (
                      <>
                        <Check className="h-3.5 w-3.5" /> পঠিত মার্ক করুন
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(msg.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> ডিলিট
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
