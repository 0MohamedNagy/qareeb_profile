import { useState } from 'react'
import { useContent } from '../content/context.js'
import { sectionNumber } from '../lib/sections.js'
import { brandOf } from '../lib/brands.js'
import { fit } from '../lib/fit.js'
import { skillIcon } from '../lib/iconFor.js'
import { useReducedMotion } from '../lib/motion.js'
import { imageUrl } from '../lib/url.js'
import Backdrop from './Backdrop.jsx'
import BrandIcon from './BrandIcon.jsx'
import Icon from './Icon.jsx'
import Picture from './Picture.jsx'
import { Eyebrow } from './SectionHead.jsx'

// An item is a plain name or { name, icon }.
const skill = (item) => (typeof item === 'string' ? { name: item } : item)

/** An uploaded icon first, then the brand mark, then a line icon that fits the name. */
function Tile({ item, index }) {
  if (imageUrl(item.icon)) return <Picture className="tile tile--image" src={item.icon} />
  const brand = brandOf(item.name)
  return brand ? (
    <span className="tile tile--brand" style={{ color: `#${brand.hex}` }}><BrandIcon brand={brand} /></span>
  ) : (
    <span className={`tile tile--${index % 2}`}><Icon name={skillIcon(item.name)} /></span>
  )
}

function Glyph({ item }) {
  if (imageUrl(item.icon)) return <Picture className="glyph" src={item.icon} />
  const brand = brandOf(item.name)
  return brand ? <BrandIcon brand={brand} /> : <Icon name={skillIcon(item.name)} />
}

function Marquee({ items, reverse }) {
  // Enough copies for one half of the track to be wider than a large screen.
  const half = Array.from({ length: Math.ceil(14 / items.length) }, () => items).flat()
  return (
    <div className={reverse ? 'marquee marquee--reverse' : 'marquee'} dir="ltr">
      <div className="marquee__track" style={{ '--time': `${half.length * 3}s` }}>
        {[...half, ...half].map((item, i) => (
          <span className="marquee__item" key={i}>
            <Tile item={item} index={i % half.length} />
            {item.name}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills({ lang }) {
  const content = useContent()
  const { skills, skillsText, ui } = content
  const t = skillsText[lang]
  const sets = skills
    .map((set) => ({ group: set.group, items: set.items.map(skill).filter((item) => item.name) }))
    .filter((set) => set.items.length > 0)
  const all = sets.flatMap((set) => set.items)
  const half = Math.ceil(all.length / 2)
  const still = useReducedMotion()
  const [paused, setPaused] = useState(false)

  return (
    <section className="section skills tone-a backdrop-host" id="skills" aria-labelledby="skills-title">
      <Backdrop variant="light" />
      <svg className="skills__shape" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
        {[96, 72, 48].map((r, ring) => (
          <polygon key={r} points={Array.from({ length: 7 }, (_, i) => {
            const angle = ((i + ring * 0.33) / 7) * Math.PI * 2
            return `${(Math.cos(angle) * r).toFixed(1)},${(Math.sin(angle) * r).toFixed(1)}`
          }).join(' ')} />
        ))}
      </svg>
      <div className="wrap skills__head">
        <div className="skills__title fit">
          <Eyebrow number={sectionNumber(content, 'skills')}>{t.label}</Eyebrow>
          <h2 id="skills-title" style={fit(t.title)}>{t.title}</h2>
        </div>
        {!still && all.length > 1 && (
          <button type="button" className="button button--small" onClick={() => setPaused(!paused)}>
            <Icon name={paused ? 'play' : 'pause'} />
            {paused ? ui[lang].play : ui[lang].pause}
          </button>
        )}
      </div>

      {/* The marquees are decoration. */}
      {!still && all.length > 1 && (
        <div className="marquees" data-paused={paused} aria-hidden="true">
          <Marquee items={all.slice(0, half)} />
          <Marquee items={all.slice(half)} reverse />
        </div>
      )}

      {/* With the marquees running, the grouped list is for screen readers. */}
      <div className={!still && all.length > 1 ? 'sr-only' : 'wrap groups'}>
        {sets.map((set, index) => (
          <div className="group" key={index}>
            <h3>{set.group[lang]}</h3>
            <ul className="tags">
              {set.items.map((item, i) => (
                <li key={i}>
                  <Glyph item={item} />
                  <bdi dir="ltr">{item.name}</bdi>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
