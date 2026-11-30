import { useEffect, useState } from 'react'
import { useContent } from '../content/context.js'
import { onScrollFrame } from '../lib/motion.js'
import Icon from './Icon.jsx'

// What the floating buttons must never sit on: demos, the picked-services bar, and anything that can be pressed.
const KEEP_CLEAR = '.case__stage, .system__view, .journey__phone, .build[data-picked]'
const CONTROLS = 'a[href], button, input, select, textarea, summary'

/** Whether the resting place of a fixed button (its slide-in offset aside) is over one of those. */
function covers(node) {
  const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } = node
  if (!width) return false
  const meets = (el) => {
    const box = el.getBoundingClientRect()
    return box.left < left + width && box.right > left && box.top < top + height && box.bottom > top
  }
  if ([...document.querySelectorAll(KEEP_CLEAR)].some(meets)) return true
  // Sample points across it. The box check skips links stretched over a whole card.
  for (let x = left + 2; x < left + width + 20; x += 22) {
    for (let y = top + 2; y < top + height + 20; y += 22) {
      const under = document.elementsFromPoint(Math.min(x, left + width - 2), Math.min(y, top + height - 2))
        .find((el) => !el.closest('.dock, .to-top'))
      const control = under?.closest(CONTROLS)
      if (control && meets(control)) return true
    }
  }
  return false
}

/**
 * Phones: a way to the contact form that stays under the thumb. It leaves once the form is there.
 * It and the back-to-top button also step aside while they would cover a demo or a button.
 */
export default function ContactDock({ lang, home }) {
  const { hero } = useContent()
  const label = hero[lang].secondary
  const [show, setShow] = useState(false)

  useEffect(() => {
    const check = () => {
      // From the form down to the end of the page the button would only be in the way.
      const end = document.querySelector('#contact, .footer')
      const there = end && end.getBoundingClientRect().top < window.innerHeight * 0.9
      setShow(window.scrollY > window.innerHeight * 0.8 && !there)
      const narrow = window.innerWidth < 992
      for (const node of document.querySelectorAll('.dock, .to-top')) node.toggleAttribute('data-covering', narrow && covers(node))
    }
    // A press can move things under the buttons without any scrolling, and cards finish arriving after
    // a scroll ends: look again once it has settled.
    let later = 0
    const settle = () => {
      clearTimeout(later)
      later = setTimeout(check, 700)
    }
    document.addEventListener('click', settle)
    const stop = onScrollFrame(() => {
      check()
      settle()
    })
    return () => {
      stop()
      clearTimeout(later)
      document.removeEventListener('click', settle)
    }
  }, [home])

  if (!label) return null
  return (
    <aside className="dock" aria-label={label} data-show={show}>
      <a className="button button--solid" href={home ? '#contact' : '/#contact'}>
        <Icon name="chat" />{label}
      </a>
    </aside>
  )
}
