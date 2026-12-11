import { useState } from 'react'
import { Eye, EyeOff, Pencil, Smile, Trash2, X } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { createFunContent, deleteFunContent, updateFunContent } from '../../lib/portfolioService'

const EMPTY = {
  label: '',
  content: '',
  sort_order: 1,
  is_published: true,
}

export default function FunCornerTab({ funContents = [], onChange }) {
  const { showToast } = useToast()
  const [form, setForm] = useState(EMPTY)
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)

  const reset = () => {
    setForm({ ...EMPTY, sort_order: funContents.length + 1 })
    setEditingId(null)
  }

  const startEdit = (item) => {
    setEditingId(item.id)
    setForm({
      label: item.label || '',
      content: item.content || '',
      sort_order: item.sort_order ?? 1,
      is_published: Boolean(item.is_published),
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.label.trim() || !form.content.trim()) {
      showToast('লেবেল ও মজার কথা দুটোই লিখতে হবে।', 'error')
      return
    }

    try {
      setSaving(true)
      const payload = {
        label: form.label.trim(),
        content: form.content.trim(),
        sort_order: Number(form.sort_order) || 0,
        is_published: form.is_published,
      }

      if (editingId) {
        const updated = await updateFunContent(editingId, payload)
        onChange(funContents.map((f) => (f.id === updated.id ? updated : f)))
        showToast('মজার নোট আপডেট হয়েছে!', 'success')
      } else {
        const created = await createFunContent(payload)
        onChange([...funContents, created])
        showToast('নতুন মজার নোট যোগ হয়েছে! 🎉', 'success')
      }
      reset()
    } catch (err) {
      showToast(err.message || 'সেভ করা যায়নি।', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteFunContent(id)
      onChange(funContents.filter((f) => f.id !== id))
      if (editingId === id) reset()
      showToast('মজার নোট মুছে ফেলা হয়েছে।', 'info')
    } catch (err) {
      showToast(err.message || 'মুছে ফেলা যায়নি।', 'error')
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <form onSubmit={handleSubmit} className="card-surface space-y-4 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-950">
              {editingId ? 'মজার নোট এডিট' : 'নতুন মজার নোট যোগ করুন 😄'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100"
              >
                <X className="h-3.5 w-3.5" /> বাতিল
              </button>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-900">ব্যাজ লেবেল *</label>
            <input
              type="text"
              value={form.label}
              onChange={(e) => setForm((p) => ({ ...p, label: e.target.value }))}
              placeholder="যেমন: ভবিষ্যৎ পরিকল্পনা 🚀"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-900">মজার কথা *</label>
            <textarea
              rows={3}
              value={form.content}
              onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
              placeholder="যেমন: হোমওয়ার্ক শেষ হওয়ার আগেই সফল হয়ে যাওয়া!"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-900">দেখানোর ক্রম</label>
            <input
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm((p) => ({ ...p, sort_order: e.target.value }))}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
            />
          </div>

          <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) => setForm((p) => ({ ...p, is_published: e.target.checked }))}
              className="h-4 w-4 rounded border-slate-300 text-navy-900"
            />
            পোর্টফোলিওতে প্রকাশ করুন
          </label>

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
          >
            <Smile className="h-4 w-4" />
            {saving ? 'সেভ হচ্ছে...' : editingId ? 'নোট আপডেট করুন' : 'নোট যোগ করুন'}
          </button>
        </form>
      </div>

      <div className="lg:col-span-7">
        <div className="card-surface rounded-2xl p-6">
          <h2 className="border-b border-slate-200 pb-4 text-base font-bold text-navy-950">
            মজার কর্নারের আইটেম ({funContents.length})
          </h2>

          {funContents.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              এখনো কোনো মজার নোট যোগ করা হয়নি।
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {funContents.map((item) => (
                <li key={item.id} className="flex flex-col justify-between gap-3 py-4 sm:flex-row">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-sky-border bg-sky-soft px-2.5 py-0.5 text-xs font-semibold text-navy-900">
                        {item.label}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          item.is_published
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.is_published ? (
                          <>
                            <Eye className="h-3 w-3" /> প্রকাশিত
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3 w-3" /> লুকানো
                          </>
                        )}
                      </span>
                    </div>
                    <p className="mt-2 font-serif text-sm text-slate-700">{item.content}</p>
                  </div>
                  <div className="flex shrink-0 items-start gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-sky-soft"
                    >
                      <Pencil className="h-3.5 w-3.5" /> এডিট
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> ডিলিট
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
