---
article_id: 02
category: fundamentals
title: "Creating Your First Widget"
role: CORE
dependencies: [01]
dependents: [03, 05]
token_estimate: 800
read_time: "10 min"
prerequisite_knowledge: "Zet CLI installed (Article 01), basic HTML/JS"
key_outputs: "Widget creation workflow, event listener pattern, ZOHO.embeddedApp.init() requirement"
when_to_read: "Building your first Zoho CRM widget"
when_to_skip: "Already know widget.html structure, PageLoad events, and init() pattern"
source: "https://www.zoho.com/crm/developer/docs/widgets/create-widget.html"
---

# Article 02: Creating Your First Widget

## Widget Creation Steps (A2Z Vue/Vite Pattern)

### Step 1: Initialize Zet Scaffold
```bash
# Non-interactive — snake_case name only (no hyphens)
zet init --zoho-service CRM --project-name my_widget_name
cd my_widget_name
```
This creates: `app/widget.html`, `server/`, `cert.pem`, `key.pem`, `plugin-manifest.json`, `package.json`

> ⚠️ **IMPORTANT:** `plugin-manifest.json` contains only `{ "service": "CRM" }` — widget type is configured in the Zoho CRM UI, not here.

### Step 2: Create Vue Project in `vue/` Subfolder
The Vue project lives in a **separate `vue/` subfolder** inside the zet root. This keeps the Zoho scaffold clean.

```bash
mkdir vue && cd vue
# Create: package.json, vite.config.js, index.html, src/
npm install
```

> ⚠️ **NEVER** run `npm install vue` in the zet root — that `package.json` is for the Zet server only.

### Step 3: Design the Widget
- All Vue source code lives in `vue/src/`
- `vue/index.html` is the entry for both dev AND production (ZOHO SDK loads here)
- `app/` folder receives build output from `npm run build`

### Step 4: Test Locally
```bash
# From project root:
zet run           # Starts Zet local server (serves app/)

# From vue/ folder:
npm run dev       # Vite dev server (without CRM context)
```
**Testing in CRM context:**
- Create a widget with **External Hosting** in Zoho CRM
- Use the `zet run` URL as the Base URL
- Refresh CRM page to see latest changes

### Step 5: Build
```bash
# From vue/ folder:
npm run build     # vite build --base=./ --outDir=../app --emptyOutDir
                  # → builds index.html + assets/ into ../app/
                  # → replaces zet's default widget.html
```

### Step 6: Package
```bash
# From project root:
zet validate
zet pack          # Creates dist/{name}.zip
```

## A2Z Project Structure
```
my_widget_name/
├── app/                     ← zet serves this (build output lands here)
│   └── widget.html          ← zet default; replaced after first build
├── server/                  ← zet run express server
├── vue/                     ← YOUR Vue/Vite project
│   ├── index.html           ← ZOHO SDK script + <div id="app"> + main.js
│   ├── package.json         ← Vue 3, Vuex 4, Vite 5 + build scripts
│   ├── vite.config.js       ← @ alias only (outDir is in npm script)
│   └── src/
│       ├── main.js
│       ├── App.vue
│       ├── store/store.js
│       └── javascript/Util.js
├── plugin-manifest.json     ← { "service": "CRM" } only
├── package.json             ← Zet's server (DO NOT modify)
├── cert.pem / key.pem       ← SSL for zet run (do not commit)
└── package-lock.json
```

## Register Event Listeners

### PageLoad Event
Triggered when the widget loads inside a CRM page:
```javascript
ZOHO.embeddedApp.on("PageLoad", function(data) {
    // data = { Entity, EntityId, ButtonPosition }
});
```

### Initialize Widget
**CRITICAL** — Must call this after registering all listeners:
```javascript
ZOHO.embeddedApp.init();
```

### Get Current User Info
```javascript
ZOHO.CRM.CONFIG.getCurrentUser().then(function(data) {
    console.log(data);
});
```

## Key Patterns for AI Widget Creation
1. Always call `ZOHO.embeddedApp.init()` — non-negotiable
2. Register ALL event listeners BEFORE calling `init()`
3. Use JS SDK API helpers (not raw REST calls) inside widgets
4. `vue/index.html` is the true entry point — it builds to `app/`
5. The ZOHO SDK `<script>` tag goes in `vue/index.html`, NOT a separate widget.html
6. Test with External Hosting + `zet run` URL for CRM context testing
