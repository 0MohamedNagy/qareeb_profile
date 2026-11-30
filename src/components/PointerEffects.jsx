import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../lib/motion.js'
import { FINE, mountPointer } from '../lib/pointer.js'
import { useMediaQuery } from '../lib/useMediaQuery.js'

function Ring() {
  const ring = useRef(null)
  useEffect(() => mountPointer(ring.current), [])
  return <div className="cursor" ref={ring} aria-hidden="true" data-show="false"><i /></div>
}

/** Nothing on touch screens or under reduced motion. The native cursor stays. */
export default function PointerEffects() {
  const fine = useMediaQuery(FINE)
  const still = useReducedMotion()
  return fine && !still ? <Ring /> : null
}
