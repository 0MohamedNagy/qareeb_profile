import { useRef, useState } from 'react'
import { useContent } from '../content/context.js'
import { useHeroMotion } from '../lib/heroMotion.js'
import { useReducedMotion } from '../lib/motion.js'
import HeroBackdrop from './HeroBackdrop.jsx'
import Icon from './Icon.jsx'
import Polyhedron from './Polyhedron.jsx'
import { useLines } from '../lib/lines.js'
import Words from './Words.jsx'
import { imageUrl } from '../lib/url.js'
import { PORTRAIT } from '../../scripts/meta.js'

// First letter of up to two words: "Mohamed Nagy" -> "MN", «محمد ناجي» -> «م ن».
const initials = (name, lang) =>
  name.trim().split(/\s+/).slice(0, 2).map((word) => [...word][0]).join(lang === 'ar' ? '\u200c ' : '')

/** The photo standing on the page (best as a transparent cut-out); a monogram when there is no photo (or it fails to load). */
function Portrait({ photo, name, lang }) {
  const url = imageUrl(photo)
  const [failed, setFailed] = useState('')
  // Only the bundled photo has smaller copies.
  const bundled = url === PORTRAIT.src
  return (
    <figure className="portrait">
      <div className="portrait__frame">
        {url && failed !== url ? (
          <img sizes={bundled ? PORTRAIT.sizes : undefined} srcSet={bundled ? PORTRAIT.srcSet : undefined} src={url} alt={name} width="1086" height="1358" fetchPriority="high" decoding="async" onError={() => setFailed(url)} />
        ) : (
          <div className="monogram" aria-hidden="true">
            <span>{initials(name, lang)}</span>
          </div>
        )}
      </div>
    </figure>
  )
}

export default function Hero({ lang }) {
  const { hero, profile, stats, ui } = useContent()
  const t = hero[lang]
  const name = profile.name[lang] ?? ''
  const shown = stats.filter((stat) => stat.value)
  const section = useRef(null)
  const still = useReducedMotion()
  const [paused, setPaused] = useState(false)
  useHeroMotion(section, still)
  const heading = t.headline || name
  useLines(section, heading)
  // The heading rises when the page arrives; switching language afterwards swaps it in place.
  const [firstLang] = useState(lang)
  const [switched, setSwitched] = useState(false)
  if (!switched && lang !== firstLang) setSwitched(true)

  return (
    <section className="hero tone-a" id="top" aria-labelledby="hero-title" ref={section} data-paused={paused}>
      <HeroBackdrop still={still} />
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="hero__who enter" style={{ '--d': 0 }}>
            <strong>{name}</strong>
            {t.eyebrow && <span>{t.eyebrow}</span>}
          </p>
          <h1 id="hero-title" data-settled={switched || undefined}><Words text={heading} accent={t.headline ? 2 : 0} /></h1>
          {t.lead && <p className="hero__lead enter" style={{ '--d': 2 }}>{t.lead}</p>}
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
          <div className="actions enter" style={{ '--d': 3 }}>
            {t.primary && (
              <a className="button button--solid button--lead" href="#work">
                {t.primary}<i aria-hidden="true"><Icon name="arrow" /></i>
              </a>
            )}
            {t.secondary && <a className="button" href="#contact"><Icon name="chat" />{t.secondary}</a>}
          </div>
        </div>

        <div className="hero__visual enter" style={{ '--d': 4 }}>
          <Polyhedron />
          <Portrait photo={profile.photo} name={name} lang={lang} />
        </div>
      </div>

      {!still && (
        <button type="button" className="hero__pause" aria-label={paused ? ui[lang].play : ui[lang].pause} onClick={() => setPaused(!paused)}>
          <Icon name={paused ? 'play' : 'pause'} />
        </button>
      )}

      <a className="cue" href="#work">
        <span>{ui[lang].scroll}</span>
        <i aria-hidden="true" />
      </a>
    </section>
  )
}
