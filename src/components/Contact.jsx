import { Fragment, useEffect, useState } from 'react'
import { useContent } from '../content/context.js'
import { sectionNumber } from '../lib/sections.js'
import { fit } from '../lib/fit.js'
import { useReveal } from '../lib/motion.js'
import { shortUrl, webUrl } from '../lib/url.js'
import Icon from './Icon.jsx'
import { Eyebrow } from './SectionHead.jsx'

/** One way to reach him: open it, or copy it. */
function Way({ lang, title, href, shown, value, main }) {
  const { contact } = useContent()
  const t = contact[lang]
  const [copied, setCopied] = useState(false)
  const outside = !href.startsWith('mailto:')

  useEffect(() => {
    if (!copied) return undefined
    const timer = setTimeout(() => setCopied(false), 2200)
    return () => clearTimeout(timer)
  }, [copied])

  // Where the clipboard is blocked, the text stays readable and the link still works.
  const copy = () => navigator.clipboard?.writeText(value).then(() => setCopied(true), () => {})

  return (
    <li className={main ? 'way way--main' : 'way'}>
      <a href={href} target={outside ? '_blank' : undefined} rel={outside ? 'noreferrer' : undefined}>
        <span>{title}{outside && <Icon name="out" />}</span>
        <strong>
          <bdi dir="ltr">
            {shown.split('/').map((part, i) => <Fragment key={i}>{i > 0 && <>/<wbr /></>}{part}</Fragment>)}
          </bdi>
        </strong>
      </a>
      <button type="button" className="button button--small" onClick={copy}>
        <Icon name="copy" />
        <span aria-live="polite">{copied ? t.copied : t.copy}</span>
        <span className="sr-only">: {title}</span>
      </button>
    </li>
  )
}

export default function Contact({ lang }) {
  const content = useContent()
  const { contact, profile } = content
  const t = contact[lang]
  const title = useReveal()
  const ways = useReveal()

  return (
    <section className="section contact tone-a" id="contact" aria-labelledby="contact-title">
      <div className="wrap fit">
        <div className="reveal" ref={title}>
          <Eyebrow number={sectionNumber(content, 'contact')}>{t.label}</Eyebrow>
          <h2 id="contact-title" style={fit(t.title, t.accent)}>
            {t.title} <span>{t.accent}</span>
          </h2>
          {t.availability && <p className="available">{t.availability}</p>}
          {t.note && <p className="contact__note">{t.note}</p>}
        </div>
        <ul className="ways reveal" ref={ways}>
          {profile.email && <Way main lang={lang} title={t.email} href={`mailto:${profile.email}`} shown={profile.email} value={profile.email} />}
          {webUrl(profile.linkedin) && <Way lang={lang} title={t.linkedin} href={profile.linkedin} shown={shortUrl(profile.linkedin)} value={profile.linkedin} />}
          {webUrl(profile.github) && <Way lang={lang} title={t.github} href={profile.github} shown={shortUrl(profile.github)} value={profile.github} />}
        </ul>
      </div>
    </section>
  )
}
