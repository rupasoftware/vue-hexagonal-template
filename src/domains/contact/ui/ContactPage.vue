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
      <p class="kicker"><span></span> CONTACT FORM</p>
      <h1>Contact</h1>
      <p class="lead">Tell us a little about your project.</p>
      <p v-if="contact.preview" class="notice">Preview mode. The information you enter stays on this page.</p>
    </div>
    <form ref="form" class="contact-form" novalidate @submit.prevent="handleSubmit">
      <div class="field">
        <label for="name">Name</label>
        <input id="name" v-model="fields.name" autocomplete="name" required :maxlength="contactLimits.name"
               :aria-invalid="result?.status === 'invalid' && !!result.errors.name"
               :aria-describedby="result?.status === 'invalid' && result.errors.name ? 'name-error' : undefined" :readonly="pending">
        <small v-if="result?.status === 'invalid' && result.errors.name" id="name-error" class="error">{{ result.errors.name }}</small>
      </div>
      <div class="field">
        <label for="email">Email</label>
        <input id="email" v-model="fields.email" type="email" autocomplete="email" required :maxlength="contactLimits.email"
               :aria-invalid="result?.status === 'invalid' && !!result.errors.email"
               :aria-describedby="result?.status === 'invalid' && result.errors.email ? 'email-error' : undefined" :readonly="pending">
        <small v-if="result?.status === 'invalid' && result.errors.email" id="email-error" class="error">{{ result.errors.email }}</small>
      </div>
      <div class="field">
        <label for="message">Message</label>
        <textarea id="message" v-model="fields.message" rows="5" required :maxlength="contactLimits.message"
                  :aria-invalid="result?.status === 'invalid' && !!result.errors.message"
                  :aria-describedby="result?.status === 'invalid' && result.errors.message ? 'message-error' : undefined" :readonly="pending"></textarea>
        <small v-if="result?.status === 'invalid' && result.errors.message" id="message-error" class="error">{{ result.errors.message }}</small>
      </div>
      <button class="button primary" type="submit" :disabled="pending">
        {{ pending ? 'Sending…' : contact.preview ? 'Validate message' : 'Send message' }} <span aria-hidden="true">→</span>
      </button>
      <div role="status">
        <p v-if="result?.status === 'sent'" class="feedback">Message sent.</p>
        <p v-if="result?.status === 'preview'" class="feedback">Message is valid. No data was sent.</p>
        <p v-if="result?.status === 'failed'" class="feedback error">Could not send your message. Please try again.</p>
      </div>
    </form>
  </section>
</template>
