import { useEffect, useRef } from 'react'
import { useContent } from '../content/context.js'
import { fit } from '../lib/fit.js'
import { sectionNumber } from '../lib/sections.js'
import { clamp, onScrollFrame, useReducedMotion } from '../lib/motion.js'
import { useMediaQuery } from '../lib/useMediaQuery.js'
import { studyIcon } from '../lib/iconFor.js'
import Backdrop from './Backdrop.jsx'
import Icon from './Icon.jsx'
import { Eyebrow } from './SectionHead.jsx'

const number = (n) => String(n).padStart(2, '0')

/**
 * Pinned while the page scrolls: full-screen panels travel sideways in the reading direction and
 * end on a dark panel that hands over to the experience section. A plain vertical stack under
 * reduced motion and on very short screens.
 */
export default function Education({ lang }) {
  const content = useContent()
  const { education, educationText, experienceText } = content
  const t = educationText[lang]
  const next = experienceText[lang]
  const section = useRef(null)
  const view = useRef(null)
  const track = useRef(null)
  const still = useReducedMotion()
  const tall = useMediaQuery('(min-height: 34rem)')
  const pinned = !still && tall && education.length > 0
  // Reading forward moves the track left in English and right in Arabic.
  const direction = lang === 'ar' ? 1 : -1

  useEffect(() => {
    if (!pinned) return undefined
    const el = section.current
    const row = track.current
    let height = 0
    const stop = onScrollFrame(() => {
      const distance = view.current.clientWidth * (row.querySelectorAll('.panel').length - 1)
      const full = view.current.offsetHeight + distance
      if (full !== height) {
        height = full
        el.style.height = `${full}px`
        window.dispatchEvent(new Event('layoutchange'))
      }
      const p = clamp(-el.getBoundingClientRect().top / (distance || 1))
      row.style.transform = `translate3d(${(direction * p * distance).toFixed(1)}px, 0, 0)`
      el.style.setProperty('--p', p.toFixed(4))
    })
    return () => {
      stop()
      el.style.removeProperty('height')
      el.style.removeProperty('--p')
      row.style.removeProperty('transform')
    }
  }, [pinned, direction, education.length])

  if (education.length === 0) return null

  return (
    <section className="education tone-a backdrop-host" id="education" aria-labelledby="education-title" data-pinned={pinned || undefined} ref={section}>
      <div className="education__view" ref={view}>
        <Backdrop variant="orbits" />
        <div className="education__track" ref={track}>
          <div className="panel panel--intro">
            <div className="wrap fit">
              <Eyebrow number={sectionNumber(content, 'education')}>{t.label}</Eyebrow>
              <h2 id="education-title" style={fit(t.title)}>{t.title}</h2>
              {t.lead && <p className="panel__lead">{t.lead}</p>}
              {pinned && <span className="panel__go" aria-hidden="true"><Icon name="arrow" /></span>}
            </div>
          </div>
          <ol className="education__items">
            {education.map((study, index) => {
              const item = study[lang]
              return (
                <li className="panel panel--item" key={index}>
                  <div className="wrap fit">
                    <span className="panel__num" aria-hidden="true">{number(index + 1)}</span>
                    {study.example && <p className="example">{t.example || (lang === 'ar' ? 'مثال' : 'Example')}</p>}
                    {item.years && <p className="panel__years"><Icon name="calendar" />{item.years}</p>}
                    {item.degree && <h3 style={fit(item.degree)}>{item.degree}</h3>}
                    {item.school && <p className="panel__school"><Icon name={studyIcon(item.degree)} />{item.school}</p>}
                    {item.note && <p className="panel__note">{item.note}</p>}
                  </div>
                </li>
              )
            })}
          </ol>
          {/* Decoration: the experience section that follows says the same. */}
          {pinned && (
            <div className="panel panel--next tone-b" aria-hidden="true">
              <div className="wrap fit">
                <Eyebrow number={sectionNumber(content, 'experience')}>{next.label}</Eyebrow>
                <p className="panel__big" style={fit(next.title)}>{next.title}</p>
                <span className="panel__go panel__go--down"><Icon name="down" /></span>
              </div>
            </div>
          )}
        </div>
        {pinned && <div className="education__bar" aria-hidden="true"><i /></div>}
      </div>
    </section>
  )
}
