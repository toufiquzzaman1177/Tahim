import { supabase } from './supabaseClient'

export const STORAGE_BUCKET = 'portfolio-media'
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']

/**
 * Validates an image file before preview or upload to Supabase Storage.
 */
export function validateImageFile(file) {
  if (!file) {
    return { valid: false, error: 'Please select an image file.' }
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'Unsupported format. Please choose a JPG, PNG, or WebP image.',
    }
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2)
    return {
      valid: false,
      error: `Image is ${sizeMb} MB. Maximum allowed size is 5 MB.`,
    }
  }
  return { valid: true, error: null }
}

/**
 * Uploads an image to Supabase Storage and returns its public URL and storage path.
 */
export async function uploadPortfolioImage(file, folder = 'gallery') {
  if (!supabase) {
    throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.')
  }

  const validation = validateImageFile(file)
  if (!validation.valid) {
    throw new Error(validation.error)
  }

  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg'
  const safeExt = ['jpg', 'jpeg', 'png', 'webp'].includes(ext) ? ext : 'jpg'
  const uniqueId =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
  const storagePath = `${folder}/${uniqueId}.${safeExt}`

  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(storagePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    })

  if (uploadError) {
    throw new Error(uploadError.message || 'Failed to upload image to storage.')
  }

  const { data: publicUrlData } = supabase.storage
    .from(STORAGE_BUCKET)
    .getPublicUrl(storagePath)

  if (!publicUrlData?.publicUrl) {
    throw new Error('Image uploaded, but could not generate a public URL.')
  }

  return {
    publicUrl: publicUrlData.publicUrl,
    storagePath,
  }
}

/**
 * Removes an image file from Supabase Storage by its relative storage path.
 */
export async function deletePortfolioStorageFile(storagePath) {
  if (!supabase || !storagePath) return
  const { error } = await supabase.storage.from(STORAGE_BUCKET).remove([storagePath])
  if (error) {
    throw new Error(error.message || 'Failed to delete file from storage.')
  }
}
