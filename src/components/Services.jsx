import { useState } from 'react'
import { useContent } from '../content/context.js'
import { fit } from '../lib/fit.js'
import { useReveal } from '../lib/motion.js'
import { prefillTicket } from '../lib/prefill.js'
import { sectionNumber } from '../lib/sections.js'
import { jumpTo } from '../lib/smooth.js'
import Backdrop from './Backdrop.jsx'
import Icon from './Icon.jsx'
import { Eyebrow } from './SectionHead.jsx'

/**
 * What can be built for a client. They pick parts, see them join into one system and send the
 * selection to the contact form. The last item stands for all of the others.
 * The text is stored with "about", per language.
 */
export default function Services({ lang }) {
  const content = useContent()
  const offer = content.about[lang].offer
  const items = (offer?.items ?? []).filter((item) => item.title || item.text)
  const list = useReveal()
  // Positions, so the selection survives a language switch.
  const [picked, setPicked] = useState([])
  if (items.length === 0) return null

  const whole = items.length - 1
  const parts = items.slice(0, whole).map((_, index) => index)
  const all = parts.length > 0 && parts.every((index) => picked.includes(index))
  const has = (index) => (index === whole ? all : picked.includes(index))
  const toggle = (index) => {
    if (index === whole) return setPicked(all ? [] : parts)
    setPicked(picked.includes(index) ? picked.filter((i) => i !== index) : [...picked, index].sort())
  }
  const chosen = parts.filter((index) => picked.includes(index))

  const send = () => {
    const names = (all ? [items[whole]] : chosen.map((i) => items[i])).map((item) => item.title)
    prefillTicket(offer.message.replace('{list}', names.join(lang === 'ar' ? '، ' : ', ')))
    const target = document.getElementById('contact')
    if (!target) return
    jumpTo(target, true)
    document.querySelector('#contact input[name="name"]')?.focus({ preventScroll: true })
  }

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
            <li data-tilt="" data-on={has(index)} key={index} style={{ '--i': index }}>
              <span className="offers__icon"><Icon name={item.icon} /></span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <button type="button" aria-pressed={has(index)} onClick={() => toggle(index)}>
                <Icon name={has(index) ? 'check' : 'plus'} />
                {has(index) ? offer.added : offer.add}
                <span className="sr-only">: {item.title}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="build" data-full={all}>
          <p className="build__core"><Icon name="layers" />{offer.system}</p>
          <div className="build__parts" aria-live="polite">
            {chosen.length === 0
              ? <p>{offer.empty}</p>
              : <ul>{chosen.map((i) => <li key={i}><Icon name={items[i].icon} />{items[i].title}</li>)}</ul>}
          </div>
          {chosen.length === 0 ? (
            <a className="button button--solid button--lead" href="#contact">
              {offer.cta}<i aria-hidden="true"><Icon name="arrow" /></i>
            </a>
          ) : (
            <button type="button" className="button button--solid button--lead" onClick={send}>
              {offer.send}<i aria-hidden="true"><Icon name="arrow" /></i>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
