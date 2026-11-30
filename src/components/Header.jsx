import { useEffect, useRef } from 'react'
import { HEADER } from '../content/site'
import { clamp, onScrollFrame } from '../lib/motion'
import AnchorLink from './AnchorLink'
import Logo from './Logo'

export default function Header() {
  const header = useRef(null)
  const progress = useRef(null)

  useEffect(
    () =>
      onScrollFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        progress.current.style.transform = `scaleX(${max > 0 ? clamp(window.scrollY / max) : 0})`
        header.current.dataset.scrolled = window.scrollY > 8
        const link = header.current.querySelector('a[href="#services"]')
        const top = document.getElementById('services').getBoundingClientRect().top
        if (top <= window.innerHeight * 0.4) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      }),
    [],
  )

  return (
    <>
      <div ref={progress} className="progress" aria-hidden="true" />
      <header ref={header} className="header">
        <div className="header__row glass">
          <AnchorLink to="top" className="header__logo">
            <Logo />
          </AnchorLink>
          <nav aria-label={HEADER.navLabel}>
            <AnchorLink to="services" focusId="services-title" className="nav__link">
              {HEADER.services}
            </AnchorLink>
          </nav>
          <AnchorLink to="demo" className="button button--primary button--small">
            {HEADER.cta}
          </AnchorLink>
        </div>
      </header>
    </>
  )
}
