import { createStore } from 'vuex'

export const store = createStore({
    state: {
        module: null,
        record_id: null,
        button_position: null,
        loading: false,
        api_error: null
    },
    getters: {
        module:          state => state.module,
        record_id:       state => state.record_id,
        button_position: state => state.button_position,
        loading:         state => state.loading,
        api_error:       state => state.api_error
    },
    mutations: {
        set_module(state, v)          { state.module = v },
        set_record_id(state, v)       { state.record_id = v },
        set_button_position(state, v) { state.button_position = v },
        set_loading(state, v)         { state.loading = v },
        set_api_error(state, msg)     { state.api_error = msg },
        clear_api_error(state)        { state.api_error = null }
    },
    actions: {
        // Always use ZOHO.CRM.UI.Popup.close() — never window.close()
        async close_widget() {
            try { await ZOHO.CRM.UI.Popup.close() }
            catch (e) { console.error('close_widget failed:', e) }
        }
    }
})
