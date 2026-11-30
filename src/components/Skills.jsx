import { useState } from 'react'
import { useContent } from '../content/context.js'
import { useReducedMotion } from '../lib/motion.js'
import { imageUrl } from '../lib/url.js'
import Icon from './Icon.jsx'
import Picture from './Picture.jsx'
import SectionHead from './SectionHead.jsx'

// An item is a plain name or { name, icon }.
const skill = (item) => (typeof item === 'string' ? { name: item } : item)

// Without an uploaded icon, a lettered tile: "Clean Architecture" -> "CA", "Dart" -> "Da".
function monogram(name) {
  const words = name.split(/[\s/_-]+/).filter(Boolean)
  return words.length > 1 ? `${words[0][0]}${words[1][0]}`.toUpperCase() : name.slice(0, 2)
}

function Tile({ item, index }) {
  return imageUrl(item.icon)
    ? <Picture className="tile tile--image" src={item.icon} />
    : <span className={`tile tile--${index % 3}`} aria-hidden="true">{monogram(item.name)}</span>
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
  const { skills, skillsText, ui } = useContent()
  const t = skillsText[lang]
  const sets = skills
    .map((set) => ({ group: set.group, items: set.items.map(skill).filter((item) => item.name) }))
    .filter((set) => set.items.length > 0)
  const all = sets.flatMap((set) => set.items)
  const half = Math.ceil(all.length / 2)
  const still = useReducedMotion()
  const [paused, setPaused] = useState(false)

  return (
    <section className="section skills tone-a" id="skills" aria-labelledby="skills-title">
      <div className="wrap skills__head">
        <SectionHead id="skills-title" label={t.label} title={t.title} />
        {!still && all.length > 0 && (
          <button type="button" className="button button--small" onClick={() => setPaused(!paused)}>
            <Icon name={paused ? 'play' : 'pause'} />
            {paused ? ui[lang].play : ui[lang].pause}
          </button>
        )}
      </div>

      {/* The marquees are decoration: the grouped list below is what screen readers get. */}
      {!still && all.length > 1 && (
        <div className="marquees" data-paused={paused} aria-hidden="true">
          <Marquee items={all.slice(0, half)} />
          <Marquee items={all.slice(half)} reverse />
        </div>
      )}

      <div className="wrap groups">
        {sets.map((set, index) => (
          <div className="group" key={index}>
            <h3>{set.group[lang]}</h3>
            <ul className="tags">
              {set.items.map((item, i) => (
                <li key={i}>
                  <Picture className="glyph" src={item.icon} />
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
