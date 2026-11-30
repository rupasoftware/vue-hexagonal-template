<script setup>
import { inject, nextTick, reactive, shallowRef, useTemplateRef } from 'vue'
import { contactLimits } from '../domain/contactMessage.js'

import { contactSubmitKey } from './contactInjection.js'

const contact = inject(contactSubmitKey)
if (!contact) throw new Error('Contact submission was not configured')

const fields = reactive                ({ name: '', email: '', message: '' })
const pending = shallowRef(false)
const result = shallowRef               ()
const form = useTemplateRef                 ('form')

async function handleSubmit() {
  if (!contact || pending.value) return

  pending.value = true
  result.value = undefined
  try {
    const outcome = await contact.submit(fields)
    result.value = outcome
    if (outcome.status === 'sent') Object.assign(fields, { name: '', email: '', message: '' })
    if (outcome.status === 'invalid') {
      await nextTick()
      form.value?.querySelector             ('[aria-invalid="true"]')?.focus()
    }
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <section class="shell inner-page contact-grid" data-enter>
    <div>
      <p class="kicker"><span></span> FORMULÁRIO DE CONTATO</p>
      <h1>Contato</h1>
      <p class="lead">Conte um pouco sobre o seu projeto.</p>
      <p v-if="contact.preview" class="notice">Modo de prévia. Os dados preenchidos ficam nesta página.</p>
    </div>
    <form ref="form" class="contact-form" novalidate @submit.prevent="handleSubmit">
      <div class="field">
        <label for="name">Nome</label>
        <input id="name" v-model="fields.name" autocomplete="name" required :maxlength="contactLimits.name"
               :aria-invalid="result?.status === 'invalid' && !!result.errors.name"
               :aria-describedby="result?.status === 'invalid' && result.errors.name ? 'name-error' : undefined" :readonly="pending">
        <small v-if="result?.status === 'invalid' && result.errors.name" id="name-error" class="error">{{ result.errors.name }}</small>
      </div>
      <div class="field">
        <label for="email">E-mail</label>
        <input id="email" v-model="fields.email" type="email" autocomplete="email" required :maxlength="contactLimits.email"
               :aria-invalid="result?.status === 'invalid' && !!result.errors.email"
               :aria-describedby="result?.status === 'invalid' && result.errors.email ? 'email-error' : undefined" :readonly="pending">
        <small v-if="result?.status === 'invalid' && result.errors.email" id="email-error" class="error">{{ result.errors.email }}</small>
      </div>
      <div class="field">
        <label for="message">Mensagem</label>
        <textarea id="message" v-model="fields.message" rows="5" required :maxlength="contactLimits.message"
                  :aria-invalid="result?.status === 'invalid' && !!result.errors.message"
                  :aria-describedby="result?.status === 'invalid' && result.errors.message ? 'message-error' : undefined" :readonly="pending"></textarea>
        <small v-if="result?.status === 'invalid' && result.errors.message" id="message-error" class="error">{{ result.errors.message }}</small>
      </div>
      <button class="button primary" type="submit" :disabled="pending">
        {{ pending ? 'Enviando…' : contact.preview ? 'Validar mensagem' : 'Enviar mensagem' }} <span aria-hidden="true">→</span>
      </button>
      <div role="status">
        <p v-if="result?.status === 'sent'" class="feedback">Mensagem enviada.</p>
        <p v-if="result?.status === 'preview'" class="feedback">Mensagem válida. Nenhum dado foi enviado.</p>
        <p v-if="result?.status === 'failed'" class="feedback error">Não foi possível enviar a mensagem. Tente novamente.</p>
      </div>
    </form>
  </section>
</template>
