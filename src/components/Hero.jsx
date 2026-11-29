import AnchorLink from './AnchorLink'
import WhatsAppLink from './WhatsAppLink'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__column">
          <h1 id="hero-title">خدمتك قريبة من الناس</h1>
          <p className="lead">
            قريب منصة محلية هتجمع الخدمات والأعمال والمنتجات والفرص القريبة في مكان واحد. لو بتقدّم
            خدمة أو عندك نشاط، سجّل بياناتك.
          </p>
          <div className="hero__actions">
            <AnchorLink to="register" focusId="register-title" className="button button--primary">
              سجّل نشاطك
            </AnchorLink>
            <WhatsAppLink className="text-link">اسأل على واتساب</WhatsAppLink>
          </div>
          <p className="muted small">المنصة هتكون مجانية للي بيدوّر على خدمة.</p>
        </div>
      </div>
    </section>
  )
}
