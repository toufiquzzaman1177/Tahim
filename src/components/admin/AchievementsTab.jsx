import { useState } from 'react'
import { Award, Eye, EyeOff, Pencil, Trash2, X } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import {
  createAchievement,
  deleteAchievement,
  updateAchievement,
} from '../../lib/portfolioService'

const EMPTY = {
  title: '',
  category: '',
  achieved_date: '',
  description: '',
  is_published: true,
}

export default function AchievementsTab({ achievements = [], onChange }) {
  const { showToast } = useToast()
  const [form, setForm] = useState(EMPTY)
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)

  const reset = () => {
    setForm(EMPTY)
    setEditingId(null)
  }

  const startEdit = (item) => {
    setEditingId(item.id)
    setForm({
      title: item.title || '',
      category: item.category || '',
      achieved_date: item.achieved_date || '',
      description: item.description || '',
      is_published: Boolean(item.is_published),
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) {
      showToast('Please enter an achievement title.', 'error')
      return
    }

    try {
      setSaving(true)
      const payload = {
        title: form.title.trim(),
        category: form.category.trim() || null,
        achieved_date: form.achieved_date.trim() || null,
        description: form.description.trim() || null,
        is_published: form.is_published,
      }

      if (editingId) {
        const updated = await updateAchievement(editingId, payload)
        onChange(achievements.map((a) => (a.id === updated.id ? updated : a)))
        showToast('Achievement updated!', 'success')
      } else {
        const created = await createAchievement({
          ...payload,
          sort_order: achievements.length + 1,
        })
        onChange([created, ...achievements])
        showToast('Achievement added!', 'success')
      }
      reset()
    } catch (err) {
      showToast(err.message || 'Could not save achievement.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteAchievement(id)
      onChange(achievements.filter((a) => a.id !== id))
      if (editingId === id) reset()
      showToast('Achievement deleted.', 'info')
    } catch (err) {
      showToast(err.message || 'Could not delete achievement.', 'error')
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <form onSubmit={handleSubmit} className="card-surface space-y-4 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-950">
              {editingId ? 'Edit Achievement' : 'Add Real Achievement'}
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
              Title *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. School Drawing Competition"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
                Category
              </label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                placeholder="e.g. School / Art"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
                Date / Year
              </label>
              <input
                type="text"
                value={form.achieved_date}
                onChange={(e) => setForm((p) => ({ ...p, achieved_date: e.target.value }))}
                placeholder="e.g. March 2026"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
              Description
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Short summary of this real achievement..."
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
            <Award className="h-4 w-4" />
            {saving ? 'Saving...' : editingId ? 'Update Achievement' : 'Add Achievement'}
          </button>
        </form>
      </div>

      <div className="lg:col-span-7">
        <div className="card-surface rounded-2xl p-6">
          <h2 className="border-b border-slate-200 pb-4 text-base font-bold text-navy-950">
            Achievements ({achievements.length})
          </h2>

          {achievements.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              No achievements added yet. The public page shows an empty state until you add real
              milestones here.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {achievements.map((item) => (
                <li key={item.id} className="flex flex-col justify-between gap-3 py-4 sm:flex-row">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-bold text-navy-950">{item.title}</p>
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
                    {(item.category || item.achieved_date) && (
                      <p className="mt-0.5 text-xs text-slate-500">
                        {[item.category, item.achieved_date].filter(Boolean).join(' • ')}
                      </p>
                    )}
                    {item.description && (
                      <p className="mt-1 text-xs text-slate-600">{item.description}</p>
                    )}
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
