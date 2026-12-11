import { useEffect, useState } from 'react'
import { Save, Trash2, Upload } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { DEFAULT_PROFILE } from '../../data/defaults'
import { saveProfile } from '../../lib/portfolioService'
import {
  deletePortfolioStorageFile,
  uploadPortfolioImage,
  validateImageFile,
} from '../../lib/storage'
import Avatar from '../common/Avatar'

export default function ProfileTab({ profile, onUpdated }) {
  const { showToast } = useToast()
  const [form, setForm] = useState({
    name: profile?.name || DEFAULT_PROFILE.name,
    class_name: profile?.class_name || DEFAULT_PROFILE.class_name,
    school: profile?.school || DEFAULT_PROFILE.school,
    location: profile?.location || DEFAULT_PROFILE.location,
    tagline: profile?.tagline || DEFAULT_PROFILE.tagline,
    hero_intro: profile?.hero_intro || DEFAULT_PROFILE.hero_intro,
    about_description: profile?.about_description || DEFAULT_PROFILE.about_description,
    closing_message: profile?.closing_message || DEFAULT_PROFILE.closing_message,
  })

  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [fileError, setFileError] = useState('')
  const [savingProfile, setSavingProfile] = useState(false)
  const [uploadingAvatar, setUploadingAvatar] = useState(false)

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  const handleFieldChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0]
    setFileError('')
    if (!file) {
      setSelectedFile(null)
      setPreviewUrl(null)
      return
    }
    const validation = validateImageFile(file)
    if (!validation.valid) {
      setFileError(validation.error)
      setSelectedFile(null)
      setPreviewUrl(null)
      return
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setSelectedFile(file)
    setPreviewUrl(URL.createObjectURL(file))
  }

  const handleAvatarUpload = async () => {
    if (!selectedFile) return
    try {
      setUploadingAvatar(true)
      const oldPath = profile?.avatar_path
      const { publicUrl, storagePath } = await uploadPortfolioImage(selectedFile, 'profile')
      const updated = await saveProfile(profile?.id, {
        ...form,
        avatar_url: publicUrl,
        avatar_path: storagePath,
      })
      if (oldPath) {
        await deletePortfolioStorageFile(oldPath).catch(() => {})
      }
      setSelectedFile(null)
      setPreviewUrl(null)
      onUpdated(updated)
      showToast('Profile picture updated successfully!', 'success')
    } catch (err) {
      showToast(err.message || 'Failed to upload profile picture.', 'error')
    } finally {
      setUploadingAvatar(false)
    }
  }

  const handleRemoveAvatar = async () => {
    if (!profile?.avatar_url) return
    try {
      setUploadingAvatar(true)
      const oldPath = profile.avatar_path
      const updated = await saveProfile(profile.id, {
        ...form,
        avatar_url: null,
        avatar_path: null,
      })
      if (oldPath) {
        await deletePortfolioStorageFile(oldPath).catch(() => {})
      }
      onUpdated(updated)
      showToast('Profile picture removed.', 'info')
    } catch (err) {
      showToast(err.message || 'Could not remove profile picture.', 'error')
    } finally {
      setUploadingAvatar(false)
    }
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.class_name.trim() || !form.school.trim() || !form.location.trim()) {
      showToast('Name, Class, School, and Location are required.', 'error')
      return
    }
    try {
      setSavingProfile(true)
      const updated = await saveProfile(profile?.id, {
        name: form.name.trim(),
        class_name: form.class_name.trim(),
        school: form.school.trim(),
        location: form.location.trim(),
        tagline: form.tagline.trim(),
        hero_intro: form.hero_intro.trim(),
        about_description: form.about_description.trim(),
        closing_message: form.closing_message.trim(),
      })
      onUpdated(updated)
      showToast('Profile information saved!', 'success')
    } catch (err) {
      showToast(err.message || 'Failed to save profile.', 'error')
    } finally {
      setSavingProfile(false)
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div className="card-surface rounded-2xl p-6">
          <h2 className="text-base font-bold text-navy-950">Profile Picture</h2>
          <p className="mt-1 text-xs text-slate-500">
            JPG, PNG, or WebP up to 5 MB. Replaces previous image cleanly in storage.
          </p>

          <div className="mt-5 aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-sky-soft">
            <Avatar src={previewUrl || profile?.avatar_url} alt="Profile preview" />
          </div>

          <div className="mt-4 space-y-3">
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-sky-soft">
              <Upload className="h-4 w-4" />
              <span>Choose New Photo</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileSelect}
                className="sr-only"
              />
            </label>

            {fileError && <p className="text-xs font-medium text-red-600">{fileError}</p>}

            {selectedFile && (
              <button
                type="button"
                disabled={uploadingAvatar}
                onClick={handleAvatarUpload}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60"
              >
                {uploadingAvatar ? 'Uploading...' : 'Upload & Save Photo'}
              </button>
            )}

            {profile?.avatar_url && !selectedFile && (
              <button
                type="button"
                disabled={uploadingAvatar}
                onClick={handleRemoveAvatar}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove Current Photo
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-8">
        <form onSubmit={handleSaveProfile} className="card-surface space-y-5 rounded-2xl p-6 sm:p-8">
          <div>
            <h2 className="text-base font-bold text-navy-950">Personal &amp; Section Copy</h2>
            <p className="mt-1 text-xs text-slate-500">
              Updates the Hero, About Me, and Contact closing sections on the public portfolio.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
                Name *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={handleFieldChange('name')}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
                Class *
              </label>
              <input
                type="text"
                value={form.class_name}
                onChange={handleFieldChange('class_name')}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
                School *
              </label>
              <input
                type="text"
                value={form.school}
                onChange={handleFieldChange('school')}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
                Location *
              </label>
              <input
                type="text"
                value={form.location}
                onChange={handleFieldChange('location')}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
              Hero Funny Tagline
            </label>
            <input
              type="text"
              value={form.tagline}
              onChange={handleFieldChange('tagline')}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
              Hero Introduction
            </label>
            <textarea
              rows={3}
              value={form.hero_intro}
              onChange={handleFieldChange('hero_intro')}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
              About Me Description
            </label>
            <textarea
              rows={3}
              value={form.about_description}
              onChange={handleFieldChange('about_description')}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-navy-900">
              Contact Section Closing Message
            </label>
            <textarea
              rows={2}
              value={form.closing_message}
              onChange={handleFieldChange('closing_message')}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-tint"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={savingProfile}
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {savingProfile ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
