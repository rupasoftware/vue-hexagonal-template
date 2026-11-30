/**
 * @param {string} endpoint
 * @returns {import('../application/contactGateway.js').ContactGateway}
 */
export function createHttpContactGateway(endpoint        )                 {
  return {
    async deliver(message) {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message),
        signal: AbortSignal.timeout(10_000),
      })
      if (!response.ok) throw new Error('Contact endpoint returned an error')
      return 'sent'
    },
  }
}
