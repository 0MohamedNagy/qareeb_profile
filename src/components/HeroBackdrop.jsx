import { useEffect, useRef } from 'react'
import { mountParticles } from '../lib/particles.js'

/** Decoration behind the first screen: drifting light, a grid lit by the mouse, and particles. */
export default function HeroBackdrop({ still }) {
  const canvas = useRef(null)
  useEffect(() => mountParticles(canvas.current, still), [still])
  return (
    <div className="backdrop" aria-hidden="true">
      <i className="backdrop__aurora" />
      <i className="backdrop__aurora backdrop__aurora--warm" />
      <i className="backdrop__grid" />
      <i className="backdrop__grid backdrop__grid--lit" />
      <i className="backdrop__light" />
      <canvas ref={canvas} />
    </div>
  )
}
