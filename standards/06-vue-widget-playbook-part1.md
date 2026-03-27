---
article_id: 06
category: standards
title: "Vue 3 Widget Development Playbook — Part 1 (Phases 1-4)"
role: MASTER_GUIDE
phases: "1-4"
dependencies: [05]
dependents: [04, 07]
token_estimate: 2100
read_time: "25 min"
prerequisite_knowledge: "Vue 3 Composition API, Vuex 4, async/await, Zoho CRM basic concepts"
key_outputs: "Security checklist, Error handling pattern, API centralization rules, Naming conventions, 9 standard Vuex actions"
when_to_read: "ALWAYS read this when building any new widget — it's the master blueprint"
when_to_skip: "Never skip this. It's the core standard."
source: "VUE_WIDGET_IMPROVEMENT_PLAYBOOK_PART1.yaml"
companion: "Part 2 (Phases 5-8) covers Vue Patterns, Code Quality, Validation, Mock Layer"
---

# Article 06: Vue 3 Widget Development Playbook — Part 1 (Phases 1-4)

## Overview
8-phase playbook for building production-ready Zoho CRM widgets. Part 1 covers Phases 1-4 (Security, Error Handling, API Centralization, Naming). Part 2 covers Phases 5-8.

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
1. **Create `validate_field(value, field_name, pattern)`** in Util.js — returns `{ is_valid, sanitized, error }`
2. **Create `sanitize_input(input)`** — removes `<>`, quotes, `javascript:`, event handlers, limits length
3. **Use validation in components** — validate before any action
4. **Sanitize before API calls** — sanitize ALL fields in record data objects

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
    } catch (error) {
        commit('set_field_error', { field: 'api', message: 'Unable to connect.' })
    } finally {
        commit('set_loading', false)
    }
}
```

## Phase 3: API Centralization in Vuex Store (CRITICAL)

### Principles
- ALL API calls in Vuex store actions — never in components
- Components dispatch actions, never call APIs directly
- Store manages all API state (loading, errors, data)

### Standard Store State
- **Zoho CRM Context:** `module`, `record_id`, `button_position`, `module_api_name`
- **UI State:** `loading`, `theme`
- **Widget-Specific:** `search_query`, `selected_item_id`, `is_data_found`
- **API Config:** `system_state`, `settings`, `credentials`, `api_response`
- **Data Collections:** `filtered_items`, `displayed_items`, `external_api_data`, `zoho_crm_data`
- **Error States:** `api_error`, `validation_errors`

### 9 Standard Actions (create for every widget):
1. **`fetch_org_settings`** — Gets org variables, extracts credentials per environment
2. **`fetch_module_info`** — Gets module API name via `ZOHO.CRM.META.getModules()`
3. **`search_crm_records`** — `ZOHO.CRM.API.searchRecord()`, transforms for UI
4. **`fetch_external_data`** — Third-party API with credentials from org settings
5. **`populate_lookup_field`** — EditView/CreateView: `ZOHO.CRM.UI.Record.populate()`
6. **`update_lookup_field`** — DetailView: `ZOHO.CRM.API.updateRecord()` + `Popup.closeReload()`
7. **`create_crm_record`** — `ZOHO.CRM.API.insertRecord()`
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

### Zoho CRM Field Types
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

## Phase 4: Naming Convention (HIGH)

| Scope | Convention | Example |
|-------|-----------|---------|
| Variables | snake_case | `user_data`, `is_valid` |
| Functions | snake_case | `fetch_data()`, `handle_click()` |
| Constants | SCREAMING_SNAKE_CASE | `API_URL`, `MAX_LENGTH` |
| Properties | snake_case | `{ user_id: 123 }` |
| Store (all) | snake_case | `set_user_data`, `clear_results` |

### Exceptions: JS built-ins, Vue lifecycle hooks, Third-party APIs (ZOHO.CRM.*)
