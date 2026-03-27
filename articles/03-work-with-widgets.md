# Article 03: Working with Widgets (Setup, Hosting, Types)
> **Source:** https://www.zoho.com/crm/developer/docs/widgets/usage.html
> **Role in pipeline:** OPERATIONS — hosting, adding, managing, and widget types in CRM

## 1. Hosting Options

### A. Internal Hosting (Zoho)
- Static content hosted on Zoho's servers
- Upload application as **ZIP file** (max 25MB)
- Best for: personally created widgets, full control
- No external server needed

### B. External Hosting
- Application hosted on any web hosting service
- Enter the external URL in CRM widget settings
- Best for: third-party integrations, existing web apps

## 2. Adding a Widget to CRM
**Path:** Setup → Developer Hub → Widgets → Create your First Widget

### Required Fields:
- **Name** (mandatory)
- **Description** (optional)
- **Widget Type** (select from 8 types)
- **Hosting Type** (Zoho or External)

### For Internal Hosting:
1. Select **Zoho** from Hosting dropdown
2. Click **Upload** → select ZIP file
3. Provide the **Index URL** of your app

### For External Hosting:
1. Select **External** from Hosting dropdown
2. Enter the **URL** where app is hosted
3. Click **Save**

## 3. Downloading a Widget
- Hover over widget detail → Settings icon → **Download**
- Only available for internally hosted widgets

## 4. Deleting Widgets

### Single Widget:
Setup → Developer Hub → Widgets → hover → Settings icon → Delete

### Multiple Widgets:
Setup → Developer Hub → Widgets → Switch to **Not Installed** view → select checkboxes → Delete

### Delete Rules:
- **Remove associated places FIRST** (layout, button, webtab, wizard, etc.)
- Extension widgets CANNOT be deleted directly — uninstall from marketplace first
- Max 200 widgets per org (Enterprise & Ultimate)

## 5. Widget Types (8 Types)

| Type | Where It Appears | Use Case |
|------|-----------------|----------|
| **Dashboard** | Home page dashboards | Real-time key metrics, analytics visualization |
| **Web Tab** | Custom web tabs | Company announcements, web apps inside CRM |
| **Custom Button** | Record actions | Trigger functions, webhooks on button click |
| **Custom Related List** | Record related lists | Third-party data alongside CRM record |
| **Wizard** | Form wizards | Step-by-step data entry with widget components |
| **Signal** | Signal notifications | Detailed view when notification record clicked |
| **Settings** | CRM Settings screen | Configuration widgets in org settings |
| **Blueprint** | Blueprint transitions | Widget during process transitions (1 per transition) |

## Key Rules for AI Widget Creation
1. Always decide **hosting type** first (Internal vs External)
2. ZIP file max size: **25MB** for internal hosting
3. Widget limit: **200 per org** (Enterprise/Ultimate)
4. Before deleting: remove ALL associated places first
5. Extension widgets: uninstall from marketplace, don't delete directly
6. Choose widget type based on WHERE it will be used in CRM
7. Blueprint widgets: only **1 widget per transition**

## Prerequisites (from Overview)
- Zoho CRM **Professional, Enterprise, or Ultimate** edition
- **Developer Permissions** enabled: Setup → Users and Control → Security Control → Profile → enable Developer Permissions

## Dependencies
- **Depends on:** Article 01 (CLI for packaging), Article 02 (widget creation)
- **Required by:** Future articles (JS SDK, specific widget type deep-dives)
