<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowRight, faBriefcase, faCircleInfo, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { RouterLink } from 'vue-router'

const tiles = [
  { name: 'services', icon: faBriefcase, title: 'Services', detail: 'A sample catalog you can adapt to your business.' },
  { name: 'about', icon: faCircleInfo, title: 'About', detail: 'Introduce your project and the people behind it.' },
  { name: 'contact', icon: faEnvelope, title: 'Contact', detail: 'A validated form with a configurable API integration.' },
]
</script>

<template>
  <section class="hero" data-enter>
    <div class="shell hero-grid">
      <div>
        <p class="kicker"><span></span> STARTER VUE 3</p>
        <h1>Your next<br> <em>Vue</em> project.</h1>
        <p class="lead">Four pages you can make your own, with business rules that live outside the interface.</p>
        <div class="actions">
          <RouterLink class="button primary" :to="{ name: 'services' }">Explore pages <FontAwesomeIcon :icon="faArrowRight" aria-hidden="true" /></RouterLink>
          <RouterLink class="button secondary" :to="{ name: 'about' }">See the architecture</RouterLink>
        </div>
        <p class="stack">Vue 3 <span>·</span> JavaScript <span>·</span> Vite</p>
      </div>
      <div class="architecture" aria-label="Contact form flow">
        <div class="diagram-title"><span>CONTACT FLOW</span><span>PORTS AND ADAPTERS</span></div>
        <ol class="diagram">
          <li><span>01</span><strong>Vue interface</strong><code>ContactPage</code></li>
          <li><span>02</span><strong>Use case</strong><code>submitContact</code></li>
          <li class="diagram-core"><span>03</span><strong>Domain</strong><code>ContactMessage</code></li>
          <li><span>04</span><strong>Outbound port</strong><code>ContactGateway</code></li>
        </ol>
        <div class="diagram-adapters"><span>Local preview</span><span>HTTP API</span></div>
      </div>
    </div>
  </section>
  <section class="shell section">
    <p class="kicker"><span></span> STARTER PAGES</p>
    <h2>Start with the content.</h2>
    <div class="tile-grid">
      <RouterLink v-for="item in tiles" :key="item.name" class="tile" :to="{ name: item.name }">
        <FontAwesomeIcon class="tile-icon" :icon="item.icon" aria-hidden="true" />
        <h3>{{ item.title }} <span aria-hidden="true">↗</span></h3>
        <p>{{ item.detail }}</p>
      </RouterLink>
    </div>
  </section>
</template>
