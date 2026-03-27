---
article_id: 05
category: standards
title: "Reusable Code Templates"
role: STARTER_KIT
dependencies: [01, 02]
dependents: [04, 06, 07]
token_estimate: 900
read_time: "12 min"
prerequisite_knowledge: "Vue 3 Composition API, Vuex 4 basics"
key_outputs: "Copy-paste starters: Vuex store, Util.js, accessible component, .gitignore, API call pattern"
when_to_read: "Starting a new widget project — copy these templates first"
when_to_skip: "Already have project scaffolded with store, Util.js, and component structure"
source: "Pulse Verification Check Widget — CODE_TEMPLATES.md"
---

# Article 05: Reusable Code Templates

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
**Location:** `vue/.gitignore` (inside the Vue subfolder, not the project root)
Covers: `node_modules/`, `app/assets/` (build output), `.env*`, IDE files, OS files, logs, temp files.
> ⚠️ Do NOT ignore `dist/` — that is where `zet pack` outputs the ZIP (at project root level)
> ⚠️ Do NOT ignore `app/widget.html` — it is replaced by Vite build but needed by zet scaffold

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
Combobox with `role="combobox"`, results `role="listbox"`, items `role="option"`, keyboard navigation.

## Standards Followed
- WCAG 2.1 AA guidelines
- A2Z coding standards
- Vue 3 Composition API (`<script setup>`)
- snake_case naming convention
- Security best practices (sanitization, XSS prevention)
