/** @typedef {{ name: string, email: string, message: string }} ContactMessage */

export const contactLimits = { name: 120, email: 254, message: 2000 }

/** @param {ContactMessage} input */
export function validateContact(input                ) {
  const message = {
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
  }
  const errors                = {}

  if (!message.name || message.name.length > contactLimits.name) {
    errors.name = 'Informe um nome com até 120 caracteres.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message.email) || message.email.length > contactLimits.email) {
    errors.email = 'Informe um e-mail válido.'
  }
  if (message.message.length < 10 || message.message.length > contactLimits.message) {
    errors.message = 'Escreva entre 10 e 2.000 caracteres.'
  }
  return { message, errors }
}
