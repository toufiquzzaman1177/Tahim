import { supabase } from './supabaseClient'

export const STORAGE_BUCKET = 'portfolio-media'
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']

/**
 * প্রিভিউ বা আপলোডের আগে ছবির ফরম্যাট ও সাইজ যাচাই করে।
 */
export function validateImageFile(file) {
  if (!file) {
    return { valid: false, error: 'দয়া করে একটি ছবি নির্বাচন করুন।' }
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'এই ফরম্যাট চলবে না। শুধু JPG, PNG অথবা WebP ছবি আপলোড করুন।',
    }
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2)
    return {
      valid: false,
      error: `ছবিটির সাইজ ${sizeMb} MB। সর্বোচ্চ ৫ MB পর্যন্ত আপলোড করা যাবে।`,
    }
  }
  return { valid: true, error: null }
}

/**
 * Supabase Storage-এ ছবি আপলোড করে public URL ও storage path ফেরত দেয়।
 */
export async function uploadPortfolioImage(file, folder = 'gallery') {
  if (!supabase) {
    throw new Error('Supabase সেটআপ করা নেই। VITE_SUPABASE_URL এবং VITE_SUPABASE_ANON_KEY যোগ করুন।')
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
    throw new Error(uploadError.message || 'স্টোরেজে ছবি আপলোড করা যায়নি।')
  }

  const { data: publicUrlData } = supabase.storage
    .from(STORAGE_BUCKET)
    .getPublicUrl(storagePath)

  if (!publicUrlData?.publicUrl) {
    throw new Error('ছবি আপলোড হয়েছে, কিন্তু public URL তৈরি করা যায়নি।')
  }

  return {
    publicUrl: publicUrlData.publicUrl,
    storagePath,
  }
}

/**
 * Supabase Storage থেকে ছবি মুছে ফেলে।
 */
export async function deletePortfolioStorageFile(storagePath) {
  if (!supabase || !storagePath) return
  const { error } = await supabase.storage.from(STORAGE_BUCKET).remove([storagePath])
  if (error) {
    throw new Error(error.message || 'স্টোরেজ থেকে ফাইল মুছে ফেলা যায়নি।')
  }
}
