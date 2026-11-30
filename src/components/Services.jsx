import { useContent } from '../content/context.js'
import { useReveal } from '../lib/motion.js'
import { imageUrl } from '../lib/url.js'
import Picture from './Picture.jsx'
import SectionHead from './SectionHead.jsx'

// Original line drawings, one per position: two devices, layers, a team, a flow.
const drawings = [
  <><rect x="8" y="6" width="24" height="46" rx="6" /><rect className="draw__fill" x="38" y="14" width="24" height="44" rx="6" /><path d="M16 13h8M46 21h8" /></>,
  <><path className="draw__fill" d="M32 8 58 20 32 32 6 20z" /><path d="M6 32l26 12 26-12M6 44l26 12 26-12" /></>,
  <><circle className="draw__fill" cx="32" cy="16" r="10" /><circle cx="12" cy="48" r="8" /><circle cx="52" cy="48" r="8" /><path d="M26 24 16 41M38 24l10 17M20 48h24" /></>,
  <><rect x="6" y="8" width="20" height="16" rx="5" /><rect x="38" y="24" width="20" height="16" rx="5" /><rect className="draw__fill" x="6" y="42" width="20" height="16" rx="5" /><path d="M26 16h22v8M48 40v10H26" /></>,
]

function Service({ service, lang, index }) {
  const ref = useReveal()
  const item = service[lang]
  const tags = item.tags?.filter(Boolean) ?? []
  return (
    <li className="service reveal" ref={ref} style={{ '--i': index % 2 }}>
      {imageUrl(service.icon)
        ? <Picture className="service__icon" src={service.icon} />
        : <svg className="service__icon draw" viewBox="0 0 64 64" aria-hidden="true" focusable="false">{drawings[index % drawings.length]}</svg>}
      <h3>{item.title}</h3>
      {item.text && <p>{item.text}</p>}
      {tags.length > 0 && <ul className="tags">{tags.map((tag, i) => <li key={i}><bdi>{tag}</bdi></li>)}</ul>}
    </li>
  )
}

export default function Services({ lang }) {
  const { services, servicesText } = useContent()
  const t = servicesText[lang]
  const shown = services.filter((service) => service[lang]?.title)
  if (!shown.length) return null
  return (
    <section className="section services tone-a" id="services" aria-labelledby="services-title">
      <div className="wrap services__grid">
        <div className="services__side"><SectionHead id="services-title" label={t.label} title={t.title} lead={t.lead} /></div>
        <ul className="services__list">
          {shown.map((service, index) => <Service key={index} service={service} lang={lang} index={index} />)}
        </ul>
      </div>
    </section>
  )
}
