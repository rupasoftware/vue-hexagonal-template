<script setup>
import { RouterLink } from 'vue-router'

const layers = [
  { title: 'Domain', detail: 'Defines the data and enforces the rules. You can test it without Vue or a browser.' },
  { title: 'Application', detail: 'Runs the use case and calls the outbound port when the message is valid.' },
  { title: 'Adapters', detail: 'Implement the outbound port. The contact form can use a local preview or an HTTP API.' },
]
</script>

<template>
  <section class="shell inner-page" data-enter>
    <p class="kicker"><span></span> ABOUT THE STARTER</p>
    <h1>Keep business rules<br> separate.</h1>
    <p class="lead">Hexagonal architecture keeps business rules separate from the interface and network. The contact form shows how those pieces fit together.</p>
    <div class="service-list">
      <article v-for="layer in layers" :key="layer.title" class="service-row">
        <h2>{{ layer.title }}</h2>
        <p>{{ layer.detail }}</p>
      </article>
    </div>
    <RouterLink class="button primary" :to="{ name: 'contact' }">Try the contact form <span aria-hidden="true">→</span></RouterLink>
  </section>
</template>
