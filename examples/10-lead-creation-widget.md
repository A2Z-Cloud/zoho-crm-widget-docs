# Lead Creation Widget — Complete Build Guide

## What This Widget Does
A button widget in Zoho CRM that opens a popup form.
User fills in **Name** and **Email** (both required).
On submit → shows a loading spinner → creates a new Lead record in CRM → shows a success screen → auto-closes after 2 seconds.

**Stack:** Vue 3 + Vuex 4 + Vite 5 + Zoho JS SDK

---

## Project Structure

`zet init` auto-generates its own files. Do not create or modify those.
You only create the `vue/` folder and everything inside it.

```
lead_creation_widget/            ← zet init creates everything here (don't touch)
│   ... zet-generated files ...
└── vue/                         ← YOU create this — all your work lives here
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── .gitignore
    └── src/
        ├── main.js
        ├── App.vue
        ├── store/store.js
        └── javascript/Util.js
```

---

## Step 1 — Run `zet init` (developer runs this — not Claude)

> ⚠️ Always run `zet init` first. Never create the scaffold manually.
> Claude must wait for confirmation that `zet init` has been run before creating any files.

```bash
# Navigate to examples folder
cd "C:\Users\Pranesh\Downloads\Cowork space\sp-system\projects\a2z-zoho-crm-widget-docs\examples"

# Scaffold the project — snake_case name only, no hyphens
zet init --zoho-service CRM --project-name lead_creation_widget

cd lead_creation_widget

# Only manual step after zet init
mkdir vue
```

> ⚠️ Do NOT run `npm install` in the project root. Root `package.json` belongs to Zet.

---

## Step 2 — Create `vue/package.json`

```json
{
    "name": "lead_creation_widget",
    "version": "1.0.0",
    "private": true,
    "scripts": {
        "dev": "vite",
        "build": "vite build --base=./ --outDir=../app --emptyOutDir",
        "preview": "vite preview"
    },
    "dependencies": {
        "vue": "^3.4.0",
        "vuex": "^4.1.0"
    },
    "devDependencies": {
        "@vitejs/plugin-vue": "^5.0.0",
        "vite": "^5.0.0"
    }
}
```

- `--base=./` — asset paths relative → ZIP works after upload
- `--outDir=../app` — Vite writes into the `app/` folder Zet serves
- `--emptyOutDir` — clears stale files before each build

Then: `cd vue && npm install`

---

## Step 3 — Create `vue/vite.config.js`

```javascript
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
    plugins: [vue()],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        }
    }
})
```

> ⚠️ Do NOT set `outDir` here — already set in the build script. Both places conflict.

---

## Step 4 — Create `vue/index.html`

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Lead Creation Widget</title>
    <script
      type="text/javascript"
      src="https://live.zwidgets.com/js-sdk/1.2/ZohoEmbededAppSDK.min.js"
    ></script>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

> ⚠️ ZOHO SDK script goes here — NOT in `app/widget.html`. Vite builds this file into `app/index.html`, replacing `widget.html`. SDK in `widget.html` gets wiped on first build.

---

## Step 5 — Create `vue/.gitignore`

```
node_modules/
app/assets/
.env
.env.*
.DS_Store
*.log
```

---

## Step 6 — Create `vue/src/main.js`

```javascript
import { createApp } from 'vue'
import App from './App.vue'
import { store } from './store/store.js'

// Register ALL listeners BEFORE init()
// init() triggers PageLoad — if called first you miss the event
ZOHO.embeddedApp.on("PageLoad", function(data) {
    // Entity = module name | EntityId = record ID | ButtonPosition = view type
    store.commit('set_module', data.Entity)
    store.commit('set_record_id', data.EntityId)
    store.commit('set_button_position', data.ButtonPosition)
})

ZOHO.embeddedApp.init()

createApp(App).use(store).mount('#app')
```

---

## Step 7 — Create `vue/src/javascript/Util.js`

```javascript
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
    if (!cleaned || cleaned.length === 0) {
        return { is_valid: false, error: `${field_name} is required.` }
    }
    return { is_valid: true, error: '' }
}

export function validate_email(email) {
    const cleaned = sanitize_input(email)
    if (!cleaned) return { is_valid: false, error: 'Email is required.' }
    if (!EMAIL_PATTERN.test(cleaned)) return { is_valid: false, error: 'Enter a valid email address.' }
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
```

---

## Step 8 — Create `vue/src/store/store.js`

```javascript
import { createStore } from 'vuex'
import { sanitize_input } from '@/javascript/Util.js'

export const store = createStore({
    state: {
        module: null,
        record_id: null,
        button_position: null,
        loading: false,
        form: { name: '', email: '' },
        submission_success: false,
        api_error: null,
        validation_errors: {}
    },
    getters: {
        module:                state => state.module,
        record_id:             state => state.record_id,
        button_position:       state => state.button_position,
        loading:               state => state.loading,
        form:                  state => state.form,
        submission_success:    state => state.submission_success,
        api_error:             state => state.api_error,
        validation_errors:     state => state.validation_errors,
        has_api_error:         state => !!state.api_error,
        has_validation_errors: state => Object.keys(state.validation_errors).length > 0
    },
    mutations: {
        set_module(state, v)          { state.module = v },
        set_record_id(state, v)       { state.record_id = v },
        set_button_position(state, v) { state.button_position = v },
        set_loading(state, v)         { state.loading = v },
        set_form_field(state, { field, value }) { state.form[field] = value },
        set_submission_success(state, v) { state.submission_success = v },
        set_api_error(state, msg)     { state.api_error = msg },
        clear_api_error(state)        { state.api_error = null },
        set_validation_error(state, { field, message }) {
            state.validation_errors = { ...state.validation_errors, [field]: message }
        },
        clear_validation_error(state, field) {
            const e = { ...state.validation_errors }
            delete e[field]
            state.validation_errors = e
        },
        clear_all_validation_errors(state) { state.validation_errors = {} }
    },
    actions: {
        set_error({ commit }, msg)   { commit('set_api_error', msg) },
        clear_error({ commit })      { commit('clear_api_error') },
        set_field_error({ commit }, { field, message }) {
            commit('set_validation_error', { field, message })
        },
        clear_field_error({ commit }, field) { commit('clear_validation_error', field) },
        clear_all_errors({ commit }) {
            commit('clear_api_error')
            commit('clear_all_validation_errors')
        },
        async close_widget() {
            // Always use ZOHO.CRM.UI.Popup.close() — never window.close()
            try { await ZOHO.CRM.UI.Popup.close() }
            catch (e) { console.error('close_widget failed:', e) }
        },
        async create_crm_record({ commit, state }) {
            commit('set_loading', true)
            commit('clear_api_error')

            // Sanitize inside the action — never trust component data directly
            // Name maps to Last_Name (mandatory in Zoho Leads)
            const record_data = {
                Last_Name: sanitize_input(state.form.name),
                Email:     sanitize_input(state.form.email)
            }

            try {
                const response = await ZOHO.CRM.API.insertRecord({
                    Entity: 'Leads',
                    APIData: record_data
                })
                // Zoho SDK response shape: { data: [{ code, details, message, status }] }
                const result = response?.data?.[0]
                if (result?.code === 'SUCCESS') {
                    commit('set_submission_success', true)
                } else {
                    commit('set_api_error', result?.message ?? 'Failed to create lead. Please try again.')
                }
            } catch (error) {
                commit('set_api_error', 'Unable to create lead. Please check your connection and try again.')
            } finally {
                commit('set_loading', false)
            }
        }
    }
})
```

**CRM field mapping (Zoho Leads — case-sensitive):**

| Form field | CRM API name | Mandatory in CRM? |
|---|---|---|
| Name | `Last_Name` | Yes — CRM rejects without it |
| Email | `Email` | No |

> To find any field's API name: CRM → Setup → Modules → Leads → Fields → hover the field.

---

## Step 9 — Create `vue/src/App.vue`

```vue
<template>
  <main role="main" aria-label="Create New Lead">

    <!-- Loading overlay — shown while API call is in flight -->
    <div v-if="loading" class="loading-overlay" aria-live="polite" aria-busy="true">
      <div class="spinner" aria-hidden="true"></div>
      <p class="loading-text">Creating lead…</p>
    </div>

    <!-- Success screen — shown after successful create -->
    <div v-else-if="submission_success" class="success-panel" role="alert" aria-live="assertive">
      <div class="success-icon" aria-hidden="true">&#10003;</div>
      <h2 class="success-title">Lead Created</h2>
      <p class="success-msg">Successfully added to Zoho CRM.</p>
      <p class="success-hint">Closing in 2 seconds…</p>
    </div>

    <!-- Form — default state -->
    <form v-else class="lead-form" @submit.prevent="handle_submit" novalidate>

      <h1 class="form-title">New Lead</h1>

      <!-- API error banner -->
      <div v-if="has_api_error" class="error-banner" role="alert" aria-live="assertive">
        {{ api_error }}
      </div>

      <!-- Name field -->
      <div class="field-group">
        <label for="name" class="field-label">
          Name <span class="required" aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          v-model="form_data.name"
          type="text"
          class="field-input"
          :class="{ 'field-input--error': validation_errors.name }"
          autocomplete="name"
          aria-required="true"
          :aria-invalid="!!validation_errors.name"
          aria-describedby="name-error"
          @blur="on_blur('name')"
        />
        <span
          v-if="validation_errors.name"
          id="name-error"
          class="field-error"
          role="alert"
        >{{ validation_errors.name }}</span>
      </div>

      <!-- Email field -->
      <div class="field-group">
        <label for="email" class="field-label">
          Email <span class="required" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          v-model="form_data.email"
          type="email"
          class="field-input"
          :class="{ 'field-input--error': validation_errors.email }"
          autocomplete="email"
          aria-required="true"
          :aria-invalid="!!validation_errors.email"
          aria-describedby="email-error"
          @blur="on_blur('email')"
        />
        <span
          v-if="validation_errors.email"
          id="email-error"
          class="field-error"
          role="alert"
        >{{ validation_errors.email }}</span>
      </div>

      <!-- Actions -->
      <div class="form-actions">
        <button
          type="button"
          class="btn btn-secondary"
          @click="handle_cancel"
        >Cancel</button>
        <button
          type="submit"
          class="btn btn-primary"
          :disabled="loading"
        >Create Lead</button>
      </div>

    </form>

  </main>
</template>

<script setup>
import { reactive, computed } from 'vue'
import { useStore } from 'vuex'
import { validate_lead_form } from '@/javascript/Util.js'

const store = useStore()

// Local reactive — v-model binds here, NOT directly to store
// Synced to store on submit only (avoids mutation on every keystroke)
const form_data = reactive({ name: '', email: '' })

const loading            = computed(() => store.getters.loading)
const submission_success = computed(() => store.getters.submission_success)
const api_error          = computed(() => store.getters.api_error)
const has_api_error      = computed(() => store.getters.has_api_error)
const validation_errors  = computed(() => store.getters.validation_errors)

// Clear individual field error on blur so user gets live feedback
function on_blur(field) {
    store.dispatch('clear_field_error', field)
}

async function handle_submit() {
    // 1. Clear all previous errors
    store.dispatch('clear_all_errors')

    // 2. Validate in component with Util.js before dispatching
    const { is_valid, errors } = validate_lead_form(form_data)
    if (!is_valid) {
        Object.entries(errors).forEach(([field, message]) => {
            store.dispatch('set_field_error', { field, message })
        })
        return
    }

    // 3. Sync local form_data to store
    Object.keys(form_data).forEach(field => {
        store.commit('set_form_field', { field, value: form_data[field] })
    })

    // 4. Dispatch API action — store handles loading, sanitize, API call, error
    await store.dispatch('create_crm_record')

    // 5. Auto-close 2s after success
    if (store.getters.submission_success) {
        setTimeout(() => store.dispatch('close_widget'), 2000)
    }
}

function handle_cancel() {
    store.dispatch('close_widget')
}
</script>

<style scoped>
* { box-sizing: border-box; margin: 0; padding: 0; }

/* Fill the CRM iframe exactly — no scrollbar */
:global(html), :global(body), :global(#app) {
    height: 100%;
    overflow: hidden;
}

main {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 14px;
    color: #1a1a1a;
    background: #fff;
    height: 100%;
    display: flex;
    flex-direction: column;
}

/* ── Loading overlay ─────────────────────────────── */
.loading-overlay {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    background: #fff;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

.spinner {
    width: 40px;
    height: 40px;
    border: 3px solid #e2e8f0;
    border-top-color: #1a73e8;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
}

.loading-text {
    font-size: 14px;
    color: #64748b;
    font-weight: 500;
}

/* ── Success panel ───────────────────────────────── */
.success-panel {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 40px 24px;
    text-align: center;
}

.success-icon {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: #e6f4ea;
    color: #2e7d32;
    font-size: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.success-title { font-size: 20px; font-weight: 700; margin-top: 4px; }
.success-msg   { font-size: 14px; color: #555; }
.success-hint  { font-size: 12px; color: #94a3b8; }

/* ── Form ────────────────────────────────────────── */
.lead-form {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 24px;
    overflow-y: auto;
}

.form-title { font-size: 18px; font-weight: 700; color: #0f172a; margin-bottom: 4px; }

.error-banner {
    padding: 10px 14px;
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 6px;
    color: #dc2626;
    font-size: 13px;
}

.field-group {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.field-label { font-size: 13px; font-weight: 600; color: #374151; }
.required    { color: #dc2626; margin-left: 2px; }

.field-input {
    padding: 9px 12px;
    border: 1.5px solid #d1d5db;
    border-radius: 6px;
    font-size: 14px;
    font-family: inherit;
    outline: none;
    transition: border-color 0.15s, box-shadow 0.15s;
    color: #0f172a;
}
.field-input:focus {
    border-color: #1a73e8;
    box-shadow: 0 0 0 3px rgba(26, 115, 232, 0.15);
}
.field-input--error {
    border-color: #dc2626;
}
.field-input--error:focus {
    box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15);
}

.field-error { font-size: 12px; color: #dc2626; font-weight: 500; }

.form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: auto;
    padding-top: 8px;
}

.btn {
    padding: 9px 22px;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    font-family: inherit;
    transition: background 0.15s;
}
.btn:disabled { opacity: 0.55; cursor: not-allowed; }

.btn-primary { background: #1a73e8; color: #fff; }
.btn-primary:hover:not(:disabled) { background: #1558b0; }

.btn-secondary { background: #f1f5f9; color: #374151; }
.btn-secondary:hover { background: #e2e8f0; }
</style>
```

---

## Step 10 — Full Build Pipeline

Run in this exact order after creating all files:

```bash
# ── 1. Install Vue deps (from vue/ folder) ───────────────────────────────────
cd vue
npm install                    # safe to re-run even if node_modules already exists

# ── 2. Build (from vue/ folder) ──────────────────────────────────────────────
npm run build
# Expected output:
#   app/index.html             ← replaces zet's widget.html (this is expected)
#   app/assets/index-*.js
#   app/assets/index-*.css

# ── 3. Pack ZIP (from project root) ──────────────────────────────────────────
cd ..
zet validate                   # fix any violations before packing
zet pack                       # → dist/lead_creation_widget.zip ✓
```

**Option A — Dev Mode (fastest iteration, Vite HMR):**

Skip `zet pack` and `zet run` entirely during development. Vite's dev server has instant hot-reload.

```bash
# From vue/ folder
npm run dev    # starts http://localhost:5173
```

In CRM:
```
Setup → Developer Hub → Widgets → Create Widget (or edit existing)
  Hosting Type : External
  Base URL     : http://localhost:5173
```

> Why this is faster: every time you save a `.vue` file, the widget updates **instantly** in CRM — no rebuild, no re-pack, no re-upload. Just save and refresh the CRM tab.
>
> ⚠️ Dev mode only — never use `http://localhost:5173` in production. Switch to Internal Hosting + ZIP for production.

**Option B — Test with `zet run` (External Hosting + SSL):**
```bash
# ── 1. Build first (from vue/ folder) ────────────────────────────────────────
npm run build

# ── 2. Start zet server (from project root) ───────────────────────────────────
cd ..
zet run    # starts https://localhost:5000

# IMPORTANT — first time on this machine:
# Open https://localhost:5000 in a new tab → Advanced → Proceed to localhost (unsafe)
# Without this the widget silently fails to load inside CRM

# In CRM: Setup → Developer Hub → Widgets → Create Widget
#   Hosting Type : External Hosting
#   Base URL     : https://localhost:5000
#   Widget Type  : Button
#   Module       : Leads (or any module)
```

**Option C — Upload to production (Internal Hosting):**
```
Setup → Developer Hub → Widgets → Create Widget
→ Internal Hosting → Upload dist/lead_creation_widget.zip
```

---

## Common Errors

| Error | Cause | Fix |
|---|---|---|
| `ZOHO is not defined` | SDK not loaded | SDK script must be in `vue/index.html` not `app/widget.html` |
| `PageLoad never fires` | `init()` before `on()` | Register listeners BEFORE `ZOHO.embeddedApp.init()` |
| Assets 404 after upload | Missing `--base=./` | Rebuild — build script must have `--base=./` |
| Widget won't close | Wrong close API | Use `ZOHO.CRM.UI.Popup.close()` not `window.close()` |
| `zet run` — widget blank in CRM | SSL cert not accepted | Open `https://localhost:5000` in new tab and click Proceed first |
| Scrollbar appears inside widget popup | `min-height: 100vh` overflows iframe | Use `height: 100%` on `main` + `:global(html), :global(body), :global(#app) { height: 100%; overflow: hidden; }` |
| Lead not created — no error shown | CRM rejected the record | Check browser console; `Last_Name` is mandatory in Zoho Leads |
