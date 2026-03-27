---
article_id: 03
category: fundamentals
title: "Working with Widgets (Setup, Hosting, Types)"
role: OPERATIONS
dependencies: [01, 02]
dependents: []
token_estimate: 850
read_time: "11 min"
prerequisite_knowledge: "Zet CLI (Article 01), widget creation (Article 02)"
key_outputs: "Internal vs External hosting, 8 widget types, CRM setup path, delete rules, limits"
when_to_read: "Deploying a widget to Zoho CRM, choosing widget type"
when_to_skip: "Already know hosting options, widget types, and CRM Developer Hub navigation"
source: "https://www.zoho.com/crm/developer/docs/widgets/usage.html"
---

# Article 03: Working with Widgets (Setup, Hosting, Types)

## 1. Hosting Options

### A. Internal Hosting (Zoho)
- Static content hosted on Zoho's servers
- Upload application as **ZIP file** (max 25MB)
- Best for: personally created widgets, full control

### B. External Hosting
- Application hosted on any web hosting service
- Enter the external URL in CRM widget settings
- Best for: third-party integrations, existing web apps

## 2. Adding a Widget to CRM
**Path:** Setup → Developer Hub → Widgets → Create your First Widget

### Required Fields:
- **Name** (mandatory), **Description** (optional)
- **Widget Type** (select from 8 types)
- **Hosting Type** (Zoho or External)

### For Internal: Select Zoho → Upload ZIP → Provide Index URL
### For External: Select External → Enter hosted URL → Save

## 3. Downloading a Widget
Hover over widget detail → Settings icon → **Download** (internal only)

## 4. Deleting Widgets
- **Remove associated places FIRST** (layout, button, webtab, wizard, etc.)
- Extension widgets: uninstall from marketplace first
- Max **200 widgets** per org (Enterprise & Ultimate)

## 5. Widget Types (8 Types)

| Type | Where It Appears | Use Case |
|------|-----------------|----------|
| **Dashboard** | Home page dashboards | Real-time key metrics, analytics |
| **Web Tab** | Custom web tabs | Web apps inside CRM |
| **Custom Button** | Record actions | Trigger functions, webhooks |
| **Custom Related List** | Record related lists | Third-party data alongside record |
| **Wizard** | Form wizards | Step-by-step data entry |
| **Signal** | Signal notifications | Detail view on notification click |
| **Settings** | CRM Settings screen | Configuration widgets |
| **Blueprint** | Blueprint transitions | Widget during transitions (1 per transition) |

## Prerequisites
- Zoho CRM **Professional, Enterprise, or Ultimate** edition
- **Developer Permissions** enabled: Setup → Users and Control → Security Control → Profile
