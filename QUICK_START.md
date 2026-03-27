---
purpose: "80% of widget knowledge in 800 tokens"
token_estimate: 800
read_time: "5 min"
when_to_read: "ALWAYS — load this alongside CONTEXT.md before building any widget"
---

# Quick Start: Build a Zoho CRM Widget

## 5 Non-Negotiables
1. ALWAYS call `ZOHO.embeddedApp.init()` — no exceptions
2. ALL API calls in Vuex store actions — never in components
3. ALWAYS validate + sanitize inputs before API submission
4. Every async call MUST have try/catch error handling
5. Use meaningful `:key` attributes — never undefined index

## Where to Create Widget Projects

**Test/example widgets** → create inside `examples/` folder of this docs project:
```
a2z-zoho-crm-widget-docs/examples/hello_world_fade_in/   ← test widgets go here
a2z-zoho-crm-widget-docs/examples/lead_creation_form/    ← test widgets go here
```

**Client/production widgets** → create in `sp-system/projects/` as a separate project.

---

## 3-Step Process

### Step 1: Scaffold (15 min)

> ⚠️ **ALWAYS run `zet init` first. Never create the scaffold manually.**
> `zet init` auto-generates `server/`, `app/`, `cert.pem`, `key.pem`, `package.json`, `plugin-manifest.json`.
> These files vary between Zet SDK versions — let Zet own them.
> Only create the `vue/` folder yourself, after `zet init` completes.

```bash
# 1. Install CLI (once)
npm install -g zoho-extension-toolkit

# 2. Navigate to the correct location FIRST
#    For test widgets:
cd "path/to/a2z-zoho-crm-widget-docs/examples"
#    For production widgets:
cd "path/to/sp-system/projects"

# 3. Run zet init — it auto-creates the full scaffold
zet init --zoho-service CRM --project-name my_widget_name
cd my_widget_name

# 4. ONLY after zet init completes — create the Vue subfolder
mkdir vue && cd vue
# Now create: package.json, vite.config.js, index.html, src/
npm install
```

**After `zet init` completes, you only create the `vue/` folder:**
```
my_widget_name/              ← zet init auto-generates everything here (don't touch)
└── vue/                     ← YOU create this — all your work lives here
    ├── index.html           ← ZOHO SDK script tag lives here
    ├── package.json         ← Vue 3.4, Vuex 4.1, Vite 5 + build scripts
    ├── vite.config.js       ← @ alias only (outDir is in npm script)
    ├── .gitignore
    └── src/
        ├── main.js          ← SDK init + PageLoad listener + Vue mount
        ├── App.vue          ← UI
        ├── store/store.js   ← ALL Zoho API calls here
        └── javascript/Util.js ← validation + sanitization helpers
```
> ⚠️ Zet's generated files (server, app, certs, manifest, package.json) vary by SDK version. Never manually create or copy them — `zet init` owns them.

**`vue/package.json` (full file — use exact versions):**
```json
{
    "name": "your_widget_name",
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
> ⚠️ Do NOT add these deps to the root `package.json` — that belongs to Zet.

**`vue/vite.config.js` (minimal correct config):**
```javascript
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
    plugins: [vue()],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } }
})
```

**`vue/index.html` (ZOHO SDK goes here — not in a separate widget.html):**
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Widget</title>
    <script type="text/javascript" src="https://live.zwidgets.com/js-sdk/1.2/ZohoEmbededAppSDK.min.js"></script>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

### Step 2: Build (90 min)

#### 2a. Create `vue/src/javascript/Util.js` (security helpers)
Every widget needs these two functions minimum — add more validators per your fields:
```javascript
export function sanitize_input(input) {
    if (input === null || input === undefined) return ''
    return String(input)
        .replace(/[<>]/g, '').replace(/["'`]/g, '')
        .replace(/javascript:/gi, '').replace(/on\w+\s*=/gi, '')
        .trim().slice(0, 200)
}
export function validate_required(value, field_name) {
    const cleaned = sanitize_input(value)
    if (!cleaned) return { is_valid: false, error: `${field_name} is required.` }
    return { is_valid: true, error: '' }
}
```

#### 2b. Create `vue/src/store/store.js` (all API calls go here)
```javascript
import { createStore } from 'vuex'
import { sanitize_input } from '@/javascript/Util.js'

export const store = createStore({
    state: {
        module: null, record_id: null, button_position: null,
        loading: false,
        api_error: null, validation_errors: {}
        // add your widget-specific state here
    },
    getters: {
        loading:           state => state.loading,
        api_error:         state => state.api_error,
        validation_errors: state => state.validation_errors,
        has_api_error:     state => !!state.api_error
    },
    mutations: {
        set_module(state, v)          { state.module = v },
        set_record_id(state, v)       { state.record_id = v },
        set_button_position(state, v) { state.button_position = v },
        set_loading(state, v)         { state.loading = v },
        set_api_error(state, msg)     { state.api_error = msg },
        clear_api_error(state)        { state.api_error = null },
        set_validation_error(state, { field, message }) {
            state.validation_errors = { ...state.validation_errors, [field]: message }
        },
        clear_all_validation_errors(state) { state.validation_errors = {} }
    },
    actions: {
        set_error({ commit }, msg)   { commit('set_api_error', msg) },
        clear_error({ commit })      { commit('clear_api_error') },
        set_field_error({ commit }, { field, message }) {
            commit('set_validation_error', { field, message })
        },
        clear_all_errors({ commit }) {
            commit('clear_api_error'); commit('clear_all_validation_errors')
        },
        async close_widget() {
            try { await ZOHO.CRM.UI.Popup.close() }
            catch (e) { console.error('close_widget failed:', e) }
        }
        // add your widget-specific actions here (create_crm_record, fetch_data, etc.)
    }
})
```

#### 2c. Create `vue/src/App.vue`
```vue
<template>
  <main>
    <!-- your UI here -->
    <!-- NEVER use innerHTML — use Vue template bindings only -->
    <!-- All API calls: store.dispatch('action_name', payload) -->
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const loading   = computed(() => store.getters.loading)
const api_error = computed(() => store.getters.api_error)
</script>
```

**Rules:**
- ALL API calls go through `store.dispatch()` — never call `ZOHO.CRM.*` in a component
- Validate fields with Util.js BEFORE dispatching any action
- Sanitize ALL fields inside the store action BEFORE calling the Zoho API
- NEVER use `min-height: 100vh` — use `height: 100%` on `main` + add `:global(html), :global(body), :global(#app) { height: 100%; overflow: hidden; }` to prevent scrollbar inside the CRM iframe

### Step 3: Build → Pack → Deploy

Run the full pipeline in this exact order every time:

```bash
# ── 1. Install Vue deps (from vue/ folder) ──────────────────────────────────
cd vue
# Check if node_modules exists — if not, install first
npm install                     # safe to re-run even if already installed

# ── 2. Build (from vue/ folder) ─────────────────────────────────────────────
npm run build
# Output: app/index.html + app/assets/*.js + app/assets/*.css
# This replaces app/widget.html that zet created — that is expected

# ── 3. Pack ZIP (from project root) ─────────────────────────────────────────
cd ..
zet validate                    # fix any violations first
zet pack                        # creates dist/{name}.zip — ready to upload
```

**Verify build output before packing:**
- `app/index.html` exists ✓
- `app/assets/` folder with `.js` and `.css` files ✓
- `dist/{name}.zip` created after `zet pack` ✓

**Option A — Dev Mode (fastest — use this during development):**
```bash
# From vue/ folder
npm run dev    # starts http://localhost:5173
```
In CRM: Setup → Developer Hub → Widgets → Create/Edit Widget → **External Hosting** → Base URL: `http://localhost:5173`

> Every `.vue` file save → widget updates instantly in CRM. No rebuild, no re-pack, no re-upload.
> ⚠️ Dev mode only — never use `http://localhost:5173` in production.

**Option B — Test with zet run (External Hosting + SSL):**
```bash
# From vue/ folder — build first
npm run build

# From project root
zet run                         # Starts HTTPS server at https://localhost:5000
```
> ⚠️ **SSL step (once per machine):** Open `https://localhost:5000` in a new browser tab.
> Click **Advanced → Proceed to localhost (unsafe)** to accept the self-signed cert.
> If skipped, the widget silently fails to load in CRM.

In CRM: Setup → Developer Hub → Widgets → Create Widget → **External Hosting** → Base URL: `https://localhost:5000`

**Option C — Upload to production:**
Setup → Developer Hub → Widgets → Create Widget → **Internal Hosting** → Upload `dist/{name}.zip`

## Essential JS Pattern
```javascript
ZOHO.embeddedApp.on("PageLoad", function(data) {
    // data = { Entity, EntityId, ButtonPosition }
    store.commit('set_module', data.Entity)
    store.commit('set_record_id', data.EntityId)
});
ZOHO.embeddedApp.init();
```

## When Stuck — What to Read

**Building a Create-record form widget (complete example):**
Read `examples/10-lead-creation-form-widget.md` — every file complete, step-by-step, no cross-references.

**Other problems:**
| Problem | Read |
|---------|------|
| CLI install / zet commands | `fundamentals/01-install-cli.md` |
| Widget events / PageLoad / init() | `fundamentals/02-create-widget.md` |
| Widget types (Button vs Popup etc.) | `fundamentals/03-work-with-widgets.md` |
| Security, error handling, naming rules | `standards/06-vue-widget-playbook-part1.md` |
| Starter code templates | `standards/05-code-templates.md` |
| Production quality issues | `production/04-code-quality-fixes.md` |
| Offline dev / mock layer | `standards/07-zoho-mock-layer-plan.md` |

## 9 Standard Vuex Actions (implement all)
`fetch_org_settings` · `fetch_module_info` · `search_crm_records` · `fetch_external_data` · `populate_lookup_field` · `update_lookup_field` · `create_crm_record` · `resize_widget` · `close_widget`

## A2Z Naming: snake_case everything (except JS built-ins, Vue lifecycle, ZOHO SDK)

---

## AI / Claude Workflow Rules (for Claude building widgets)

These rules were learned while building widgets in this project. Claude must follow all of them.

### Before creating any file
1. **Ask the developer to run `zet init` first** — wait for confirmation before creating anything
2. **Confirm the correct location** — test widgets go in `examples/`, production in `sp-system/projects/`
3. **Never recreate zet's scaffold files** — `server/`, `app/`, `cert.pem`, `key.pem`, `package.json`, `plugin-manifest.json` are auto-generated by zet. Their structure varies by SDK version. Never manually create, copy, or document their internals.

### After creating all vue/ files
4. **Always run the full build pipeline automatically** — do not stop after writing files:
   ```bash
   # From vue/ folder
   npm install       # check node_modules first — skip if already exists
   npm run build     # builds into ../app/

   # From project root
   zet pack          # creates dist/{name}.zip
   ```
5. **Verify build output** — confirm `app/index.html`, `app/assets/`, and `dist/{name}.zip` all exist before telling the developer the widget is ready

### During the session
6. **Read docs first, never guess** — always read QUICK_START.md + CONTEXT.md before building. Never invent Zoho API methods or file structures.
7. **Each example doc must be self-contained** — no "see article X" or "summary here". Every file must be complete copy-paste code.
8. **Document every new gap found** — if something was missing from the docs while building, update the relevant doc before ending the session.
