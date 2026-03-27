---
article_id: 07
category: standards
title: "Zoho Widget Mock Layer & Capture Mode"
role: DEV_WORKFLOW
dependencies: [05, 06]
dependents: []
token_estimate: 1400
read_time: "18 min"
prerequisite_knowledge: "Vuex store (Article 06 Phase 3), Vite dev server, browser console"
key_outputs: "Mock layer setup, capture mode, 3 operating modes, offline development capability"
when_to_read: "After scaffolding a new widget — set up mock layer for 10x faster dev"
when_to_skip: "Simple one-off widget that doesn't need iterative development"
source: "zoho_mock_layer_plan.yaml"
---

# Article 07: Zoho Widget Mock Layer & Capture Mode

## The Problem
Traditional dev cycle: Build → Upload → Navigate → Test → Debug = **2-5 min per iteration**

## The Solution: 3 Operating Modes

| Mode | Environment | Behavior | When to Use |
|------|------------|----------|-------------|
| **Production** | Zoho CRM (deployed) | Real ZOHO SDK calls | End users |
| **Testing (Mock)** | Local (`npm run dev`) | Replays captured data | Daily development |
| **Capture** | Zoho CRM (with flag) | Real calls + logs responses | Initial setup / API changes |

## Files to Create

### 1. `src/mock/mock_data.js` — DATA ONLY
```javascript
export const mock_data = {
    "PageLoad": { "Entity": "Companies", "EntityId": "796633...", "ButtonPosition": "EditView" },
    "ZOHO.CRM.API.getOrgVariable:System_State": { "Success": { "Content": "Testing" } },
    "ZOHO.CRM.API.searchRecord:Addresses": { "data": [...] },
}
```

### 2. `src/mock/mock_responses.js` — LOGIC ONLY
Creates mock `window.ZOHO` SDK + intercepts `fetch()` for external APIs.

## Files to Modify

### 1. `src/store/store.js` — Add Capture Mode
```javascript
// OUTSIDE createStore:
const mock_responses = {}
export function save_to_mock_responses(state, key, data) {
    if (!state.is_capture_mode) return
    mock_responses[key] = data
    console.log("[CAPTURE] Saved:", key)
}
```

**CRITICAL:** Actions MUST destructure `state`: `async action({ commit, state }) { ... }`

### 2. `src/main.js` — Unified Code Path
```javascript
if (import.meta.env.MODE === 'development') {
    const { setup_mock_environment } = await import('./mock/mock_responses.js')
    setup_mock_environment()
}
ZOHO.embeddedApp.on("PageLoad", async function(data) { ... })
ZOHO.embeddedApp.init()
```

## Workflows
1. **Initial Setup:** Create mock files → enable capture → deploy → use widget → copy JSON → paste in mock_data.js → disable capture
2. **Daily Dev:** `npm run dev` with mock data (offline, instant hot reload)
3. **Update Data:** Enable capture → trigger new APIs → copy → merge → disable

## Common Issues
| Problem | Fix |
|---------|-----|
| `state is undefined` | Add `state` to action destructure |
| No mock data | Run capture workflow first |
| No `[CAPTURE]` logs | Set `is_capture_mode: true`, rebuild |
| Data in wrong file | `mock_data.js` = DATA, `mock_responses.js` = LOGIC |
