import { useEffect, useRef } from 'react'
import { useContent } from '../content/context.js'
import { clamp, onScrollFrame, useReducedMotion } from '../lib/motion.js'
import HeroObject from './HeroObject.jsx'
import Icon from './Icon.jsx'

export default function Hero({ lang }) {
  const { hero, stats, ui } = useContent()
  const t = hero[lang]
  const ref = useRef(null)
  const still = useReducedMotion()
  const shown = stats.filter((stat) => stat.value)

  // --s goes 0 to 1 while the hero leaves the screen.
  useEffect(() => {
    const el = ref.current
    if (still) return undefined
    const stop = onScrollFrame(() => {
      const box = el.getBoundingClientRect()
      el.style.setProperty('--s', clamp(-box.top / (box.height * 0.75)).toFixed(3))
    })
    return () => {
      stop()
      el.style.removeProperty('--s')
    }
  }, [still])

  return (
    <section className="hero tone-a" id="top" aria-labelledby="hero-title" ref={ref}>
      <div className="wrap hero__grid">
        <div className="hero__copy">
          {t.eyebrow && <p className="hero__eyebrow enter" style={{ '--d': 0 }}>{t.eyebrow}</p>}
          <h1 id="hero-title" className="enter" style={{ '--d': 1 }}>{t.headline}</h1>
          <p className="hero__lead enter" style={{ '--d': 2 }}>{t.lead}</p>
          <div className="actions enter" style={{ '--d': 3 }}>
            <a className="button button--solid" href="#work">{t.primary}<Icon name="arrow" /></a>
            <a className="button" href="#contact">{t.secondary}</a>
          </div>
        </div>

        <HeroObject />

        <div className="hero__foot enter" style={{ '--d': 4 }}>
          <ul className="stats">
            {shown.map((stat, index) => (
              <li key={index}>
                <strong><bdi dir="ltr">{stat.value}</bdi></strong>
                <span>{stat[lang]}</span>
              </li>
            ))}
          </ul>
          <a className="cue" href="#about">
            <span>{ui[lang].scroll}</span>
            <i aria-hidden="true"><Icon name="down" /></i>
          </a>
        </div>
      </div>
    </section>
  )
}
