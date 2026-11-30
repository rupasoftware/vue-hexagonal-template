<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="shell inner-page" data-enter>
    <p class="kicker"><span></span> 404</p>
    <h1>Página não encontrada.</h1>
    <p class="lead">O endereço pode ter mudado ou sido digitado incorretamente.</p>
    <RouterLink class="button primary" :to="{ name: 'home' }">Voltar ao início <span aria-hidden="true">→</span></RouterLink>
  </section>
</template>
