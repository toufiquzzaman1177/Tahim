import { useState } from 'react'
import { ExternalLink, Eye, EyeOff, Pencil, Share2, Trash2, X } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { createSocialLink, deleteSocialLink, updateSocialLink } from '../../lib/portfolioService'
import { isValidHttpUrl } from '../../lib/validators'

const EMPTY = {
  platform: '',
  label: '',
  url: '',
  sort_order: 1,
  is_published: true,
}

export default function SocialLinksTab({ socialLinks = [], onChange }) {
  const { showToast } = useToast()
  const [form, setForm] = useState(EMPTY)
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)

  const reset = () => {
    setForm({ ...EMPTY, sort_order: socialLinks.length + 1 })
    setEditingId(null)
  }

  const startEdit = (item) => {
    setEditingId(item.id)
    setForm({
      platform: item.platform || '',
      label: item.label || '',
      url: item.url || '',
      sort_order: item.sort_order ?? 1,
      is_published: Boolean(item.is_published),
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.platform.trim()) {
      showToast('Platform name is required.', 'error')
      return
    }
    if (!isValidHttpUrl(form.url)) {
      showToast('Please enter a valid URL starting with http:// or https://.', 'error')
      return
    }

    try {
      setSaving(true)
      const payload = {
        platform: form.platform.trim(),
        label: form.label.trim() || form.platform.trim(),
        url: form.url.trim(),
        sort_order: Number(form.sort_order) || 0,
        is_published: form.is_published,
      }

      if (editingId) {
        const updated = await updateSocialLink(editingId, payload)
        onChange(socialLinks.map((s) => (s.id === updated.id ? updated : s)))
        showToast('Social link updated!', 'success')
      } else {
        const created = await createSocialLink(payload)
        onChange([...socialLinks, created])
        showToast('Social link added!', 'success')
      }
      reset()
    } catch (err) {
      showToast(err.message || 'Could not save social link.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteSocialLink(id)
      onChange(socialLinks.filter((s) => s.id !== id))
      if (editingId === id) reset()
      showToast('Social link deleted.', 'info')
    } catch (err) {
      showToast(err.message || 'Could not delete social link.', 'error')
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <form onSubmit={handleSubmit} className="card-surface space-y-4 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-950">
              {editingId ? 'Edit Social Link' : 'Add Social Link'}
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
              Platform *
            </label>
            <input
              type="text"
              value={form.platform}
              onChange={(e) => setForm((p) => ({ ...p, platform: e.target.value }))}
              placeholder="e.g. YouTube, Facebook, GitHub"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
              Display Label
            </label>
            <input
              type="text"
              value={form.label}
              onChange={(e) => setForm((p) => ({ ...p, label: e.target.value }))}
              placeholder="e.g. @tahim"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
              Profile URL *
            </label>
            <input
              type="url"
              value={form.url}
              onChange={(e) => setForm((p) => ({ ...p, url: e.target.value }))}
              placeholder="https://..."
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
              required
            />
          </div>

          <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) => setForm((p) => ({ ...p, is_published: e.target.checked }))}
              className="h-4 w-4 rounded border-slate-300 text-navy-900"
            />
            Visible on public Contact section
          </label>

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
          >
            <Share2 className="h-4 w-4" />
            {saving ? 'Saving...' : editingId ? 'Update Social Link' : 'Add Social Link'}
          </button>
        </form>
      </div>

      <div className="lg:col-span-7">
        <div className="card-surface rounded-2xl p-6">
          <h2 className="border-b border-slate-200 pb-4 text-base font-bold text-navy-950">
            Managed Social Links ({socialLinks.length})
          </h2>

          {socialLinks.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              No social links added yet. Add parent-approved links here when ready.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {socialLinks.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-navy-950">{item.platform}</span>
                      {item.label && item.label !== item.platform && (
                        <span className="text-xs text-slate-500">({item.label})</span>
                      )}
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
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 truncate text-xs text-navy-700 hover:underline"
                    >
                      {item.url}
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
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
