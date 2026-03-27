# Article 01: Installing the CLI (Zet)
> **Source:** https://www.zoho.com/crm/developer/docs/widgets/install-cli.html
> **Role in pipeline:** PREREQUISITE — must be done before any widget creation

## What is Zet?
Zet is Zoho's command line interface for building and packaging widgets in Zoho CRM.

## Prerequisites
- Node.js installed ([download](https://nodejs.org/en/download/))
- Verify installation:
  ```bash
  node -v
  npm -v
  ```

## Install Zet CLI
```bash
npm install -g zoho-extension-toolkit
```
Verify:
```bash
zet    # Should show help information
```

## Create a New Project
```bash
zet init
```
- Shows list of Zoho Services — select **Zoho CRM**
- Creates project template in current directory

## Project Structure
- `app/` folder — contains all files for rendering the widget
- `app/widget.html` — the default widget HTML file

## Local Development Server
```bash
zet run
```
- Runs HTTP server on **port 5000** (localhost)
- Port must be free before starting
- Verify at: `http://127.0.0.1:5000/app/widget.html`
- Also works at: `http://localhost:5000/plugin-manifest.json`

## Validate & Package
```bash
zet validate    # Check for violations before uploading
zet pack        # Creates ZIP in dist/ folder
```
- `zet validate` — identifies violations that must be fixed before upload
- `zet pack` — creates uploadable ZIP in `dist/` directory
- ZIP is uploaded to Zoho CRM Developer Console

## Key Commands Summary
| Command | Purpose |
|---------|---------|
| `zet init` | Create new widget project |
| `zet run` | Start local dev server (port 5000) |
| `zet validate` | Validate app for violations |
| `zet pack` | Package app as ZIP for upload |

## Dependencies
- **Depends on:** Nothing (this is step 1)
- **Required by:** Article 02 (Create Widget), Article 03 (Work with Widgets)
