import { WHATSAPP_GENERAL } from '../lib/whatsapp'

export default function WhatsAppLink({ href = WHATSAPP_GENERAL, className, children }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}
