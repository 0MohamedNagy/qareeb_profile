import { frameGap } from './idle.js'

// Slow points of light behind the first screen. Near the mouse they link to it and to each other.
// Colours come from the --wire and --spark custom properties of the canvas.
const NEAR = 170
const LINK = 110

/** Returns a cleanup. With `still`, one frame is drawn and redrawn only on resize or theme change. */
export function mountParticles(canvas, still) {
  const c = canvas.getContext('2d')
  const host = canvas.closest('section')
  if (!c || !host) return undefined
  let width = 0
  let height = 0
  let frame = 0
  let visible = true
  let last = 0
  let dots = []
  const gap = frameGap()
  let colors = ['#2442d6', '#ffb224']
  const mouse = { x: -1e4, y: -1e4 }

  const line = (a, b, alpha) => {
    c.globalAlpha = alpha
    c.beginPath()
    c.moveTo(a.x, a.y)
    c.lineTo(b.x, b.y)
    c.stroke()
  }
  const draw = (step) => {
    c.clearRect(0, 0, width, height)
    c.lineWidth = 1
    c.strokeStyle = colors[0]
    const close = []
    for (const dot of dots) {
      dot.x = (dot.x + dot.vx * step + width) % width
      dot.y = (dot.y + dot.vy * step + height) % height
      const far = Math.hypot(dot.x - mouse.x, dot.y - mouse.y)
      if (far < NEAR) {
        line(dot, mouse, (1 - far / NEAR) * 0.55)
        close.push(dot)
      }
      c.fillStyle = colors[dot.warm ? 1 : 0]
      c.globalAlpha = far < NEAR ? 0.95 : 0.4
      c.beginPath()
      c.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2)
      c.fill()
    }
    close.forEach((a, i) => close.slice(i + 1).forEach((b) => {
      const gap = Math.hypot(a.x - b.x, a.y - b.y)
      if (gap < LINK) line(a, b, (1 - gap / LINK) * 0.4)
    }))
    c.globalAlpha = 1
  }

  const tick = (time) => {
    frame = requestAnimationFrame(tick)
    if (time - last < gap) return
    // Speed is per second, so it is the same on every screen refresh rate.
    if (host.dataset.paused !== 'true') draw(Math.min((time - last) / 1000, 0.05))
    last = time
  }
  const run = () => {
    cancelAnimationFrame(frame)
    last = performance.now()
    if (still) draw(0)
    else if (visible && !document.hidden) frame = requestAnimationFrame(tick)
  }
  const paint = () => {
    const style = getComputedStyle(canvas)
    colors = [style.getPropertyValue('--wire').trim() || colors[0], style.getPropertyValue('--spark').trim() || colors[1]]
    draw(0)
  }
  const size = () => {
    width = canvas.clientWidth || 1
    height = canvas.clientHeight || 1
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    c.setTransform(ratio, 0, 0, ratio, 0, 0)
    const count = Math.min(90, Math.round((width * height) / 15000))
    dots = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 18,
      vy: (Math.random() - 0.5) * 18,
      r: 0.8 + Math.random() * 1.4,
      warm: i % 6 === 0,
    }))
    draw(0)
  }
  const move = (event) => {
    if (still || event.pointerType === 'touch') return
    const box = canvas.getBoundingClientRect()
    mouse.x = event.clientX - box.left
    mouse.y = event.clientY - box.top
  }
  const leave = () => { mouse.x = -1e4; mouse.y = -1e4 }

  const sizes = new ResizeObserver(size)
  sizes.observe(canvas)
  const theme = new MutationObserver(paint)
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  const seen = new IntersectionObserver((entries) => {
    visible = entries.at(-1).isIntersecting
    run()
  })
  seen.observe(canvas)
  host.addEventListener('pointermove', move)
  host.addEventListener('pointerleave', leave)
  document.addEventListener('visibilitychange', run)
  size()
  paint()
  run()

  return () => {
    cancelAnimationFrame(frame)
    sizes.disconnect()
    theme.disconnect()
    seen.disconnect()
    host.removeEventListener('pointermove', move)
    host.removeEventListener('pointerleave', leave)
    document.removeEventListener('visibilitychange', run)
  }
}
