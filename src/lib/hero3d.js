// The hero object: a phone taken apart into screen layers, circled by small parts.
// Built from primitives and canvas-drawn textures (no model files). Loaded only on demand.
import {
  CanvasTexture, DirectionalLight, ExtrudeGeometry, Group, HemisphereLight, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Path, PerspectiveCamera, Scene, Shape, ShapeGeometry, SphereGeometry, SRGBColorSpace,
  TorusGeometry, WebGLRenderer,
} from 'three'

const COBALT = '#2442d6'
const AMBER = '#ffb224'
const PAPER = '#fffaf0'
const NAVY = '#0a1230'
const W = 2.7
const H = 5.5

function roundRect(w, h, r, path = new Shape()) {
  const x = -w / 2
  const y = -h / 2
  path.moveTo(x + r, y)
  path.lineTo(x + w - r, y)
  path.quadraticCurveTo(x + w, y, x + w, y + r)
  path.lineTo(x + w, y + h - r)
  path.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  path.lineTo(x + r, y + h)
  path.quadraticCurveTo(x, y + h, x, y + h - r)
  path.lineTo(x, y + r)
  path.quadraticCurveTo(x, y, x + r, y)
  return path
}

/** A flat screen face. `draw` paints on a 540 x 1100 canvas. */
function face(w, h, r, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(w * 200)
  canvas.height = Math.round(h * 200)
  const c = canvas.getContext('2d')
  const box = (x, y, bw, bh, radius, color) => {
    c.fillStyle = color
    c.beginPath()
    c.roundRect(x, y, bw, bh, radius)
    c.fill()
  }
  draw(box, c, canvas.width, canvas.height)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  const geometry = new ShapeGeometry(roundRect(w, h, r), 8)
  const uv = geometry.attributes.uv
  for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) / w + 0.5, uv.getY(i) / h + 0.5)
  return new Mesh(geometry, new MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false }))
}

function slab(w, h, r, depth, material, hole) {
  const shape = roundRect(w, h, r)
  if (hole) shape.holes.push(roundRect(w - hole * 2, h - hole * 2, Math.max(0.05, r - hole), new Path()))
  const geometry = new ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 2, curveSegments: 10 })
  geometry.translate(0, 0, -depth / 2)
  return new Mesh(geometry, material)
}

function build() {
  const scene = new Scene()
  const rig = new Group()
  scene.add(rig)
  const paint = (color, roughness = 0.4, metalness = 0.25) => new MeshStandardMaterial({ color, roughness, metalness })
  const shell = paint(COBALT)
  const edge = paint(AMBER, 0.35, 0.15)
  const light = paint(PAPER, 0.7, 0)

  const layer = (w, h, r, material, draw) => {
    const group = new Group()
    group.add(slab(w, h, r, 0.07, material))
    if (draw) {
      const top = face(w - 0.08, h - 0.08, r - 0.04, draw)
      top.position.z = 0.067
      group.add(top)
    }
    rig.add(group)
    return group
  }

  const back = new Group()
  back.add(slab(W, H, 0.42, 0.22, shell))
  const glow = face(W - 0.24, H - 0.24, 0.32, (box, c, w, h) => {
    box(0, 0, w, h, 0, NAVY)
    c.lineWidth = 7
    for (let i = 1; i < 6; i += 1) {
      c.strokeStyle = i % 2 ? COBALT : '#33407e'
      c.beginPath()
      c.arc(w * 0.78, h * 0.78, i * 74, 0, Math.PI * 2)
      c.stroke()
    }
    box(w / 2 - 70, 28, 140, 34, 17, '#000716')
  })
  glow.position.z = 0.14
  back.add(glow)
  rig.add(back)

  const data = layer(W - 0.3, H - 0.42, 0.3, light, (box, c, w, h) => {
    box(0, 0, w, h, 0, PAPER)
    box(40, 90, w * 0.5, 40, 20, NAVY)
    box(40, 150, w * 0.32, 22, 11, '#a8aec6')
    for (let i = 0; i < 5; i += 1) {
      const y = 230 + i * 148
      box(30, y, w - 60, 124, 30, '#ece7dc')
      box(52, y + 28, 68, 68, 22, i % 2 ? AMBER : COBALT)
      box(146, y + 34, w * 0.4, 24, 12, NAVY)
      box(146, y + 74, w * 0.28, 18, 9, '#9aa1ba')
    }
  })

  const ui = layer(W - 0.62, 2.55, 0.26, shell, (box, c, w, h) => {
    box(0, 0, w, h, 0, COBALT)
    box(36, 40, w * 0.46, 28, 14, '#ffffff')
    box(36, 88, w * 0.3, 18, 9, '#aebcff')
    const bars = [0.42, 0.68, 0.5, 0.86, 0.6, 0.78]
    bars.forEach((v, i) => box(36 + i * ((w - 72) / 6), h - 40 - v * (h - 200), (w - 72) / 6 - 16, v * (h - 200), 14, i === 3 ? AMBER : '#7f95f5'))
  })

  const card = layer(W - 0.95, 1.05, 0.24, edge, (box, c, w, h) => {
    box(0, 0, w, h, 0, AMBER)
    c.fillStyle = NAVY
    c.beginPath()
    c.arc(76, h / 2, 40, 0, Math.PI * 2)
    c.fill()
    box(142, h / 2 - 36, w * 0.45, 26, 13, NAVY)
    box(142, h / 2 + 12, w * 0.3, 18, 9, '#7a5200')
  })

  // The outer glass edge, lifted off the front.
  const frame = new Group()
  frame.add(slab(W, H, 0.42, 0.07, shell, 0.09))
  rig.add(frame)

  const orbits = new Group()
  const ring = (radius, color, tiltX, tiltY) => {
    const pivot = new Group()
    pivot.rotation.set(tiltX, tiltY, 0)
    const spin = new Group()
    spin.add(new Mesh(new TorusGeometry(radius, 0.012, 8, 120), new MeshBasicMaterial({ color, transparent: true, opacity: 0.6 })))
    pivot.add(spin)
    orbits.add(pivot)
    return spin
  }
  const first = ring(3.2, AMBER, 1.25, 0.28)
  const second = ring(2.75, '#6d86f7', 1.75, -0.5)
  const part = (parent, geometry, material, angle, radius) => {
    const mesh = new Mesh(geometry, material)
    mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
    parent.add(mesh)
    return mesh
  }
  part(first, new SphereGeometry(0.2, 32, 24), edge, 0.4, 3.2)
  part(first, new TorusGeometry(0.2, 0.075, 16, 40), shell, 2.7, 3.2)
  part(second, new SphereGeometry(0.13, 24, 16), shell, 4.1, 2.75)
  part(second, slab(0.42, 0.42, 0.13, 0.14, edge).geometry, edge, 1.4, 2.75)
  rig.add(orbits)

  scene.add(new HemisphereLight('#ffffff', '#27306a', 2.1))
  const sun = new DirectionalLight('#ffffff', 1.8)
  sun.position.set(3, 4, 6)
  scene.add(sun)

  return { scene, rig, shell, layers: { back, data, ui, card, frame }, rings: [first, second] }
}

/** Draws into `canvas` while `host` is on screen. Throws when WebGL is unavailable. */
export function mountHero(canvas, host, onLost) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
  const { scene, rig, shell, layers, rings } = build()
  const camera = new PerspectiveCamera(28, 1, 0.1, 60)
  const aim = { x: 0, y: 0 }
  const eased = { x: 0, y: 0, s: 0, in: 0 }
  let frame = 0
  let visible = true
  let last = 0

  const theme = () => shell.color.set(document.documentElement.dataset.theme === 'dark' ? '#3558ee' : COBALT)
  const watcher = new MutationObserver(theme)
  watcher.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  theme()

  const size = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // Far enough for the orbit (about 7.2 wide, 7.6 tall) to fit either way.
    const tan = Math.tan((camera.fov * Math.PI) / 360)
    camera.position.z = Math.max(7.4 / 2 / tan, 6.8 / 2 / (tan * camera.aspect))
    camera.updateProjectionMatrix()
  }

  const tick = (now) => {
    frame = requestAnimationFrame(tick)
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
    last = now
    const t = now / 1000
    const k = 1 - Math.exp(-dt * 6)
    const box = host.getBoundingClientRect()
    const scrolled = Math.min(1, Math.max(0, -box.top / (box.height || 1)))
    eased.x += (aim.x - eased.x) * k
    eased.y += (aim.y - eased.y) * k
    eased.s += (scrolled - eased.s) * k
    eased.in += (1 - eased.in) * (1 - Math.exp(-dt * 2.6))

    const spread = (0.5 + eased.s * 0.65 + Math.sin(t * 0.7) * 0.04) * eased.in
    layers.back.position.z = -spread * 1.15
    layers.data.position.set(-spread * 0.12, 0, -spread * 0.2)
    layers.ui.position.set(spread * 0.55, -0.55 - eased.s * 0.3, spread * 0.75)
    layers.card.position.set(-spread * 0.8, 1.35 + Math.sin(t * 1.1) * 0.06, spread * 1.55)
    layers.frame.position.z = spread * 2.1

    rig.rotation.y = -0.58 + eased.x * 0.42 + eased.s * 0.55 + (1 - eased.in) * -1.1
    rig.rotation.x = -0.08 + eased.y * 0.22
    rig.rotation.z = 0.1
    rig.position.y = Math.sin(t * 0.8) * 0.07
    rings[0].rotation.z = t * 0.28
    rings[1].rotation.z = -t * 0.4
    renderer.render(scene, camera)
  }

  const run = () => {
    cancelAnimationFrame(frame)
    frame = 0
    if (visible && !document.hidden) frame = requestAnimationFrame(tick)
  }

  const move = (event) => {
    if (event.pointerType === 'mouse') {
      aim.x = (event.clientX / window.innerWidth) * 2 - 1
      aim.y = (event.clientY / window.innerHeight) * 2 - 1
    } else if (host.contains(event.target)) {
      const box = host.getBoundingClientRect()
      aim.x = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width) * 2 - 1))
      aim.y = Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height) * 2 - 1))
    }
  }
  const lost = (event) => {
    event.preventDefault()
    cancelAnimationFrame(frame)
    onLost()
  }

  const sizes = new ResizeObserver(size)
  sizes.observe(canvas)
  const seen = new IntersectionObserver((entries) => {
    visible = entries.at(-1).isIntersecting
    run()
  })
  seen.observe(host)
  window.addEventListener('pointermove', move, { passive: true })
  document.addEventListener('visibilitychange', run)
  canvas.addEventListener('webglcontextlost', lost)
  size()
  run()

  return () => {
    cancelAnimationFrame(frame)
    sizes.disconnect()
    seen.disconnect()
    watcher.disconnect()
    window.removeEventListener('pointermove', move)
    document.removeEventListener('visibilitychange', run)
    canvas.removeEventListener('webglcontextlost', lost)
    scene.traverse((item) => {
      item.geometry?.dispose()
      item.material?.map?.dispose()
      item.material?.dispose()
    })
    renderer.dispose()
  }
}
