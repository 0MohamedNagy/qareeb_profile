import { useState } from 'react'
import { useContent } from '../content/context.js'
import { brandOf } from '../lib/brands.js'
import { skillIcon } from '../lib/iconFor.js'
import { useRevealEach } from '../lib/motion.js'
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

/** One chip: it explains itself when tapped (if there is a line for it) and the rows stop to let it be read. */
function Chip({ item, uses, open, onOpen, copy }) {
  const body = (
    <>
      <Tile item={item} />
      <bdi dir="ltr">{item.name}</bdi>
    </>
  )
  const on = item.name === open
  return (
    <li data-on={on || undefined} aria-hidden={copy ? true : undefined}>
      {uses[item.name] ? (
        <button type="button" aria-expanded={on} tabIndex={copy ? -1 : undefined} onClick={() => onOpen(on ? '' : item.name)}>{body}</button>
      ) : (
        <span>{body}</span>
      )}
    </li>
  )
}

/** Every skill in two rows that drift in opposite directions. Tapping one stops them and says what it is used for. */
export default function Skills({ lang }) {
  const content = useContent()
  const { skills, skillsText } = content
  const t = skillsText[lang]
  const uses = t.uses ?? {}
  const [open, setOpen] = useState('')
  const ref = useRevealEach()
  const all = skills.flatMap((set) => set.items.map(skill).filter((item) => item.name))
  const half = Math.ceil(all.length / 2)
  const rows = [all.slice(0, half), all.slice(half)].filter((row) => row.length > 0)
  const chosen = all.find((item) => item.name === open)

  return (
    <section className="section skills tone-b backdrop-host" id="skills" aria-labelledby="skills-title">
      <Backdrop variant="light" />
      <div className="wrap">
        <SectionHead id="skills-title" label={t.label} title={t.title} lead={t.lead} />
      </div>
      <div className="skillrows" ref={ref} data-open={open ? '' : undefined}>
        {rows.map((row, r) => (
          <div className="skillrow" key={r} data-back={r % 2 ? '' : undefined} style={{ '--n': row.length }}>
            <ul>
              {[0, 1].map((copy) => row.map((item, i) => (
                <Chip key={`${copy}-${i}`} item={item} uses={uses} open={open} onOpen={setOpen} copy={copy} />
              )))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap">
        <p className="skillset__use" aria-live="polite">
          {chosen && uses[chosen.name] && <span key={chosen.name}><strong><bdi dir="ltr">{chosen.name}</bdi></strong> {uses[chosen.name]}</span>}
        </p>
      </div>
    </section>
  )
}
