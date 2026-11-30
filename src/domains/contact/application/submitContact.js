import { validateContact } from '../domain/contactMessage.js'

/** @param {import('./contactGateway.js').ContactGateway} gateway */
export function createSubmitContact(gateway                ) {
  return async (input                )                         => {
    const { message, errors } = validateContact(input)
    if (Object.keys(errors).length) return { status: 'invalid', errors }

    try {
      return { status: await gateway.deliver(message) }
    } catch {
      return { status: 'failed' }
    }
  }
}
