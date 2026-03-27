// ═══════════════════════════════════════════════════════════════════════
// A2Z Cloud — Knowledge Base Content
// All documentation articles as structured data
// ═══════════════════════════════════════════════════════════════════════

const PAGES = {

// ─── OVERVIEW ───────────────────────────────────────────────────────
"overview": {
    title: "A2Z Cloud — Zoho CRM Widget Development Guide",
    category: "getting-started",
    readTime: "5 min",
    tokens: "~1,200",
    searchText: "overview getting started zoho crm widget development guide a2z cloud centiliotech",
    html: `
<p>AI-optimized knowledge base for building <strong>Zoho CRM widgets</strong> following CentilioTech / A2Z standards. 11 articles across 6 categories covering everything from CLI setup to production deployment.</p>

<h2>Quick Path Selection</h2>

<div class="card-grid">
    <div class="card" onclick="navigateTo('10-lead-creation')">
        <div class="card__icon card__icon--green">&#128221;</div>
        <div class="card__title">Example Widget</div>
        <div class="card__desc">Lead Creation Widget &mdash; Name + Email, loading spinner, create record, success + auto-close.</div>
    </div>
    <div class="card" onclick="navigateTo('quick-start')">
        <div class="card__icon card__icon--blue">&#128640;</div>
        <div class="card__title">Build a widget (30 min)</div>
        <div class="card__desc">Quick Start guide &mdash; 80% of knowledge in 800 tokens. Scaffold &rarr; Build &rarr; Deploy.</div>
    </div>
    <div class="card" onclick="navigateTo('06-playbook')">
        <div class="card__icon card__icon--pink">&#128218;</div>
        <div class="card__title">Master Playbook</div>
        <div class="card__desc">Security, Error Handling, API Centralization, Naming &mdash; the core standard.</div>
    </div>
</div>

<h2>How Much Time Do You Have?</h2>
<table>
    <tr><th>Time</th><th>Read</th><th>Coverage</th></tr>
    <tr><td><strong>30 min</strong></td><td>Quick Start only</td><td>80% of knowledge</td></tr>
    <tr><td><strong>2 hours</strong></td><td>+ Playbook (06) + Templates (05)</td><td>Full build capability</td></tr>
    <tr><td><strong>Full day</strong></td><td>+ Fundamentals (01-03) + Quality (04)</td><td>Complete mastery</td></tr>
</table>

<h2>Article Registry</h2>

<h3>Fundamentals (Zoho Official Docs)</h3>
<table>
    <tr><th>#</th><th>Topic</th><th>Tokens</th><th>Status</th></tr>
    <tr><td>01</td><td>Zet CLI, project init, validate &amp; pack</td><td>650</td><td>&#9989; Done</td></tr>
    <tr><td>02</td><td>Widget creation, events, JS SDK init</td><td>800</td><td>&#9989; Done</td></tr>
    <tr><td>03</td><td>Hosting, 8 widget types, CRM setup</td><td>850</td><td>&#9989; Done</td></tr>
</table>

<h3>Standards (A2Z Build Rules)</h3>
<table>
    <tr><th>#</th><th>Topic</th><th>Tokens</th><th>Status</th></tr>
    <tr><td>05</td><td>Starter kit: store, Util.js, component</td><td>900</td><td>&#9989; Done</td></tr>
    <tr><td>06</td><td><strong>MASTER GUIDE</strong> Phases 1-4</td><td>2,100</td><td>&#9989; Done</td></tr>
</table>

<h3>Production &amp; Examples</h3>
<table>
    <tr><th>#</th><th>Topic</th><th>Tokens</th><th>Status</th></tr>
    <tr><td>04</td><td>95 issues from Pulse widget</td><td>1,100</td><td>&#9989; Done</td></tr>
    <tr><td>10</td><td>Lead Creation Widget &mdash; Name + Email, loading spinner, create record, auto-close</td><td>2,800</td><td>&#9989; Done</td></tr>
</table>

<h2>Stack</h2>
<p><code>Vue 3</code> + <code>Vuex 4</code> + <code>Vite 5</code> + <code>Zoho JS SDK</code></p>

<h2>Where to Create Widget Projects</h2>
<table>
    <tr><th>Type</th><th>Location</th></tr>
    <tr><td>Test / example widgets</td><td><code>a2z-zoho-crm-widget-docs/examples/{widget_name}/</code></td></tr>
    <tr><td>Client / production widgets</td><td><code>sp-system/projects/{widget_name}/</code></td></tr>
</table>
`
},

// ─── QUICK START ────────────────────────────────────────────────────
"quick-start": {
    title: "Quick Start: Build a Zoho CRM Widget",
    category: "getting-started",
    readTime: "5 min",
    tokens: "~800",
    searchText: "quick start build zoho crm widget scaffold vue vite npm install build pack deploy 5 non-negotiables pipeline",
    html: `
<p>80% of widget knowledge in 5 minutes. Read this before building any widget.</p>

<h2>5 Non-Negotiables</h2>
<ol>
    <li><strong>ALWAYS</strong> call <code>ZOHO.embeddedApp.init()</code> &mdash; no exceptions</li>
    <li><strong>ALL</strong> API calls in Vuex store actions &mdash; never in components</li>
    <li><strong>ALWAYS</strong> validate + sanitize inputs before API submission</li>
    <li>Every async call <strong>MUST</strong> have try/catch error handling</li>
    <li>Use meaningful <code>:key</code> attributes &mdash; never undefined index</li>
</ol>

<h2>3-Step Process</h2>

<div class="pipeline">
    <div class="pipeline__step"><span class="pipeline__num">1</span> Scaffold</div>
    <div class="pipeline__step"><span class="pipeline__num">2</span> Build</div>
    <div class="pipeline__step"><span class="pipeline__num">3</span> Pack &amp; Deploy</div>
</div>

<h3><span class="step-num">1</span>Scaffold (15 min)</h3>

<div class="callout callout--critical">
    <div class="callout__title">Critical</div>
    <strong>ALWAYS run <code>zet init</code> first.</strong> Never create the scaffold manually. <code>zet init</code> auto-generates <code>server/</code>, <code>app/</code>, <code>cert.pem</code>, <code>key.pem</code>, <code>package.json</code>, <code>plugin-manifest.json</code>. These files vary between Zet SDK versions &mdash; let Zet own them.
</div>

<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code># 1. Install CLI (once)
npm install -g zoho-extension-toolkit

# 2. Navigate to correct location
cd "path/to/a2z-zoho-crm-widget-docs/examples"   # test widgets
# OR
cd "path/to/sp-system/projects"                   # production widgets

# 3. Run zet init
zet init --zoho-service CRM --project-name my_widget_name
cd my_widget_name

# 4. Create Vue subfolder (ONLY manual step after zet init)
mkdir vue && cd vue</code></pre></div>

<p><strong>Project structure after <code>zet init</code>:</strong></p>
<div class="file-tree"><span class="ft-folder">my_widget_name/</span>              <span class="ft-comment">&larr; zet init auto-generates everything here (don't touch)</span>
&boxvr;&boxh;&boxh; app/
&boxvr;&boxh;&boxh; server/
&boxvr;&boxh;&boxh; cert.pem / key.pem
&boxvr;&boxh;&boxh; plugin-manifest.json
&boxvr;&boxh;&boxh; package.json                 <span class="ft-comment">&larr; Zet's (DO NOT modify)</span>
&boxur;&boxh;&boxh; <span class="ft-you">vue/</span>                         <span class="ft-comment">&larr; <span class="ft-you">YOU create this</span> &mdash; all your work lives here</span>
    &boxvr;&boxh;&boxh; <span class="ft-file">index.html</span>           <span class="ft-comment">&larr; ZOHO SDK script tag lives here</span>
    &boxvr;&boxh;&boxh; <span class="ft-file">package.json</span>         <span class="ft-comment">&larr; Vue 3.4, Vuex 4.1, Vite 5</span>
    &boxvr;&boxh;&boxh; <span class="ft-file">vite.config.js</span>       <span class="ft-comment">&larr; @ alias only (outDir in npm script)</span>
    &boxvr;&boxh;&boxh; <span class="ft-file">.gitignore</span>
    &boxur;&boxh;&boxh; <span class="ft-folder">src/</span>
        &boxvr;&boxh;&boxh; <span class="ft-file">main.js</span>          <span class="ft-comment">&larr; SDK init + PageLoad listener + Vue mount</span>
        &boxvr;&boxh;&boxh; <span class="ft-file">App.vue</span>          <span class="ft-comment">&larr; UI</span>
        &boxvr;&boxh;&boxh; <span class="ft-folder">store/</span><span class="ft-file">store.js</span>   <span class="ft-comment">&larr; ALL Zoho API calls here</span>
        &boxur;&boxh;&boxh; <span class="ft-folder">javascript/</span><span class="ft-file">Util.js</span> <span class="ft-comment">&larr; validation + sanitization</span></div>

<h4>vue/package.json</h4>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">json</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>{
    "name": "your_widget_name",
    "version": "1.0.0",
    "private": true,
    "scripts": {
        "dev": "vite",
        "build": "vite build --base=./ --outDir=../app --emptyOutDir",
        "preview": "vite preview"
    },
    "dependencies": {
        "vue": "^3.4.0",
        "vuex": "^4.1.0"
    },
    "devDependencies": {
        "@vitejs/plugin-vue": "^5.0.0",
        "vite": "^5.0.0"
    }
}</code></pre></div>

<div class="callout callout--warn">
    <div class="callout__title">Warning</div>
    Do NOT add deps to the root <code>package.json</code> &mdash; that belongs to Zet.
</div>

<h4>vue/vite.config.js</h4>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
    plugins: [vue()],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } }
})</code></pre></div>

<h4>vue/index.html</h4>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">html</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
  &lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
    &lt;title&gt;My Widget&lt;/title&gt;
    &lt;script type="text/javascript"
      src="https://live.zwidgets.com/js-sdk/1.2/ZohoEmbededAppSDK.min.js"&gt;&lt;/script&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;div id="app"&gt;&lt;/div&gt;
    &lt;script type="module" src="/src/main.js"&gt;&lt;/script&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre></div>

<h3><span class="step-num">2</span>Build (90 min)</h3>

<h4>vue/src/javascript/Util.js (security helpers)</h4>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>export function sanitize_input(input) {
    if (input === null || input === undefined) return ''
    return String(input)
        .replace(/[&lt;&gt;]/g, '').replace(/["'\`]/g, '')
        .replace(/javascript:/gi, '').replace(/on\\w+\\s*=/gi, '')
        .trim().slice(0, 200)
}

export function validate_required(value, field_name) {
    const cleaned = sanitize_input(value)
    if (!cleaned) return { is_valid: false, error: \`\${field_name} is required.\` }
    return { is_valid: true, error: '' }
}</code></pre></div>

<h4>vue/src/store/store.js (all API calls go here)</h4>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>import { createStore } from 'vuex'

export const store = createStore({
    state: {
        module: null, record_id: null, button_position: null,
        loading: false,
        api_error: null, validation_errors: {}
    },
    getters: {
        loading:           state =&gt; state.loading,
        api_error:         state =&gt; state.api_error,
        validation_errors: state =&gt; state.validation_errors,
        has_api_error:     state =&gt; !!state.api_error
    },
    mutations: {
        set_module(state, v)          { state.module = v },
        set_record_id(state, v)       { state.record_id = v },
        set_button_position(state, v) { state.button_position = v },
        set_loading(state, v)         { state.loading = v },
        set_api_error(state, msg)     { state.api_error = msg },
        clear_api_error(state)        { state.api_error = null },
        set_validation_error(state, { field, message }) {
            state.validation_errors = { ...state.validation_errors, [field]: message }
        },
        clear_all_validation_errors(state) { state.validation_errors = {} }
    },
    actions: {
        set_error({ commit }, msg)   { commit('set_api_error', msg) },
        clear_error({ commit })      { commit('clear_api_error') },
        async close_widget() {
            try { await ZOHO.CRM.UI.Popup.close() }
            catch (e) { console.error('close_widget failed:', e) }
        }
        // add your widget-specific actions here
    }
})</code></pre></div>

<h4>vue/src/main.js (SDK init pattern)</h4>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>import { createApp } from 'vue'
import App from './App.vue'
import { store } from './store/store.js'

// Register ALL listeners BEFORE init()
ZOHO.embeddedApp.on("PageLoad", function(data) {
    store.commit('set_module', data.Entity)
    store.commit('set_record_id', data.EntityId)
    store.commit('set_button_position', data.ButtonPosition)
})

ZOHO.embeddedApp.init()

createApp(App).use(store).mount('#app')</code></pre></div>

<h4>CSS Rule for CRM iframe</h4>
<div class="callout callout--critical">
    <div class="callout__title">Critical</div>
    <strong>NEVER</strong> use <code>min-height: 100vh</code> in widgets. The iframe is smaller than the viewport &mdash; this causes a scrollbar. Use <code>height: 100%</code> instead with <code>overflow: hidden</code> on html/body/#app.
</div>

<h3><span class="step-num">3</span>Build &rarr; Pack &rarr; Deploy</h3>

<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code># From vue/ folder
npm install            # install deps (safe to re-run)
npm run build          # &rarr; app/index.html + app/assets/

# From project root
cd ..
zet validate           # fix violations
zet pack               # &rarr; dist/{name}.zip &mdash; ready to upload</code></pre></div>

<h4>Option A &mdash; Dev Mode <span style="font-weight:400;color:#64748b;">(fastest &mdash; use this during development)</span></h4>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code># From vue/ folder
npm run dev    # starts http://localhost:5173</code></pre></div>

<div class="callout callout--info">
    <div class="callout__title">How to connect to CRM</div>
    <strong>Setup &rarr; Developer Hub &rarr; Widgets &rarr; Create/Edit Widget</strong><br>
    Hosting Type: <strong>External</strong> &nbsp;&bull;&nbsp; Base URL: <code>http://localhost:5173</code><br><br>
    Every <code>.vue</code> file save updates the widget <strong>instantly</strong> in CRM &mdash; no rebuild, no re-pack, no re-upload. Just save and refresh the CRM tab.
</div>

<div class="callout callout--warn">
    <div class="callout__title">Dev mode only</div>
    Never use <code>http://localhost:5173</code> in production. Switch to Internal Hosting + ZIP for production deploys.
</div>

<h4>Option B &mdash; Test with <code>zet run</code> (External Hosting + SSL)</h4>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code># From vue/ folder — build first
npm run build

# From project root
zet run               # Starts HTTPS at https://localhost:5000</code></pre></div>

<div class="callout callout--warn">
    <div class="callout__title">SSL Step (once per machine)</div>
    Open <code>https://localhost:5000</code> in a new browser tab. Click <strong>Advanced &rarr; Proceed to localhost (unsafe)</strong> to accept the self-signed cert. If skipped, the widget silently fails to load in CRM.
</div>

<p>In CRM: <strong>Setup &rarr; Developer Hub &rarr; Widgets &rarr; Create Widget &rarr; External Hosting &rarr;</strong> Base URL: <code>https://localhost:5000</code></p>

<h4>Option C &mdash; Upload to production</h4>
<p><strong>Internal Hosting &rarr;</strong> Upload <code>dist/{name}.zip</code></p>

<h2>9 Standard Vuex Actions</h2>
<p><code>fetch_org_settings</code> &middot; <code>fetch_module_info</code> &middot; <code>search_crm_records</code> &middot; <code>fetch_external_data</code> &middot; <code>populate_lookup_field</code> &middot; <code>update_lookup_field</code> &middot; <code>create_crm_record</code> &middot; <code>resize_widget</code> &middot; <code>close_widget</code></p>

<h2>Naming Convention</h2>
<p><strong>snake_case everything</strong> &mdash; except JS built-ins, Vue lifecycle hooks, and ZOHO SDK methods.</p>
`
},

// ─── 01 INSTALL CLI ─────────────────────────────────────────────────
"01-install-cli": {
    title: "Article 01: Installing the CLI (Zet)",
    category: "fundamentals",
    readTime: "8 min",
    tokens: "~650",
    searchText: "install cli zet zoho extension toolkit npm node prerequisites zet init zet run zet validate zet pack project scaffold",
    html: `
<p>Zet is Zoho's command line interface for building and packaging widgets in Zoho CRM.</p>

<h2>Prerequisites</h2>
<ul>
    <li>Node.js installed &mdash; <a href="https://nodejs.org/en/download/" target="_blank">download</a></li>
    <li>Verify: <code>node -v</code> and <code>npm -v</code></li>
</ul>

<h2>Install Zet CLI</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>npm install -g zoho-extension-toolkit</code></pre></div>
<p>Verify: <code>zet</code> &mdash; should show help information.</p>

<h2>Create a New Project</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>zet init</code></pre></div>
<ul>
    <li>Shows list of Zoho Services &mdash; select <strong>Zoho CRM</strong></li>
    <li>Creates project template in current directory</li>
    <li><code>app/</code> folder &mdash; contains all files for rendering the widget</li>
    <li><code>app/widget.html</code> &mdash; the default widget HTML file</li>
</ul>

<h2>Local Development Server</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>zet run</code></pre></div>
<ul>
    <li>Runs HTTPS server on <strong>port 5000</strong> (localhost)</li>
    <li>Port must be free before starting</li>
    <li>Verify at: <code>https://localhost:5000/app/widget.html</code></li>
</ul>

<h2>Validate &amp; Package</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>zet validate    # Check for violations before uploading
zet pack        # Creates ZIP in dist/ folder</code></pre></div>

<h2>Key Commands Summary</h2>
<table>
    <tr><th>Command</th><th>Purpose</th></tr>
    <tr><td><code>zet init</code></td><td>Create new widget project</td></tr>
    <tr><td><code>zet run</code></td><td>Start local dev server (port 5000)</td></tr>
    <tr><td><code>zet validate</code></td><td>Validate app for violations</td></tr>
    <tr><td><code>zet pack</code></td><td>Package app as ZIP for upload</td></tr>
</table>
`
},

// ─── 02 CREATE WIDGET ───────────────────────────────────────────────
"02-create-widget": {
    title: "Article 02: Creating Your First Widget",
    category: "fundamentals",
    readTime: "10 min",
    tokens: "~800",
    searchText: "create widget zet init vue subfolder PageLoad init embeddedApp event listener SDK register before plugin-manifest.json",
    html: `
<p>Full workflow: Initialize scaffold &rarr; create Vue project &rarr; build &rarr; package.</p>

<h2>Step 1: Initialize Zet Scaffold</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code># Non-interactive &mdash; snake_case name only (no hyphens)
zet init --zoho-service CRM --project-name my_widget_name
cd my_widget_name</code></pre></div>
<p>This creates: <code>app/widget.html</code>, <code>server/</code>, <code>cert.pem</code>, <code>key.pem</code>, <code>plugin-manifest.json</code>, <code>package.json</code></p>

<div class="callout callout--info">
    <div class="callout__title">Note</div>
    <code>plugin-manifest.json</code> contains only <code>{ "service": "CRM" }</code> &mdash; widget type is configured in the Zoho CRM UI, not in this file.
</div>

<h2>Step 2: Create Vue Project in vue/ Subfolder</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>mkdir vue && cd vue
# Create: package.json, vite.config.js, index.html, src/
npm install</code></pre></div>

<div class="callout callout--critical">
    <div class="callout__title">Critical</div>
    <strong>NEVER</strong> run <code>npm install vue</code> in the zet root &mdash; that <code>package.json</code> is for the Zet server only.
</div>

<h2>Step 3: Design the Widget</h2>
<ul>
    <li>All Vue source code lives in <code>vue/src/</code></li>
    <li><code>vue/index.html</code> is the entry for both dev AND production (ZOHO SDK loads here)</li>
    <li><code>app/</code> folder receives build output from <code>npm run build</code></li>
</ul>

<h2>Step 4: Build &amp; Package</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code># From vue/ folder:
npm run build     # vite build --base=./ --outDir=../app --emptyOutDir

# From project root:
zet validate
zet pack          # Creates dist/{name}.zip</code></pre></div>

<h2>A2Z Project Structure</h2>
<div class="file-tree"><span class="ft-folder">my_widget_name/</span>
&boxvr;&boxh;&boxh; <span class="ft-folder">app/</span>                     <span class="ft-comment">&larr; zet serves this (build output lands here)</span>
&boxvr;&boxh;&boxh; <span class="ft-folder">server/</span>                  <span class="ft-comment">&larr; zet run express server</span>
&boxvr;&boxh;&boxh; <span class="ft-you">vue/</span>                     <span class="ft-comment">&larr; YOUR Vue/Vite project</span>
&boxv;   &boxvr;&boxh;&boxh; <span class="ft-file">index.html</span>           <span class="ft-comment">&larr; ZOHO SDK + &lt;div id="app"&gt; + main.js</span>
&boxv;   &boxvr;&boxh;&boxh; <span class="ft-file">package.json</span>
&boxv;   &boxvr;&boxh;&boxh; <span class="ft-file">vite.config.js</span>
&boxv;   &boxur;&boxh;&boxh; <span class="ft-folder">src/</span>
&boxv;       &boxvr;&boxh;&boxh; <span class="ft-file">main.js</span>
&boxv;       &boxvr;&boxh;&boxh; <span class="ft-file">App.vue</span>
&boxv;       &boxvr;&boxh;&boxh; <span class="ft-folder">store/</span><span class="ft-file">store.js</span>
&boxv;       &boxur;&boxh;&boxh; <span class="ft-folder">javascript/</span><span class="ft-file">Util.js</span>
&boxvr;&boxh;&boxh; <span class="ft-file">plugin-manifest.json</span>
&boxvr;&boxh;&boxh; <span class="ft-file">package.json</span>             <span class="ft-comment">&larr; Zet's (DO NOT modify)</span>
&boxur;&boxh;&boxh; <span class="ft-file">cert.pem / key.pem</span></div>

<h2>Register Event Listeners</h2>
<h3>PageLoad Event</h3>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>ZOHO.embeddedApp.on("PageLoad", function(data) {
    // data = { Entity, EntityId, ButtonPosition }
});</code></pre></div>

<h3>Initialize Widget</h3>
<div class="callout callout--critical">
    <div class="callout__title">Critical</div>
    Must call this <strong>after</strong> registering all listeners.
</div>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>ZOHO.embeddedApp.init();</code></pre></div>

<h2>Key Patterns</h2>
<ol>
    <li>Always call <code>ZOHO.embeddedApp.init()</code> &mdash; non-negotiable</li>
    <li>Register ALL event listeners BEFORE calling <code>init()</code></li>
    <li>Use JS SDK API helpers (not raw REST calls) inside widgets</li>
    <li><code>vue/index.html</code> is the true entry point</li>
    <li>The ZOHO SDK <code>&lt;script&gt;</code> tag goes in <code>vue/index.html</code>, NOT <code>app/widget.html</code></li>
</ol>
`
},

// ─── 03 WORK WITH WIDGETS ───────────────────────────────────────────
"03-work-with-widgets": {
    title: "Article 03: Hosting & Widget Types",
    category: "fundamentals",
    readTime: "11 min",
    tokens: "~850",
    searchText: "hosting internal external widget types dashboard web tab custom button related list wizard signal settings blueprint 200 limit deploy upload",
    html: `
<h2>Hosting Options</h2>

<h3>A. Internal Hosting (Zoho)</h3>
<ul>
    <li>Static content hosted on Zoho's servers</li>
    <li>Upload application as <strong>ZIP file</strong> (max 25MB)</li>
    <li>Best for: personally created widgets, full control</li>
</ul>

<h3>B. External Hosting</h3>
<ul>
    <li>Application hosted on any web hosting service</li>
    <li>Enter the external URL in CRM widget settings</li>
    <li>Best for: third-party integrations, existing web apps</li>
</ul>

<h2>Adding a Widget to CRM</h2>
<p><strong>Path:</strong> Setup &rarr; Developer Hub &rarr; Widgets &rarr; Create your First Widget</p>
<p>Required: <strong>Name</strong> (mandatory), <strong>Widget Type</strong>, <strong>Hosting Type</strong></p>

<h2>Widget Types (8 Types)</h2>
<table>
    <tr><th>Type</th><th>Where It Appears</th><th>Use Case</th></tr>
    <tr><td><strong>Dashboard</strong></td><td>Home page dashboards</td><td>Real-time key metrics, analytics</td></tr>
    <tr><td><strong>Web Tab</strong></td><td>Custom web tabs</td><td>Web apps inside CRM</td></tr>
    <tr><td><strong>Custom Button</strong></td><td>Record actions</td><td>Trigger functions, webhooks</td></tr>
    <tr><td><strong>Custom Related List</strong></td><td>Record related lists</td><td>Third-party data alongside record</td></tr>
    <tr><td><strong>Wizard</strong></td><td>Form wizards</td><td>Step-by-step data entry</td></tr>
    <tr><td><strong>Signal</strong></td><td>Signal notifications</td><td>Detail view on notification click</td></tr>
    <tr><td><strong>Settings</strong></td><td>CRM Settings screen</td><td>Configuration widgets</td></tr>
    <tr><td><strong>Blueprint</strong></td><td>Blueprint transitions</td><td>Widget during transitions (1 per transition)</td></tr>
</table>

<h2>Limits &amp; Prerequisites</h2>
<ul>
    <li>Max <strong>200 widgets</strong> per org (Enterprise &amp; Ultimate)</li>
    <li>Zoho CRM <strong>Professional, Enterprise, or Ultimate</strong> edition required</li>
    <li><strong>Developer Permissions</strong> enabled: Setup &rarr; Users and Control &rarr; Security Control &rarr; Profile</li>
</ul>

<h2>Deleting Widgets</h2>
<div class="callout callout--warn">
    <div class="callout__title">Warning</div>
    Remove associated places FIRST (layout, button, webtab, wizard, etc.) before deleting. Extension widgets: uninstall from marketplace first.
</div>
`
},

// ─── 05 CODE TEMPLATES ──────────────────────────────────────────────
"05-code-templates": {
    title: "Article 05: Reusable Code Templates",
    category: "standards",
    readTime: "12 min",
    tokens: "~900",
    searchText: "code templates starter kit vuex store util.js security validation sanitize accessible component gitignore api call pattern debounce",
    html: `
<p>Copy-paste starters for every new widget. Use exact versions.</p>

<h2>1. Vuex Store Template</h2>
<p>Complete store with sections: UI State, Zoho CRM Context, Business Data, API Config, Error States, Caching.</p>
<ul>
    <li>Getters mirror state + computed helpers (<code>has_results</code>, <code>is_valid</code>, <code>is_api_configured</code>)</li>
    <li>Mutations follow <code>set_*</code> naming pattern</li>
    <li>Actions wrap mutations with business logic</li>
    <li>Error handling: <code>set_error</code>, <code>clear_error</code>, <code>set_field_error</code>, <code>clear_field_error</code>, <code>clear_all_errors</code></li>
</ul>

<h2>2. Util.js Security Functions</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>export function sanitize_input(input) {
    if (input === null || input === undefined) return ''
    return String(input)
        .replace(/[&lt;&gt;]/g, '').replace(/["'\`]/g, '')
        .replace(/javascript:/gi, '').replace(/on\\w+\\s*=/gi, '')
        .trim().slice(0, 200)
}

export function validate_required(value, field_name) {
    const cleaned = sanitize_input(value)
    if (!cleaned) return { is_valid: false, error: \`\${field_name} is required.\` }
    return { is_valid: true, error: '' }
}

export function validate_email(email) {
    const pattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/
    if (!pattern.test(email)) return { is_valid: false, error: 'Invalid email format.' }
    return { is_valid: true, error: '' }
}

export function validate_length(value, min, max, field_name) {
    const len = String(value).length
    if (len < min) return { is_valid: false, error: \`\${field_name} must be at least \${min} characters.\` }
    if (len > max) return { is_valid: false, error: \`\${field_name} must be at most \${max} characters.\` }
    return { is_valid: true, error: '' }
}

export function debounce(func, wait) {
    let timeout
    return function(...args) {
        clearTimeout(timeout)
        timeout = setTimeout(() =&gt; func.apply(this, args), wait)
    }
}</code></pre></div>

<h2>3. Vue Component Template (Accessible)</h2>
<ul>
    <li>WCAG 2.1 AA compliant: <code>role="main"</code>, <code>aria-label</code>, <code>aria-required</code>, <code>aria-invalid</code>, <code>aria-describedby</code></li>
    <li>Loading spinner with <code>aria-live="polite"</code></li>
    <li>Error alerts with <code>role="alert"</code> and <code>aria-live="assertive"</code></li>
    <li>Form with <code>@submit.prevent</code>, disabled button states</li>
</ul>

<h2>4. .gitignore Template</h2>
<p>Location: <code>vue/.gitignore</code> (inside the Vue subfolder)</p>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">text</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>node_modules/
app/assets/
.env
.env.*
.DS_Store
*.log</code></pre></div>

<div class="callout callout--warn">
    <div class="callout__title">Warning</div>
    Do NOT ignore <code>dist/</code> &mdash; that is where <code>zet pack</code> outputs the ZIP.<br>
    Do NOT ignore <code>app/widget.html</code> &mdash; needed by zet scaffold.
</div>

<h2>5. API Call Pattern with Error Handling</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>async function fetch_data_from_api(params) {
    store.dispatch('set_loading', true)
    store.dispatch('clear_error')
    try {
        const response = await fetch(url, { method, headers, body })
        if (!response.ok) throw new Error(\`API returned \${response.status}\`)
        const data = await response.json()
        store.dispatch('set_results', data)
        return data
    } catch (error) {
        store.dispatch('set_error', 'Failed to load data. Please try again.')
        return null
    } finally {
        store.dispatch('set_loading', false)
    }
}</code></pre></div>
`
},

// ─── 06 PLAYBOOK ────────────────────────────────────────────────────
"06-playbook": {
    title: "Article 06: Vue Widget Playbook (Master Guide)",
    category: "standards",
    readTime: "25 min",
    tokens: "~2,100",
    searchText: "playbook master guide phases security error handling api centralization naming convention vuex actions 9 standard actions snake_case innerHTML sanitize button_position DetailView EditView CreateView field types lookup picklist",
    html: `
<p>8-phase playbook for building production-ready Zoho CRM widgets. Part 1 covers Phases 1-4. This is the <strong>core standard</strong> &mdash; always read before building any widget.</p>

<h2>Phase 1: Security (CRITICAL)</h2>

<div class="callout callout--critical">
    <div class="callout__title">Security Rules</div>
    <ul>
        <li>NEVER use <code>innerHTML</code> &mdash; always use <code>textContent</code> or Vue templates</li>
        <li>ALWAYS validate user input before processing</li>
        <li>ALWAYS sanitize user input before storing</li>
        <li>NEVER expose API keys or credentials in code &mdash; use Zoho Org Variables</li>
    </ul>
</div>

<h3>Implementation</h3>
<ol>
    <li>Create <code>validate_field(value, field_name, pattern)</code> in Util.js</li>
    <li>Create <code>sanitize_input(input)</code> &mdash; removes <code>&lt;&gt;</code>, quotes, <code>javascript:</code>, event handlers</li>
    <li>Validate in components before any action</li>
    <li>Sanitize ALL fields in store actions before API calls</li>
</ol>

<h2>Phase 2: Error Handling (HIGH)</h2>

<h3>Store Setup</h3>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>// State
api_error: null,
validation_errors: {}

// Mutations
set_api_error, clear_api_error,
set_validation_error, clear_validation_error, clear_all_validation_errors

// Actions
set_error, clear_error, set_field_error, clear_field_error, clear_all_errors

// Getters
api_error, validation_errors, has_api_error, has_validation_errors</code></pre></div>

<h3>Pattern for API calls</h3>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>async fetch_data({ commit }) {
    try {
        commit('set_loading', true)
        const response = await ZOHO.CRM.API.searchRecord({...})
        // process response
    } catch (error) {
        commit('set_api_error', 'Unable to connect. Please try again.')
    } finally {
        commit('set_loading', false)
    }
}</code></pre></div>

<h2>Phase 3: API Centralization in Vuex Store (CRITICAL)</h2>

<div class="callout callout--critical">
    <div class="callout__title">Critical Rule</div>
    ALL API calls in Vuex store actions &mdash; <strong>never in components</strong>. Components dispatch actions, never call APIs directly. Store manages all API state (loading, errors, data).
</div>

<h3>9 Standard Vuex Actions</h3>
<table>
    <tr><th>#</th><th>Action</th><th>What It Does</th></tr>
    <tr><td>1</td><td><code>fetch_org_settings</code></td><td>Gets org variables, extracts credentials per environment</td></tr>
    <tr><td>2</td><td><code>fetch_module_info</code></td><td>Gets module API name via <code>ZOHO.CRM.META.getModules()</code></td></tr>
    <tr><td>3</td><td><code>search_crm_records</code></td><td><code>ZOHO.CRM.API.searchRecord()</code>, transforms for UI</td></tr>
    <tr><td>4</td><td><code>fetch_external_data</code></td><td>Third-party API with credentials from org settings</td></tr>
    <tr><td>5</td><td><code>populate_lookup_field</code></td><td>EditView/CreateView: <code>ZOHO.CRM.UI.Record.populate()</code></td></tr>
    <tr><td>6</td><td><code>update_lookup_field</code></td><td>DetailView: <code>ZOHO.CRM.API.updateRecord()</code> + <code>Popup.closeReload()</code></td></tr>
    <tr><td>7</td><td><code>create_crm_record</code></td><td><code>ZOHO.CRM.API.insertRecord()</code></td></tr>
    <tr><td>8</td><td><code>resize_widget</code></td><td><code>ZOHO.CRM.UI.Resize()</code></td></tr>
    <tr><td>9</td><td><code>close_widget</code></td><td><code>ZOHO.CRM.UI.Popup.close()</code></td></tr>
</table>

<h3>Button Position Logic</h3>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>if (store.getters.button_position === 'DetailView') {
    await store.dispatch('update_lookup_field', selected_id)
} else {
    await store.dispatch('populate_lookup_field', { record_id, record_name })
}</code></pre></div>

<h3>Zoho CRM Field Types</h3>
<table>
    <tr><th>Type</th><th>Value Format</th></tr>
    <tr><td>Single Line</td><td><code>"text value"</code></td></tr>
    <tr><td>Number</td><td><code>12345</code></td></tr>
    <tr><td>Date</td><td><code>"2024-01-15"</code></td></tr>
    <tr><td>DateTime</td><td><code>"2024-01-15T10:30:00+05:30"</code></td></tr>
    <tr><td>Checkbox</td><td><code>true / false</code></td></tr>
    <tr><td>Picklist</td><td><code>"Option 1"</code></td></tr>
    <tr><td>Multi-Select</td><td><code>["Option 1", "Option 2"]</code></td></tr>
    <tr><td>Lookup</td><td><code>"123456000000123456"</code> (record ID)</td></tr>
</table>

<h2>Phase 4: Naming Convention (HIGH)</h2>
<table>
    <tr><th>Scope</th><th>Convention</th><th>Example</th></tr>
    <tr><td>Variables</td><td>snake_case</td><td><code>user_data</code>, <code>is_valid</code></td></tr>
    <tr><td>Functions</td><td>snake_case</td><td><code>fetch_data()</code>, <code>handle_click()</code></td></tr>
    <tr><td>Constants</td><td>SCREAMING_SNAKE_CASE</td><td><code>API_URL</code>, <code>MAX_LENGTH</code></td></tr>
    <tr><td>Properties</td><td>snake_case</td><td><code>{ user_id: 123 }</code></td></tr>
    <tr><td>Store (all)</td><td>snake_case</td><td><code>set_user_data</code>, <code>clear_results</code></td></tr>
</table>

<p><strong>Exceptions:</strong> JS built-ins (<code>forEach</code>, <code>parseInt</code>), Vue lifecycle hooks (<code>onMounted</code>), Third-party APIs (<code>ZOHO.CRM.*</code>)</p>
`
},

// ─── 04 CODE QUALITY ────────────────────────────────────────────────
"04-code-quality": {
    title: "Article 04: Code Quality Fixes & Recommendations",
    category: "production",
    readTime: "14 min",
    tokens: "~1,100",
    searchText: "code quality fixes recommendations production 95 issues pulse widget vue key constants console.log security error handling sanitization component architecture 8 rules",
    html: `
<p>95 issues identified in a production Vue 3 Zoho CRM widget (Pulse Verification Check Widget). Documents fixes, remaining issues, and the 8 rules extracted.</p>

<h2>Critical Fixes Applied</h2>

<h3>Fix 1: Vue :key Attributes</h3>
<ul>
    <li><strong>Problem:</strong> <code>:key=index</code> where <code>index</code> was undefined &rarr; breaks Vue reactivity</li>
    <li><strong>Fix:</strong> Use meaningful keys like <code>:key="current_contact_id"</code> or composite keys</li>
    <li><strong>Rule:</strong> Always use unique, meaningful keys on <code>v-for</code> and dynamic components</li>
</ul>

<h3>Fix 2: Import Constants, Don't Redefine</h3>
<ul>
    <li><strong>Problem:</strong> Service type arrays redefined locally despite existing in <code>constants/services.js</code></li>
    <li><strong>Fix:</strong> Import from single source</li>
    <li><strong>Rule:</strong> Single source of truth for all configuration arrays/objects</li>
</ul>

<h3>Fix 3: Comprehensive Validation</h3>
<ul>
    <li>Added <code>validate_field()</code>, <code>validate_email()</code>, <code>validate_mobile()</code>, <code>validate_ni_number()</code></li>
    <li>Strengthened <code>sanitize_input()</code> to remove XSS threats</li>
</ul>

<h2>Critical Issues Remaining</h2>

<h3>Issue 1: Console.log Statements (56 found) &mdash; SECURITY RISK</h3>
<div class="callout callout--critical">
    <div class="callout__title">Security Risk</div>
    56 console.log statements logging sensitive customer data (DOB, NI Number, Passport, Email, Phone, Address).
</div>

<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>// Option 1: Environment-guarded logging
if (import.meta.env.DEV) { console.log("Debug:", data) }

// Option 2: Logger utility
export default {
    debug: (msg, data) =&gt; { if (import.meta.env.DEV) console.log(msg, data) }
}</code></pre></div>

<h3>Issue 2: Missing Error Handling in submit()</h3>
<p><code>store.dispatch('update_record')</code> calls have no <code>.catch()</code> &rarr; silent failures. Every async dispatch MUST have error handling.</p>

<h3>Issue 3: Missing Input Sanitization for Dropdowns</h3>
<p>Text inputs sanitized, but dropdown selections sent raw. <strong>Rule:</strong> Sanitize ALL user inputs including dropdown values.</p>

<h2>8 Rules for New Widgets</h2>
<div class="callout callout--info">
    <div class="callout__title">The 8 Rules</div>
    <ol>
        <li>Use meaningful <code>:key</code> attributes &mdash; never undefined <code>index</code></li>
        <li>Single source of truth for constants</li>
        <li>Never <code>console.log</code> sensitive data in production</li>
        <li>Every async call must have error handling</li>
        <li>Sanitize ALL inputs (text AND dropdowns)</li>
        <li>Keep components under 400 lines</li>
        <li>Keep functions under 100 lines</li>
        <li>Eliminate code duplication with generic utilities</li>
    </ol>
</div>
`
},

// ─── 10 LEAD CREATION WIDGET ────────────────────────────────────────
"10-lead-creation": {
    title: "Example 10: Lead Creation Widget",
    category: "examples",
    readTime: "20 min",
    tokens: "~2,800",
    searchText: "lead creation widget example name email validate sanitize loading spinner success auto-close create record insert zoho crm complete end-to-end",
    html: `
<p>A button widget that opens a popup form. User fills in <strong>Name</strong> and <strong>Email</strong> (both required). On submit &rarr; loading spinner &rarr; creates a new Lead record in Zoho CRM &rarr; success screen &rarr; auto-closes after 2 seconds.</p>

<div class="callout callout--info">
    <div class="callout__title">Self-Contained</div>
    Every file is shown in full &mdash; copy-paste and build. No cross-references. Follows all A2Z standards: security, error handling, API centralization, naming, accessibility, iframe CSS rule.
</div>

<p><strong>Stack:</strong> <code>Vue 3</code> + <code>Vuex 4</code> + <code>Vite 5</code> + <code>Zoho JS SDK</code></p>

<h2>Step 1 &mdash; zet init (developer runs this)</h2>
<div class="callout callout--critical">
    <div class="callout__title">Critical</div>
    Always run <code>zet init</code> first. Claude must wait for confirmation before creating any files. Never create the scaffold manually.
</div>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>cd "path/to/examples"
zet init --zoho-service CRM --project-name lead_creation_widget
cd lead_creation_widget
mkdir vue</code></pre></div>

<h2>Step 2 &mdash; vue/package.json</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">json</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>{
    "name": "lead_creation_widget",
    "version": "1.0.0",
    "private": true,
    "scripts": {
        "dev": "vite",
        "build": "vite build --base=./ --outDir=../app --emptyOutDir",
        "preview": "vite preview"
    },
    "dependencies": { "vue": "^3.4.0", "vuex": "^4.1.0" },
    "devDependencies": { "@vitejs/plugin-vue": "^5.0.0", "vite": "^5.0.0" }
}</code></pre></div>

<h2>Step 3 &mdash; vue/vite.config.js</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
    plugins: [vue()],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } }
})</code></pre></div>

<h2>Step 4 &mdash; vue/index.html</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">html</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
  &lt;head&gt;
    &lt;meta charset="UTF-8" /&gt;
    &lt;meta name="viewport" content="width=device-width, initial-scale=1.0" /&gt;
    &lt;title&gt;Lead Creation Widget&lt;/title&gt;
    &lt;script type="text/javascript"
      src="https://live.zwidgets.com/js-sdk/1.2/ZohoEmbededAppSDK.min.js"&gt;&lt;/script&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;div id="app"&gt;&lt;/div&gt;
    &lt;script type="module" src="/src/main.js"&gt;&lt;/script&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre></div>

<h2>Step 5 &mdash; vue/.gitignore</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">text</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>node_modules/
app/assets/
.env
.env.*
.DS_Store
*.log</code></pre></div>

<h2>Step 6 &mdash; vue/src/main.js</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>import { createApp } from 'vue'
import App from './App.vue'
import { store } from './store/store.js'

// Register ALL listeners BEFORE init()
ZOHO.embeddedApp.on("PageLoad", function(data) {
    store.commit('set_module', data.Entity)
    store.commit('set_record_id', data.EntityId)
    store.commit('set_button_position', data.ButtonPosition)
})

ZOHO.embeddedApp.init()
createApp(App).use(store).mount('#app')</code></pre></div>

<h2>Step 7 &mdash; vue/src/javascript/Util.js</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>const MAX_INPUT_LENGTH = 200
const EMAIL_PATTERN = /^[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}$/

export function sanitize_input(input) {
    if (input === null || input === undefined) return ''
    return String(input)
        .replace(/[&lt;&gt;]/g, '')
        .replace(/["'\`]/g, '')
        .replace(/javascript:/gi, '')
        .replace(/on\\w+\\s*=/gi, '')
        .trim()
        .slice(0, MAX_INPUT_LENGTH)
}

export function validate_required(value, field_name) {
    const cleaned = sanitize_input(value)
    if (!cleaned || cleaned.length === 0)
        return { is_valid: false, error: \`\${field_name} is required.\` }
    return { is_valid: true, error: '' }
}

export function validate_email(email) {
    const cleaned = sanitize_input(email)
    if (!cleaned) return { is_valid: false, error: 'Email is required.' }
    if (!EMAIL_PATTERN.test(cleaned))
        return { is_valid: false, error: 'Enter a valid email address.' }
    return { is_valid: true, error: '' }
}

export function validate_lead_form(fields) {
    const errors = {}
    let is_valid = true
    const name  = validate_required(fields.name, 'Name')
    const email = validate_email(fields.email)
    if (!name.is_valid)  { errors.name  = name.error;  is_valid = false }
    if (!email.is_valid) { errors.email = email.error; is_valid = false }
    return { is_valid, errors }
}</code></pre></div>

<h2>Step 8 &mdash; vue/src/store/store.js</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">javascript</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>import { createStore } from 'vuex'
import { sanitize_input } from '@/javascript/Util.js'

export const store = createStore({
    state: {
        module: null, record_id: null, button_position: null,
        loading: false,
        form: { name: '', email: '' },
        submission_success: false,
        api_error: null, validation_errors: {}
    },
    getters: {
        module:                state =&gt; state.module,
        record_id:             state =&gt; state.record_id,
        button_position:       state =&gt; state.button_position,
        loading:               state =&gt; state.loading,
        form:                  state =&gt; state.form,
        submission_success:    state =&gt; state.submission_success,
        api_error:             state =&gt; state.api_error,
        validation_errors:     state =&gt; state.validation_errors,
        has_api_error:         state =&gt; !!state.api_error,
        has_validation_errors: state =&gt; Object.keys(state.validation_errors).length &gt; 0
    },
    mutations: {
        set_module(state, v)          { state.module = v },
        set_record_id(state, v)       { state.record_id = v },
        set_button_position(state, v) { state.button_position = v },
        set_loading(state, v)         { state.loading = v },
        set_form_field(state, { field, value }) { state.form[field] = value },
        set_submission_success(state, v) { state.submission_success = v },
        set_api_error(state, msg)     { state.api_error = msg },
        clear_api_error(state)        { state.api_error = null },
        set_validation_error(state, { field, message }) {
            state.validation_errors = { ...state.validation_errors, [field]: message }
        },
        clear_validation_error(state, field) {
            const e = { ...state.validation_errors }; delete e[field]; state.validation_errors = e
        },
        clear_all_validation_errors(state) { state.validation_errors = {} }
    },
    actions: {
        set_error({ commit }, msg)   { commit('set_api_error', msg) },
        clear_error({ commit })      { commit('clear_api_error') },
        set_field_error({ commit }, { field, message }) {
            commit('set_validation_error', { field, message })
        },
        clear_field_error({ commit }, field) { commit('clear_validation_error', field) },
        clear_all_errors({ commit }) {
            commit('clear_api_error'); commit('clear_all_validation_errors')
        },
        async close_widget() {
            // Always ZOHO.CRM.UI.Popup.close() — never window.close()
            try { await ZOHO.CRM.UI.Popup.close() }
            catch (e) { console.error('close_widget failed:', e) }
        },
        async create_crm_record({ commit, state }) {
            commit('set_loading', true)
            commit('clear_api_error')
            // Sanitize inside the action — never trust component data directly
            // Name maps to Last_Name (mandatory field in Zoho Leads)
            const record_data = {
                Last_Name: sanitize_input(state.form.name),
                Email:     sanitize_input(state.form.email)
            }
            try {
                const response = await ZOHO.CRM.API.insertRecord({
                    Entity: 'Leads',
                    APIData: record_data
                })
                const result = response?.data?.[0]
                if (result?.code === 'SUCCESS') {
                    commit('set_submission_success', true)
                } else {
                    commit('set_api_error', result?.message ?? 'Failed to create lead. Please try again.')
                }
            } catch (error) {
                commit('set_api_error', 'Unable to create lead. Please check your connection and try again.')
            } finally {
                commit('set_loading', false)
            }
        }
    }
})</code></pre></div>

<div class="callout callout--warn">
    <div class="callout__title">CRM Field Names (case-sensitive)</div>
    <code>Last_Name</code> is mandatory in Zoho Leads. Name from the form maps to <code>Last_Name</code>. Email maps to <code>Email</code>. Field names are case-sensitive in the Zoho API.
</div>

<h2>Step 9 &mdash; vue/src/App.vue</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">vue</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>&lt;template&gt;
  &lt;main role="main" aria-label="Create New Lead"&gt;

    &lt;!-- Loading overlay --&gt;
    &lt;div v-if="loading" class="loading-overlay" aria-live="polite" aria-busy="true"&gt;
      &lt;div class="spinner" aria-hidden="true"&gt;&lt;/div&gt;
      &lt;p class="loading-text"&gt;Creating lead&hellip;&lt;/p&gt;
    &lt;/div&gt;

    &lt;!-- Success screen --&gt;
    &lt;div v-else-if="submission_success" class="success-panel" role="alert" aria-live="assertive"&gt;
      &lt;div class="success-icon" aria-hidden="true"&gt;&amp;#10003;&lt;/div&gt;
      &lt;h2 class="success-title"&gt;Lead Created&lt;/h2&gt;
      &lt;p class="success-msg"&gt;Successfully added to Zoho CRM.&lt;/p&gt;
      &lt;p class="success-hint"&gt;Closing in 2 seconds&hellip;&lt;/p&gt;
    &lt;/div&gt;

    &lt;!-- Form --&gt;
    &lt;form v-else class="lead-form" @submit.prevent="handle_submit" novalidate&gt;
      &lt;h1 class="form-title"&gt;New Lead&lt;/h1&gt;

      &lt;div v-if="has_api_error" class="error-banner" role="alert" aria-live="assertive"&gt;
        {{ api_error }}
      &lt;/div&gt;

      &lt;div class="field-group"&gt;
        &lt;label for="name" class="field-label"&gt;
          Name &lt;span class="required" aria-hidden="true"&gt;*&lt;/span&gt;
        &lt;/label&gt;
        &lt;input id="name" v-model="form_data.name" type="text" class="field-input"
          :class="{ 'field-input--error': validation_errors.name }"
          autocomplete="name" aria-required="true"
          :aria-invalid="!!validation_errors.name"
          aria-describedby="name-error"
          @blur="on_blur('name')" /&gt;
        &lt;span v-if="validation_errors.name" id="name-error" class="field-error" role="alert"&gt;
          {{ validation_errors.name }}
        &lt;/span&gt;
      &lt;/div&gt;

      &lt;div class="field-group"&gt;
        &lt;label for="email" class="field-label"&gt;
          Email &lt;span class="required" aria-hidden="true"&gt;*&lt;/span&gt;
        &lt;/label&gt;
        &lt;input id="email" v-model="form_data.email" type="email" class="field-input"
          :class="{ 'field-input--error': validation_errors.email }"
          autocomplete="email" aria-required="true"
          :aria-invalid="!!validation_errors.email"
          aria-describedby="email-error"
          @blur="on_blur('email')" /&gt;
        &lt;span v-if="validation_errors.email" id="email-error" class="field-error" role="alert"&gt;
          {{ validation_errors.email }}
        &lt;/span&gt;
      &lt;/div&gt;

      &lt;div class="form-actions"&gt;
        &lt;button type="button" class="btn btn-secondary" @click="handle_cancel"&gt;Cancel&lt;/button&gt;
        &lt;button type="submit" class="btn btn-primary" :disabled="loading"&gt;Create Lead&lt;/button&gt;
      &lt;/div&gt;
    &lt;/form&gt;

  &lt;/main&gt;
&lt;/template&gt;

&lt;script setup&gt;
import { reactive, computed } from 'vue'
import { useStore } from 'vuex'
import { validate_lead_form } from '@/javascript/Util.js'

const store = useStore()

// Local reactive — v-model here, NOT directly to store
const form_data = reactive({ name: '', email: '' })

const loading            = computed(() =&gt; store.getters.loading)
const submission_success = computed(() =&gt; store.getters.submission_success)
const api_error          = computed(() =&gt; store.getters.api_error)
const has_api_error      = computed(() =&gt; store.getters.has_api_error)
const validation_errors  = computed(() =&gt; store.getters.validation_errors)

function on_blur(field) {
    store.dispatch('clear_field_error', field)
}

async function handle_submit() {
    // 1. Clear previous errors
    store.dispatch('clear_all_errors')
    // 2. Validate with Util.js before dispatching
    const { is_valid, errors } = validate_lead_form(form_data)
    if (!is_valid) {
        Object.entries(errors).forEach(([field, message]) =&gt; {
            store.dispatch('set_field_error', { field, message })
        })
        return
    }
    // 3. Sync local form_data to store
    Object.keys(form_data).forEach(field =&gt; {
        store.commit('set_form_field', { field, value: form_data[field] })
    })
    // 4. API call — store handles loading, sanitize, error
    await store.dispatch('create_crm_record')
    // 5. Auto-close 2s after success
    if (store.getters.submission_success) {
        setTimeout(() =&gt; store.dispatch('close_widget'), 2000)
    }
}

function handle_cancel() { store.dispatch('close_widget') }
&lt;/script&gt;

&lt;style scoped&gt;
* { box-sizing: border-box; margin: 0; padding: 0; }

/* Fill the CRM iframe exactly — no scrollbar */
:global(html), :global(body), :global(#app) { height: 100%; overflow: hidden; }

main {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 14px; color: #1a1a1a; background: #fff;
    height: 100%; display: flex; flex-direction: column;
}

/* Loading overlay */
.loading-overlay {
    flex: 1; display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 16px;
}
@keyframes spin { to { transform: rotate(360deg); } }
.spinner {
    width: 40px; height: 40px;
    border: 3px solid #e2e8f0; border-top-color: #1a73e8;
    border-radius: 50%; animation: spin 0.7s linear infinite;
}
.loading-text { font-size: 14px; color: #64748b; font-weight: 500; }

/* Success panel */
.success-panel {
    flex: 1; display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    gap: 10px; padding: 40px 24px; text-align: center;
}
.success-icon {
    width: 56px; height: 56px; border-radius: 50%;
    background: #e6f4ea; color: #2e7d32; font-size: 28px;
    display: flex; align-items: center; justify-content: center;
}
.success-title { font-size: 20px; font-weight: 700; margin-top: 4px; }
.success-msg   { font-size: 14px; color: #555; }
.success-hint  { font-size: 12px; color: #94a3b8; }

/* Form */
.lead-form {
    flex: 1; display: flex; flex-direction: column;
    gap: 16px; padding: 24px; overflow-y: auto;
}
.form-title { font-size: 18px; font-weight: 700; color: #0f172a; margin-bottom: 4px; }
.error-banner {
    padding: 10px 14px; background: #fef2f2;
    border: 1px solid #fecaca; border-radius: 6px;
    color: #dc2626; font-size: 13px;
}
.field-group  { display: flex; flex-direction: column; gap: 5px; }
.field-label  { font-size: 13px; font-weight: 600; color: #374151; }
.required     { color: #dc2626; margin-left: 2px; }
.field-input  {
    padding: 9px 12px; border: 1.5px solid #d1d5db;
    border-radius: 6px; font-size: 14px; font-family: inherit;
    outline: none; transition: border-color 0.15s, box-shadow 0.15s;
}
.field-input:focus {
    border-color: #1a73e8;
    box-shadow: 0 0 0 3px rgba(26,115,232,0.15);
}
.field-input--error         { border-color: #dc2626; }
.field-input--error:focus   { box-shadow: 0 0 0 3px rgba(220,38,38,0.15); }
.field-error { font-size: 12px; color: #dc2626; font-weight: 500; }
.form-actions {
    display: flex; justify-content: flex-end;
    gap: 10px; margin-top: auto; padding-top: 8px;
}
.btn {
    padding: 9px 22px; border-radius: 6px; font-size: 14px;
    font-weight: 600; cursor: pointer; border: none;
    font-family: inherit; transition: background 0.15s;
}
.btn:disabled        { opacity: 0.55; cursor: not-allowed; }
.btn-primary         { background: #1a73e8; color: #fff; }
.btn-primary:hover:not(:disabled) { background: #1558b0; }
.btn-secondary       { background: #f1f5f9; color: #374151; }
.btn-secondary:hover { background: #e2e8f0; }
&lt;/style&gt;</code></pre></div>

<h2>Step 10 &mdash; Build Pipeline</h2>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code># From vue/ folder
cd vue
npm install
npm run build          # &rarr; app/index.html + app/assets/

# From project root
cd ..
zet validate
zet pack               # &rarr; dist/lead_creation_widget.zip</code></pre></div>

<h4>Option A &mdash; Dev Mode <span style="font-weight:400;color:#64748b;">(fastest &mdash; use this during development)</span></h4>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code># From vue/ folder
npm run dev    # starts http://localhost:5173</code></pre></div>

<div class="callout callout--info">
    <div class="callout__title">Connect to CRM &mdash; Setup &rarr; Developer Hub &rarr; Widgets &rarr; Create/Edit Widget</div>
    Hosting Type: <strong>External</strong> &nbsp;&bull;&nbsp; Base URL: <code>http://localhost:5173</code><br><br>
    Every <code>.vue</code> file save updates the widget <strong>instantly</strong> in CRM &mdash; no rebuild, no re-pack, no re-upload. Just save and refresh the CRM tab.
</div>

<div class="callout callout--warn">
    <div class="callout__title">Dev mode only</div>
    Never use <code>http://localhost:5173</code> in production. Switch to Internal Hosting + ZIP for production deploys.
</div>

<h4>Option B &mdash; Test with <code>zet run</code></h4>
<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code># From vue/ folder — build first
npm run build

# From project root
cd ..
zet run    # https://localhost:5000
# First time: open https://localhost:5000 &rarr; Advanced &rarr; Proceed (accept SSL cert)
# CRM: Setup &rarr; Developer Hub &rarr; Widgets &rarr; External Hosting &rarr; https://localhost:5000</code></pre></div>

<h4>Option C &mdash; Upload to production</h4>
<p><strong>Setup &rarr; Developer Hub &rarr; Widgets &rarr; Internal Hosting &rarr;</strong> Upload <code>dist/lead_creation_widget.zip</code></p>

<h2>Common Errors</h2>
<table>
    <tr><th>Error</th><th>Cause</th><th>Fix</th></tr>
    <tr><td><code>ZOHO is not defined</code></td><td>SDK not loaded</td><td>SDK script in <code>vue/index.html</code></td></tr>
    <tr><td><code>PageLoad never fires</code></td><td><code>init()</code> before <code>on()</code></td><td>Register listeners before <code>init()</code></td></tr>
    <tr><td>Assets 404 after upload</td><td>Missing <code>--base=./</code></td><td>Rebuild with <code>--base=./</code></td></tr>
    <tr><td>Lead not created, no error</td><td>CRM rejected record</td><td><code>Last_Name</code> is mandatory in Leads</td></tr>
    <tr><td>Widget won't close</td><td>Wrong API</td><td>Use <code>ZOHO.CRM.UI.Popup.close()</code></td></tr>
    <tr><td>Scrollbar in popup</td><td><code>min-height: 100vh</code></td><td>Use <code>height: 100%</code> + <code>overflow: hidden</code></td></tr>
    <tr><td>Widget blank in CRM</td><td>SSL cert not accepted</td><td>Open <code>https://localhost:5000</code> &rarr; Proceed</td></tr>
</table>
`
},

// ─── DEPENDENCY GRAPH ───────────────────────────────────────────────
"dependency-graph": {
    title: "Dependency Graph",
    category: "reference",
    readTime: "3 min",
    tokens: "~400",
    searchText: "dependency graph cross reference reading order layers fundamentals standards production",
    html: `
<h2>Visual Map</h2>
<div class="code-block code-simple"><pre><code>LAYER 1: FUNDAMENTALS (Zoho Official Docs)
  [01] &rarr; [02] &rarr; [03]
  CLI       Create    Host/Deploy

LAYER 2: STANDARDS (A2Z Build Rules)
  [05] &rarr; [06]
  Templates  Playbook

LAYER 3: PRODUCTION (Real-World Lessons)
  [04]
  Quality Fixes

CROSS-LAYER LINKS:
  [01, 02] &larr; [05]  (Templates assume CLI project exists)
  [05]     &larr; [06]  (Playbook references template patterns)
  [05, 06] &larr; [04]  (Quality fixes reference both)</code></pre></div>

<h2>Reading Order Recommendations</h2>
<table>
    <tr><th>Goal</th><th>Reading Order</th></tr>
    <tr><td><strong>New Widget</strong></td><td>CONTEXT &rarr; Quick Start &rarr; 06 &rarr; 05 &rarr; 07 &rarr; 01-03 &rarr; 04</td></tr>
    <tr><td><strong>Code Review</strong></td><td>CONTEXT &rarr; 04 &rarr; 06</td></tr>
    <tr><td><strong>Onboarding New Dev</strong></td><td>CONTEXT &rarr; 01 &rarr; 02 &rarr; 03 &rarr; 06 &rarr; 05 &rarr; 07 &rarr; 04</td></tr>
</table>

<h2>Token Budget</h2>
<table>
    <tr><th>Scenario</th><th>Articles</th><th>Total Tokens</th></tr>
    <tr><td>Build ASAP (1-2h)</td><td>CONTEXT + Quick Start + 06</td><td>~4,100</td></tr>
    <tr><td>New to Zoho (full day)</td><td>+ Fundamentals 01-03 + 07</td><td>~7,000</td></tr>
    <tr><td>Debugging prod</td><td>CONTEXT + 04 + 06</td><td>~4,400</td></tr>
    <tr><td>Absolute minimum</td><td>CONTEXT + Quick Start</td><td>~2,000</td></tr>
</table>
`
},

// ─── AI RULES ───────────────────────────────────────────────────────
"ai-rules": {
    title: "AI / Claude Workflow Rules",
    category: "reference",
    readTime: "5 min",
    tokens: "~500",
    searchText: "ai claude workflow rules zet init ask first build pipeline automatically documentation learnings",
    html: `
<p>Rules learned while building widgets. Claude (or any AI assistant) must follow all of these when creating Zoho CRM widgets using this knowledge base.</p>

<h2>Before Creating Any File</h2>
<div class="callout callout--critical">
    <div class="callout__title">Rule 1</div>
    <strong>Ask the developer to run <code>zet init</code> first</strong> &mdash; wait for confirmation before creating anything. Never create the scaffold manually.
</div>

<div class="callout callout--warn">
    <div class="callout__title">Rule 2</div>
    <strong>Confirm the correct location</strong> &mdash; test widgets go in <code>examples/</code>, production in <code>sp-system/projects/</code>.
</div>

<div class="callout callout--info">
    <div class="callout__title">Rule 3</div>
    <strong>Never recreate zet's scaffold files</strong> &mdash; <code>server/</code>, <code>app/</code>, <code>cert.pem</code>, <code>key.pem</code>, <code>package.json</code>, <code>plugin-manifest.json</code> are auto-generated by zet. Their structure varies by SDK version.
</div>

<h2>After Creating All vue/ Files</h2>
<div class="callout callout--critical">
    <div class="callout__title">Rule 4</div>
    <strong>Always run the full build pipeline automatically</strong> &mdash; do not stop after writing files.
</div>

<div class="code-block"><div class="code-block__header"><span class="code-block__lang">bash</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code># From vue/ folder
npm install       # check node_modules first
npm run build     # builds into ../app/

# From project root
cd ..
zet pack          # creates dist/{name}.zip</code></pre></div>

<div class="callout callout--info">
    <div class="callout__title">Rule 5</div>
    <strong>Verify build output</strong> &mdash; confirm <code>app/index.html</code>, <code>app/assets/</code>, and <code>dist/{name}.zip</code> all exist.
</div>

<h2>During the Session</h2>
<div class="callout callout--warn">
    <div class="callout__title">Rule 6</div>
    <strong>Read docs first, never guess</strong> &mdash; always read Quick Start + CONTEXT before building. Never invent Zoho API methods or file structures.
</div>

<div class="callout callout--info">
    <div class="callout__title">Rule 7</div>
    <strong>Each example must be self-contained</strong> &mdash; no "see article X". Every file must be complete copy-paste code.
</div>

<div class="callout callout--info">
    <div class="callout__title">Rule 8</div>
    <strong>Document every new gap found</strong> &mdash; if something was missing from the docs while building, update the relevant doc before ending the session.
</div>

<h2>CSS Rule for CRM Widgets</h2>
<div class="callout callout--critical">
    <div class="callout__title">Iframe Rule</div>
    NEVER use <code>min-height: 100vh</code> in widgets &mdash; it overflows the CRM iframe and causes scrollbars.<br>
    Use: <code>height: 100%</code> on <code>main</code> + <code>:global(html), :global(body), :global(#app) { height: 100%; overflow: hidden; }</code>
</div>

<h2>For Sharing This Knowledge Base</h2>
<p>Share the GitHub repository URL. Any team member's Claude session can read the markdown files to get full context. Recommended prompt:</p>

<div class="code-block"><div class="code-block__header"><span class="code-block__lang">text</span><button class="code-block__copy" onclick="copyCode(this)">Copy</button></div><pre><code>Read CONTEXT.md and QUICK_START.md from the a2z-zoho-crm-widget-docs
repository first, then build my widget following those standards.</code></pre></div>
`
}

}; // end PAGES
