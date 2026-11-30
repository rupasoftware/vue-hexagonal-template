<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowRight, faBriefcase, faCircleInfo, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { RouterLink } from 'vue-router'

const tiles = [
  { name: 'services', icon: faBriefcase, title: 'Serviços', detail: 'Um catálogo pronto para adaptar ao seu negócio.' },
  { name: 'about', icon: faCircleInfo, title: 'Sobre', detail: 'Uma página para apresentar o projeto e sua equipe.' },
  { name: 'contact', icon: faEnvelope, title: 'Contato', detail: 'Um formulário com validação e integração configurável.' },
]
</script>

<template>
  <section class="hero" data-enter>
    <div class="shell hero-grid">
      <div>
        <p class="kicker"><span></span> STARTER VUE 3</p>
        <h1>Seu próximo<br> projeto <em>Vue.</em></h1>
        <p class="lead">Quatro páginas prontas para adaptar. Uma arquitetura que mantém as regras do seu projeto independentes da interface.</p>
        <div class="actions">
          <RouterLink class="button primary" :to="{ name: 'services' }">Explorar páginas <FontAwesomeIcon :icon="faArrowRight" aria-hidden="true" /></RouterLink>
          <RouterLink class="button secondary" :to="{ name: 'about' }">Ver arquitetura</RouterLink>
        </div>
        <p class="stack">Vue 3 <span>·</span> JavaScript <span>·</span> Vite</p>
      </div>
      <div class="architecture" aria-label="Fluxo do formulário de contato">
        <div class="diagram-title"><span>FLUXO DE CONTATO</span><span>PORTAS E ADAPTADORES</span></div>
        <ol class="diagram">
          <li><span>01</span><strong>Interface Vue</strong><code>ContactPage</code></li>
          <li><span>02</span><strong>Caso de uso</strong><code>submitContact</code></li>
          <li class="diagram-core"><span>03</span><strong>Domínio</strong><code>ContactMessage</code></li>
          <li><span>04</span><strong>Porta de saída</strong><code>ContactGateway</code></li>
        </ol>
        <div class="diagram-adapters"><span>Prévia local</span><span>API HTTP</span></div>
      </div>
    </div>
  </section>
  <section class="shell section">
    <p class="kicker"><span></span> PÁGINAS DO STARTER</p>
    <h2>Comece pelo conteúdo.</h2>
    <div class="tile-grid">
      <RouterLink v-for="item in tiles" :key="item.name" class="tile" :to="{ name: item.name }">
        <FontAwesomeIcon class="tile-icon" :icon="item.icon" aria-hidden="true" />
        <h3>{{ item.title }} <span aria-hidden="true">↗</span></h3>
        <p>{{ item.detail }}</p>
      </RouterLink>
    </div>
  </section>
</template>
