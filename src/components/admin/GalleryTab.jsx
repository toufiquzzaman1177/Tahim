import { useEffect, useState } from 'react'
import { Eye, EyeOff, ImagePlus, Pencil, Trash2, Upload, X } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import {
  createPortfolioImage,
  deletePortfolioImage,
  updatePortfolioImage,
} from '../../lib/portfolioService'
import {
  deletePortfolioStorageFile,
  uploadPortfolioImage,
  validateImageFile,
} from '../../lib/storage'

const EMPTY_FORM = {
  title: '',
  description: '',
  category_id: '',
  is_published: true,
}

export default function GalleryTab({ images = [], categories = [], onChange }) {
  const { showToast } = useToast()
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingImage, setEditingImage] = useState(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [fileError, setFileError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  const resetForm = () => {
    setForm(EMPTY_FORM)
    setEditingImage(null)
    setSelectedFile(null)
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(null)
    setFileError('')
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    setFileError('')
    if (!file) {
      setSelectedFile(null)
      setPreviewUrl(null)
      return
    }
    const check = validateImageFile(file)
    if (!check.valid) {
      setFileError(check.error)
      setSelectedFile(null)
      setPreviewUrl(null)
      return
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setSelectedFile(file)
    setPreviewUrl(URL.createObjectURL(file))
  }

  const startEdit = (img) => {
    setEditingImage(img)
    setForm({
      title: img.title || '',
      description: img.description || '',
      category_id: img.category_id || '',
      is_published: Boolean(img.is_published),
    })
    setSelectedFile(null)
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(null)
    setFileError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) {
      showToast('Please enter an image title.', 'error')
      return
    }
    if (!editingImage && !selectedFile) {
      setFileError('Please select a JPG, PNG, or WebP image to upload.')
      return
    }

    try {
      setSubmitting(true)

      if (editingImage) {
        let imageUrl = editingImage.image_url
        let storagePath = editingImage.storage_path

        if (selectedFile) {
          const uploaded = await uploadPortfolioImage(selectedFile, 'gallery')
          imageUrl = uploaded.publicUrl
          storagePath = uploaded.storagePath
        }

        const updated = await updatePortfolioImage(editingImage.id, {
          title: form.title.trim(),
          description: form.description.trim() || null,
          category_id: form.category_id || null,
          is_published: form.is_published,
          image_url: imageUrl,
          storage_path: storagePath,
        })

        if (selectedFile && editingImage.storage_path) {
          await deletePortfolioStorageFile(editingImage.storage_path).catch(() => {})
        }

        onChange(images.map((item) => (item.id === updated.id ? updated : item)))
        showToast('Gallery image updated!', 'success')
        resetForm()
      } else {
        const uploaded = await uploadPortfolioImage(selectedFile, 'gallery')
        const created = await createPortfolioImage({
          title: form.title.trim(),
          description: form.description.trim() || null,
          category_id: form.category_id || null,
          is_published: form.is_published,
          image_url: uploaded.publicUrl,
          storage_path: uploaded.storagePath,
          sort_order: images.length + 1,
        })
        onChange([created, ...images])
        showToast('Image uploaded to gallery!', 'success')
        resetForm()
      }
    } catch (err) {
      showToast(err.message || 'Failed to save gallery image.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (img) => {
    try {
      setDeletingId(img.id)
      await deletePortfolioImage(img)
      onChange(images.filter((item) => item.id !== img.id))
      if (editingImage?.id === img.id) resetForm()
      showToast('Image and storage file deleted.', 'info')
    } catch (err) {
      showToast(err.message || 'Could not delete image.', 'error')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <form onSubmit={handleSubmit} className="card-surface space-y-4 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-950">
              {editingImage ? 'Edit Gallery Image' : 'Upload New Image'}
            </h2>
            {editingImage && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100"
              >
                <X className="h-3.5 w-3.5" />
                Cancel
              </button>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
              {editingImage ? 'Replace Image (Optional)' : 'Image File * (JPG, PNG, WebP • Max 5MB)'}
            </label>

            <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-sky-border bg-sky-soft/60 px-4 py-6 text-center transition-colors hover:bg-sky-soft">
              {previewUrl || editingImage?.image_url ? (
                <img
                  src={previewUrl || editingImage.image_url}
                  alt="Preview"
                  className="mb-3 max-h-44 rounded-lg object-contain"
                />
              ) : (
                <Upload className="mb-2 h-7 w-7 text-navy-700" />
              )}
              <span className="text-xs font-semibold text-navy-900">
                {selectedFile ? selectedFile.name : 'Click to choose an image'}
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
            {fileError && <p className="mt-1 text-xs font-medium text-red-600">{fileError}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
              Image Title *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. Science Fair Rocket Sketch"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
              Category
            </label>
            <select
              value={form.category_id}
              onChange={(e) => setForm((p) => ({ ...p, category_id: e.target.value }))}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
            >
              <option value="">Uncategorized</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
              Description / Caption
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Optional funny or helpful caption..."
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
            Published (visible on public portfolio)
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60"
          >
            <ImagePlus className="h-4 w-4" />
            {submitting
              ? editingImage
                ? 'Updating...'
                : 'Uploading...'
              : editingImage
                ? 'Save Changes'
                : 'Upload to Gallery'}
          </button>
        </form>
      </div>

      <div className="lg:col-span-7">
        <div className="card-surface rounded-2xl p-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-base font-bold text-navy-950">Uploaded Images ({images.length})</h2>
              <p className="text-xs text-slate-500">
                Deleting an image also removes its file from Supabase Storage.
              </p>
            </div>
          </div>

          {images.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              No gallery images uploaded yet. Use the form on the left to upload your first photo.
            </p>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {images.map((img) => (
                <div
                  key={img.id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <div className="relative aspect-[4/3] bg-slate-100">
                    <img
                      src={img.image_url}
                      alt={img.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span
                      className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        img.is_published
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-700 text-white'
                      }`}
                    >
                      {img.is_published ? (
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

                  <div className="p-3.5">
                    <p className="font-bold text-navy-950">{img.title}</p>
                    {img.category?.name && (
                      <p className="mt-0.5 text-xs font-medium text-navy-700">
                        {img.category.name}
                      </p>
                    )}
                    {img.description && (
                      <p className="mt-1 line-clamp-2 text-xs text-slate-600">{img.description}</p>
                    )}

                    <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">
                      <button
                        type="button"
                        onClick={() => startEdit(img)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-sky-soft"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={deletingId === img.id}
                        onClick={() => handleDelete(img)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        {deletingId === img.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
