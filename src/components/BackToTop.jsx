import { useEffect, useRef, useState } from 'react'
import { useContent } from '../content/context.js'
import { clamp, onScrollFrame } from '../lib/motion.js'
import { scrollToTop } from '../lib/smooth.js'
import Icon from './Icon.jsx'

export default function BackToTop({ lang }) {
  const { ui } = useContent()
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(
    () =>
      onScrollFrame(() => {
        const room = document.documentElement.scrollHeight - window.innerHeight
        ref.current.style.setProperty('--p', clamp(window.scrollY / (room || 1)).toFixed(4))
        // On narrow or short screens it would sit on top of the contact form.
        const form = window.innerWidth < 992 || window.innerHeight < 500
          ? document.querySelector('#contact')?.getBoundingClientRect()
          : null
        const covering = form && form.top < window.innerHeight && form.bottom > window.innerHeight * 0.5
        setShow(window.scrollY > window.innerHeight * 0.6 && !covering)
      }),
    [],
  )

  const up = () => {
    // The button hides at the top, so hand keyboard focus to the start of the page.
    document.querySelector('.header .brand')?.focus({ preventScroll: true })
    scrollToTop()
  }

  return (
    <button ref={ref} type="button" className="to-top" data-show={show} aria-label={ui[lang].top} title={ui[lang].top} onClick={up}>
      <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <circle className="to-top__track" cx="24" cy="24" r="21" />
        <circle className="to-top__ring" cx="24" cy="24" r="21" pathLength="1" />
      </svg>
      <Icon name="up" />
    </button>
  )
}
