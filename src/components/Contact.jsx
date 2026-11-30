import { Fragment, useEffect, useState } from 'react'
import { useContent } from '../content/context.js'
import { useReveal } from '../lib/motion.js'
import { shortUrl, webUrl } from '../lib/url.js'
import Icon from './Icon.jsx'

function Email({ lang }) {
  const { contact, profile } = useContent()
  const t = contact[lang]
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = setTimeout(() => setCopied(false), 2200)
    return () => clearTimeout(timer)
  }, [copied])

  // Where the clipboard is blocked, the address stays readable and the mail link still works.
  const copy = () => navigator.clipboard?.writeText(profile.email).then(() => setCopied(true), () => {})

  return (
    <li className="way">
      <a href={`mailto:${profile.email}`}>
        <span>{t.email}</span>
        <strong><bdi dir="ltr">{profile.email}</bdi></strong>
      </a>
      <button type="button" className="button button--small" onClick={copy}>
        <Icon name="copy" />
        <span aria-live="polite">{copied ? t.copied : t.copy}</span>
      </button>
    </li>
  )
}

function Link({ href, title }) {
  return (
    <li className="way">
      <a href={href} target="_blank" rel="noreferrer">
        <span>{title}</span>
        <strong>
          <bdi dir="ltr">
            {shortUrl(href).split('/').map((part, i) => (
              <Fragment key={i}>{i > 0 && <>/<wbr /></>}{part}</Fragment>
            ))}
          </bdi>
        </strong>
        <Icon name="out" />
      </a>
    </li>
  )
}

export default function Contact({ lang }) {
  const { contact, profile } = useContent()
  const t = contact[lang]
  const title = useReveal()
  const ways = useReveal()

  return (
    <section className="section contact tone-b" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="reveal" ref={title}>
          <p className="label">{t.label}</p>
          <h2 id="contact-title">
            {t.title} <span>{t.accent}</span>
          </h2>
          <p className="contact__note">{t.note}</p>
        </div>
        <ul className="ways reveal" ref={ways}>
          {profile.email && <Email lang={lang} />}
          {webUrl(profile.linkedin) && <Link href={profile.linkedin} title={t.linkedin} />}
          {webUrl(profile.github) && <Link href={profile.github} title={t.github} />}
        </ul>
      </div>
    </section>
  )
}
