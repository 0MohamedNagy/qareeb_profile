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
        lenis = new Lenis({ autoRaf: true })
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

/** Stops page scrolling until the returned function is called (menu). */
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

/** target: an element or a y position. Elements keep their CSS scroll-margin. */
export function jumpTo(target, smooth = false) {
  const animate = smooth && !reduced()
  let y = target
  if (typeof target !== 'number') {
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
    y = target.getBoundingClientRect().top + window.scrollY - margin
  }
  y = Math.max(0, y)
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(y, { immediate: !animate, force: true })
  } else window.scrollTo({ top: y, behavior: animate ? 'smooth' : 'instant' })
}

export const scrollToTop = () => jumpTo(0, true)
