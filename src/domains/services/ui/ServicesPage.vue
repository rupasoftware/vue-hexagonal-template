<script setup>
import { RouterLink } from 'vue-router'
import { services } from '../domain/services.js'
</script>

<template>
  <section class="shell inner-page" data-enter>
    <p class="kicker"><span></span> CATÁLOGO DE EXEMPLO</p>
    <h1>Serviços</h1>
    <p class="lead">Uma estrutura para apresentar o que sua empresa oferece.</p>
    <div class="service-list">
      <article v-for="service in services" :key="service.id" class="service-row">
        <h2>{{ service.title }}</h2>
        <p>{{ service.description }}</p>
      </article>
    </div>
    <RouterLink class="button primary" :to="{ name: 'contact' }">Entrar em contato <span aria-hidden="true">→</span></RouterLink>
  </section>
</template>
