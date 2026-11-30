// Motion basics. Content is visible by default: script only hides what is still below the screen,
// and only when it can show it again.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useMediaQuery } from './useMediaQuery.js'

export const REDUCED = '(prefers-reduced-motion: reduce)'

export const reduced = () => window.matchMedia(REDUCED).matches

export const useReducedMotion = () => useMediaQuery(REDUCED)

export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))

/** fn reads measurements and writes styles directly, at most once a frame. Returns a cleanup. */
export function onScrollFrame(fn) {
  let id = 0
  const run = () => {
    id ||= requestAnimationFrame(() => {
      id = 0
      fn()
    })
  }
  window.addEventListener('scroll', run, { passive: true })
  window.addEventListener('resize', run)
  run()
  return () => {
    cancelAnimationFrame(id)
    id = 0
    window.removeEventListener('scroll', run)
    window.removeEventListener('resize', run)
  }
}

/** Reveals the element when it scrolls into view. */
export function useReveal() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || reduced() || !('IntersectionObserver' in window)) return undefined
    if (el.getBoundingClientRect().top < window.innerHeight) return undefined

    el.dataset.reveal = 'pending'
    // Several records can arrive at once (a jump straight to this element), so check them all.
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && show(), {
      rootMargin: '0px 0px -8% 0px',
    })
    function show() {
      el.dataset.reveal = 'in'
      io.disconnect()
    }
    io.observe(el)
    el.addEventListener('focusin', show)
    window.addEventListener('beforeprint', show)
    return () => {
      io.disconnect()
      delete el.dataset.reveal
      el.removeEventListener('focusin', show)
      window.removeEventListener('beforeprint', show)
    }
  }, [])

  return ref
}

/**
 * Sets --px and --py (-1 to 1) on the element. A mouse steers by hovering; a finger or pen by
 * dragging (the element needs `touch-action: pan-y` so the page still scrolls).
 */
export function usePointerTilt(ref) {
  const still = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || still) return undefined
    let frame = 0
    const set = (x, y) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--px', x.toFixed(3))
        el.style.setProperty('--py', y.toFixed(3))
      })
    }
    const move = (event) => {
      const box = el.getBoundingClientRect()
      set(
        clamp(((event.clientX - box.left) / box.width) * 2 - 1, -1, 1),
        clamp(((event.clientY - box.top) / box.height) * 2 - 1, -1, 1),
      )
    }
    const rest = () => set(0, 0)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', rest)
    el.addEventListener('pointercancel', rest)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', rest)
      el.removeEventListener('pointercancel', rest)
      el.style.removeProperty('--px')
      el.style.removeProperty('--py')
    }
  }, [ref, still])
}

/** True once the element has come near the screen; used to load heavy parts late. */
export function useNear(ref, margin = '500px') {
  const [near, setNear] = useState(() => !('IntersectionObserver' in window))
  useEffect(() => {
    if (near || !ref.current) return undefined
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setNear(true), { rootMargin: margin })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [near, ref, margin])
  return near
}
