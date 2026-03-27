---
purpose: "Cross-reference index for all articles"
auto_generated: true
last_updated: "2026-03-26"
---

# Dependency Graph

## Visual Map
```
LAYER 1: FUNDAMENTALS (Zoho Official Docs)
  [01] ──→ [02] ──→ [03]
  CLI       Create    Host/Deploy

LAYER 2: STANDARDS (A2Z Build Rules)
  [05] ──→ [06] ──→ [07]
  Templates  Playbook  Mock Layer

LAYER 3: PRODUCTION (Real-World Lessons)
  [04]
  Quality Fixes

CROSS-LAYER LINKS:
  [01, 02] ←── [05]  (Templates assume CLI project exists)
  [05]     ←── [06]  (Playbook references template patterns)
  [05, 06] ←── [07]  (Mock layer needs store structure from playbook)
  [05, 06] ←── [04]  (Quality fixes reference both templates and playbook)
```

## Per-Article Dependencies

### Article 01: Install CLI
- **Category:** fundamentals
- **Depends on:** Nothing (entry point)
- **Required by:** 02, 03, 05
- **Related files:** —

### Article 02: Create Widget
- **Category:** fundamentals
- **Depends on:** 01
- **Required by:** 03, 05
- **Related files:** —

### Article 03: Work with Widgets
- **Category:** fundamentals
- **Depends on:** 01, 02
- **Required by:** — (terminal node in fundamentals)
- **Related files:** —

### Article 04: Code Quality Fixes
- **Category:** production
- **Depends on:** 05, 06
- **Required by:** — (reference material)
- **Related files:** production/04-code-quality-fixes.md

### Article 05: Code Templates
- **Category:** standards
- **Depends on:** 01, 02
- **Required by:** 04, 06, 07
- **Related files:** templates/widget-skeleton/, templates/mock-layer/, templates/security-util/

### Article 06: Vue Widget Playbook Part 1 (MASTER GUIDE)
- **Category:** standards
- **Depends on:** 05
- **Required by:** 04, 07
- **Companion:** Part 2 (Phases 5-8) — Article 08 when available
- **Related files:** standards/06-vue-widget-playbook-part1.md

### Article 07: Mock Layer & Capture Mode
- **Category:** standards
- **Depends on:** 05, 06 (Phase 3)
- **Required by:** — (dev workflow tool)
- **Related files:** templates/mock-layer/

## Reading Order Recommendations

### For New Widget (recommended):
`CONTEXT` → `QUICK_START` → `06` → `05` → `07` → `01-03` (if needed) → `04` (before deploy)

### For Code Review:
`CONTEXT` → `04` → `06` → done

### For Onboarding New Developer:
`CONTEXT` → `01` → `02` → `03` → `06` → `05` → `07` → `04`
