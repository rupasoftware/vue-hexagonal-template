/**
 * @typedef {import('../domain/contactMessage.js').ContactMessage} ContactMessage
 * @typedef {'sent' | 'preview'} ContactDelivery
 * @typedef {{ deliver(message: ContactMessage): Promise<ContactDelivery> }} ContactGateway
 */

export {}
