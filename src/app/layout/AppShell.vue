<script setup>
import { nextTick, useTemplateRef, watch } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { site } from '../config/site.js'
import { navigation } from '../config/navigation.js'

const route = useRoute()
const main = useTemplateRef             ('main')
watch(() => route.path, async () => {
  await nextTick()
  main.value?.focus({ preventScroll: true })
})
</script>

<template>
  <a class="skip-link" href="#main-content">Pular para o conteúdo</a>
  <header class="site-header">
    <div class="shell header-inner">
      <RouterLink class="brand" :to="{ name: 'home' }" :aria-label="site.shortName + ', início'">
        <span class="brand-icon" aria-hidden="true"></span>
        <span>{{ site.shortName }}</span>
      </RouterLink>
      <nav class="nav" aria-label="Principal">
        <RouterLink v-for="item in navigation" :key="item.name" :to="{ name: item.name }">{{ item.label }}</RouterLink>
      </nav>
      <a class="source-link" :href="site.repositoryUrl"><FontAwesomeIcon :icon="faGithub" aria-hidden="true" /> GitHub <span aria-hidden="true">↗</span></a>
    </div>
  </header>
  <main id="main-content" ref="main" tabindex="-1">
    <RouterView />
  </main>
  <footer class="site-footer">
    <div class="shell footer-inner">
      <span>{{ site.name }}</span>
      <a :href="site.ownerUrl">Mantido por {{ site.owner }} <span aria-hidden="true">↗</span></a>
    </div>
  </footer>
</template>
