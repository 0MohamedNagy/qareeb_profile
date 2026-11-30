import { useEffect, useRef, useState } from 'react'
import { useContent } from '../content/context.js'
import { clamp, onScrollFrame } from '../lib/motion.js'
import { shortUrl, webUrl } from '../lib/url.js'
import Icon from './Icon.jsx'

const number = (n) => String(n).padStart(2, '0')

/** A pinned panel names the job under the marker; the marker follows the scroll down the rail. */
export default function Experience({ lang }) {
  const { experience, experienceText } = useContent()
  const t = experienceText[lang]
  const list = useRef(null)
  const [active, setActive] = useState(0)
  const current = Math.min(active, Math.max(0, experience.length - 1))

  useEffect(() => {
    const el = list.current
    return onScrollFrame(() => {
      const line = window.innerHeight * 0.55
      const box = el.getBoundingClientRect()
      el.style.setProperty('--p', clamp((line - box.top) / box.height).toFixed(4))
      const tops = [...el.querySelectorAll('.job')].map((job) => job.getBoundingClientRect().top)
      setActive(Math.max(0, tops.findLastIndex((top) => top <= line)))
    })
  }, [])

  return (
    <section className="section experience tone-b" id="experience" aria-labelledby="experience-title">
      <div className="wrap experience__grid">
        <div className="experience__side">
          <p className="label">{t.label}</p>
          <h2 id="experience-title">{t.title}</h2>
          <div className="now" aria-hidden="true">
            <span className="now__count" dir="ltr">{number(current + 1)} / {number(experience.length)}</span>
            <strong key={current}><bdi>{experience[current]?.company}</bdi></strong>
            <span className="now__bar">
              {experience.map((job, i) => <i key={i} data-on={i <= current} />)}
            </span>
          </div>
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
                <li className="job" key={i} data-active={i === current}>
                  <div className="job__card">
                    {job.current && <p className="job__now">{t.now}</p>}
                    <h3><bdi>{job.company}</bdi></h3>
                    <p className="job__role">{item.role}</p>
                    {item.about && <p className="job__about">{item.about}</p>}
                    {item.points?.some(Boolean) && (
                      <ul className="ticks">{item.points.filter(Boolean).map((point, n) => <li key={n}>{point}</li>)}</ul>
                    )}
                    {webUrl(job.url) && (
                      <a className="job__link" href={job.url} target="_blank" rel="noreferrer">
                        <bdi dir="ltr">{shortUrl(job.url).split('/')[0]}</bdi><Icon name="out" />
                      </a>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
