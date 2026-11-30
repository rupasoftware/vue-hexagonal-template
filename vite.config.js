import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

import { site } from './src/app/config/site.js'

const metadata = { SITE_LANGUAGE: site.language, SITE_DESCRIPTION: site.description, SITE_NAME: site.name }
const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }

export default defineConfig(({ command }) => ({
  plugins: [
    {
      name: 'site-metadata',
      transformIndexHtml: {
        order: 'pre',
        handler: (html) => html.replace(/%(SITE_[A-Z]+)%/g, (token, key) =>
          metadata[key]?.replace(/[&<>"']/g, (character) => htmlEntities[character]) ?? token),
      },
    },
    vue(),
    ...(command === 'serve' ? [vueDevTools()] : []),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
}))
