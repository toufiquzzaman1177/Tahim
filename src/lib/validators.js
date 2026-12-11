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
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function validateContactForm({ senderName, senderEmail, subject, message }) {
  const errors = {}
  const name = (senderName || '').trim()
  const email = (senderEmail || '').trim()
  const subj = (subject || '').trim()
  const msg = (message || '').trim()

  if (name.length < 2 || name.length > 100) {
    errors.senderName = 'Please enter your name (2 to 100 characters).'
  }
  if (!isValidEmail(email) || email.length > 160) {
    errors.senderEmail = 'Please enter a valid email address.'
  }
  if (subj.length > 150) {
    errors.subject = 'Subject must be 150 characters or fewer.'
  }
  if (msg.length < 5 || msg.length > 2000) {
    errors.message = 'Please write a message between 5 and 2000 characters.'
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
