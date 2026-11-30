// Lets another section put a starting message into the contact form.
export const PREFILL = 'ticket:prefill'
export const prefillTicket = (message) => window.dispatchEvent(new CustomEvent(PREFILL, { detail: message }))
