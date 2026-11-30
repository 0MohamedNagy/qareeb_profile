import { useState } from 'react'
import { useContent } from '../content/context.js'
import { reduced } from '../lib/motion.js'
import Mark from './Mark.jsx'

/** The entrance on arriving at the home page. Skipped for deep links and reduced motion; never blocks clicks. */
export default function Intro({ lang }) {
  const { profile } = useContent()
  const [show, setShow] = useState(() => !reduced() && !window.location.hash && window.location.pathname === '/')
  if (!show) return null
  const [first = '', ...rest] = (profile.name[lang] ?? '').split(' ')

  return (
    <div
      className="intro"
      aria-hidden="true"
      onAnimationEnd={(event) => event.target === event.currentTarget && setShow(false)}
    >
      <div className="intro__inner">
        <Mark />
        <p><span>{first}</span> <span>{rest.join(' ')}</span></p>
        <i />
      </div>
    </div>
  )
}
