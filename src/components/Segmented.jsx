import { useRef } from 'react'

/** Tab list with a sliding thumb. Arrow keys follow the right-to-left order. */
export default function Segmented({ label, options, value, onChange, controls, accent, className = '' }) {
  const list = useRef(null)
  const index = options.findIndex(([key]) => key === value)

  const onKeyDown = (event) => {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[event.key]
    let next = null
    if (step) next = (index + step + options.length) % options.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = options.length - 1
    if (next === null) return
    event.preventDefault()
    onChange(options[next][0])
    list.current.querySelectorAll('[role="tab"]')[next].focus()
  }

  return (
    <div
      ref={list}
      role="tablist"
      aria-label={label}
      className={`segmented glass glass--thin ${className}`}
      style={{ '--count': options.length, '--index': index, '--accent': accent }}
      onKeyDown={onKeyDown}
    >
      <span className="segmented__thumb" aria-hidden="true" />
      {options.map(([key, text]) => (
        <button
          key={key}
          type="button"
          role="tab"
          aria-selected={key === value}
          aria-controls={controls}
          tabIndex={key === value ? 0 : -1}
          className="segmented__option"
          onClick={() => onChange(key)}
        >
          {text}
        </button>
      ))}
    </div>
  )
}
