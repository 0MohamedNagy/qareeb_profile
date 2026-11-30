import { useEffect, useRef } from 'react'
import { useContent } from '../content/context.js'
import { clamp, onScrollFrame, useReducedMotion } from '../lib/motion.js'
import Icon from './Icon.jsx'
import PhoneStack from './PhoneStack.jsx'
import Picture from './Picture.jsx'

export default function Hero({ lang }) {
  const { hero, profile, stats, ui } = useContent()
  const t = hero[lang]
  const ref = useRef(null)
  const still = useReducedMotion()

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
          <p className="hero__name enter" style={{ '--d': 0 }}>
            <Picture className="hero__photo" src={profile.photo} />
            <strong>{profile.name[lang]}</strong>
            <span>{profile.title[lang]}</span>
          </p>
          <p className="label enter" style={{ '--d': 1 }}>{t.eyebrow}</p>
          <h1 id="hero-title" className="enter" style={{ '--d': 2 }}>{t.headline}</h1>
          <p className="hero__lead enter" style={{ '--d': 3 }}>{t.lead}</p>
          <div className="actions enter" style={{ '--d': 4 }}>
            <a className="button button--solid" href="#work">{t.primary}<Icon name="arrow" /></a>
            <a className="button" href="#contact">{t.secondary}</a>
          </div>
        </div>

        <PhoneStack />

        <ul className="stats enter" style={{ '--d': 5 }}>
          {stats.filter((stat) => stat.value).map((stat, index) => (
            <li key={index}>
              <strong><bdi dir="ltr">{stat.value}</bdi></strong>
              <span>{stat[lang]}</span>
            </li>
          ))}
        </ul>
      </div>
      <a className="hero__cue" href="#about">
        <span>{ui[lang].scroll}</span>
        <Icon name="down" />
      </a>
    </section>
  )
}
