# Article 02: Creating Your First Widget
> **Source:** https://www.zoho.com/crm/developer/docs/widgets/create-widget.html
> **Role in pipeline:** CORE — step-by-step widget creation workflow

## Widget Creation Steps

### Step 1: Initialize Project
```bash
zet init
```
Select **Zoho CRM** as the service. Give your widget a name.
Project is created in the folder directory.

### Step 2: Open Project
```bash
cd {Project_name}
```

### Step 3: Design the Widget
- Widget HTML lives in `app/widget.html` (default)
- This file contains structure, design, and components
- Use the **JS SDK** for Zoho CRM API access (API helpers)

### Step 4: Add Additional Files (Optional)
- Create custom `.js` files for functionality
- Create custom stylesheets (`.css`) for design
- All go inside the `app/` folder

### Step 5: Test Locally
```bash
zet run
```
**Testing in CRM context:**
- Create a widget with **External Hosting** in CRM
- Use the `zet run` URL as the Base URL
- Works in both **production** and **sandbox** accounts
- Locally hosted = testable only on that machine
- **Refresh CRM page** to see latest changes

### Step 6: Package for Deployment
Once tested, package the widget for internal or external hosting.

## Register Event Listeners

### Why?
When contextual data needs to be passed to the widget, register for appropriate events.

### PageLoad Event
Triggered when an entity page (Detail page) is loaded:
```javascript
ZOHO.embeddedApp.on("PageLoad", function(data) {
    console.log(data);
});
```

### Initialize Widget
**CRITICAL** — Must call this to start listening to events:
```javascript
ZOHO.embeddedApp.init();
```

### Get Current User Info
Returns user name, ID, role, profile, etc.:
```javascript
ZOHO.CRM.CONFIG.getCurrentUser().then(function(data) {
    console.log(data);
});
```

## Key Patterns for AI Widget Creation
1. Always call `ZOHO.embeddedApp.init()` — required for all widgets
2. Register event listeners BEFORE calling `init()`
3. Use JS SDK API helpers (not raw REST calls) inside widgets
4. `widget.html` is the entry point — always in `app/` folder
5. Test with External Hosting + `zet run` URL for CRM context testing

## Dependencies
- **Depends on:** Article 01 (CLI must be installed)
- **Required by:** Article 03 (hosting, deployment, widget types)
