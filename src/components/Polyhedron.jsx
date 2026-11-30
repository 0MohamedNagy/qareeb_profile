import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../lib/motion.js'
import { whenIdle } from '../lib/idle.js'
import { mountPolyhedron } from '../lib/polyhedron.js'

/** Decoration behind the portrait: a slowly turning wireframe solid with orbit rings. */
export default function Polyhedron({ className = '' }) {
  const canvas = useRef(null)
  const still = useReducedMotion()
  useEffect(() => {
    let stop
    const cancel = whenIdle(() => { stop = mountPolyhedron(canvas.current, still) })
    return () => {
      cancel()
      stop?.()
    }
  }, [still])
  return <canvas className={`wire ${className}`.trim()} ref={canvas} aria-hidden="true" />
}
