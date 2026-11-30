<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="shell inner-page" data-enter>
    <p class="kicker"><span></span> 404</p>
    <h1>Page not found.</h1>
    <p class="lead">The address may have changed or been entered incorrectly.</p>
    <RouterLink class="button primary" :to="{ name: 'home' }">Back to home <span aria-hidden="true">→</span></RouterLink>
  </section>
</template>
