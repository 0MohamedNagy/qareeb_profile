import { useEffect, useRef } from 'react'
import { useContent } from '../content/context.js'
import { clamp, onScrollFrame, useReducedMotion, useReveal } from '../lib/motion.js'
import Picture from './Picture.jsx'

function Point({ index, title, text, icon }) {
  const ref = useReveal()
  return (
    <li className="point reveal" ref={ref} style={{ '--i': index }}>
      <span className="point__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <Picture className="point__icon" src={icon} />
      {title && <h3>{title}</h3>}
      {text && <p>{text}</p>}
    </li>
  )
}

export default function About({ lang }) {
  const { about, profile } = useContent()
  const t = about[lang]
  const lines = useRef(null)
  const body = useReveal()
  const still = useReducedMotion()

  // Each large line fills with colour as it travels up the screen.
  useEffect(() => {
    if (still) return undefined
    const items = [...lines.current.children]
    const stop = onScrollFrame(() => {
      const view = window.innerHeight
      const tops = items.map((item) => item.getBoundingClientRect().top)
      items.forEach((item, i) => {
        item.style.setProperty('--p', clamp((view * 0.92 - tops[i]) / (view * 0.34)).toFixed(3))
      })
    })
    return () => {
      stop()
      items.forEach((item) => item.style.removeProperty('--p'))
    }
  }, [still, t.title])

  return (
    <section className="section about tone-b" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <p className="label">{t.label}</p>
        <h2 id="about-title" className="about__title" ref={lines}>
          {t.title.filter(Boolean).map((line, index) => <span key={index}>{line} </span>)}
        </h2>

        <div className="about__grid">
          <Picture className="about__photo" src={profile.photo} alt={profile.name[lang]} />
          <div className="about__body reveal" ref={body}>
            {t.body.filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          <ul className="points">
            {t.points.filter((p) => p.title || p.text || p.icon).map((point, index) => <Point key={index} index={index} {...point} />)}
          </ul>
        </div>
      </div>
    </section>
  )
}
