---
article_id: 04
category: production
title: "Code Quality Fixes & Recommendations"
role: LESSONS_LEARNED
dependencies: [05, 06]
dependents: []
token_estimate: 1100
read_time: "14 min"
prerequisite_knowledge: "Vue 3 reactivity, Vuex store patterns, async/await"
key_outputs: "8 rules to avoid common widget bugs: Vue :key, constants, logging, error handling, sanitization, component size"
when_to_read: "Before submitting a widget for production, or when debugging issues"
when_to_skip: "Building a brand new widget (read Article 06 instead for build standards)"
source: "Pulse Verification Check Widget — CODE_QUALITY_FIXES.md"
---

# Article 04: Code Quality Fixes & Recommendations

## What This Article Covers
95 issues identified in a production Vue 3 Zoho CRM widget (Pulse Verification Check Widget). Documents fixes applied, critical issues remaining, and improvement roadmap.

## Critical Fixes Applied (3)

### Fix 1: Vue `:key` Attributes
- **Problem:** Multiselect components used `:key=index` where `index` was undefined → breaks Vue reactivity
- **Fix:** Use meaningful keys like `:key="current_contact_id"` or composite keys `:key="current_contact_id + '_field'"`
- **Rule for new widgets:** Always use unique, meaningful keys on `v-for` and dynamic components

### Fix 2: Import Constants, Don't Redefine
- **Problem:** Service type arrays redefined locally despite existing in `constants/services.js`
- **Fix:** Import from single source: `const contact_services = SERVICE_REQUIREMENTS.CONTACT_SERVICES`
- **Rule for new widgets:** Single source of truth for all configuration arrays/objects

### Fix 3: Comprehensive Validation in Util.js
- Added `validate_field()`, `validate_email()`, `validate_mobile()`, `validate_ni_number()`, `validate_passport()`, `validate_driving_license()`
- Strengthened `sanitize_input()` to remove XSS threats

## Critical Issues Remaining (3)

### Issue 1: Console.log Statements (56 found) — SECURITY RISK
- Lines logging sensitive customer data (DOB, NI Number, Passport, Email, Phone, Address)
- **Fix pattern:**
```javascript
// Option 1: Environment-guarded logging
if (import.meta.env.DEV) { console.log("Debug:", data) }

// Option 2: Logger utility
export default {
    debug: (msg, data) => { if (import.meta.env.DEV) console.log(msg, data) }
}
```
- **Rule:** NEVER console.log sensitive data. Use guarded logger from day 1.

### Issue 2: Missing Error Handling in submit()
- `store.dispatch('update_record')` calls have no `.catch()` → silent failures
- **Fix:** Wrap in try/catch, use `Promise.allSettled()`, provide user feedback
- **Rule:** Every async dispatch MUST have error handling

### Issue 3: Missing Input Sanitization for Dropdowns
- Text inputs sanitized, but dropdown selections sent raw
- **Rule:** Sanitize ALL user inputs before API submission, including dropdown values

## Medium Priority: Component Architecture
- **Components:** Keep under 400 lines (break into sub-components)
- **Functions:** Keep under 100 lines (split into focused units)
- **Duplication:** Use generic utilities (e.g., `validate_document(type, id, mode)`)

## 8 Rules Extracted for New Widgets
1. Use meaningful `:key` attributes — never undefined `index`
2. Single source of truth for constants
3. Never console.log sensitive data in production
4. Every async call must have error handling
5. Sanitize ALL inputs (text AND dropdowns)
6. Keep components under 400 lines
7. Keep functions under 100 lines
8. Eliminate code duplication with generic utilities
