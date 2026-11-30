import { HERO } from '../content/site'
import AnchorLink from './AnchorLink'
import DeviceStage from './demo/DeviceStage'

const order = (n) => ({ '--order': n })

export default function Hero({ service, onService }) {
  return (
    <section className="container hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow glass glass--thin" style={order(0)}>
          {HERO.eyebrow}
        </p>
        <h1 id="hero-title" className="hero__title" style={order(1)}>
          {HERO.title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>
        <p className="hero__subtitle" style={order(2)}>
          {HERO.subtitle}
        </p>
        <div className="hero__actions" style={order(3)}>
          <AnchorLink to="demo" className="button button--primary button--large">
            {HERO.primary}
          </AnchorLink>
          <AnchorLink to="services" focusId="services-title" className="button button--glass button--large">
            {HERO.secondary}
          </AnchorLink>
        </div>
      </div>
      <DeviceStage service={service} onService={onService} />
    </section>
  )
}
