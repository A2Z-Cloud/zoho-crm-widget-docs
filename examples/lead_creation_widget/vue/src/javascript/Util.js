const MAX_INPUT_LENGTH = 200
const EMAIL_PATTERN = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/

export function sanitize_input(input) {
    if (input === null || input === undefined) return ''
    return String(input)
        .replace(/[<>]/g, '')
        .replace(/["'`]/g, '')
        .replace(/javascript:/gi, '')
        .replace(/on\w+\s*=/gi, '')
        .trim()
        .slice(0, MAX_INPUT_LENGTH)
}

export function validate_required(value, field_name) {
    const cleaned = sanitize_input(value)
    if (!cleaned || cleaned.length === 0)
        return { is_valid: false, error: `${field_name} is required.` }
    return { is_valid: true, error: '' }
}

export function validate_email(email) {
    const cleaned = sanitize_input(email)
    if (!cleaned) return { is_valid: false, error: 'Email is required.' }
    if (!EMAIL_PATTERN.test(cleaned))
        return { is_valid: false, error: 'Enter a valid email address.' }
    return { is_valid: true, error: '' }
}

export function validate_lead_form(fields) {
    const errors = {}
    let is_valid = true
    const name  = validate_required(fields.name, 'Name')
    const email = validate_email(fields.email)
    if (!name.is_valid)  { errors.name  = name.error;  is_valid = false }
    if (!email.is_valid) { errors.email = email.error; is_valid = false }
    return { is_valid, errors }
}
