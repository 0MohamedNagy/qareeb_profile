import { useContent } from '../content/context.js'
import { useState } from 'react'
import { sectionNumber } from '../lib/sections.js'
import { fit } from '../lib/fit.js'
import { useReveal } from '../lib/motion.js'
import { pointIcon } from '../lib/iconFor.js'
import { imageUrl } from '../lib/url.js'
import Backdrop from './Backdrop.jsx'
import Icon from './Icon.jsx'
import Journey from './Journey.jsx'
import Picture from './Picture.jsx'
import { Eyebrow } from './SectionHead.jsx'
import { useLines } from '../lib/lines.js'

/** The introduction, then the way of working as something to try, then what stands behind it. */
export default function About({ lang }) {
  const content = useContent()
  const t = content.about[lang]
  const intro = useReveal()
  const more = useReveal()
  const [open, setOpen] = useState(0)
  const title = t.title.filter(Boolean)
  useLines(intro, title.join(' '))
  const [lead, ...rest] = t.body.filter(Boolean)
  const facts = (t.facts ?? []).filter((fact) => fact.value)
  const points = t.points.filter((p) => p.title || p.text || p.icon)
  const point = points[open] ?? points[0]

  return (
    <section className="section about tone-b backdrop-host" id="about" aria-labelledby="about-title">
      <Backdrop variant="shapes" />
      <div className="wrap">
        <div className="about__intro rise-head" ref={intro}>
          <Eyebrow number={sectionNumber(content, 'about')}>{t.label}</Eyebrow>
          <h2 id="about-title" style={fit(...title)}>
            {title.map((word, index) => <span key={index}><span className="word">{word}</span> </span>)}
          </h2>
          <div className="about__body">
            {lead && <p>{lead}</p>}
            {rest.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        </div>

        <Journey journey={t.journey} words={title} lang={lang} />

        {(point || facts.length > 0) && (
          <div className="about__more reveal" ref={more}>
            {point && (
              <div className="strengths">
                <ul>
                  {points.map((item, index) => (
                    <li key={index}>
                      <button type="button" aria-pressed={item === point} onClick={() => setOpen(index)}>
                        {imageUrl(item.icon)
                          ? <Picture className="strengths__image" src={item.icon} />
                          : <Icon name={pointIcon(item.title, item.text)} />}
                        {item.title}
                      </button>
                    </li>
                  ))}
                </ul>
                <div aria-live="polite"><p key={open}>{point.text}</p></div>
              </div>
            )}
            {facts.length > 0 && (
              <dl className="facts">
                {facts.map((fact, index) => (
                  <div key={index}>
                    <dt style={fit(fact.value)}><bdi>{fact.value}</bdi></dt>
                    <dd>{fact.label}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
