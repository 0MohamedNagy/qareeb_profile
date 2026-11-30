import { useEffect, useRef, useState } from 'react'
import { useContent } from '../content/context.js'
import { sectionNumber } from '../lib/sections.js'
import { fit } from '../lib/fit.js'
import { clamp, onScrollFrame } from '../lib/motion.js'
import { imageUrl, shortUrl, webUrl } from '../lib/url.js'
import Backdrop from './Backdrop.jsx'
import Icon from './Icon.jsx'
import Picture from './Picture.jsx'
import { Eyebrow } from './SectionHead.jsx'

/** A pinned title column beside role cards that stack; a dot follows the scroll down the line. */
export default function Experience({ lang }) {
  const content = useContent()
  const { experience, experienceText, stats } = content
  const t = experienceText[lang]
  const list = useRef(null)
  const [active, setActive] = useState(0)
  const numbers = [
    stats[0]?.value && { icon: 'calendar', value: stats[0].value, label: stats[0][lang] },
    experience.length > 0 && t.companies && { icon: 'building', value: String(experience.length), label: t.companies },
  ].filter(Boolean)

  useEffect(() => {
    const el = list.current
    return onScrollFrame(() => {
      const line = window.innerHeight * 0.6
      const box = el.getBoundingClientRect()
      el.style.setProperty('--p', clamp((line - box.top) / box.height).toFixed(4))
      const tops = [...el.querySelectorAll('.job')].map((job) => job.getBoundingClientRect().top)
      setActive(Math.max(0, tops.findLastIndex((top) => top <= line)))
    })
  }, [])

  return (
    <section className="section experience tone-b backdrop-host" id="experience" aria-labelledby="experience-title">
      <Backdrop variant="shapes" />
      <div className="wrap experience__grid">
        <div className="experience__side fit">
          <Eyebrow number={sectionNumber(content, 'experience')}>{t.label}</Eyebrow>
          <h2 id="experience-title" style={fit(t.title)}>{t.title}</h2>
          {numbers.length > 0 && (
            <dl className="minis">
              {numbers.map((item, index) => (
                <div key={index}>
                  <dt><bdi dir="ltr">{item.value}</bdi></dt>
                  <dd><Icon name={item.icon} />{item.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="timeline" ref={list}>
          <div className="timeline__rail" aria-hidden="true">
            <i className="timeline__fill" />
            <i className="timeline__marker" />
          </div>
          <ol>
            {experience.map((job, i) => {
              const item = job[lang]
              return (
                <li className="job" data-tilt="" key={i} data-active={i === active} style={{ '--i': i }}>
                  <div className="job__top">
                    <span className="job__tile" aria-hidden="true">
                      {imageUrl(job.logo) ? <Picture src={job.logo} /> : [...(job.company ?? '')][0]}
                    </span>
                    <p className="job__chips">
                      {job.current && t.now && <span className="chip chip--now"><Icon name="clock" />{t.now}</span>}
                      {item.type && <span className="chip"><Icon name="briefcase" />{item.type}</span>}
                    </p>
                  </div>
                  <h3><bdi>{job.company}</bdi></h3>
                  {item.role && <p className="job__role">{item.role}</p>}
                  {item.about && <p className="job__about">{item.about}</p>}
                  {item.points?.some(Boolean) && (
                    <ul className="ticks">{item.points.filter(Boolean).map((point, n) => <li key={n}><Icon name="check" />{point}</li>)}</ul>
                  )}
                  {webUrl(job.url) && (
                    <a className="job__link" href={job.url} target="_blank" rel="noreferrer">
                      <Icon name="globe" />
                      <bdi dir="ltr">{shortUrl(job.url).split('/')[0]}</bdi><Icon name="out" />
                    </a>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
