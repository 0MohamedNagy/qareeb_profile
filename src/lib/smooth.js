// Smooth wheel scrolling (Lenis). It drives the native scroll position, so sticky elements,
// IntersectionObserver and scroll listeners keep working. Never loaded under reduced motion.
import { useEffect } from 'react'
import { reduced, useReducedMotion } from './motion.js'

let lenis = null
let locks = 0

export function useSmoothScroll() {
  const still = useReducedMotion()

  useEffect(() => {
    if (still) return undefined
    let cancelled = false
    Promise.all([import('lenis'), import('lenis/dist/lenis.css')])
      .then(([{ default: Lenis }]) => {
        if (cancelled) return
        lenis = new Lenis({ autoRaf: true, anchors: true })
        if (locks) lenis.stop()
      })
      .catch(() => {}) // native scrolling remains
    return () => {
      cancelled = true
      lenis?.destroy()
      lenis = null
    }
  }, [still])
}

/** Stops page scrolling until the returned function is called (menu, dialog). */
export function lockScroll() {
  locks += 1
  lenis?.stop()
  document.documentElement.classList.add('locked')
  let held = true
  return () => {
    if (!held) return
    held = false
    locks -= 1
    if (locks) return
    document.documentElement.classList.remove('locked')
    lenis?.start()
  }
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0)
  else window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })
}
