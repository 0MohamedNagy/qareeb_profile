import { useState } from 'react'
import { useContent } from '../content/context.js'
import { useReducedMotion } from '../lib/motion.js'
import Icon from './Icon.jsx'
import Picture from './Picture.jsx'
import SectionHead from './SectionHead.jsx'

// An item is a plain name or { name, icon }.
const skill = (item) => (typeof item === 'string' ? { name: item } : item)

function Marquee({ items, reverse }) {
  // Enough copies for one half of the track to be wider than a large screen.
  const half = Array.from({ length: Math.ceil(18 / items.length) }, () => items).flat()
  return (
    <div className={reverse ? 'marquee marquee--reverse' : 'marquee'} dir="ltr">
      <div className="marquee__track">
        {[...half, ...half].map((item, i) => (
          <span key={i}>
            <Picture className="glyph" src={item.icon} />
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
  const still = useReducedMotion()
  const [paused, setPaused] = useState(false)

  return (
    <section className="section skills tone-a" id="skills" aria-labelledby="skills-title">
      <div className="wrap skills__head">
        <SectionHead id="skills-title" label={t.label} title={t.title} />
        {!still && (
          <button type="button" className="button button--small" onClick={() => setPaused(!paused)}>
            <Icon name={paused ? 'play' : 'pause'} />
            {paused ? ui[lang].play : ui[lang].pause}
          </button>
        )}
      </div>

      {!still && (
        <div className="marquees" data-paused={paused} aria-hidden="true">
          {sets.map((set, i) => <Marquee key={i} items={set.items} reverse={i % 2 === 1} />)}
        </div>
      )}

      {/* The marquees are decoration: this list is what screen readers get, and what shows without motion. */}
      <div className={still ? 'wrap groups' : 'sr-only'}>
        {sets.map((set, index) => (
          <div className="group" key={index}>
            <h3>{set.group[lang]}</h3>
            <ul className="tags" dir="ltr">
              {set.items.map((item, i) => (
                <li key={i}>
                  <Picture className="glyph" src={item.icon} />
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
