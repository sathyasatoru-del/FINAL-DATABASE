export function isRequired(value) {
  return String(value || '').trim().length > 0
}

export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim())
}

export function minLength(value, length) {
  return String(value || '').length >= length
}

export function validateCheckoutForm(form) {
  const errors = {}

  if (!isRequired(form.name)) {
    errors.name = 'Name is required.'
  }

  if (!isEmail(form.email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!isRequired(form.address)) {
    errors.address = 'Delivery address is required.'
  }

  if (!minLength(form.phone, 7)) {
    errors.phone = 'Enter a valid phone number.'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
