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
    errors.name = 'Enter a name of up to 120 characters.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message.email) || message.email.length > contactLimits.email) {
    errors.email = 'Enter a valid email address.'
  }
  if (message.message.length < 10 || message.message.length > contactLimits.message) {
    errors.message = 'Enter a message between 10 and 2,000 characters.'
  }
  return { message, errors }
}
