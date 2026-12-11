export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim())
}

export function isValidHttpUrl(value) {
  try {
    const parsed = new URL(String(value || '').trim())
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export function slugify(text) {
  const ascii = String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')

  if (ascii) return ascii
  const raw = String(text || '').trim()
  return raw ? `cat-${Date.now().toString(36)}` : ''
}

export function validateContactForm({ senderName, senderEmail, subject, message }) {
  const errors = {}
  const name = (senderName || '').trim()
  const email = (senderEmail || '').trim()
  const subj = (subject || '').trim()
  const msg = (message || '').trim()

  if (name.length < 2 || name.length > 100) {
    errors.senderName = 'দয়া করে তোমার নাম লিখো (২ থেকে ১০০ অক্ষরের মধ্যে)।'
  }
  if (!isValidEmail(email) || email.length > 160) {
    errors.senderEmail = 'একটি সঠিক ইমেইল ঠিকানা লিখো।'
  }
  if (subj.length > 150) {
    errors.subject = 'বিষয় ১৫০ অক্ষরের মধ্যে হতে হবে।'
  }
  if (msg.length < 5 || msg.length > 2000) {
    errors.message = 'দয়া করে ৫ থেকে ২০০০ অক্ষরের মধ্যে একটি বার্তা লিখো।'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    cleaned: {
      sender_name: name,
      sender_email: email,
      subject: subj || null,
      message: msg,
    },
  }
}
