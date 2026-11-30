<script setup>
import { RouterLink } from 'vue-router'
import { services } from '../domain/services.js'
</script>

<template>
  <section class="shell inner-page" data-enter>
    <p class="kicker"><span></span> SAMPLE CATALOG</p>
    <h1>Services</h1>
    <p class="lead">A starting point for showing what your business offers.</p>
    <div class="service-list">
      <article v-for="service in services" :key="service.id" class="service-row">
        <h2>{{ service.title }}</h2>
        <p>{{ service.description }}</p>
      </article>
    </div>
    <RouterLink class="button primary" :to="{ name: 'contact' }">Get in touch <span aria-hidden="true">→</span></RouterLink>
  </section>
</template>
