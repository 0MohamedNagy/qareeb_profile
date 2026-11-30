import { DEMO_KEYS, SERVICES } from '../content/site'
import { ACCENTS, ICONS } from '../content/visuals'
import { useReveal } from '../lib/motion'
import { useGlare } from '../lib/useGlare'
import AnchorLink from './AnchorLink'

export default function Services({ onTry }) {
  const reveal = useReveal()
  const glare = useGlare()

  return (
    <section id="services" className="container section" aria-labelledby="services-title">
      <div className="section__head">
        <h2 id="services-title" tabIndex={-1}>
          {SERVICES.title}
        </h2>
        <p>{SERVICES.subtitle}</p>
      </div>
      <div ref={glare}>
        <ul ref={reveal} className="services">
          {SERVICES.items.map(({ key, name, title, text }, index) => (
            <li key={key} className="card glass service" style={{ '--order': index % 3, '--accent': ACCENTS[key] }}>
              <span className="service__icon">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d={ICONS[key]} />
                </svg>
              </span>
              <h3>{name}</h3>
              <p className="service__title">{title}</p>
              <p>{text}</p>
              {DEMO_KEYS.includes(key) && (
                <AnchorLink to="demo" className="button button--glass button--small" onClick={() => onTry(key)}>
                  {SERVICES.try}
                  <span className="visually-hidden">: {name}</span>
                </AnchorLink>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
