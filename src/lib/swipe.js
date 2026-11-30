import { useEffect, useRef } from 'react'

const START = 8 // px before a press counts as a drag
const FAR = 0.16 // part of the width that turns the slide
const FAST = 0.35 // px per ms: a flick turns it too
const QUIET = 180 // ms without wheel events that ends a trackpad gesture

/**
 * Sideways gestures on `view`: finger, pen or mouse drag (--drag on `track` follows the hand) and
 * a horizontal trackpad or wheel swipe, one step per gesture. Up and down still scrolls the page
 * (`view` needs `touch-action: pan-y`). `onStep` gets 1 (next), -1 (back) or 0 (stay).
 */
export function useSwipe(view, track, options) {
  const latest = useRef(options)
  useEffect(() => {
    latest.current = options
  })

  useEffect(() => {
    const el = view.current
    const row = track.current
    let press = null
    let dragged = false

    const follow = (px) => {
      row.style.setProperty('--drag', `${px.toFixed(1)}px`)
    }
    const release = () => {
      delete el.dataset.dragging
      row.style.removeProperty('--drag')
      press = null
    }

    const down = (event) => {
      dragged = false
      if (!event.isPrimary || event.button !== 0) return
      press = { id: event.pointerId, x: event.clientX, y: event.clientY, at: event.timeStamp, dx: 0, speed: 0 }
    }
    const move = (event) => {
      if (!press || event.pointerId !== press.id) return
      // The button was let go somewhere this element could not hear it.
      if (!dragged && event.pointerType === 'mouse' && !(event.buttons & 1)) {
        press = null
        return
      }
      const dx = event.clientX - press.x
      if (!dragged) {
        const dy = Math.abs(event.clientY - press.y)
        if (Math.abs(dx) < START || Math.abs(dx) < dy) {
          if (dy > START) press = null // the page is scrolling
          return
        }
        dragged = true
        el.setPointerCapture(press.id)
        el.dataset.dragging = ''
        latest.current.onGrab()
      }
      const gap = Math.max(event.timeStamp - press.at, 1)
      press.speed = (dx - press.dx) / gap
      press.at = event.timeStamp
      press.dx = dx
      const { dir, first, last } = latest.current
      // Past either end the row resists.
      const past = (first && dx * dir < 0) || (last && dx * dir > 0)
      follow(past ? dx * 0.28 : dx)
    }
    const up = (event) => {
      if (!press || event.pointerId !== press.id) return
      if (!dragged) {
        press = null
        return
      }
      const { dx, speed, at } = press
      const flick = event.timeStamp - at < 100 && Math.abs(speed) > FAST && speed * dx > 0
      const turn = event.type === 'pointerup' && (Math.abs(dx) > el.clientWidth * FAR || flick)
      const step = turn ? Math.sign(dx * latest.current.dir) : 0
      release()
      latest.current.onStep(step)
    }
    // The press that ended a drag must not open the card under it.
    const click = (event) => {
      if (!dragged || event.detail === 0) return
      event.preventDefault()
      event.stopPropagation()
      dragged = false
    }
    const noGhost = (event) => event.preventDefault()

    let sum = 0
    let spent = false
    let strength = 0
    let spentAt = 0
    let quiet = 0
    const wheel = (event) => {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      // Also keeps the swipe from turning into the browser's back gesture.
      event.preventDefault()
      const size = Math.abs(event.deltaX)
      // A fresh push while the last one is still coasting.
      if (spent && event.timeStamp - spentAt > 350 && size > 30 && size > strength * 2.5) {
        spent = false
        sum = 0
      }
      strength = size
      clearTimeout(quiet)
      quiet = setTimeout(() => {
        sum = 0
        spent = false
      }, QUIET)
      if (spent) return
      sum += event.deltaX * (event.deltaMode === 1 ? 16 : 1)
      if (Math.abs(sum) < 40) return
      spent = true
      spentAt = event.timeStamp
      // Scrolling right is the same as pulling the row to the left.
      latest.current.onStep(Math.sign(-sum * latest.current.dir))
    }

    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('click', click, true)
    el.addEventListener('dragstart', noGhost)
    el.addEventListener('wheel', wheel, { passive: false })
    return () => {
      clearTimeout(quiet)
      release()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      el.removeEventListener('click', click, true)
      el.removeEventListener('dragstart', noGhost)
      el.removeEventListener('wheel', wheel)
    }
  }, [view, track])
}
