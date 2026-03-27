---
article_id: 01
category: fundamentals
title: "Installing the CLI (Zet)"
role: PREREQUISITE
dependencies: []
dependents: [02, 03, 05]
token_estimate: 650
read_time: "8 min"
prerequisite_knowledge: "Command line basics, Node.js concepts"
key_outputs: "Zet CLI installed, project scaffold created, validate/pack commands known"
when_to_read: "First time building any Zoho CRM widget"
when_to_skip: "Already have Zet CLI installed and know zet init/run/validate/pack"
source: "https://www.zoho.com/crm/developer/docs/widgets/install-cli.html"
---

# Article 01: Installing the CLI (Zet)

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
