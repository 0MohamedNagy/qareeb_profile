// Holds an element on screen while the page scrolls past it, and turns that scroll into steps.
import { useEffect, useState } from 'react'
import { clamp, onScrollFrame, useReducedMotion } from './motion.js'
import { jumpTo } from './smooth.js'
import { useMediaQuery } from './useMediaQuery.js'

const HEADER = 80 // the floating header covers this much of the top

/**
 * ref: the element to hold; its parent is the track the scroll runs along (see .journey-track).
 * Only when the element fits under the header, never under reduced motion. `go(step)` is for
 * buttons: while held it scrolls to that step's stretch, so a click and the scroll always agree.
 */
export function useHold(ref, steps, setStep) {
  const wide = useMediaQuery('(min-width: 60rem)')
  const still = useReducedMotion()
  const [height, setHeight] = useState(0)
  const [view, setView] = useState(() => window.innerHeight)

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
    let last = -1
    return onScrollFrame(() => {
      const { start, length } = run()
      const step = Math.min(steps - 1, Math.floor(clamp((window.scrollY - start) / (length || 1)) * steps))
      // Only a change of stretch moves the step, so other changes are left alone.
      if (step === last) return
      last = step
      setStep(step)
    })
  }, [pinned, steps, top]) // eslint-disable-line react-hooks/exhaustive-deps

  const go = (step) => {
    if (!pinned) return setStep(step)
    const { start, length } = run()
    jumpTo(start + (length * (step + 0.5)) / steps, true)
  }

  return { pinned, style: pinned ? { '--stick': `${top}px`, '--hold': `${height}px` } : undefined, go }
}
