import { useEffect, useRef, useState } from 'react'
import { studyIcon } from '../lib/iconFor.js'
import { useContent } from '../content/context.js'
import { sectionNumber } from '../lib/sections.js'
import { fit } from '../lib/fit.js'
import { clamp, onScrollFrame } from '../lib/motion.js'
import { imageUrl, shortUrl, webUrl } from '../lib/url.js'
import Backdrop from './Backdrop.jsx'
import Icon from './Icon.jsx'
import { Eyebrow } from './SectionHead.jsx'
import { useLines } from '../lib/lines.js'
import Words from './Words.jsx'
import { useReveal } from '../lib/motion.js'

/** The company's logo, or its first letter when there is none or it does not load. */
function Logo({ src, company = '' }) {
  const [failed, setFailed] = useState('')
  const url = imageUrl(src)
  const letter = [...company.replace(/^the\s+/i, '')][0]
  return (
    <span className="job__tile" aria-hidden="true">
      {url && failed !== url
        ? <img src={url} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(url)} />
        : letter}
    </span>
  )
}

/** A pinned title column beside the role cards; a dot follows the scroll down the line. */
export default function Experience({ lang }) {
  const content = useContent()
  const { education, educationText, experience, experienceText } = content
  const t = experienceText[lang]
  const list = useRef(null)
  const [active, setActive] = useState(0)
  const head = useReveal()
  useLines(head, t.title)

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
    <section className="section experience tone-a backdrop-host" id="experience" aria-labelledby="experience-title">
      <Backdrop variant="shapes" />
      <div className="wrap experience__grid">
        <div className="experience__side fit">
          <div className="rise-head" ref={head}>
            <Eyebrow number={sectionNumber(content, 'experience')}>{t.label}</Eyebrow>
            <h2 id="experience-title" style={fit(t.title)}><Words text={t.title} /></h2>
          </div>
          {education.length > 0 && (
            <div className="study">
              <h3>{educationText[lang].label}</h3>
              <ul>
                {education.map((study, index) => {
                  const item = study[lang]
                  return (
                    <li key={index}>
                      <Icon name={studyIcon(item.degree)} />
                      <p>
                        <strong>{item.degree}</strong>
                        <span>
                          {[item.school, item.years, item.note].filter(Boolean).map((part, n) => <bdi key={n}>{part}</bdi>)}
                          {study.example && <em className="example">{educationText[lang].example}</em>}
                        </span>
                      </p>
                    </li>
                  )
                })}
              </ul>
            </div>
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
                    <Logo src={job.logo} company={job.company} />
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
