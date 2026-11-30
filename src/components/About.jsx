import { useEffect, useRef } from 'react'
import { useContent } from '../content/context.js'
import { clamp, onScrollFrame, useReducedMotion, useReveal } from '../lib/motion.js'
import Picture from './Picture.jsx'
import Portrait from './Portrait.jsx'

export default function About({ lang }) {
  const { about, profile } = useContent()
  const t = about[lang]
  const lines = useRef(null)
  const name = useRef(null)
  const body = useReveal()
  const facts = useReveal()
  const still = useReducedMotion()
  const [first = '', ...rest] = (profile.name[lang] ?? '').split(' ')

  // The staged lines fill with colour, and the two halves of the name slide together, on scroll.
  useEffect(() => {
    if (still) return undefined
    const items = [...lines.current.children]
    const word = name.current
    const stop = onScrollFrame(() => {
      const view = window.innerHeight
      const tops = items.map((item) => item.getBoundingClientRect().top)
      const top = word.getBoundingClientRect().top
      items.forEach((item, i) => {
        item.style.setProperty('--p', clamp((view * 0.94 - tops[i]) / (view * 0.3)).toFixed(3))
      })
      word.style.setProperty('--p', clamp((view - top) / (view * 0.55)).toFixed(3))
    })
    return () => {
      stop()
      items.forEach((item) => item.style.removeProperty('--p'))
      word.style.removeProperty('--p')
    }
  }, [still, t.title])

  const points = t.points.filter((p) => p.title || p.text || p.icon)

  return (
    <section className="section about tone-b" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about__top">
          <div>
            {t.label && <p className="label">{t.label}</p>}
            {/* The name moment is decoration: the header and the page title already say it. */}
            <p className="signature" ref={name} aria-hidden="true">
              <span>{first}</span>
              {rest.length > 0 && <span>{rest.join(' ')}</span>}
            </p>
            <p className="signature__title">{profile.title[lang]}</p>
            <h2 id="about-title" className="staged" ref={lines}>
              {t.title.filter(Boolean).map((line, index) => <span key={index}>{line} </span>)}
            </h2>
          </div>
          <Portrait photo={profile.photo} name={profile.name[lang]} lang={lang} />
        </div>

        <div className="about__grid">
          <div className="about__body reveal" ref={body}>
            {t.body.filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          {points.length > 0 && (
            <ul className="points">
              {points.map((point, index) => (
                <li className="point" key={index}>
                  <Picture className="point__icon" src={point.icon} />
                  {point.title && <h3>{point.title}</h3>}
                  {point.text && <p>{point.text}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>

        {t.facts?.some((fact) => fact.value) && (
          <dl className="facts reveal" ref={facts}>
            {t.facts.filter((fact) => fact.value).map((fact, index) => (
              <div key={index}>
                <dt><bdi>{fact.value}</bdi></dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}
