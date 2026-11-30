import { useEffect, useRef } from 'react'
import { usePointerTilt } from '../lib/motion.js'

const bars = [46, 72, 58, 90, 66, 80]

/** An app taken apart: four screen layers, back to front. Decorative, abstract, no text. */
export default function PhoneStack() {
  const ref = useRef(null)
  usePointerTilt(ref)

  // The idle float runs only while the object is on screen.
  useEffect(() => {
    const el = ref.current
    if (!('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver((entries) => {
      el.dataset.idle = String(!entries.at(-1).isIntersecting)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className="stage" ref={ref} aria-hidden="true" dir="ltr">
      <div className="stage__glow" />
      <div className="stack">
        {[0, 1, 2, 3].map((n) => <i key={n} className={`post post--${n}`} />)}

        <div className="layer layer--base" style={{ '--n': 0 }}>
          <div className="screen">
            <i className="ring" />
            <i className="ring ring--small" />
          </div>
        </div>

        <div className="layer layer--data" style={{ '--n': 1 }}>
          <div className="screen">
            <i className="line line--head" />
            {[0, 1, 2, 3].map((n) => (
              <div className="row" key={n}>
                <i className="dot" />
                <span>
                  <i className="line" />
                  <i className="line line--short" />
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="layer layer--ui" style={{ '--n': 2 }}>
          <div className="screen">
            <i className="line line--head" />
            <div className="hero-card"><i className="line" /><i className="line line--short" /></div>
            <div className="chart">
              {bars.map((height) => <i key={height} style={{ height: `${height}%` }} />)}
            </div>
            <div className="tiles"><i /><i /></div>
          </div>
        </div>

        <div className="layer layer--front" style={{ '--n': 3 }}>
          <div className="screen">
            <i className="notch" />
            <div className="chip"><i className="dot" /><i className="line" /></div>
            <i className="fab" />
            <div className="tabs"><i /><i /><i /><i /></div>
          </div>
        </div>
      </div>
    </div>
  )
}
