import { useEffect, useRef } from 'react'
import { whenIdle } from '../lib/idle.js'
import { mountParticles } from '../lib/particles.js'

/** Decoration behind the first screen: drifting light, a grid lit by the mouse, and particles. */
export default function HeroBackdrop({ still }) {
  const canvas = useRef(null)
  useEffect(() => {
    let stop
    const cancel = whenIdle(() => { stop = mountParticles(canvas.current, still) })
    return () => {
      cancel()
      stop?.()
    }
  }, [still])
  return (
    <div className="hero-backdrop" aria-hidden="true">
      <i className="hero-backdrop__aurora" />
      <i className="hero-backdrop__aurora hero-backdrop__aurora--warm" />
      <i className="hero-backdrop__grid" />
      <i className="hero-backdrop__grid hero-backdrop__grid--lit" />
      <i className="hero-backdrop__light" />
      <canvas ref={canvas} />
    </div>
  )
}
