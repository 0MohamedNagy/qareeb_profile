import AnchorLink from './AnchorLink'
import WhatsAppLink from './WhatsAppLink'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>قريب Qareeb — منصة محلية للخدمات والأعمال</p>
        <ul className="footer__links">
          <li>
            <AnchorLink to="privacy" className="text-link">
              الخصوصية
            </AnchorLink>
          </li>
          <li>
            <WhatsAppLink className="text-link">واتساب</WhatsAppLink>
          </li>
        </ul>
        <p className="muted small">© {new Date().getFullYear()} قريب</p>
      </div>
    </footer>
  )
}
