import { useEffect, useRef } from 'react'
import { mountBackdrop } from '../lib/backdrop.js'
import { useReducedMotion } from '../lib/motion.js'

/**
 * Decoration behind a section (which needs the `backdrop-host` class): `light` is two soft
 * gradient lights; the other kinds are canvas drawings. All carry the mouse spotlight.
 */
export default function Backdrop({ variant }) {
  const ref = useRef(null)
  const still = useReducedMotion()

  useEffect(() => {
    const view = ref.current
    // The lights are still gradients; only a canvas drawing needs setting up.
    if (variant === 'light') return undefined
    // A drawing is set up only when its section comes near the screen, to keep the first load light.
    let stop
    const near = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      near.disconnect()
      stop = mountBackdrop(view.querySelector('canvas'), variant, still)
    }, { rootMargin: '200px' })
    near.observe(view)
    return () => {
      near.disconnect()
      stop?.()
    }
  }, [variant, still])

  return (
    <div className={`backdrop backdrop--${variant}`} aria-hidden="true">
      <div className="backdrop__view" ref={ref}>
        {variant === 'light' ? <><i className="glow" /><i className="glow glow--2" /></> : <canvas />}
        <i className="spot" />
      </div>
    </div>
  )
}
