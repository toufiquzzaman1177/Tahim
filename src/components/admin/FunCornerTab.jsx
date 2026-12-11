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
      showToast('Both label and funny content are required.', 'error')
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
        showToast('Fun Corner item updated!', 'success')
      } else {
        const created = await createFunContent(payload)
        onChange([...funContents, created])
        showToast('Fun Corner item added!', 'success')
      }
      reset()
    } catch (err) {
      showToast(err.message || 'Failed to save Fun Corner item.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteFunContent(id)
      onChange(funContents.filter((f) => f.id !== id))
      if (editingId === id) reset()
      showToast('Fun Corner item removed.', 'info')
    } catch (err) {
      showToast(err.message || 'Could not remove item.', 'error')
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <form onSubmit={handleSubmit} className="card-surface space-y-4 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-950">
              {editingId ? 'Edit Fun Note' : 'Add Fun Corner Note'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100"
              >
                <X className="h-3.5 w-3.5" /> Cancel
              </button>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
              Badge Label *
            </label>
            <input
              type="text"
              value={form.label}
              onChange={(e) => setForm((p) => ({ ...p, label: e.target.value }))}
              placeholder="e.g. Future Plan"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
              Funny Statement *
            </label>
            <textarea
              rows={3}
              value={form.content}
              onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
              placeholder="e.g. Future plan: Become successful before my homework finishes."
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
              Display Order
            </label>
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
            Published on portfolio
          </label>

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
          >
            <Smile className="h-4 w-4" />
            {saving ? 'Saving...' : editingId ? 'Update Fun Note' : 'Add Fun Note'}
          </button>
        </form>
      </div>

      <div className="lg:col-span-7">
        <div className="card-surface rounded-2xl p-6">
          <h2 className="border-b border-slate-200 pb-4 text-base font-bold text-navy-950">
            Fun Corner Entries ({funContents.length})
          </h2>

          {funContents.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">No Fun Corner entries yet.</p>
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
                            <Eye className="h-3 w-3" /> Published
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3 w-3" /> Hidden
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
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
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
