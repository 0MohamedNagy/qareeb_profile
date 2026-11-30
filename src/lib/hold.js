// Holds an element on screen while the page scrolls past it, and turns that scroll into steps.
import { useEffect, useRef, useState } from 'react'
import { clamp, onScrollFrame, useReducedMotion } from './motion.js'
import { jumpTo } from './smooth.js'
import { useMediaQuery } from './useMediaQuery.js'

const HEADER = 80 // the floating header covers this much of the top
const SLACK = 0.12 // how far past a stretch's edge (in stretches) the scroll goes before the step turns

/** The step for a scroll position of `raw` stretches, leaving `from` only once clearly outside it. */
export function stepAt(raw, from, steps) {
  if (from >= 0 && raw > from - SLACK && raw < from + 1 + SLACK) return from
  return clamp(Math.floor(raw), 0, steps - 1)
}

/**
 * ref: the element to hold; its parent is the track the scroll runs along (see .journey-track).
 * Only when the element fits under the header, never under reduced motion. While held, the share of
 * the track passed is written to --p on the element matching `meter`, once a frame, without a
 * render. `go(step)` is for buttons: it shows that step at once and brings the scroll along.
 */
export function useHold(ref, steps, setStep, meter) {
  const wide = useMediaQuery('(min-width: 60rem)')
  const still = useReducedMotion()
  const [height, setHeight] = useState(0)
  const [view, setView] = useState(() => window.innerHeight)
  const shown = useRef(-1)
  // The step a button is scrolling to; the stretches passed on the way are ignored.
  const aim = useRef(-1)

  useEffect(() => {
    const el = ref.current
    if (!el || !('ResizeObserver' in window)) return undefined
    const measure = () => {
      setHeight(el.offsetHeight)
      setView(window.innerHeight)
    }
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      watch.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [ref])

  const pinned = wide && !still && steps > 1 && height > 0 && height <= view - HEADER
  const top = Math.max(HEADER, Math.round((view - height) / 2))

  // The track's own start and length in page pixels.
  const run = () => {
    const track = ref.current.parentElement
    const start = track.getBoundingClientRect().top + window.scrollY - top
    return { start, length: track.offsetHeight - ref.current.offsetHeight }
  }

  useEffect(() => {
    if (!pinned) return undefined
    window.dispatchEvent(new Event('layoutchange'))
    const bar = ref.current.querySelector(meter)
    let written = ''
    shown.current = -1
    // The visitor's own scrolling takes over from a button's.
    const own = () => { aim.current = -1 }
    window.addEventListener('wheel', own, { passive: true })
    window.addEventListener('touchstart', own, { passive: true })
    window.addEventListener('keydown', own)
    window.addEventListener('pointerdown', own, { passive: true })
    const stop = onScrollFrame(() => {
      const { start, length } = run()
      const share = clamp((window.scrollY - start) / (length || 1))
      const value = share.toFixed(3)
      if (value !== written) {
        written = value
        bar?.style.setProperty('--p', value)
      }
      if (aim.current >= 0) {
        if (Math.floor(Math.min(share * steps, steps - 1)) !== aim.current) return
        aim.current = -1
      }
      const step = stepAt(share * steps, shown.current, steps)
      if (step === shown.current) return
      shown.current = step
      setStep(step)
    })
    return () => {
      stop()
      bar?.style.removeProperty('--p')
      window.removeEventListener('wheel', own)
      window.removeEventListener('touchstart', own)
      window.removeEventListener('keydown', own)
      window.removeEventListener('pointerdown', own)
    }
  }, [pinned, steps, top]) // eslint-disable-line react-hooks/exhaustive-deps

  const go = (step) => {
    setStep(step)
    if (!pinned) return
    const { start, length } = run()
    const target = start + (length * (step + 0.5)) / steps
    // Already held: the element does not move, so jump without passing through the other steps.
    const held = window.scrollY >= start - 1 && window.scrollY <= start + length + 1
    shown.current = step
    aim.current = held ? -1 : step
    jumpTo(target, !held)
  }

  return { pinned, style: pinned ? { '--stick': `${top}px`, '--hold': `${height}px` } : undefined, go }
}
