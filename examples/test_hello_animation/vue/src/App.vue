<template>
  <main role="main" aria-label="Hello World Widget">
    <div class="container">

      <h1 class="hello-text" :class="{ visible: is_visible }" aria-live="polite">
        Hello, World!
      </h1>

      <p class="sub-text" :class="{ visible: is_visible }">
        Zoho CRM Widget is working.
      </p>

      <button
        class="btn-close"
        :class="{ visible: is_visible }"
        @click="handle_close"
        aria-label="Close widget"
      >
        Close
      </button>

    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const is_visible = ref(false)

// 50ms delay lets browser paint the initial opacity:0 state
// before the transition animates — without it there is no animation
onMounted(() => {
    setTimeout(() => {
        is_visible.value = true
    }, 50)
})

function handle_close() {
    store.dispatch('close_widget')
}
</script>

<style scoped>
* { box-sizing: border-box; margin: 0; padding: 0; }

/* Fill the CRM iframe exactly — no scrollbar */
:global(html), :global(body), :global(#app) {
    height: 100%;
    overflow: hidden;
}

main {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: #ffffff;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    text-align: center;
    padding: 40px 24px;
}

/* Start: invisible + shifted down 12px */
.hello-text,
.sub-text,
.btn-close {
    opacity: 0;
    transform: translateY(12px);
    transition: opacity 1s ease, transform 1s ease;
}

/* End: fully visible, original position */
.hello-text.visible,
.sub-text.visible,
.btn-close.visible {
    opacity: 1;
    transform: translateY(0);
}

/* Stagger — each element fades in after the previous */
.sub-text  { transition-delay: 0.2s; }
.btn-close { transition-delay: 0.4s; }

.hello-text { font-size: 32px; font-weight: 700; color: #1a73e8; }
.sub-text   { font-size: 15px; color: #555; }

.btn-close {
    margin-top: 8px;
    padding: 8px 28px;
    background: #1a73e8;
    color: #fff;
    border: none;
    border-radius: 4px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: opacity 1s ease, transform 1s ease, background 0.15s ease;
}

.btn-close:hover { background: #1558b0; }
</style>
