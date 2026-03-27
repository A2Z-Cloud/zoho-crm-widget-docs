# Article 07: Zoho Widget Mock Layer & Capture Mode
> **Source:** Pulse Verification Check Widget — `vue/documentation/zoho_mock_layer_plan.yaml`
> **Role in pipeline:** DEV WORKFLOW — offline development system for Zoho CRM widgets

## The Problem
Traditional Zoho widget dev cycle: Build → Upload → Navigate → Test → Debug = **2-5 min per iteration**
- No offline development possible
- Requires active Zoho CRM instance + credentials + internet
- Inconsistent test data, hard to reproduce edge cases
- Risky for new developers (can affect production data)

## The Solution: Dual-Purpose Mock System

### 3 Operating Modes

| Mode | Environment | Behavior | When to Use |
|------|------------|----------|-------------|
| **Production** | Zoho CRM (deployed) | Real ZOHO SDK calls | End users |
| **Testing (Mock)** | Local (`npm run dev`) | Replays captured data | Daily development |
| **Capture** | Zoho CRM (with flag) | Real calls + logs responses | Initial setup / API changes |

### Key Benefits
- **10x faster** development iteration
- Full **offline development** (no Zoho connection needed)
- **Consistent test data** every time
- **Zero risk** to production data
- New developers can start immediately

## Files to Create

### 1. `src/mock/mock_data.js` — DATA ONLY
Stores captured API responses. Populated via capture mode.
```javascript
export const mock_data = {
    "PageLoad": { "Entity": "Companies", "EntityId": "796633...", "ButtonPosition": "EditView" },
    "ZOHO.CRM.CONFIG.getUserPreference": { "mode": "day" },
    "ZOHO.CRM.API.getOrgVariable:System_State": { "Success": { "Content": "Testing" } },
    "ZOHO.CRM.API.searchRecord:Addresses": { "data": [...] },
    "fetch:postcodes": { "result": [...] }
}
```

### 2. `src/mock/mock_responses.js` — LOGIC ONLY
Creates mock `window.ZOHO` SDK + intercepts `fetch()` for external APIs.
- `setup_mock_environment()` — main function
- Creates full mock ZOHO object: `embeddedApp.on()`, `embeddedApp.init()`, `CRM.CONFIG.*`, `CRM.API.*`, `CRM.META.*`, `CRM.UI.*`
- Intercepts `window.fetch` for external API URLs
- All mock methods log with `[MOCK]` prefix for debugging

## Files to Modify

### 1. `src/store/store.js` — Add Capture Mode
```javascript
// State additions:
is_capture_mode: false,  // Toggle for capture
is_development_mode: import.meta.env.MODE === 'development'

// Module-level capture accumulator (OUTSIDE createStore):
const mock_responses = {}
export function save_to_mock_responses(state, key, data) {
    if (!state.is_capture_mode) return
    mock_responses[key] = data
    console.log("[CAPTURE] Saved:", key, "(" + Object.keys(mock_responses).length + " total)")
    console.log("[CAPTURE] mock_responses:", JSON.parse(JSON.stringify(mock_responses)))
}
```

**CRITICAL RULE:** Every action using `save_to_mock_responses()` MUST destructure `state`:
```javascript
// ✅ CORRECT
async fetch_org_settings({ commit, state }) { ... save_to_mock_responses(state, key, data) }
// ❌ WRONG — state undefined
async fetch_org_settings({ commit }) { ... save_to_mock_responses(state, key, data) }
```

### 2. `src/main.js` — Unified Code Path
```javascript
import { save_to_mock_responses } from './store/store'

// Load mock in dev mode
if (import.meta.env.MODE === 'development') {
    const { setup_mock_environment } = await import('./mock/mock_responses.js')
    setup_mock_environment()
}

// SAME code for both dev and prod
ZOHO.embeddedApp.on("PageLoad", async function(data) {
    save_to_mock_responses(store.state, "PageLoad", data)
    // ... rest of PageLoad logic
})
ZOHO.embeddedApp.init()
app.mount('#app')
```

## Developer Workflows

### Workflow 1: Initial Setup (First Time)
1. Create `src/mock/` directory with `mock_data.js` + `mock_responses.js`
2. Add capture state/function to `store.js`
3. Update `main.js` for unified code path
4. Set `is_capture_mode: true` → build → deploy → use widget → copy `[CAPTURE]` JSON from console
5. Paste into `mock_data.js` → set `is_capture_mode: false`
6. Run `npm run dev` — fully offline development

### Workflow 2: Daily Development
1. Ensure `mock_data.js` has data, `is_capture_mode: false`
2. `npm run dev` → develop with hot reload → no build cycle needed

### Workflow 3: Update Mock Data (API Changes)
1. Set `is_capture_mode: true` → build → deploy → trigger new API calls
2. Copy updated `[CAPTURE]` JSON → merge into `mock_data.js`
3. Set `is_capture_mode: false` → verify with `npm run dev`

## Common Issues & Fixes
| Problem | Cause | Fix |
|---------|-------|-----|
| `state is undefined` | Action missing `state` in params | Add `state` to destructure: `{ commit, state }` |
| No mock data loaded | Empty `mock_data.js` | Run capture workflow first |
| No `[CAPTURE]` logs | `is_capture_mode: false` | Set to `true`, rebuild |
| Data in wrong file | Pasted into `mock_responses.js` | `mock_data.js` = DATA, `mock_responses.js` = LOGIC |

## Key Rules for New Widgets
1. **Always implement mock layer** — it's a 10x productivity multiplier
2. `mock_data.js` = DATA ONLY, `mock_responses.js` = LOGIC ONLY
3. Add `save_to_mock_responses()` after EVERY API call in store actions
4. ALWAYS destructure `state` in actions that capture
5. ALWAYS disable `is_capture_mode` before production deployment
6. `.gitignore` mock_data.js if it contains sensitive data
7. Production build automatically excludes mock files

## Dependencies
- **Depends on:** Article 06 (Playbook — Vuex store structure), Article 05 (store template)
- **Required by:** Daily development workflow for any future widget
