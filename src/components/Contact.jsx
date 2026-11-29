import { WHATSAPP_LOCAL } from '../lib/whatsapp'
import WhatsAppLink from './WhatsAppLink'

export default function Contact() {
  return (
    <section className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title">عندك سؤال؟</h2>
        <p>كلّمنا على واتساب.</p>
        <WhatsAppLink className="button button--secondary">
          <span>
            كلّمنا على واتساب — <bdi dir="ltr">{WHATSAPP_LOCAL}</bdi>
          </span>
        </WhatsAppLink>
      </div>
    </section>
  )
}
