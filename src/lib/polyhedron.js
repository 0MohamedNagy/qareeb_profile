// A wireframe icosahedron around a counter-turning octahedron, with three orbit rings, drawn on a
// 2D canvas. Colours come from the --wire and --spark custom properties of the canvas.
import { budget } from './particles.js'
import { FINE } from './pointer.js'
import { everyFrame } from './ticker.js'

const PHI = (1 + Math.sqrt(5)) / 2

const unit = ([x, y, z], size) => {
  const length = Math.hypot(x, y, z)
  return [(x / length) * size, (y / length) * size, (z / length) * size]
}

/** Vertices, plus an edge between every pair at the shortest distance. */
function solid(points, size) {
  const vertices = points.map((point) => unit(point, size))
  const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
  const pairs = vertices.flatMap((a, i) => vertices.slice(i + 1).map((b, j) => [i, i + j + 1, gap(a, b)]))
  const shortest = Math.min(...pairs.map((pair) => pair[2]))
  return { vertices, edges: pairs.filter((pair) => pair[2] < shortest * 1.01) }
}

const outer = solid([-1, 1].flatMap((a) => [-PHI, PHI].flatMap((b) => [[0, a, b], [a, b, 0], [b, 0, a]])), 1.55)
const inner = solid([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], 0.8)
const RINGS = [
  { radius: 1.72, tilt: 1.25, lean: 0.35, speed: 0.34 },
  { radius: 1.86, tilt: 1.75, lean: -0.55, speed: -0.24 },
  { radius: 2, tilt: 0.55, lean: 1.05, speed: 0.16 },
]

function turn([x, y, z], ax, ay) {
  const x1 = x * Math.cos(ay) + z * Math.sin(ay)
  const z1 = z * Math.cos(ay) - x * Math.sin(ay)
  return [x1, y * Math.cos(ax) - z1 * Math.sin(ax), y * Math.sin(ax) + z1 * Math.cos(ax)]
}

/** Returns a cleanup. With `still`, one frame is drawn and redrawn only on resize or theme change. */
export function mountPolyhedron(canvas, still) {
  const c = canvas.getContext('2d')
  if (!c) return undefined
  let width = 0
  let height = 0
  let visible = true
  let colors = ['#2442d6', '#ffb224']
  const aim = { x: 0, y: 0 }
  const eased = { x: 0, y: 0 }

  const host = canvas.closest('section')
  let clock = 0
  let last = 0

  const draw = (time, steps = 1) => {
    // The clock stands still while the section is paused.
    const paused = host?.dataset.paused === 'true'
    if (!paused && last) clock += Math.min(time - last, 50)
    last = time
    if (paused) Object.assign(aim, eased)
    const t = clock / 1000
    const ease = 1 - 0.95 ** steps
    eased.x += (aim.x - eased.x) * ease
    eased.y += (aim.y - eased.y) * ease
    const scroll = still ? 0 : window.scrollY / (window.innerHeight || 1)
    const ax = 0.35 + t * 0.07 + eased.y * 0.9 + scroll * 0.9
    const ay = t * 0.13 + eased.x * 1.25 + scroll * 0.6
    const scale = Math.min(width, height) / 4.5
    const project = (point) => {
      const depth = 7 / (7 - point[2])
      return [width / 2 + point[0] * scale * depth, height / 2 + point[1] * scale * depth, point[2]]
    }
    c.clearRect(0, 0, width, height)

    const line = (a, b, color, alpha) => {
      c.strokeStyle = color
      c.globalAlpha = alpha
      c.beginPath()
      c.moveTo(a[0], a[1])
      c.lineTo(b[0], b[1])
      c.stroke()
    }
    const dot = (p, radius, color) => {
      c.fillStyle = color
      c.globalAlpha = 0.4 + (p[2] + 2) * 0.15
      c.beginPath()
      c.arc(p[0], p[1], radius, 0, Math.PI * 2)
      c.fill()
    }
    const mesh = ({ vertices, edges }, rx, ry, color, strength) => {
      const points = vertices.map((v) => project(turn(v, rx, ry)))
      c.lineWidth = 1
      edges.forEach(([a, b]) => line(points[a], points[b], color, strength * (0.65 + (points[a][2] + points[b][2]) * 0.11)))
      return points
    }

    mesh(outer, ax, ay, colors[0], 1).forEach((p) => dot(p, 2.2, colors[0]))
    mesh(inner, -ax * 1.3, -ay * 1.6, colors[1], 0.9)

    for (const ring of RINGS) {
      const at = (angle) => {
        const flat = turn([Math.cos(angle) * ring.radius, 0, Math.sin(angle) * ring.radius], ring.tilt - 1.35 + eased.y * 0.25, 0)
        const [x, y, z] = flat
        const lean = ring.lean + eased.x * 0.2
        return project([x * Math.cos(lean) - y * Math.sin(lean), x * Math.sin(lean) + y * Math.cos(lean), z])
      }
      c.lineWidth = 1
      // Segments of nearly the same strength are stroked together: a dozen strokes a ring, not 96.
      const shades = new Map()
      for (let i = 0, from = at(0); i < 96; i += 1) {
        const to = at(((i + 1) / 96) * Math.PI * 2)
        const shade = Math.round((0.1 + (to[2] + 2) * 0.06) * 50)
        if (!shades.has(shade)) shades.set(shade, new Path2D())
        const path = shades.get(shade)
        path.moveTo(from[0], from[1])
        path.lineTo(to[0], to[1])
        from = to
      }
      c.strokeStyle = colors[0]
      for (const [shade, path] of shades) {
        c.globalAlpha = shade / 50
        c.stroke(path)
      }
      dot(at(t * ring.speed + ring.radius * 4), 4.5, colors[1])
    }
    c.globalAlpha = 1
  }

  // The slow turn needs few frames; following the mouse or the scroll gets every frame.
  const { ratio, gap } = budget()
  const coarse = window.matchMedia('(pointer: coarse)').matches
  let drawn = -Infinity
  let scrolledTo = -1
  let idle = false
  const tick = (time) => {
    const paused = host?.dataset.paused === 'true'
    const y = window.scrollY
    const steering = !coarse && (y !== scrolledTo || Math.abs(aim.x - eased.x) + Math.abs(aim.y - eased.y) > 0.01)
    // Paused with nothing left to move: the picture on screen is already right.
    if (paused && idle && y === scrolledTo) return
    if (time - drawn < (steering && !paused ? 0 : gap)) return
    // The easing is per frame, so a long gap takes the steps it skipped.
    const steps = drawn > 0 ? Math.min(Math.round((time - drawn) / 16.7), 4) : 1
    drawn = time
    scrolledTo = y
    idle = paused
    draw(time, steps)
  }
  let stop = null
  const run = () => {
    if (still) draw(0)
    else if (visible) stop ??= everyFrame(tick)
    else {
      stop?.()
      stop = null
    }
  }
  const paint = () => {
    const style = getComputedStyle(canvas)
    colors = [style.getPropertyValue('--wire').trim() || colors[0], style.getPropertyValue('--spark').trim() || colors[1]]
    idle = false
    if (still) draw(0)
  }
  const size = () => {
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    c.setTransform(ratio, 0, 0, ratio, 0, 0)
    idle = false
    if (still) draw(0)
  }
  const move = (event) => {
    if (event.pointerType !== 'mouse') return
    aim.x = (event.clientX / window.innerWidth) * 2 - 1
    aim.y = (event.clientY / window.innerHeight) * 2 - 1
  }

  const sizes = new ResizeObserver(size)
  sizes.observe(canvas)
  const theme = new MutationObserver(paint)
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  const seen = new IntersectionObserver((entries) => {
    visible = entries.at(-1).isIntersecting
    run()
  })
  seen.observe(canvas)
  if (!still && window.matchMedia(FINE).matches) window.addEventListener('pointermove', move, { passive: true })
  paint()
  size()
  run()

  return () => {
    stop?.()
    sizes.disconnect()
    theme.disconnect()
    seen.disconnect()
    window.removeEventListener('pointermove', move)
  }
}
