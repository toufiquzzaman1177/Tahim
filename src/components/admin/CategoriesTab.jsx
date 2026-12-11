import { useState } from 'react'
import { FolderPlus, Pencil, Trash2, X } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { createCategory, deleteCategory, updateCategory } from '../../lib/portfolioService'
import { slugify } from '../../lib/validators'

export default function CategoriesTab({ categories = [], onChange }) {
  const { showToast } = useToast()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [sortOrder, setSortOrder] = useState(0)
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)

  const reset = () => {
    setName('')
    setDescription('')
    setSortOrder(0)
    setEditingId(null)
  }

  const startEdit = (cat) => {
    setEditingId(cat.id)
    setName(cat.name)
    setDescription(cat.description || '')
    setSortOrder(cat.sort_order || 0)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const cleanName = name.trim()
    const cleanSlug = slugify(cleanName)
    if (!cleanName || !cleanSlug) {
      showToast('সঠিক ক্যাটাগরির নাম লিখুন।', 'error')
      return
    }

    try {
      setSaving(true)
      const payload = {
        name: cleanName,
        slug: cleanSlug,
        description: description.trim() || null,
        sort_order: Number(sortOrder) || 0,
      }

      if (editingId) {
        const updated = await updateCategory(editingId, payload)
        onChange(categories.map((c) => (c.id === updated.id ? updated : c)))
        showToast('ক্যাটাগরি আপডেট হয়েছে!', 'success')
      } else {
        const created = await createCategory(payload)
        onChange([...categories, created])
        showToast('নতুন ক্যাটাগরি তৈরি হয়েছে!', 'success')
      }
      reset()
    } catch (err) {
      showToast(err.message || 'ক্যাটাগরি সেভ করা যায়নি।', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteCategory(id)
      onChange(categories.filter((c) => c.id !== id))
      if (editingId === id) reset()
      showToast('ক্যাটাগরি মুছে ফেলা হয়েছে।', 'info')
    } catch (err) {
      showToast(err.message || 'ক্যাটাগরি মুছে ফেলা যায়নি।', 'error')
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <form onSubmit={handleSubmit} className="card-surface space-y-4 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-950">
              {editingId ? 'ক্যাটাগরি এডিট' : 'নতুন ক্যাটাগরি যোগ করুন 📁'}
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
            <label className="block text-xs font-bold text-navy-900">ক্যাটাগরির নাম *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="যেমন: স্কুলের গল্প"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-900">বিবরণ</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="ক্যাটাগরি সম্পর্কে ছোট বিবরণ"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-900">ক্রম (Sort Order)</label>
            <input
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
          >
            <FolderPlus className="h-4 w-4" />
            {saving ? 'সেভ হচ্ছে...' : editingId ? 'ক্যাটাগরি আপডেট করুন' : 'ক্যাটাগরি যোগ করুন'}
          </button>
        </form>
      </div>

      <div className="lg:col-span-7">
        <div className="card-surface rounded-2xl p-6">
          <h2 className="border-b border-slate-200 pb-4 text-base font-bold text-navy-950">
            গ্যালারি ক্যাটাগরি ({categories.length})
          </h2>

          {categories.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              এখনো কোনো ক্যাটাগরি তৈরি হয়নি।
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {categories.map((cat) => (
                <li
                  key={cat.id}
                  className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-bold text-navy-950">{cat.name}</p>
                    <p className="text-xs text-slate-500">
                      slug: {cat.slug} &bull; ক্রম: {cat.sort_order}
                    </p>
                    {cat.description && (
                      <p className="mt-1 text-xs text-slate-600">{cat.description}</p>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(cat)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-sky-soft"
                    >
                      <Pencil className="h-3.5 w-3.5" /> এডিট
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(cat.id)}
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
