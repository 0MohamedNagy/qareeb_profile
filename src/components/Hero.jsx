import { useRef, useState } from 'react'
import { useContent } from '../content/context.js'
import { fit } from '../lib/fit.js'
import { useHeroMotion } from '../lib/heroMotion.js'
import { useReducedMotion } from '../lib/motion.js'
import HeroBackdrop from './HeroBackdrop.jsx'
import Icon from './Icon.jsx'
import Polyhedron from './Polyhedron.jsx'
import Portrait from './Portrait.jsx'

export default function Hero({ lang }) {
  const { hero, profile, stats, ui } = useContent()
  const t = hero[lang]
  const name = profile.name[lang] ?? ''
  const [first = '', ...rest] = name.split(' ')
  const shown = stats.filter((stat) => stat.value)
  const section = useRef(null)
  const still = useReducedMotion()
  const [paused, setPaused] = useState(false)
  useHeroMotion(section, still)

  return (
    <section className="hero tone-a" id="top" aria-labelledby="hero-title" ref={section} data-paused={paused}>
      <HeroBackdrop still={still} />
      <div className="wrap hero__grid">
        <div className="hero__copy">
          {t.eyebrow && <p className="eyebrow enter" style={{ '--d': 0 }}><span>{t.eyebrow}</span></p>}
          <h1 id="hero-title" style={{ ...fit(name), '--d': 1 }} className="enter">
            <span>{first}</span>{' '}
            {rest.length > 0 && <span className="outline">{rest.join(' ')}</span>}
          </h1>
          <p className="hero__lead enter" style={{ '--d': 2 }}>
            {t.headline && <strong>{t.headline} </strong>}
            {t.lead}
          </p>
          {shown.length > 0 && (
            <ul className="hero__stats enter" style={{ '--d': 3 }}>
              {shown.map((stat, index) => (
                <li key={index}>
                  <strong><bdi dir="ltr">{stat.value}</bdi></strong>
                  <span>{stat[lang]}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="actions enter" style={{ '--d': 4 }}>
            {t.primary && (
              <a className="button button--solid button--lead" href="#services">
                {t.primary}<i aria-hidden="true"><Icon name="arrow" /></i>
              </a>
            )}
            {t.secondary && <a className="button" href="#contact"><Icon name="chat" />{t.secondary}</a>}
          </div>
        </div>

        <div className="hero__visual enter" style={{ '--d': 1 }}>
          <Polyhedron />
          <Portrait photo={profile.photo} name={name} lang={lang} />
        </div>
      </div>

      {!still && (
        <button type="button" className="hero__pause" aria-label={paused ? ui[lang].play : ui[lang].pause} onClick={() => setPaused(!paused)}>
          <Icon name={paused ? 'play' : 'pause'} />
        </button>
      )}

      <a className="cue" href="#about">
        <span>{ui[lang].scroll}</span>
        <i aria-hidden="true" />
      </a>
    </section>
  )
}
