# Article 05: Reusable Code Templates
> **Source:** Pulse Verification Check Widget — `vue/documentation/CODE_TEMPLATES.md`
> **Role in pipeline:** STARTER KIT — copy-paste templates for new Vue 3 Zoho CRM widgets

## Templates Provided

### 1. Vuex Store Template (`src/store/store.js`)
Complete store with sections:
- **UI State:** `loading`, `theme`
- **Zoho CRM Context:** `module`, `record_id`, `button_position`
- **Business Data:** `search_results`, `filtered_items`, `selected_item`
- **API Config:** `api_settings`, `api_credentials`
- **Error States:** `api_error`, `validation_errors`
- **Caching:** `cache` (Map)

Key patterns:
- Getters mirror state properties + computed helpers (`has_results`, `is_valid`, `is_api_configured`)
- Mutations follow `set_*` naming pattern
- Actions wrap mutations with business logic
- Error handling: `set_error`, `clear_error`, `set_field_error`, `clear_field_error`, `clear_all_errors`

### 2. Util.js Security Functions (`src/javascript/Util.js`)
- `validate_required(value, field_name)` → returns `{ isValid, error }`
- `validate_email(email)` → email format validation
- `validate_length(value, min, max, field_name)` → string length bounds
- `sanitize_input(input)` → removes `<>`, quotes, `javascript:`, event handlers, limits to 200 chars
- `format_date(date)` → `en-GB` locale formatting
- `debounce(func, wait)` → standard debounce utility

### 3. Vue Component Template with Accessibility
Full `<script setup>` component with:
- WCAG 2.1 AA compliant ARIA attributes
- `role="main"`, `aria-label`, `aria-required`, `aria-invalid`, `aria-describedby`
- Loading spinner with `aria-live="polite"`
- Error alerts with `role="alert"` and `aria-live="assertive"`
- Form with `@submit.prevent`, disabled button states
- Scoped CSS with error/success styling

### 4. .gitignore Template
Covers: `node_modules/`, `dist/`, `app/assets/`, `.env*`, SSL certs, IDE files, OS files, logs, coverage

### 5. API Call Pattern with Error Handling
```javascript
async function fetch_data_from_api(params) {
    store.dispatch('set_loading', true)
    store.dispatch('clear_error')
    try {
        const response = await fetch(url, { method, headers, body })
        if (!response.ok) throw new Error(`API returned ${response.status}`)
        const data = await response.json()
        store.dispatch('set_results', data)
        return data
    } catch (error) {
        store.dispatch('set_error', 'Failed to load data. Please try again.')
        return null
    } finally {
        store.dispatch('set_loading', false)
    }
}
```

### 6. Accessible Listbox Pattern
Combobox with `role="combobox"`, results `role="listbox"`, items `role="option"`, keyboard navigation support.

## Standards Followed
- WCAG 2.1 AA guidelines
- A2Z coding standards
- Vue 3 Composition API (`<script setup>`)
- snake_case naming convention
- Security best practices (sanitization, XSS prevention)

## Dependencies
- **Depends on:** Article 01 (CLI project structure), Article 02 (widget.html entry point)
- **Required by:** Article 04 (references these templates), Article 06 (playbook references these patterns)
