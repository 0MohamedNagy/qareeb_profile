// A tiny app shell and the controls the built-in prototypes share. Sample data only.
import { useEffect, useRef } from 'react'
import { accentOf, onAccent } from '../lib/projects.js'
import Glyph from './Glyph.jsx'

export function Phone({ lang, accent, name, nav, tabs, title, subtitle, children }) {
  const screen = useRef(null)
  const sample = lang === 'ar' ? 'بيانات تجريبية' : 'Sample data'
  const key = `${nav.tab}:${nav.detail ?? ''}`

  // A control that left the screen took the keyboard with it: hand focus to the new screen.
  useEffect(() => {
    if (nav.move === 'push' || nav.move === 'pop') screen.current?.focus({ preventScroll: true })
  }, [key, nav.move])

  return (
    <div className="px" dir={lang === 'ar' ? 'rtl' : 'ltr'} lang={lang} style={{ '--c': accentOf(accent), '--on-c': onAccent(accent) }}>
      <div className="px__screen">
        <div className="px__status" aria-hidden="true">
          <span dir="ltr">9:41</span>
          <i className="px__island" />
          <span className="px__battery" />
        </div>
        <div className="px__bar">
          {nav.detail !== null && (
            <button type="button" className="px__back" onClick={nav.back} aria-label={lang === 'ar' ? 'رجوع' : 'Back'}>
              <Glyph name="back" />
            </button>
          )}
          <div>
            <p className="px__title">{title}</p>
            <p className="px__sub">{subtitle ?? name}</p>
          </div>
          <span className="px__sample">{sample}</span>
        </div>
        <div className="px__body" key={key} data-move={nav.move} ref={screen} tabIndex={-1} data-lenis-prevent="">
          {children}
        </div>
        <div className="px__tabs" role="group" aria-label={name}>
          {tabs.map((tab) => (
            <button key={tab.id} type="button" aria-current={nav.tab === tab.id ? 'page' : undefined} onClick={() => nav.go(tab.id)}>
              <span className="px__tabicon">
                <Glyph name={tab.icon} />
                {tab.badge > 0 && <i>{tab.badge}</i>}
              </span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export const Card = ({ tone, children }) => <div className={tone ? `px-card px-card--${tone}` : 'px-card'}>{children}</div>

export const Head = ({ children }) => <p className="px-head">{children}</p>

export const Tag = ({ tone, children }) => <span className={tone ? `px-tag px-tag--${tone}` : 'px-tag'}>{children}</span>

export function Row({ lead, title, text, end, onClick }) {
  const body = (
    <>
      {lead && <span className="px-row__lead">{lead}</span>}
      <span className="px-row__text">
        <b>{title}</b>
        {text && <small>{text}</small>}
      </span>
      {end && <span className="px-row__end">{end}</span>}
    </>
  )
  return onClick
    ? <button type="button" className="px-row" onClick={onClick}>{body}</button>
    : <div className="px-row">{body}</div>
}

export function Check({ checked, onChange, title, text }) {
  return (
    <button type="button" className="px-row px-check" aria-pressed={checked} onClick={() => onChange(!checked)}>
      <span className="px-check__box">{checked && <Glyph name="check" />}</span>
      <span className="px-row__text">
        <b>{title}</b>
        {text && <small>{text}</small>}
      </span>
    </button>
  )
}

export function Button({ children, ghost, ...props }) {
  return <button type="button" className={ghost ? 'px-button px-button--ghost' : 'px-button'} {...props}>{children}</button>
}

export function Chips({ options, value, onChange, label }) {
  return (
    <div className="px-chips" role="group" aria-label={label}>
      {options.map(([id, text]) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>{text}</button>
      ))}
    </div>
  )
}

export function Stepper({ value, onChange, label, min = 0, max = 99, step = 1 }) {
  return (
    <span className="px-stepper" role="group" aria-label={label}>
      <button type="button" aria-label={`${label} −`} disabled={value <= min} onClick={() => onChange(value - step)}>−</button>
      <output>{value}</output>
      <button type="button" aria-label={`${label} +`} disabled={value >= max} onClick={() => onChange(value + step)}>+</button>
    </span>
  )
}

export function Meter({ value, max, label }) {
  return (
    <div className="px-meter" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
      <i style={{ width: `${(value / max) * 100}%` }} />
    </div>
  )
}

export function Done({ title, text, children }) {
  return (
    <div className="px-done" role="status">
      <span><Glyph name="check" /></span>
      <b>{title}</b>
      {text && <small>{text}</small>}
      {children}
    </div>
  )
}
