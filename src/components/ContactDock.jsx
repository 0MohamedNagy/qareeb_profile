import { useEffect, useState } from 'react'
import { useContent } from '../content/context.js'
import { onScrollFrame } from '../lib/motion.js'
import Icon from './Icon.jsx'

/** Phones: a way to the contact form that stays under the thumb, and leaves once the form is there. */
export default function ContactDock({ lang, home }) {
  const { hero } = useContent()
  const label = hero[lang].secondary
  const [show, setShow] = useState(false)

  useEffect(
    () =>
      onScrollFrame(() => {
        // From the form down to the end of the page the button would only be in the way.
        const end = document.querySelector('#contact, .footer')
        const there = end && end.getBoundingClientRect().top < window.innerHeight * 0.9
        setShow(window.scrollY > window.innerHeight * 0.8 && !there)
      }),
    [home],
  )

  if (!label) return null
  return (
    <aside className="dock" aria-label={label} data-show={show}>
      <a className="button button--solid" href={home ? '#contact' : '/#contact'}>
        <Icon name="chat" />{label}
      </a>
    </aside>
  )
}
