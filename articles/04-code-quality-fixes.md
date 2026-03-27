# Article 04: Code Quality Fixes & Recommendations
> **Source:** Pulse Verification Check Widget — `vue/documentation/CODE_QUALITY_FIXES.md`
> **Role in pipeline:** MAINTENANCE — real-world lessons from a production Vue widget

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
// src/javascript/Logger.js
export default {
    debug: (msg, data) => { if (import.meta.env.DEV) console.log(msg, data) }
}
```
- **Rule for new widgets:** NEVER console.log sensitive data. Use guarded logger from day 1.

### Issue 2: Missing Error Handling in submit()
- `store.dispatch('update_record')` calls have no `.catch()` → silent failures
- Partial updates can succeed while others fail → inconsistent state
- **Fix pattern:** Wrap in try/catch, use `Promise.allSettled()`, provide user feedback on failures
- **Rule for new widgets:** Every async dispatch MUST have error handling

### Issue 3: Missing Input Sanitization for Dropdowns
- Text inputs sanitized, but dropdown selections sent raw
- **Rule for new widgets:** Sanitize ALL user inputs before API submission, including dropdown values

## Medium Priority: Component Architecture

### App.vue Size Problem
- Single 1924-line component → should be 5-6 components of 200-400 lines
- **Recommended structure:**
```
App.vue (Container ~150 lines)
├── ContactTabsSection.vue (~200 lines)
├── PersonalDetailsForm.vue (~300 lines)
├── IdentityDocumentsForm.vue (~400 lines)
├── AddressDetailsForm.vue (~150 lines)
└── FormFooter.vue (~100 lines)
```

### Function Size Problem
- Functions >100 lines should be broken down
- `validate_fields()` (161 lines) → split into `validate_required_fields()`, `validate_address_fields()`, `validate_identity_documents()`

### Code Duplication
- NI/DL/Passport validation (~240 lines) → generic `validate_document(type, contact_id, mode)` (~80 lines)

## Key Rules Extracted for New Widgets
1. Use meaningful `:key` attributes — never undefined `index`
2. Single source of truth for constants
3. Never console.log sensitive data in production
4. Every async call must have error handling
5. Sanitize ALL inputs (text AND dropdowns)
6. Keep components under 400 lines
7. Keep functions under 100 lines
8. Eliminate code duplication with generic utilities

## Dependencies
- **Depends on:** Article 05 (Code Templates), Article 06 (Playbook — security/error handling phases)
- **Required by:** Any future widget maintenance
