// Standard security helpers — included in every widget even with no user inputs

export function sanitize_input(input) {
    if (input === null || input === undefined) return ''
    return String(input)
        .replace(/[<>]/g, '')
        .replace(/["'`]/g, '')
        .replace(/javascript:/gi, '')
        .replace(/on\w+\s*=/gi, '')
        .trim()
        .slice(0, 200)
}

export function validate_required(value, field_name) {
    const cleaned = sanitize_input(value)
    if (!cleaned || cleaned.length === 0) {
        return { is_valid: false, error: `${field_name} is required.` }
    }
    return { is_valid: true, error: '' }
}
