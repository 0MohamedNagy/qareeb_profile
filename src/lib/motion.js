// Motion basics. Content is visible by default: script only hides what is still below the screen,
// and only when it can show it again.
import { useEffect, useLayoutEffect, useRef } from 'react'

export const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

export const finePointer = () => window.matchMedia?.('(pointer: fine)').matches ?? false

export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))

/** element.animate, skipped for reduced motion and where it does not exist. */
export function animate(element, frames, options) {
  if (!element?.animate || reduced()) return null
  return element.animate(frames, options)
}

export const shake = (element) =>
  animate(element, [0, -6, 6, -6, 6, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 300 })

/** Sets --px and --py (-1 to 1) on the element as a mouse moves over it; zero when it leaves. */
export function usePointerShift(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el || reduced() || !finePointer()) return undefined
    let frame = 0
    const set = (x, y) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--px', x)
        el.style.setProperty('--py', y)
      })
    }
    const move = (event) => {
      const box = el.getBoundingClientRect()
      set(
        clamp(((event.clientX - box.left) / box.width) * 2 - 1, -1, 1),
        clamp(((event.clientY - box.top) / box.height) * 2 - 1, -1, 1),
      )
    }
    const leave = () => set(0, 0)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [ref])
}

/** Reveals the children of the element when it scrolls into view. */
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
