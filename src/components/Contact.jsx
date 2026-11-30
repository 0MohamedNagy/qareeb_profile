import { useEffect, useId, useRef, useState } from 'react'
import { useContent } from '../content/context.js'
import { contact as defaults } from '../content/portfolio.js'
import { sectionNumber } from '../lib/sections.js'
import { fit } from '../lib/fit.js'
import { PREFILL } from '../lib/prefill.js'
import { useReveal } from '../lib/motion.js'
import { webUrl } from '../lib/url.js'
import { length, LIMITS, submitTicket, ticketErrors, tidyTicket, TOPICS } from '../lib/tickets.js'
import Backdrop from './Backdrop.jsx'
import Icon from './Icon.jsx'
import { useLines } from '../lib/lines.js'
import Words from './Words.jsx'
import { Eyebrow } from './SectionHead.jsx'
import '../styles/trust.css'

const TOPIC_ICONS = { app: 'phone', job: 'briefcase', other: 'chat' }
const BLANK = { name: '', email: '', topic: 'app', message: '' }

/** A form control cannot go unnamed: a text emptied in the dashboard falls back to the default. */
function filled(saved, fallback) {
  if (typeof fallback === 'string') return saved?.trim?.() ? saved : fallback
  return Object.fromEntries(Object.keys(fallback).map((key) => [key, filled(saved?.[key], fallback[key])]))
}

const put = (text) => text.replace('{min}', LIMITS.messageMin).replace('{max}', LIMITS.messageMax)

function Problem({ id, text }) {
  return text ? <p className="tform__error" id={id}><Icon name="close" />{text}</p> : null
}

function TicketForm({ lang }) {
  const { contact } = useContent()
  const t = filled(contact[lang].form, defaults[lang].form)
  const [values, setValues] = useState(BLANK)
  // Codes, not sentences, so they follow a language switch.
  const [errors, setErrors] = useState({})
  const [failure, setFailure] = useState('')
  const [sending, setSending] = useState(false)
  const [ticket, setTicket] = useState('')
  const form = useRef(null)
  const trap = useRef(null)
  const done = useRef(null)
  const busy = useRef(false)
  // What to focus after the next render.
  const next = useRef('')
  const id = useId()

  useEffect(() => {
    const target = next.current
    if (!target) return
    next.current = ''
    if (target === 'done') done.current?.focus()
    else form.current?.querySelector(target === 'topic' ? 'input[name="topic"]' : `[name="${target}"]`)?.focus()
  })

  // The services section sends the visitor's selection here. Text they typed is kept.
  const sent = useRef('')
  useEffect(() => {
    const fill = ({ detail }) => {
      const previous = sent.current
      sent.current = detail
      setTicket('')
      setValues((current) => {
        const typed = previous ? current.message.replace(previous, '').trim() : current.message.trim()
        return { ...current, topic: 'app', message: typed ? `${detail}\n${typed}` : `${detail}\n` }
      })
      setErrors({})
    }
    window.addEventListener(PREFILL, fill)
    return () => window.removeEventListener(PREFILL, fill)
  }, [])

  const set = (event) => {
    const { name, value } = event.target
    const changed = { ...values, [name]: value }
    setValues(changed)
    // A shown error goes away, or changes, as soon as the value does.
    if (errors[name]) setErrors({ ...errors, [name]: ticketErrors(tidyTicket(changed))[name] })
  }

  const refuse = (found) => {
    setErrors(found)
    next.current = Object.keys(found)[0]
  }

  async function submit(event) {
    event.preventDefault()
    if (busy.current) return
    setFailure('')
    const found = ticketErrors(tidyTicket(values))
    if (Object.keys(found).length) return refuse(found)
    setErrors({})
    busy.current = true
    setSending(true)
    const result = await submitTicket(values, { lang, website: trap.current?.value ?? '' })
    busy.current = false
    setSending(false)
    if (result.status === 'ok') {
      next.current = 'done'
      setTicket(result.ticket)
      setValues({ ...values, topic: BLANK.topic, message: '' })
    } else if (result.status === 'invalid') {
      refuse(result.errors)
    } else {
      setFailure(result.status === 'not_configured' ? 'not_set_up' : result.status)
    }
  }

  const again = () => {
    next.current = 'message'
    setTicket('')
  }

  if (ticket) {
    return (
      <div className="tform tform--done">
        <span className="tform__mark"><Icon name="check" /></span>
        <h3 ref={done} tabIndex={-1} aria-describedby={`${id}-done`}>{t.success.title}</h3>
        <div id={`${id}-done`}>
          <p className="tform__number">
            <span>{t.success.ticket}</span> <strong><bdi dir="ltr">{ticket}</bdi></strong>
          </p>
          {t.success.text && <p>{t.success.text}</p>}
        </div>
        <button type="button" className="button" onClick={again}>{t.success.again}</button>
      </div>
    )
  }

  const count = length(tidyTicket(values).message)
  const over = count > LIMITS.messageMax
  const message = (name) => (errors[name] ? put(t.errors[errors[name]]) : '')
  const control = (name, ...notes) => ({
    id: `${id}-${name}`,
    name,
    value: values[name],
    onChange: set,
    required: true,
    readOnly: sending,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': [errors[name] && `${id}-${name}-error`, ...notes].filter(Boolean).join(' ') || undefined,
  })

  return (
    <form className="tform" ref={form} onSubmit={submit} noValidate aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{t.title}</h3>
      <div className="tform__row">
        <div className="tform__field">
          <label htmlFor={`${id}-name`}>{t.name}</label>
          <input type="text" autoComplete="name" dir="auto" {...control('name')} />
          <Problem id={`${id}-name-error`} text={message('name')} />
        </div>
        <div className="tform__field">
          <label htmlFor={`${id}-email`}>{t.email}</label>
          <input type="email" autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck="false" dir="ltr" {...control('email')} />
          <Problem id={`${id}-email-error`} text={message('email')} />
        </div>
      </div>
      <fieldset className="tform__field" aria-describedby={errors.topic ? `${id}-topic-error` : undefined}>
        <legend>{t.topic}</legend>
        <div className="tform__chips">
          {TOPICS.map((topic) => (
            <label key={topic}>
              <input type="radio" name="topic" value={topic} checked={values.topic === topic} onChange={set} disabled={sending} />
              <span><Icon name={TOPIC_ICONS[topic]} />{t.topics[topic]}</span>
            </label>
          ))}
        </div>
        <Problem id={`${id}-topic-error`} text={message('topic')} />
      </fieldset>
      <div className="tform__field">
        <label htmlFor={`${id}-message`}>{t.message}</label>
        <textarea rows={4} dir="auto" {...control('message', `${id}-hint`, `${id}-count`)} aria-invalid={errors.message || over ? true : undefined} />
        <div className="tform__meta">
          <p id={`${id}-hint`}>{put(t.messageHint)}</p>
          <p id={`${id}-count`} className="tform__count" data-over={over || undefined}>
            <bdi dir="ltr">{count} / {LIMITS.messageMax}</bdi>
          </p>
        </div>
        <p className="sr-only" role="status">{over ? t.tooLong : ''}</p>
        <Problem id={`${id}-message-error`} text={message('message')} />
      </div>
      {/* Honeypot: hidden from people and assistive technology; scripts that fill every field give themselves away. */}
      <div className="tform__trap" aria-hidden="true">
        <input ref={trap} type="text" name="hp_website" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" defaultValue="" />
      </div>
      <div role="alert">
        {failure && <p className="tform__failure">{t.fail[failure] ?? t.fail.server}</p>}
      </div>
      <p className="tform__privacy" id={`${id}-privacy`}>{t.privacy}</p>
      <button type="submit" className="button button--solid tform__send" aria-disabled={sending || undefined} aria-describedby={`${id}-privacy`}>
        <span>{sending ? t.sending : t.send}</span>
        {sending ? <i className="tform__spin" aria-hidden="true" /> : <Icon name="arrow" />}
      </button>
      <p className="sr-only" role="status">{sending ? t.sending : ''}</p>
    </form>
  )
}

export default function Contact({ lang }) {
  const content = useContent()
  const { contact, profile } = content
  const t = contact[lang]
  const intro = useReveal()
  const card = useReveal()
  useLines(intro, t.title, t.accent)
  const steps = [['one', t.next.one], ['two', t.next.two], ['three', t.next.three]].filter(([, text]) => text)
  const linkedin = webUrl(profile.linkedin)

  return (
    <section className="section contact tone-a backdrop-host" id="contact" aria-labelledby="contact-title">
      <Backdrop variant="network" />
      <div className="wrap contact__grid">
        <div className="contact__intro fit rise-head" ref={intro}>
          <Eyebrow number={sectionNumber(content, 'contact')}>{t.label}</Eyebrow>
          <h2 id="contact-title" style={fit(t.title, t.accent)}>
            <Words text={t.title} /><span className="contact__accent"><Words text={t.accent} /></span>
          </h2>
          {t.availability && <p className="available">{t.availability}</p>}
          {t.note && <p className="contact__note">{t.note}</p>}
        </div>
        <div className="contact__form reveal" ref={card}>
          {profile.email && (
            <a className="contact__mail" href={`mailto:${profile.email}`}><Icon name="mail" />{t.email}: <bdi dir="ltr">{profile.email}</bdi></a>
          )}
          <TicketForm lang={lang} />
        </div>
        {/* After the form on a phone, under the introduction on a wide screen. */}
        <div className="contact__more">
          {steps.length > 0 && (
            <div className="contact__next">
              {t.next.title && <h3>{t.next.title}</h3>}
              <ol>
                {steps.map(([key, text], index) => (
                  <li key={key}><bdi aria-hidden="true">{index + 1}</bdi><span>{text}</span></li>
                ))}
              </ol>
            </div>
          )}
          {(profile.email || linkedin) && (
            <ul className="contact__links">
              {profile.email && (
                <li className="contact__email"><a href={`mailto:${profile.email}`}><Icon name="mail" />{t.email}: <bdi dir="ltr">{profile.email}</bdi></a></li>
              )}
              {linkedin && (
                <li><a href={linkedin} target="_blank" rel="noreferrer"><Icon name="network" />{t.linkedin}<Icon name="out" /></a></li>
              )}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
