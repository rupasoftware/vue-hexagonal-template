<script setup>
import { RouterLink } from 'vue-router'

const layers = [
  { title: 'Domínio', detail: 'Define os dados e valida as regras. Pode ser testado sem Vue ou navegador.' },
  { title: 'Aplicação', detail: 'Coordena o caso de uso e chama a porta de saída quando a mensagem é válida.' },
  { title: 'Adaptadores', detail: 'Implementam a porta de saída. O contato pode usar uma prévia local ou uma API HTTP.' },
]
</script>

<template>
  <section class="shell inner-page" data-enter>
    <p class="kicker"><span></span> SOBRE O STARTER</p>
    <h1>Regras do projeto<br>em código isolado.</h1>
    <p class="lead">A arquitetura hexagonal separa as decisões do projeto dos detalhes de interface e comunicação. O formulário mostra como as partes se conectam.</p>
    <div class="service-list">
      <article v-for="layer in layers" :key="layer.title" class="service-row">
        <h2>{{ layer.title }}</h2>
        <p>{{ layer.detail }}</p>
      </article>
    </div>
    <RouterLink class="button primary" :to="{ name: 'contact' }">Testar o formulário <span aria-hidden="true">→</span></RouterLink>
  </section>
</template>
