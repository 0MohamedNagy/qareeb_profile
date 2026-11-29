import AnchorLink from './AnchorLink'

export default function Header() {
  return (
    <header className="header">
      <div className="container header__row">
        <AnchorLink to="top" className="header__logo">
          <img src="/brand/logo-horizontal.webp" alt="قريب Qareeb" width="106" height="40" />
        </AnchorLink>
        <AnchorLink to="register" focusId="register-title" className="button button--primary">
          سجّل نشاطك
        </AnchorLink>
      </div>
    </header>
  )
}
