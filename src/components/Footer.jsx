import { FOOTER, HEADER } from '../content/site'
import AnchorLink from './AnchorLink'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <Logo />
        <p>{FOOTER.line}</p>
        <nav aria-label={FOOTER.navLabel} className="footer__nav">
          <AnchorLink to="services" focusId="services-title" className="nav__link">
            {HEADER.services}
          </AnchorLink>
          <AnchorLink to="demo" className="nav__link">
            {HEADER.demo}
          </AnchorLink>
        </nav>
        <p>{FOOTER.rights(new Date().getFullYear())}</p>
      </div>
    </footer>
  )
}
