import { useContent } from '../content/context.js'
import { fit } from '../lib/fit.js'
import { useReveal } from '../lib/motion.js'
import { sectionNumber } from '../lib/sections.js'
import Backdrop from './Backdrop.jsx'
import Icon from './Icon.jsx'
import { Eyebrow } from './SectionHead.jsx'

/** What can be built for a client. The text is stored with "about", per language. */
export default function Services({ lang }) {
  const content = useContent()
  const offer = content.about[lang].offer
  const items = (offer?.items ?? []).filter((item) => item.title || item.text)
  const list = useReveal()
  if (items.length === 0) return null

  return (
    <section className="section services tone-a backdrop-host" id="services" aria-labelledby="services-title">
      <Backdrop variant="light" />
      <div className="wrap">
        <div className="skills__head fit">
          <Eyebrow number={sectionNumber(content, 'services')}>{offer.label}</Eyebrow>
          <h2 id="services-title" style={fit(offer.title)}>{offer.title}</h2>
          {offer.lead && <p className="head__lead">{offer.lead}</p>}
        </div>
        <ul className="offers reveal" ref={list}>
          {items.map((item, index) => (
            <li data-tilt="" key={index} style={{ '--i': index }}>
              <span className="offers__icon"><Icon name={item.icon} /></span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
        {offer.cta && (
          <a className="button button--solid button--lead offers__cta" href="#contact">
            {offer.cta}<i aria-hidden="true"><Icon name="arrow" /></i>
          </a>
        )}
      </div>
    </section>
  )
}
