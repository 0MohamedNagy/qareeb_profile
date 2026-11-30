import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../lib/motion.js'
import PhoneStack from './PhoneStack.jsx'

const hasWebGL = () => Boolean(document.createElement('canvas').getContext('webgl2'))

/**
 * The interactive 3D object. The CSS version shows first, and stays when motion is reduced,
 * data saving is on, or WebGL (or the download) fails.
 */
export default function HeroObject() {
  const host = useRef(null)
  const canvas = useRef(null)
  const still = useReducedMotion()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (still || navigator.connection?.saveData || !hasWebGL()) return undefined
    let stop = null
    let cancelled = false
    // After the first paint, so the text is never waiting for the 3D library.
    const timer = setTimeout(() => {
      import('../lib/hero3d.js')
        .then(({ mountHero }) => {
          if (cancelled) return
          stop = mountHero(canvas.current, host.current, () => setReady(false))
          setReady(true)
        })
        .catch(() => {}) // the CSS object remains
    }, 150)
    return () => {
      cancelled = true
      clearTimeout(timer)
      stop?.()
      setReady(false)
    }
  }, [still])

  return (
    <div className="object" ref={host} data-ready={ready} aria-hidden="true">
      {!ready && <PhoneStack />}
      {!still && <canvas className="object__canvas" ref={canvas} />}
    </div>
  )
}
