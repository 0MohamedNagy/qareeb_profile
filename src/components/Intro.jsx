import { useState } from 'react'
import { useContent } from '../content/context.js'
import { reduced } from '../lib/motion.js'
import Mark from './Mark.jsx'

/** A short curtain on arrival. Skipped for deep links and reduced motion; never blocks clicks. */
export default function Intro({ lang }) {
  const { profile } = useContent()
  const [show, setShow] = useState(() => !reduced() && !window.location.hash)
  if (!show) return null

  return (
    <div
      className="intro"
      aria-hidden="true"
      onAnimationEnd={(event) => event.target === event.currentTarget && setShow(false)}
    >
      <div className="intro__inner">
        <Mark />
        <span>{profile.name[lang]}</span>
      </div>
    </div>
  )
}
