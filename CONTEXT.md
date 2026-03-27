# Zoho CRM Widget — AI Context File
> **Purpose:** Single entry point for any Claude session that needs to build a Zoho CRM widget.
> **Token cost:** ~1200 tokens | **Always read this first**, then `QUICK_START.md`, then specific articles.

## What This Project Is
AI-optimized knowledge base for building Zoho CRM widgets following CentilioTech/A2Z standards.
- 11 articles across 6 categories (8 done, 3 pending)
- Connection map + dependency graph for smart navigation
- Token budget strategy for efficient context loading

## Quick Path Selection

**Starting from zero / verifying your setup works?**
→ Read: `examples/11` (Hello World fade-in — smoke test the full pipeline first)

**Building a widget for the first time?**
→ Read: `QUICK_START.md` → `standards/06` (Playbook) → `standards/05` (Templates)

**Building a Create-record form widget?**
→ Read: `QUICK_START.md` → `examples/10` (Lead Form walkthrough — complete end-to-end)

**Already familiar with Zoho widgets?**
→ Read: `QUICK_START.md` → `standards/06` → `standards/07` (Mock Layer)

**How much time do you have?**
- **30 min:** `QUICK_START.md` only (800 tokens, 80% of knowledge)
- **2 hours:** + `standards/06` + `standards/05`
- **Full day:** + `fundamentals/01-03` + `standards/07` + `production/04`

**What's your constraint?**
- Speed → `standards/06` Phase 3 FIRST (centralized API actions)
- Security → `standards/06` Phase 1 FIRST
- Code quality → `production/04` FIRST
- CRM API integration → `standards/06` Phase 3 FIRST
- Offline dev (optional) → `standards/07` (Mock Layer)

## Article Registry

### Fundamentals (Zoho Official Docs)
| # | File | Topic | Tokens | Status |
|---|------|-------|--------|--------|
| 01 | `fundamentals/01-install-cli.md` | Zet CLI, project init, validate & pack | 650 | Done |
| 02 | `fundamentals/02-create-widget.md` | Widget creation, events, JS SDK init | 800 | Done |
| 03 | `fundamentals/03-work-with-widgets.md` | Hosting, 8 widget types, CRM setup | 850 | Done |

### Standards (A2Z Build Rules)
| # | File | Topic | Tokens | Status |
|---|------|-------|--------|--------|
| 05 | `standards/05-code-templates.md` | Starter kit: store, Util.js, component | 900 | Done |
| 06 | `standards/06-vue-widget-playbook-part1.md` | **MASTER GUIDE** Phases 1-4 | 2100 | Done |
| 07 | `standards/07-zoho-mock-layer-plan.md` | Mock layer + capture mode (10x dev) | 1400 | Done |

### Production (Real-World Lessons)
| # | File | Topic | Tokens | Status |
|---|------|-------|--------|--------|
| 04 | `production/04-code-quality-fixes.md` | 95 issues from Pulse widget | 1100 | Done |

### Examples (Worked End-to-End Widgets)
| # | File | Topic | Tokens | Status |
|---|------|-------|--------|--------|
| 10 | `examples/10-lead-creation-form-widget.md` | **Form Widget** — 4-field Lead creation, validate, create_crm_record, success+close | 2800 | Done |
| 11 | `examples/11-hello-world-fade-in-widget.md` | **Hello World** — fade-in animation, pipeline smoke test, no API calls | 1800 | Done |

### Pending (Articles 08-11)
| # | Proposed Location | Proposed Topic | Status |
|---|-------------------|---------------|--------|
| 08 | `production/` or `standards/` | Playbook Part 2 (Phases 5-8) OR JS SDK Reference | Pending |
| 09 | `examples/` | Complete Lookup Widget walkthrough | Pending |
| 12 | `examples/` | Mobile Widget patterns | Pending |

## Connection Map
```
FUNDAMENTALS          STANDARDS              PRODUCTION
[01]→[02]→[03]       [05]→[06]→[07]        [04]
CLI   Create  Host    Templates Playbook Mock  Quality

Cross-links: [01,02]←[05]  |  [05]←[06]←[07]  |  [05,06]←[04]
```
Full graph: see `DEPENDENCY_GRAPH.md`

## Navigation Files
| File | Purpose | Tokens |
|------|---------|--------|
| `CONTEXT.md` | This file — entry point, map, standards | 1200 |
| `QUICK_START.md` | 80% knowledge in 5 min | 800 |
| `TOKEN_BUDGET.md` | Loading strategies per scenario | 500 |
| `DEPENDENCY_GRAPH.md` | Cross-reference index | 400 |

## CentilioTech / A2Z Widget Standards (Summary)

### Security (CRITICAL)
- No `innerHTML` — Vue templates only
- Validate + sanitize ALL inputs (text AND dropdowns) before API calls
- No API keys in code — use Zoho Org Variables
- No `console.log` of sensitive data — use guarded logger

### Architecture (CRITICAL)
- ALL API calls in Vuex store actions — never in components
- `ZOHO.embeddedApp.init()` — non-negotiable
- Register listeners BEFORE `init()`
- Check `button_position` for populate vs update behavior
- 9 standard Vuex actions (see `standards/06`)

### Code Quality (HIGH)
- snake_case everything (except JS built-ins, Vue lifecycle, ZOHO SDK)
- Components under 400 lines, functions under 100 lines
- Meaningful `:key` attributes, single source of truth for constants
- try/catch on every async call, user-facing error messages
- WCAG 2.1 AA accessibility

### Deployment
- Internal hosting: ZIP max 25MB, upload to Developer Hub
- External hosting: provide URL
- Widget limit: 200/org (Enterprise/Ultimate)
- Test locally: `zet run` + External Hosting in sandbox

## Where to Create Widget Projects
| Type | Location |
|------|----------|
| Test / example widgets | `a2z-zoho-crm-widget-docs/examples/{widget_name}/` |
| Client / production widgets | `sp-system/projects/{widget_name}/` |

## Full Widget Build Pipeline (run in this order every time)

```bash
# ── PHASE 1: Scaffold (developer runs — Claude must ask first) ───────────────
cd "path/to/a2z-zoho-crm-widget-docs/examples"   # test widgets
# OR
cd "path/to/sp-system/projects"                   # production widgets

npm install -g zoho-extension-toolkit             # install Zet CLI (once)
zet init --zoho-service CRM --project-name my_widget_name   # auto-creates all zet files
cd my_widget_name
mkdir vue                                          # ONLY manual step after zet init

# ── PHASE 2: Create vue/ files (Claude creates these) ───────────────────────
# vue/package.json, vue/vite.config.js, vue/index.html, vue/.gitignore
# vue/src/main.js, vue/src/App.vue
# vue/src/store/store.js, vue/src/javascript/Util.js

# ── PHASE 3: Build (Claude runs these automatically after creating files) ────
cd vue
npm install                                        # install if node_modules missing
npm run build                                      # → app/index.html + app/assets/

# ── PHASE 4: Pack (Claude runs this automatically) ───────────────────────────
cd ..
zet validate                                       # fix violations
zet pack                                           # → dist/{name}.zip ✓ DONE

# ── PHASE 5: Local CRM test (developer runs) ────────────────────────────────
zet run                                            # https://localhost:5000
# First time: open https://localhost:5000 → Advanced → Proceed (accept SSL cert)
```

## Folder Structure
```
a2z-zoho-crm-widget-docs/
├── CONTEXT.md              ← You are here
├── QUICK_START.md          ← Fast path (read next)
├── TOKEN_BUDGET.md         ← Loading strategies
├── DEPENDENCY_GRAPH.md     ← Cross-reference index
├── fundamentals/           ← Zoho basics (01-03)
├── standards/              ← A2Z build rules (05-07)
├── production/             ← Real-world lessons (04)
├── templates/              ← Copy-paste starters (pending)
├── reference/              ← Quick lookups (pending)
└── examples/               ← Working examples (10, 11 done)
```
