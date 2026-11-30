import { useState } from 'react'

const TOP = 45000
const MARKS = [45000, 30000, 15000, 0]

/**
 * Daily sales as one line. The last day is still running, so its segment is dashed.
 * Time runs the way the language reads. Point at it, or use the arrow keys, to read a day.
 */
export default function SalesChart({ days, rtl, t, money, label }) {
  const [picked, setPicked] = useState(null)
  const last = days.length - 1
  const at = picked === null ? last : Math.min(picked, last)
  const x = (i) => {
    const p = 2.5 + (i / last) * 95
    return rtl ? 100 - p : p
  }
  const y = (value) => 100 - (Math.min(value, TOP) / TOP) * 100
  const line = (list, from) => list.map((day, i) => `${i ? 'L' : 'M'}${x(i + from)} ${y(day.value)}`).join('')
  const area = `${line(days, 0)}L${x(last)} 100L${x(0)} 100Z`
  const step = (by) => setPicked(Math.max(0, Math.min(last, at + by)))
  const pick = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const raw = ((e.clientX - box.left) / box.width) * 100
    const p = ((rtl ? 100 - raw : raw) - 2.5) / 95
    setPicked(Math.max(0, Math.min(last, Math.round(p * last))))
  }
  const day = days[at]
  const said = `${day.full}: ${money(day.value)}${at === last ? t('، حتى الآن', ', so far') : ''}`

  return (
    <div className="db-chart">
      <ul className="db-chart__scale" aria-hidden="true">
        {MARKS.map((mark) => <li key={mark} style={{ top: `${y(mark)}%` }}>{mark ? t(`${mark / 1000} ألف`, `${mark / 1000}k`) : '0'}</li>)}
      </ul>
      <div className="db-chart__plot" role="slider" tabIndex={0} aria-label={label} aria-valuemin={1} aria-valuemax={days.length}
        aria-valuenow={at + 1} aria-valuetext={said} dir="ltr"
        onPointerMove={pick} onPointerDown={pick} onFocus={() => setPicked((old) => old ?? last)} onPointerLeave={() => setPicked(null)} onBlur={() => setPicked(null)}
        onKeyDown={(e) => {
          const forward = rtl ? 'ArrowLeft' : 'ArrowRight'
          const backward = rtl ? 'ArrowRight' : 'ArrowLeft'
          const by = { [forward]: 1, ArrowUp: 1, [backward]: -1, ArrowDown: -1, Home: -days.length, End: days.length }[e.key]
          if (by === undefined) return
          e.preventDefault()
          step(by)
        }}>
        {MARKS.map((mark) => <i key={mark} className="db-chart__grid" style={{ top: `${y(mark)}%` }} />)}
        <svg key={days.length} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="db-chart__area" d={area} />
          <path className="db-chart__line" d={line(days.slice(0, last), 0)} />
          <path className="db-chart__line db-chart__line--open" d={line(days.slice(last - 1), last - 1)} />
        </svg>
        {picked !== null && <i className="db-chart__cross" style={{ left: `${x(at)}%` }} />}
        <i className="db-chart__dot" style={{ left: `${x(at)}%`, top: `${y(day.value)}%` }} />
        {picked !== null && (
          <p className="db-chart__tip" dir={rtl ? 'rtl' : 'ltr'} aria-hidden="true"
            style={{ left: `${x(at)}%`, top: `${y(day.value)}%`, translate: `${-x(at)}% calc(-100% - 11px)` }}>
            <span>{at === last ? t('اليوم حتى الآن', 'Today so far') : day.full}</span>
            <b>{money(day.value)}</b>
          </p>
        )}
      </div>
      <ul className="db-chart__days" aria-hidden="true" dir="ltr">
        {days.map((d, i) => (days.length <= 7 || (last - i) % 2 === 0) && <li key={d.date} style={{ left: `${x(i)}%` }}>{days.length <= 7 ? <><span>{d.week}</span> {d.date}</> : d.date}</li>)}
      </ul>
    </div>
  )
}
