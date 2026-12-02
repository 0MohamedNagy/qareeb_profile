// Mouse effects, for a fine pointer without reduced motion only: a ring that follows the cursor,
// magnetic buttons, tilting cards with glare and a spotlight in each section. The first screen has
// its own motion (heroMotion.js).
// Only transforms and opacity change, from the shared frame loop, which rests once all is still.
import { clamp } from './motion.js'
import { everyFrame } from './ticker.js'

export const FINE = '(hover: hover) and (pointer: fine)'

const ACTIVE = 'a[href], button, input, select, textarea, summary, label, .skillrow li, .offers li'
const MAGNET = '.button, .tool, .filters button'
const TILT = '[data-tilt]'

const settle = (state, key, goal, ease) => {
  state[key] += (goal - state[key]) * ease
  if (Math.abs(goal - state[key]) < 0.02) state[key] = goal
  return state[key] === goal
}

/** `ring` is the follower element. Returns a cleanup. */
export function mountPointer(ring) {
  const at = { x: 0, y: 0 }
  const cursor = { x: 0, y: 0, s: 1 }
  const magnets = new Map()
  const tilts = new Map()
  let target = null
  let inside = false
  let spot = null
  let stop = null

  const wake = () => {
    stop ??= everyFrame(frame)
  }

  const clearMagnet = (el) => el.style.removeProperty('translate')
  const clearTilt = (el) => {
    el.style.removeProperty('transform')
    for (const name of ['--gx', '--gy', '--glare']) el.style.removeProperty(name)
  }

  function frame() {
    const el = inside && target?.isConnected ? target : null
    const found = el?.closest(MAGNET) ?? null
    const magnet = found?.closest('.hero') ? null : found
    const tilt = el?.closest(TILT) ?? null
    const area = el?.closest('.backdrop-host') ?? null
    const light = area?.querySelector(':scope > .backdrop .spot, :scope > * > .backdrop .spot') ?? null

    // Read everything first, then write.
    if (magnet && !magnets.has(magnet)) magnets.set(magnet, { x: 0, y: 0 })
    if (tilt && !tilts.has(tilt)) tilts.set(tilt, { rx: 0, ry: 0, gx: 0, gy: 0, a: 0 })
    const magnetBox = magnet?.getBoundingClientRect()
    const tiltBox = tilt?.getBoundingClientRect()
    const lightBox = light?.parentElement.getBoundingClientRect()
    let rest = true

    rest = settle(cursor, 'x', at.x, 0.22) && rest
    rest = settle(cursor, 'y', at.y, 0.22) && rest
    rest = settle(cursor, 's', el?.closest(ACTIVE) ? 1.8 : 1, 0.2) && rest
    ring.style.transform = `translate3d(${cursor.x.toFixed(1)}px, ${cursor.y.toFixed(1)}px, 0) scale(${cursor.s.toFixed(3)})`
    ring.dataset.show = inside
    ring.dataset.active = cursor.s > 1.2

    for (const [item, state] of magnets) {
      let x = 0
      let y = 0
      if (item === magnet) {
        // The box already includes the offset applied so far.
        x = clamp((at.x - (magnetBox.left - state.x + magnetBox.width / 2)) * 0.28, -9, 9)
        y = clamp((at.y - (magnetBox.top - state.y + magnetBox.height / 2)) * 0.4, -7, 7)
      }
      const doneX = settle(state, 'x', x, 0.2)
      const done = settle(state, 'y', y, 0.2) && doneX
      rest = done && rest
      if (item !== magnet && done) {
        clearMagnet(item)
        magnets.delete(item)
      } else item.style.translate = `${state.x.toFixed(2)}px ${state.y.toFixed(2)}px`
    }

    for (const [item, state] of tilts) {
      const goal = { rx: 0, ry: 0, gx: state.gx, gy: state.gy, a: 0 }
      if (item === tilt) {
        const x = clamp((at.x - tiltBox.left) / tiltBox.width)
        const y = clamp((at.y - tiltBox.top) / tiltBox.height)
        // Larger cards turn less, so their edges move about as far.
        const most = clamp(4200 / tiltBox.width, 4, 11)
        Object.assign(goal, { rx: (0.5 - y) * most, ry: (x - 0.5) * most, gx: x * tiltBox.width, gy: y * tiltBox.height, a: 1 })
      }
      let done = true
      for (const key of Object.keys(goal)) done = settle(state, key, goal[key], 0.16) && done
      rest = done && rest
      if (item !== tilt && done) {
        clearTilt(item)
        tilts.delete(item)
      } else {
        item.style.transform = `perspective(900px) rotateX(${state.rx.toFixed(2)}deg) rotateY(${state.ry.toFixed(2)}deg)`
        item.style.setProperty('--gx', `${state.gx.toFixed(1)}px`)
        item.style.setProperty('--gy', `${state.gy.toFixed(1)}px`)
        item.style.setProperty('--glare', state.a.toFixed(3))
      }
    }

    if (spot && spot !== light) spot.style.removeProperty('opacity')
    spot = light
    if (light) {
      light.style.opacity = '1'
      light.style.transform = `translate3d(${(at.x - lightBox.left).toFixed(0)}px, ${(at.y - lightBox.top).toFixed(0)}px, 0)`
    }

    if (!rest) return true
    stop = null
    return false
  }

  const move = (event) => {
    if (event.pointerType !== 'mouse') return
    at.x = event.clientX
    at.y = event.clientY
    // The ring appears under the pointer instead of flying in from the corner.
    if (!inside) Object.assign(cursor, at)
    inside = true
    target = event.target
    wake()
  }
  const leave = () => {
    inside = false
    wake()
  }
  const scrolled = () => {
    if (!inside) return
    target = document.elementFromPoint(at.x, at.y)
    wake()
  }

  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('scroll', scrolled, { passive: true })
  document.documentElement.addEventListener('pointerleave', leave)

  return () => {
    stop?.()
    window.removeEventListener('pointermove', move)
    window.removeEventListener('scroll', scrolled)
    document.documentElement.removeEventListener('pointerleave', leave)
    for (const item of magnets.keys()) clearMagnet(item)
    for (const item of tilts.keys()) clearTilt(item)
    spot?.style.removeProperty('opacity')
  }
}
