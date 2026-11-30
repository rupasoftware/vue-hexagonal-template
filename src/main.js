import { createApp } from 'vue'
import '@fontsource-variable/inter'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './shared/styles/main.scss'
import App from './app/layout/AppShell.vue'
import { router } from './app/router/index.js'
import { contactSubmitKey } from './domains/contact/ui/contactInjection.js'
import { createSubmitContact } from './domains/contact/application/submitContact.js'
import { createHttpContactGateway } from './domains/contact/adapters/httpContactGateway.js'
import { previewContactGateway } from './domains/contact/adapters/previewContactGateway.js'

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()
const gateway = endpoint ? createHttpContactGateway(endpoint) : previewContactGateway

const app = createApp(App)
app.provide(contactSubmitKey, {
  submit: createSubmitContact(gateway),
  preview: !endpoint,
})
app.use(router)

await router.isReady()
app.mount('#app')
