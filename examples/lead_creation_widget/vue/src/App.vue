<template>
    <div class="widget">

        <!-- Loading overlay -->
        <div v-if="is_loading" class="overlay" role="status" aria-label="Creating lead…">
            <div class="spinner"></div>
            <p class="overlay-text">Creating lead…</p>
        </div>

        <!-- Success screen -->
        <div v-else-if="is_success" class="screen-success">
            <div class="success-icon" aria-hidden="true">✓</div>
            <h2 class="success-title">Lead Created</h2>
            <p class="success-sub">The lead has been added to Zoho CRM.</p>
        </div>

        <!-- Form -->
        <form v-else class="form" novalidate @submit.prevent="on_submit">
            <h2 class="form-title">Create Lead</h2>

            <div class="field">
                <label for="field-name" class="label">Name <span class="required" aria-hidden="true">*</span></label>
                <input
                    id="field-name"
                    v-model="form.name"
                    type="text"
                    class="input"
                    :class="{ 'input-error': errors.name }"
                    placeholder="Full name"
                    autocomplete="name"
                    maxlength="200"
                    aria-required="true"
                    :aria-describedby="errors.name ? 'err-name' : undefined"
                />
                <p v-if="errors.name" id="err-name" class="error-text" role="alert">{{ errors.name }}</p>
            </div>

            <div class="field">
                <label for="field-email" class="label">Email <span class="required" aria-hidden="true">*</span></label>
                <input
                    id="field-email"
                    v-model="form.email"
                    type="email"
                    class="input"
                    :class="{ 'input-error': errors.email }"
                    placeholder="name@example.com"
                    autocomplete="email"
                    maxlength="200"
                    aria-required="true"
                    :aria-describedby="errors.email ? 'err-email' : undefined"
                />
                <p v-if="errors.email" id="err-email" class="error-text" role="alert">{{ errors.email }}</p>
            </div>

            <p v-if="api_error" class="api-error" role="alert">{{ api_error }}</p>

            <button type="submit" class="btn-submit">Create Lead</button>
        </form>

    </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { validate_lead_form } from './javascript/Util.js'

export default {
    name: 'App',

    data() {
        return {
            form:   { name: '', email: '' },
            errors: { name: '',  email: '' },
        }
    },

    computed: {
        ...mapGetters(['is_loading', 'is_success', 'api_error']),
    },

    methods: {
        on_submit() {
            const { is_valid, errors } = validate_lead_form(this.form)
            this.errors = errors
            if (!is_valid) return
            this.$store.dispatch('create_lead', {
                name:  this.form.name,
                email: this.form.email,
            })
        },
    },
}
</script>

<style>
:global(html),
:global(body),
:global(#app) {
    height: 100%;
    margin: 0;
    padding: 0;
    overflow: hidden;
}
</style>

<style scoped>
/* ── Layout ───────────────────────────────────────────── */
.widget {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: #f5f7fa;
}

/* ── Loading overlay ──────────────────────────────────── */
.overlay {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
}

.spinner {
    width: 36px;
    height: 36px;
    border: 3px solid #e2e8f0;
    border-top-color: #2563eb;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

.overlay-text {
    margin: 0;
    font-size: 14px;
    color: #64748b;
}

/* ── Success screen ───────────────────────────────────── */
.screen-success {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    text-align: center;
    padding: 24px;
}

.success-icon {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: #22c55e;
    color: #fff;
    font-size: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.success-title {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: #0f172a;
}

.success-sub {
    margin: 0;
    font-size: 13px;
    color: #64748b;
}

/* ── Form ─────────────────────────────────────────────── */
.form {
    width: 100%;
    max-width: 360px;
    padding: 24px;
    background: #fff;
    border-radius: 10px;
    box-shadow: 0 1px 4px rgba(0,0,0,.08);
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.form-title {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    color: #0f172a;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.label {
    font-size: 13px;
    font-weight: 500;
    color: #374151;
}

.required {
    color: #ef4444;
}

.input {
    padding: 8px 10px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    font-size: 14px;
    color: #111827;
    outline: none;
    transition: border-color 0.15s;
}

.input:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37,99,235,.15);
}

.input-error {
    border-color: #ef4444;
}

.error-text {
    margin: 0;
    font-size: 12px;
    color: #ef4444;
}

.api-error {
    margin: 0;
    font-size: 13px;
    color: #b91c1c;
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 6px;
    padding: 8px 10px;
}

.btn-submit {
    padding: 9px 0;
    background: #2563eb;
    color: #fff;
    font-size: 14px;
    font-weight: 500;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.15s;
}

.btn-submit:hover {
    background: #1d4ed8;
}

.btn-submit:active {
    background: #1e40af;
}
</style>
