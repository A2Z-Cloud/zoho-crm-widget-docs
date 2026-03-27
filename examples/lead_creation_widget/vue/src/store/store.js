import { createStore } from 'vuex'

export const store = createStore({
    state: {
        module: '',
        record_id: '',
        button_position: '',
        is_loading: false,
        is_success: false,
        api_error: '',
    },

    getters: {
        module:          state => state.module,
        record_id:       state => state.record_id,
        button_position: state => state.button_position,
        is_loading:      state => state.is_loading,
        is_success:      state => state.is_success,
        api_error:       state => state.api_error,
    },

    mutations: {
        set_module(state, value)          { state.module          = value },
        set_record_id(state, value)       { state.record_id       = value },
        set_button_position(state, value) { state.button_position = value },
        set_loading(state, value)         { state.is_loading      = value },
        set_success(state, value)         { state.is_success      = value },
        set_api_error(state, value)       { state.api_error       = value },
    },

    actions: {
        async create_lead({ commit }, { name, email }) {
            commit('set_loading', true)
            commit('set_api_error', '')
            try {
                const record = await ZOHO.CRM.API.insertRecord({
                    Entity: 'Leads',
                    APIData: {
                        Last_Name: name,
                        Email:     email,
                    },
                })
                if (record?.data?.[0]?.code === 'SUCCESS') {
                    commit('set_success', true)
                } else {
                    const msg = record?.data?.[0]?.message || 'Failed to create lead.'
                    commit('set_api_error', msg)
                }
            } catch (err) {
                commit('set_api_error', 'An unexpected error occurred.')
            } finally {
                commit('set_loading', false)
            }
        },
    },
})
