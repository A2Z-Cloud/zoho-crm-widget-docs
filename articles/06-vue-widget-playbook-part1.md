# Article 06: Vue 3 Widget Development Playbook — Part 1 (Phases 1-4)
> **Source:** Pulse Verification Check Widget — `VUE_WIDGET_IMPROVEMENT_PLAYBOOK_PART1.yaml`
> **Role in pipeline:** MASTER GUIDE — the definitive build standard for Vue 3 Zoho CRM widgets

## Overview
8-phase playbook for building production-ready Zoho CRM widgets. Part 1 covers Phases 1-4 (Security, Error Handling, API Centralization, Naming). Part 2 covers Phases 5-8 (see Article 08 when available).

**Target:** Any Vue 3 + Vuex Zoho CRM widget | **Compliance:** A2Z Standards | **Version:** 3.2

## How to Use (for AI)
1. Identify widget type → focus on relevant phases
2. Work through phases in order (1→2→3→4)
3. Replace placeholders: `Your_Module_Name`, `your_field`, `search_query` etc.
4. All examples are templates — NOT copy-paste code

## Phase 1: Security Implementation (CRITICAL)

### Rules
- NEVER use `innerHTML` — always use `textContent`
- ALWAYS validate user input before processing
- ALWAYS sanitize user input before storing
- NEVER expose API keys or credentials in code

### Implementation
1. **Create `validate_field(value, field_name, pattern)`** in Util.js — generic validation returning `{ is_valid, sanitized, error }`
2. **Create `sanitize_input(input)`** — removes `<>`, quotes, `javascript:`, event handlers, limits length
3. **Use validation in components** — validate before any action
4. **Sanitize before API calls** — sanitize ALL fields in record data objects

### Project-specific validators (create as needed):
- `validate_postcode(postcode)` — UK format
- `validate_email(email)` — standard email
- `validate_phone(phone)` — regional format
- `validate_custom_id(id)` — alphanumeric bounds

## Phase 2: Error Handling (HIGH)

### Store Setup
```
state: { api_error: null, validation_errors: {} }
mutations: set_api_error, clear_api_error, set_validation_error, clear_validation_error, clear_all_validation_errors
actions: set_error, clear_error, set_field_error, clear_field_error, clear_all_errors
getters: api_error, validation_errors, has_api_error, has_validation_errors
```

### Pattern for API calls:
```javascript
async fetch_data({ commit }) {
    try {
        commit('set_loading', true)
        const response = await fetch(url)
        if (!response.ok) throw new Error('API request failed')
        // Process data...
    } catch (error) {
        commit('set_field_error', { field: 'api', message: 'Unable to connect.' })
    } finally {
        commit('set_loading', false)
    }
}
```

### Template error display:
```html
<p v-if="field_error" class="err-txt">{{ field_error }}</p>
```

## Phase 3: API Centralization in Vuex Store (CRITICAL)

### Principles
- ALL API calls in Vuex store actions — never in components
- Components dispatch actions, never call APIs directly
- Store manages all API state (loading, errors, data)
- Actions return success/failure status to components

### Standard Store State Structure
- **Zoho CRM Context:** `module`, `record_id`, `button_position`, `module_api_name`
- **UI State:** `loading`, `theme`
- **Widget-Specific:** `search_query`, `selected_item_id`, `is_data_found`
- **API Config:** `system_state`, `settings`, `credentials`, `api_response`
- **Data Collections:** `filtered_items`, `displayed_items`, `external_api_data`, `zoho_crm_data`
- **Error States:** `api_error`, `validation_errors`
- **Performance:** `data_cache` (Map)

### Standard Actions (create for every widget):

1. **`fetch_org_settings`** — Gets org variables (System_State, widget settings), extracts credentials per environment
2. **`fetch_module_info`** — Gets module API name via `ZOHO.CRM.META.getModules()`
3. **`search_crm_records`** — Searches Zoho CRM via `ZOHO.CRM.API.searchRecord()`, transforms for UI
4. **`fetch_external_data`** — Calls third-party API with credentials from org settings
5. **`populate_lookup_field`** — For EditView/CreateView: `ZOHO.CRM.UI.Record.populate()`
6. **`update_lookup_field`** — For DetailView: `ZOHO.CRM.API.updateRecord()` + `Popup.closeReload()`
7. **`create_crm_record`** — Generic record creation via `ZOHO.CRM.API.insertRecord()`
8. **`resize_widget`** — `ZOHO.CRM.UI.Resize()`
9. **`close_widget`** — `ZOHO.CRM.UI.Popup.close()`

### Button Position Logic
```javascript
if (store.getters.button_position === 'DetailView') {
    await store.dispatch('update_lookup_field', selected_id)
} else {
    await store.dispatch('populate_lookup_field', { record_id, record_name })
}
```

### Zoho CRM Field Types Reference
| Type | Value Format |
|------|-------------|
| Single Line | `"text value"` |
| Number | `12345` |
| Date | `"2024-01-15"` |
| DateTime | `"2024-01-15T10:30:00+05:30"` |
| Checkbox | `true / false` |
| Picklist | `"Option 1"` |
| Multi-Select | `["Option 1", "Option 2"]` |
| Lookup | `"123456000000123456"` (record ID) |

### Component Pattern
```javascript
// In <script setup>
const store = useStore()
const loading = computed(() => store.getters.loading)
const results = computed(() => store.getters.filtered_items)

// Dispatch actions — never call ZOHO directly
await store.dispatch('fetch_org_settings')
await store.dispatch('search_crm_records', search_input.value)
```

## Phase 4: Naming Convention (HIGH)

### snake_case Everything
| Scope | Convention | Example |
|-------|-----------|---------|
| Variables | snake_case | `user_data`, `is_valid`, `search_results` |
| Functions | snake_case | `fetch_data()`, `handle_click()`, `validate_input()` |
| Constants | SCREAMING_SNAKE_CASE | `API_URL`, `MAX_LENGTH`, `SEARCH_TYPE` |
| Properties | snake_case | `{ user_id: 123, first_name: 'John' }` |
| Store (all) | snake_case | `set_user_data`, `clear_search_results` |

### Exceptions (keep as-is)
- JS built-ins: `hasOwnProperty`, `addEventListener`
- Vue lifecycle: `onMounted`, `onUnmounted`
- Third-party APIs: `ZOHO.CRM.API.getRecord`

## Dependencies
- **Depends on:** Article 01 (CLI), Article 02 (widget creation), Article 05 (code templates)
- **Required by:** Article 04 (code quality), Article 07 (mock layer), future Part 2 article
- **Companion:** Part 2 covers Phases 5-8 (Vue Patterns, Code Quality, Validation, Mock Layer)
