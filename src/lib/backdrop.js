// Section backgrounds drawn on a 2D canvas, one family in three kinds: a drifting particle
// network that reacts to the mouse, floating wireframe solids, and slow orbits. Colours come
// from the section's --accent. Fewer pieces and half the frames on small or touch screens.
import { FINE } from './pointer.js'
import { budget } from './particles.js'
import { everyFrame } from './ticker.js'

const TAU = Math.PI * 2

// A repeatable spread, so a still frame is composed the same way every time.
function seeded(seed) {
  let state = seed
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

const CUBE = [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x * 0.7, y * 0.7, z * 0.7])))
const OCTA = [[1.2, 0, 0], [-1.2, 0, 0], [0, 1.2, 0], [0, -1.2, 0], [0, 0, 1.2], [0, 0, -1.2]]
const TETRA = [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]].map((v) => v.map((n) => n * 0.75))

// An edge joins every pair of vertices at the shortest distance.
function wire(vertices) {
  const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
  const pairs = vertices.flatMap((a, i) => vertices.slice(i + 1).map((b, j) => [i, i + j + 1, gap(a, b)]))
  const shortest = Math.min(...pairs.map((pair) => pair[2]))
  return { vertices, edges: pairs.filter((pair) => pair[2] < shortest * 1.01) }
}
const SOLIDS = [CUBE, OCTA, TETRA].map(wire)

const line = (c, x1, y1, x2, y2, alpha) => {
  c.globalAlpha = alpha
  c.beginPath()
  c.moveTo(x1, y1)
  c.lineTo(x2, y2)
  c.stroke()
}

const dot = (c, x, y, r, alpha) => {
  c.globalAlpha = alpha
  c.beginPath()
  c.arc(x, y, r, 0, TAU)
  c.fill()
}

const wrap = (value, size) => ((value % size) + size) % size

const painters = {
  network(c, { width, height, light, random }) {
    const count = Math.round(Math.min(light ? 26 : 80, (width * height) / (light ? 15000 : 14000)))
    const points = Array.from({ length: count }, () => ({
      x: random() * width, y: random() * height, vx: (random() - 0.5) * 16, vy: (random() - 0.5) * 16, px: 0, py: 0,
    }))
    const reach = light ? 95 : 130
    return (t, mouse) => {
      for (const p of points) {
        let x = wrap(p.x + p.vx * t, width)
        let y = wrap(p.y + p.vy * t, height)
        if (mouse) {
          // Points step aside from the pointer.
          const d = Math.hypot(x - mouse.x, y - mouse.y)
          if (d < 150 && d > 0) {
            const push = ((150 - d) / 150) * 28
            x += ((x - mouse.x) / d) * push
            y += ((y - mouse.y) / d) * push
          }
        }
        p.px = x
        p.py = y
      }
      c.lineWidth = 1
      points.forEach((a, i) => {
        for (let j = i + 1; j < points.length; j += 1) {
          const b = points[j]
          const d = Math.hypot(a.px - b.px, a.py - b.py)
          if (d < reach) line(c, a.px, a.py, b.px, b.py, (1 - d / reach) * 0.22)
        }
        dot(c, a.px, a.py, 1.7, 0.34)
        if (mouse) {
          const d = Math.hypot(a.px - mouse.x, a.py - mouse.y)
          if (d < 210) line(c, a.px, a.py, mouse.x, mouse.y, (1 - d / 210) * 0.32)
        }
      })
    }
  },

  shapes(c, { width, height, light, random }) {
    const count = light ? 4 : 9
    const items = Array.from({ length: count }, (_, i) => ({
      solid: SOLIDS[i % SOLIDS.length],
      // Alternate sides, so the middle of the text stays calmer.
      x: (i % 2 ? 0.72 + random() * 0.26 : 0.02 + random() * 0.26) * width,
      y: ((i + random()) / count) * height,
      size: (light ? 16 : 22) + random() * (light ? 18 : 40),
      spin: 0.12 + random() * 0.2,
      rise: 5 + random() * 9,
      phase: random() * TAU,
    }))
    return (t, mouse) => {
      c.lineWidth = 1
      for (const item of items) {
        const ax = item.phase + t * item.spin
        const ay = item.phase * 2 + t * item.spin * 1.4
        const span = height + item.size * 4
        const shift = mouse ? (mouse.x / width - 0.5) * item.size * 0.5 : 0
        const cx = item.x + Math.sin(t * 0.2 + item.phase) * 14 - shift
        const cy = wrap(item.y - t * item.rise + item.size * 2, span) - item.size * 2
        const points = item.solid.vertices.map(([x, y, z]) => {
          const x1 = x * Math.cos(ay) + z * Math.sin(ay)
          const z1 = z * Math.cos(ay) - x * Math.sin(ay)
          const y2 = y * Math.cos(ax) - z1 * Math.sin(ax)
          const z2 = y * Math.sin(ax) + z1 * Math.cos(ax)
          const depth = 5 / (5 - z2)
          return [cx + x1 * item.size * depth, cy + y2 * item.size * depth]
        })
        for (const [a, b] of item.solid.edges) line(c, ...points[a], ...points[b], 0.2)
        for (const p of points) dot(c, p[0], p[1], 1.6, 0.24)
      }
    }
  },

  orbits(c, { width, height, light, random }) {
    const count = light ? 3 : 6
    const span = Math.min(width, height)
    const items = Array.from({ length: count }, (_, i) => ({
      x: width * (i % 2 ? 0.82 : 0.2) + (random() - 0.5) * width * 0.2,
      y: height * (0.15 + random() * 0.7),
      rx: span * (0.16 + random() * 0.3),
      squash: 0.3 + random() * 0.35,
      lean: random() * Math.PI,
      speed: (0.08 + random() * 0.14) * (i % 2 ? -1 : 1),
    }))
    return (t) => {
      c.lineWidth = 1
      for (const o of items) {
        const lean = o.lean + t * o.speed * 0.2
        c.globalAlpha = 0.28
        c.setLineDash([3, 7])
        c.beginPath()
        c.ellipse(o.x, o.y, o.rx, o.rx * o.squash, lean, 0, TAU)
        c.stroke()
        c.setLineDash([])
        const a = t * o.speed * 3
        const x = Math.cos(a) * o.rx
        const y = Math.sin(a) * o.rx * o.squash
        dot(c, o.x + x * Math.cos(lean) - y * Math.sin(lean), o.y + x * Math.sin(lean) + y * Math.cos(lean), 3.5, 0.4)
      }
    }
  },
}

/** Returns a cleanup. With `still`, one frame is drawn, and again on resize or theme change. */
export function mountBackdrop(canvas, variant, still) {
  const c = canvas.getContext('2d')
  const make = painters[variant]
  if (!c || !make) return undefined
  const fine = window.matchMedia(FINE)
  let width = 0
  let height = 0
  let paint = null
  let color = '#2442d6'
  let visible = false
  let stop = null
  let last = -Infinity
  const { gap } = budget()
  let mouse = null

  const light = () => width < 640 || !fine.matches
  const draw = (seconds) => {
    if (!paint) return
    c.clearRect(0, 0, width, height)
    c.strokeStyle = color
    c.fillStyle = color
    let local = null
    if (mouse && !still) {
      const box = canvas.getBoundingClientRect()
      const x = mouse.x - box.left
      const y = mouse.y - box.top
      if (x >= 0 && y >= 0 && x <= box.width && y <= box.height) local = { x, y }
    }
    paint(seconds, local)
    c.globalAlpha = 1
  }
  // A drawing that moves this slowly needs 30 frames a second at most, and none while the page
  // scrolls: those frames belong to the scroll.
  let scrolled = -Infinity
  const scrolling = () => {
    scrolled = performance.now()
  }
  const job = (time) => {
    if (time - last < gap || performance.now() - scrolled < 120) return true
    last = time
    draw(time / 1000)
    return true
  }
  const run = () => {
    if (visible && !still) stop ??= everyFrame(job)
    else {
      stop?.()
      stop = null
    }
    canvas.dataset.running = Boolean(stop)
  }
  const size = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h || (w === width && h === height)) return
    width = w
    height = h
    canvas.width = Math.round(width)
    canvas.height = Math.round(height)
    paint = make(c, { width, height, light: light(), random: seeded(7 + variant.length * 131) })
    draw(still ? 0 : performance.now() / 1000)
  }
  const tint = () => {
    color = getComputedStyle(canvas).getPropertyValue('--accent').trim() || color
    if (still || !stop) draw(still ? 0 : performance.now() / 1000)
  }
  const move = (event) => {
    if (event.pointerType === 'mouse') mouse = { x: event.clientX, y: event.clientY }
  }
  const leave = () => {
    mouse = null
  }

  const sizes = new ResizeObserver(size)
  sizes.observe(canvas)
  const theme = new MutationObserver(tint)
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  const seen = new IntersectionObserver((entries) => {
    visible = entries.at(-1).isIntersecting
    run()
  })
  seen.observe(canvas)
  if (!still && fine.matches) {
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
  }
  if (!still) window.addEventListener('scroll', scrolling, { passive: true })
  tint()
  size()

  return () => {
    window.removeEventListener('scroll', scrolling)
    stop?.()
    sizes.disconnect()
    theme.disconnect()
    seen.disconnect()
    window.removeEventListener('pointermove', move)
    document.documentElement.removeEventListener('pointerleave', leave)
  }
}
