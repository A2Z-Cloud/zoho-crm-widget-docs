import { createApp } from 'vue'
import App from './App.vue'
import { store } from './store/store.js'

// Register ALL listeners BEFORE init()
// init() triggers PageLoad — if called first you miss the event
ZOHO.embeddedApp.on("PageLoad", function(data) {
    store.commit('set_module', data.Entity)
    store.commit('set_record_id', data.EntityId)
    store.commit('set_button_position', data.ButtonPosition)
})

ZOHO.embeddedApp.init()

createApp(App).use(store).mount('#app')
