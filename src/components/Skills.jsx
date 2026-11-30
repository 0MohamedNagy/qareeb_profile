import { useRef, useState } from 'react'
import { useContent } from '../content/context.js'
import { sectionNumber } from '../lib/sections.js'
import { brandOf } from '../lib/brands.js'
import { skillIcon } from '../lib/iconFor.js'
import { useReveal } from '../lib/motion.js'
import { imageUrl } from '../lib/url.js'
import Backdrop from './Backdrop.jsx'
import BrandIcon from './BrandIcon.jsx'
import Icon from './Icon.jsx'
import Picture from './Picture.jsx'
import SectionHead from './SectionHead.jsx'

// An item is a plain name or { name, icon }.
const skill = (item) => (typeof item === 'string' ? { name: item } : item)

/** An uploaded icon first, then the brand mark, then a line icon that fits the name. */
function Tile({ item }) {
  if (imageUrl(item.icon)) return <Picture className="tile tile--image" src={item.icon} />
  const brand = brandOf(item.name)
  return brand ? (
    <span className="tile tile--brand" style={{ color: `#${brand.hex}` }}><BrandIcon brand={brand} /></span>
  ) : (
    <span className="tile"><Icon name={skillIcon(item.name)} /></span>
  )
}

function Group({ id, labelledBy, items, uses, open, onOpen }) {
  const chosen = items.find((item) => item.name === open)
  return (
    <div className="skillset" id={id} role={labelledBy ? 'tabpanel' : undefined} aria-labelledby={labelledBy}>
      <ul>
        {items.map((item, i) => (
          <li key={i} style={{ '--i': i }}>
            {uses[item.name] ? (
              <button type="button" aria-expanded={item.name === open} onClick={() => onOpen(item.name === open ? '' : item.name)}>
                <Tile item={item} />
                <bdi dir="ltr">{item.name}</bdi>
              </button>
            ) : (
              <span>
                <Tile item={item} />
                <bdi dir="ltr">{item.name}</bdi>
              </span>
            )}
          </li>
        ))}
      </ul>
      <p className="skillset__use" aria-live="polite">
        {chosen && uses[chosen.name] && <span key={chosen.name}><strong><bdi dir="ltr">{chosen.name}</bdi></strong> {uses[chosen.name]}</span>}
      </p>
    </div>
  )
}

/** One tab per group, so the page shows a handful of skills at a time. */
export default function Skills({ lang }) {
  const content = useContent()
  const { skills, skillsText } = content
  const t = skillsText[lang]
  const [open, setOpen] = useState('')
  const [tab, setTab] = useState(0)
  const ref = useReveal()
  const tabs = useRef(null)
  const sets = skills
    .map((set) => ({ group: set.group, items: set.items.map(skill).filter((item) => item.name) }))
    .filter((set) => set.items.length > 0)
  const current = Math.min(tab, sets.length - 1)
  const named = sets.length > 1

  const show = (index) => {
    setTab(index)
    setOpen('')
  }
  // Arrow keys move along the tabs in the reading direction.
  const onKey = (event) => {
    const forward = lang === 'ar' ? 'ArrowLeft' : 'ArrowRight'
    const back = lang === 'ar' ? 'ArrowRight' : 'ArrowLeft'
    const to = { [forward]: current + 1, [back]: current - 1, Home: 0, End: sets.length - 1 }[event.key]
    if (to === undefined) return
    event.preventDefault()
    const next = (to + sets.length) % sets.length
    show(next)
    tabs.current.children[next].focus()
  }

  return (
    <section className="section skills tone-b backdrop-host" id="skills" aria-labelledby="skills-title">
      <Backdrop variant="light" />
      <div className="wrap">
        <SectionHead id="skills-title" number={sectionNumber(content, 'skills')} label={t.label} title={t.title} lead={t.lead} />
        <div className="skillsets reveal" ref={ref}>
          {named && (
            <div className="skilltabs" role="tablist" aria-labelledby="skills-title" ref={tabs} onKeyDown={onKey}>
              {sets.map((set, index) => (
                <button type="button" role="tab" id={`skilltab-${index}`} aria-controls="skillpanel" aria-selected={index === current}
                  tabIndex={index === current ? 0 : -1} key={index} onClick={() => show(index)}>
                  {set.group[lang]}<bdi dir="ltr" aria-hidden="true">{set.items.length}</bdi>
                </button>
              ))}
            </div>
          )}
          {sets.length > 0 && (
            <Group key={current} id="skillpanel" labelledBy={named ? `skilltab-${current}` : undefined}
              items={sets[current].items} uses={t.uses ?? {}} open={open} onOpen={setOpen} />
          )}
        </div>
      </div>
    </section>
  )
}
