import { useEffect, useRef } from 'react'
import { useContent } from '../content/context.js'
import { sectionNumber } from '../lib/sections.js'
import { fit } from '../lib/fit.js'
import { clamp, onScrollFrame, useReducedMotion, useReveal } from '../lib/motion.js'
import { factIcon, pointIcon } from '../lib/iconFor.js'
import { imageUrl } from '../lib/url.js'
import Backdrop from './Backdrop.jsx'
import CodeCard from './CodeCard.jsx'
import Icon from './Icon.jsx'
import Picture from './Picture.jsx'
import { Eyebrow } from './SectionHead.jsx'

export default function About({ lang }) {
  const content = useContent()
  const { about } = content
  const t = about[lang]
  const lines = useRef(null)
  const numbers = useReveal()
  const body = useReveal()
  const cards = useReveal()
  const still = useReducedMotion()
  const title = t.title.filter(Boolean)
  const facts = (t.facts ?? []).filter((fact) => fact.value)
  const points = t.points.filter((p) => p.title || p.text || p.icon)

  // The giant lines slide in and take their colour as they scroll into view.
  useEffect(() => {
    if (still) return undefined
    const items = [...lines.current.children]
    const stop = onScrollFrame(() => {
      const view = window.innerHeight
      const tops = items.map((item) => item.getBoundingClientRect().top)
      items.forEach((item, i) => {
        item.style.setProperty('--p', clamp((view * 0.98 - tops[i]) / (view * 0.32)).toFixed(3))
      })
    })
    return () => {
      stop()
      items.forEach((item) => item.style.removeProperty('--p'))
    }
  }, [still, t.title])

  return (
    <section className="section about tone-b backdrop-host" id="about" aria-labelledby="about-title">
      <Backdrop variant="shapes" />
      <div className="wrap">
        <div className="about__top">
          <div className="about__intro fit">
            <Eyebrow number={sectionNumber(content, 'about')}>{t.label}</Eyebrow>
            <h2 id="about-title" className="giant" ref={lines} style={fit(...title)}>
              {title.map((line, index) => <span key={index}>{line} </span>)}
            </h2>
          </div>
          <div className="about__story reveal" ref={body}>
            <div className="about__body">
              {t.body.filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            <CodeCard />
          </div>
        </div>

        {facts.length > 0 && (
          <dl className="facts reveal" ref={numbers}>
            {facts.map((fact, index) => (
              <div className="facts__card" data-tilt="" key={index} style={{ '--i': index }}>
                <dt style={fit(fact.value)}><bdi>{fact.value}</bdi></dt>
                <dd><Icon name={factIcon(fact.label)} />{fact.label}</dd>
              </div>
            ))}
          </dl>
        )}

        {points.length > 0 && (
          <ul className="points reveal" ref={cards}>
            {points.map((point, index) => (
              <li data-tilt="" key={index} style={{ '--i': index }}>
                <span className="points__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                {imageUrl(point.icon)
                  ? <Picture className="point__icon" src={point.icon} />
                  : <Icon className="point__icon point__icon--line" name={pointIcon(point.title, point.text)} />}
                {point.title && <h3>{point.title}</h3>}
                {point.text && <p>{point.text}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
