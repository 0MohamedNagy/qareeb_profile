import { useState } from 'react'
import { useContent } from '../content/context.js'
import { sectionNumber } from '../lib/sections.js'
import { brandOf } from '../lib/brands.js'
import { fit } from '../lib/fit.js'
import { skillIcon } from '../lib/iconFor.js'
import { useReveal } from '../lib/motion.js'
import { imageUrl } from '../lib/url.js'
import Backdrop from './Backdrop.jsx'
import BrandIcon from './BrandIcon.jsx'
import Icon from './Icon.jsx'
import Picture from './Picture.jsx'
import { Eyebrow } from './SectionHead.jsx'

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

function Group({ title, items, uses, open, onOpen }) {
  const ref = useReveal()
  const chosen = items.find((item) => item.name === open)
  return (
    <div className="skillset reveal" ref={ref}>
      {title && <h3>{title}<bdi dir="ltr" aria-hidden="true">{String(items.length).padStart(2, '0')}</bdi></h3>}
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

export default function Skills({ lang }) {
  const content = useContent()
  const { skills, skillsText } = content
  const t = skillsText[lang]
  const [open, setOpen] = useState('')
  const sets = skills
    .map((set) => ({ group: set.group, items: set.items.map(skill).filter((item) => item.name) }))
    .filter((set) => set.items.length > 0)

  return (
    <section className="section skills tone-a backdrop-host" id="skills" aria-labelledby="skills-title">
      <Backdrop variant="light" />
      <div className="wrap">
        <div className="skills__head fit">
          <Eyebrow number={sectionNumber(content, 'skills')}>{t.label}</Eyebrow>
          <h2 id="skills-title" style={fit(t.title)}>{t.title}</h2>
          {t.lead && <p className="head__lead">{t.lead}</p>}
        </div>
        <div className="skillsets">
          {sets.map((set, index) => <Group key={index} title={set.group[lang]} items={set.items} uses={t.uses ?? {}} open={open} onOpen={setOpen} />)}
        </div>
      </div>
    </section>
  )
}
