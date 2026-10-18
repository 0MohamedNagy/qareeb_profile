import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * High-performance 3D WebGL Canvas powered by Three.js
 * Tailored for real agricultural & livestock farm environments:
 * - 'palm': بستان النخيل وشجر الجوافة والفاكهة (Date Palms, Guava/Citrus Orchard & Weevil IoT)
 * - 'alfalfa': حقول البرسيم الحجازي والرشاش المحوري البيفوت (Alfalfa & Center Pivot Irrigation)
 * - 'cattle': مزارع الأبقار والأغنام والحلاب (Smart Dairy & Sheep Farm with Ear-Tag Telemetry)
 * - 'poultry': عنابر الدواجن والتسمين الحديثة (Climate-controlled Poultry Barn with Exhaust Fans)
 * - 'hub': مجمع الأنظمة والبيانات المركزي (Central Agri-Tech Core)
 */
export function Scene3D({
  activeScene = 'palm',
  wireframe = false,
  lightingMode = 'day', // 'day' | 'cyber' | 'sunset'
  autoSpin = true,
  exploded = false,
  onSelectHotspot,
  activeHotspotId,
}) {
  const containerRef = useRef(null)
  const stateRef = useRef({
    scene: null,
    camera: null,
    renderer: null,
    animId: null,
    objectsGroup: null,
    particles: null,
    hotspots: [],
    animatedElements: [],
    startTime: performance.now(),
    mouse: { x: 0, y: 0, targetX: 0, targetY: 0 },
    isDragging: false,
    dragStart: { x: 0, y: 0 },
    manualRotation: { x: 0.15, y: -0.3 },
    explodeProgress: 0,
    targetExplode: 0,
    raycaster: new THREE.Raycaster(),
    mouseVec: new THREE.Vector2(),
  })

  // Update exploded target
  useEffect(() => {
    stateRef.current.targetExplode = exploded ? 1 : 0
  }, [exploded])

  // Build Scene
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || 600

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x061810, 0.02)

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.set(0, 3.2, 9.5)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.35
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    // Group for objects
    const objectsGroup = new THREE.Group()
    scene.add(objectsGroup)

    const s = stateRef.current
    s.scene = scene
    s.camera = camera
    s.renderer = renderer
    s.objectsGroup = objectsGroup
    s.hotspots = []
    s.animatedElements = []

    // 2. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xfffbeb, 1.2)
    scene.add(ambientLight)
    s.ambientLight = ambientLight

    const dirLight1 = new THREE.DirectionalLight(0xfef08a, 2.8) // Sunlight
    dirLight1.position.set(8, 14, 10)
    scene.add(dirLight1)
    s.dirLight1 = dirLight1

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 1.4) // Sky fill
    dirLight2.position.set(-8, -2, -6)
    scene.add(dirLight2)
    s.dirLight2 = dirLight2

    const groundLight = new THREE.HemisphereLight(0xecfccb, 0x14532d, 0.8)
    scene.add(groundLight)

    // 3. Ambient Atmospheric Dust / Pollen
    const particleCount = 450
    const particleGeom = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 22
      positions[i + 1] = Math.random() * 8
      positions[i + 2] = (Math.random() - 0.5) * 22
    }
    particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const pCanvas = document.createElement('canvas')
    pCanvas.width = 32
    pCanvas.height = 32
    const pCtx = pCanvas.getContext('2d')
    const grad = pCtx.createRadialGradient(16, 16, 0, 16, 16, 16)
    grad.addColorStop(0, 'rgba(254, 240, 138, 0.95)')
    grad.addColorStop(0.5, 'rgba(52, 211, 153, 0.5)')
    grad.addColorStop(1, 'transparent')
    pCtx.fillStyle = grad
    pCtx.fillRect(0, 0, 32, 32)
    const pTex = new THREE.CanvasTexture(pCanvas)

    const particleMat = new THREE.PointsMaterial({
      color: 0xfef08a,
      size: 0.22,
      map: pTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const particleSystem = new THREE.Points(particleGeom, particleMat)
    scene.add(particleSystem)
    s.particles = particleSystem

    // 4. Build Specific Agricultural / Livestock Scene
    buildSceneByType(activeScene, s, wireframe)

    // 5. Mouse / Drag Events
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      s.mouse.targetX = x
      s.mouse.targetY = y

      if (s.isDragging) {
        const deltaX = e.clientX - s.dragStart.x
        const deltaY = e.clientY - s.dragStart.y
        s.manualRotation.y += deltaX * 0.008
        s.manualRotation.x = Math.max(-0.4, Math.min(0.6, s.manualRotation.x + deltaY * 0.008))
        s.dragStart.x = e.clientX
        s.dragStart.y = e.clientY
      }
    }

    const handleMouseDown = (e) => {
      s.isDragging = true
      s.dragStart.x = e.clientX
      s.dragStart.y = e.clientY

      if (onSelectHotspot && s.camera) {
        const rect = container.getBoundingClientRect()
        s.mouseVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
        s.mouseVec.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
        s.raycaster.setFromCamera(s.mouseVec, s.camera)
        const intersects = s.raycaster.intersectObjects(s.hotspots, true)
        if (intersects.length > 0) {
          let obj = intersects[0].object
          while (obj && !obj.userData?.hotspotId && obj.parent) {
            obj = obj.parent
          }
          if (obj?.userData?.hotspotId) {
            onSelectHotspot(obj.userData.hotspotId)
          }
        }
      }
    }

    const handleMouseUp = () => {
      s.isDragging = false
    }

    const handleResize = () => {
      if (!container || !renderer || !camera) return
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || 600
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', handleResize)
    container.addEventListener('mousemove', handleMouseMove)
    container.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    // Touch support
    const handleTouchStart = (e) => {
      if (e.touches.length === 1) {
        s.isDragging = true
        s.dragStart.x = e.touches[0].clientX
        s.dragStart.y = e.touches[0].clientY
      }
    }
    const handleTouchMove = (e) => {
      if (e.touches.length === 1 && s.isDragging) {
        const deltaX = e.touches[0].clientX - s.dragStart.x
        const deltaY = e.touches[0].clientY - s.dragStart.y
        s.manualRotation.y += deltaX * 0.008
        s.manualRotation.x = Math.max(-0.4, Math.min(0.6, s.manualRotation.x + deltaY * 0.008))
        s.dragStart.x = e.touches[0].clientX
        s.dragStart.y = e.touches[0].clientY
      }
    }
    const handleTouchEnd = () => {
      s.isDragging = false
    }
    container.addEventListener('touchstart', handleTouchStart, { passive: true })
    container.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('touchend', handleTouchEnd)

    // 6. Animation Loop
    const animate = () => {
      s.animId = requestAnimationFrame(animate)
      const elapsedTime = (performance.now() - s.startTime) / 1000

      s.mouse.x += (s.mouse.targetX - s.mouse.x) * 0.05
      s.mouse.y += (s.mouse.targetY - s.mouse.y) * 0.05
      s.explodeProgress += (s.targetExplode - s.explodeProgress) * 0.08

      if (objectsGroup) {
        if (autoSpin && !s.isDragging) {
          s.manualRotation.y += 0.003
        }
        objectsGroup.rotation.y = s.manualRotation.y + s.mouse.x * 0.2
        objectsGroup.rotation.x = s.manualRotation.x - s.mouse.y * 0.15
        objectsGroup.position.y = Math.sin(elapsedTime * 1.2) * 0.08
      }

      // Animate Particles
      if (particleSystem) {
        particleSystem.rotation.y = elapsedTime * 0.02
      }

      // Animate scene-specific items
      s.animatedElements.forEach((fn) => fn(elapsedTime, s.explodeProgress))

      // Animate Hotspot Beacons
      s.hotspots.forEach((h, index) => {
        const pulse = 1 + Math.sin(elapsedTime * 3.5 + index) * 0.18
        h.scale.set(pulse, pulse, pulse)

        if (h.userData?.basePos) {
          const bp = h.userData.basePos
          h.position.x = bp.x * (1 + s.explodeProgress * 0.8)
          h.position.y = bp.y * (1 + s.explodeProgress * 0.6)
          h.position.z = bp.z * (1 + s.explodeProgress * 0.8)
        }
      })

      renderer.render(scene, camera)
    }

    animate()

    // Cleanup
    return () => {
      cancelAnimationFrame(s.animId)
      window.removeEventListener('resize', handleResize)
      container.removeEventListener('mousemove', handleMouseMove)
      container.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [activeScene])

  // Lighting Mode Updates
  useEffect(() => {
    const s = stateRef.current
    if (!s.dirLight1 || !s.dirLight2 || !s.ambientLight || !s.scene) return

    if (lightingMode === 'day') {
      s.dirLight1.color.setHex(0xfef08a)
      s.dirLight1.intensity = 2.8
      s.dirLight2.color.setHex(0x38bdf8)
      s.dirLight2.intensity = 1.3
      s.ambientLight.intensity = 1.2
      s.scene.fog.color.setHex(0x0a2618)
    } else if (lightingMode === 'sunset') {
      s.dirLight1.color.setHex(0xf97316)
      s.dirLight1.intensity = 3.2
      s.dirLight2.color.setHex(0xa855f7)
      s.dirLight2.intensity = 1.8
      s.ambientLight.intensity = 0.8
      s.scene.fog.color.setHex(0x240d1a)
    } else {
      // cyber
      s.dirLight1.color.setHex(0x10b981)
      s.dirLight1.intensity = 2.5
      s.dirLight2.color.setHex(0x38bdf8)
      s.dirLight2.intensity = 1.8
      s.ambientLight.intensity = 0.8
      s.scene.fog.color.setHex(0x030d08)
    }
  }, [lightingMode])

  // Wireframe updates
  useEffect(() => {
    const s = stateRef.current
    if (!s.objectsGroup) return
    s.objectsGroup.traverse((child) => {
      if (child.isMesh && child.material && !child.userData?.isHotspot) {
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => (m.wireframe = wireframe))
        } else {
          child.material.wireframe = wireframe
        }
      }
    })
  }, [wireframe])

  return (
    <div
      ref={containerRef}
      className="scene-3d-canvas-wrap"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        cursor: 'grab',
        touchAction: 'none',
      }}
    />
  )
}

/**
 * Builds the appropriate farm scene based on user selection
 */
function buildSceneByType(sceneType, state, wireframe) {
  const { objectsGroup } = state
  while (objectsGroup.children.length > 0) {
    const obj = objectsGroup.children[0]
    objectsGroup.remove(obj)
    if (obj.geometry) obj.geometry.dispose()
    if (obj.material) {
      if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
      else obj.material.dispose()
    }
  }

  state.hotspots = []
  state.animatedElements = []

  // Add fertile circular ground plane
  const groundGeom = new THREE.CylinderGeometry(5.2, 5.4, 0.35, 48)
  const groundMat = new THREE.MeshStandardMaterial({
    color: sceneType === 'alfalfa' ? 0x14532d : 0x271f16,
    roughness: 0.8,
    metalness: 0.1,
    wireframe,
  })
  const ground = new THREE.Mesh(groundGeom, groundMat)
  ground.position.y = -1.5
  objectsGroup.add(ground)

  // Ground grid lines ring
  const gridHelper = new THREE.PolarGridHelper(5.1, 8, 8, 48, 0x34d399, 0x10b981)
  gridHelper.position.y = -1.32
  objectsGroup.add(gridHelper)

  if (sceneType === 'palm') {
    buildPalmsAndFruitOrchard(state, wireframe)
  } else if (sceneType === 'alfalfa') {
    buildAlfalfaPivotField(state, wireframe)
  } else if (sceneType === 'cattle') {
    buildCattleAndSheepFarm(state, wireframe)
  } else if (sceneType === 'poultry') {
    buildPoultrySmartFarm(state, wireframe)
  } else {
    buildCentralHubScene(state, wireframe)
  }
}

/**
 * Helper to create an interactive 3D Hotspot Beacon
 */
function createHotspot(id, title, pos, color, state) {
  const node = new THREE.Group()
  node.position.copy(pos)
  node.userData = {
    hotspotId: id,
    title,
    basePos: pos.clone(),
    isHotspot: true,
  }

  // Glowing diamond / orb
  const orbGeom = new THREE.OctahedronGeometry(0.24, 0)
  const orbMat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.9,
    roughness: 0.2,
  })
  const orb = new THREE.Mesh(orbGeom, orbMat)
  node.add(orb)

  // Outer pulsating ring
  const ringGeom = new THREE.TorusGeometry(0.42, 0.025, 8, 24)
  const ringMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 })
  const ring = new THREE.Mesh(ringGeom, ringMat)
  ring.rotation.x = Math.PI / 2
  node.add(ring)

  state.objectsGroup.add(node)
  state.hotspots.push(node)
  return node
}

/**
 * SCENE 1: مزرعة النخيل وشجر الجوافة والفاكهة (Date Palms & Fruit Orchard)
 */
function buildPalmsAndFruitOrchard(state, wireframe) {
  const { objectsGroup } = state

  // Helper to build a detailed Date Palm (نخلة بلحي وتمر)
  function createPalmTree(x, z, scale = 1, trunkTilt = 0.08) {
    const palm = new THREE.Group()
    palm.position.set(x, -1.35, z)
    palm.scale.set(scale, scale, scale)

    // Trunk with segmented rings
    const trunkHeight = 3.6
    const trunkSegments = 10
    const trunkGroup = new THREE.Group()
    for (let i = 0; i < trunkSegments; i++) {
      const segH = trunkHeight / trunkSegments
      const segGeom = new THREE.CylinderGeometry(
        0.18 - i * 0.007,
        0.23 - i * 0.007,
        segH,
        8
      )
      const segMat = new THREE.MeshStandardMaterial({
        color: 0x543d2b,
        roughness: 0.9,
        wireframe,
      })
      const seg = new THREE.Mesh(segGeom, segMat)
      seg.position.y = i * segH + segH / 2
      seg.rotation.z = Math.sin(i * 0.4) * trunkTilt
      trunkGroup.add(seg)
    }
    palm.add(trunkGroup)

    // Golden Date clusters (عرجون بلح وتمر)
    const dateClusterGeom = new THREE.DodecahedronGeometry(0.3, 0)
    const dateMat = new THREE.MeshStandardMaterial({
      color: 0xd97706, // Amber dates
      emissive: 0xb45309,
      emissiveIntensity: 0.4,
      roughness: 0.4,
    })
    for (let d = 0; d < 4; d++) {
      const cluster = new THREE.Mesh(dateClusterGeom, dateMat)
      const angle = (d * Math.PI) / 2
      cluster.position.set(Math.cos(angle) * 0.35, trunkHeight - 0.25, Math.sin(angle) * 0.35)
      palm.add(cluster)
    }

    // Arching Palm Fronds (جريد النخل)
    const frondCount = 14
    const crown = new THREE.Group()
    crown.position.y = trunkHeight
    for (let f = 0; f < frondCount; f++) {
      const angle = (f / frondCount) * Math.PI * 2
      const frondCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(Math.cos(angle) * 1.2, 0.9, Math.sin(angle) * 1.2),
        new THREE.Vector3(Math.cos(angle) * 2.3, -0.4, Math.sin(angle) * 2.3)
      )
      const tubeGeom = new THREE.TubeGeometry(frondCurve, 12, 0.06, 6, false)
      const tubeMat = new THREE.MeshStandardMaterial({
        color: 0x15803d, // Lush palm green
        roughness: 0.5,
        wireframe,
      })
      const frond = new THREE.Mesh(tubeGeom, tubeMat)
      crown.add(frond)
    }
    palm.add(crown)

    // Animated gentle sway of palm crown
    state.animatedElements.push((time) => {
      crown.rotation.y = Math.sin(time * 0.8 + x) * 0.05
      crown.rotation.z = Math.cos(time * 0.9 + z) * 0.04
    })

    objectsGroup.add(palm)
    return palm
  }

  // Helper to build a lush Guava / Citrus Fruit tree (شجرة جوافة وموالح)
  function createGuavaTree(x, z, scale = 1) {
    const tree = new THREE.Group()
    tree.position.set(x, -1.35, z)
    tree.scale.set(scale, scale, scale)

    // Trunk
    const tGeom = new THREE.CylinderGeometry(0.12, 0.18, 1.4, 8)
    const tMat = new THREE.MeshStandardMaterial({ color: 0x78563c, roughness: 0.9, wireframe })
    const trunk = new THREE.Mesh(tGeom, tMat)
    trunk.position.y = 0.7
    tree.add(trunk)

    // Foliage Canopy (تجمعات أوراق الجوافة الخضراء)
    const cMat = new THREE.MeshStandardMaterial({
      color: 0x16a34a,
      roughness: 0.7,
      wireframe,
    })
    const c1 = new THREE.Mesh(new THREE.SphereGeometry(0.9, 12, 12), cMat)
    c1.position.set(0, 1.9, 0)
    tree.add(c1)

    const c2 = new THREE.Mesh(new THREE.SphereGeometry(0.65, 10, 10), cMat)
    c2.position.set(0.5, 2.2, 0.3)
    tree.add(c2)

    // Yellow Guava Fruits hanging (ثمار الجوافة)
    const fruitMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xca8a04,
      emissiveIntensity: 0.3,
      roughness: 0.3,
    })
    const fruitGeom = new THREE.SphereGeometry(0.12, 8, 8)
    for (let i = 0; i < 5; i++) {
      const fruit = new THREE.Mesh(fruitGeom, fruitMat)
      const ang = (i / 5) * Math.PI * 2
      fruit.position.set(Math.cos(ang) * 0.8, 1.7 + (i % 2) * 0.3, Math.sin(ang) * 0.8)
      tree.add(fruit)
    }

    objectsGroup.add(tree)
    return tree
  }

  // Place Palms & Fruit Trees
  createPalmTree(-1.2, -0.6, 1.15, 0.08)
  createPalmTree(1.4, -0.9, 0.95, -0.06)
  createGuavaTree(1.8, 1.1, 1.05)
  createGuavaTree(-1.8, 1.2, 0.9)

  // Smart Drip Irrigation Pipe connecting the orchard trees
  const pipeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.4, -1.3, 1.3),
    new THREE.Vector3(-1.2, -1.3, -0.6),
    new THREE.Vector3(1.4, -1.3, -0.9),
    new THREE.Vector3(1.8, -1.3, 1.1),
    new THREE.Vector3(2.5, -1.3, 1.4),
  ])
  const pipeGeom = new THREE.TubeGeometry(pipeCurve, 32, 0.035, 6, false)
  const pipeMat = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    emissive: 0x0284c7,
    emissiveIntensity: 0.6,
  })
  const pipe = new THREE.Mesh(pipeGeom, pipeMat)
  objectsGroup.add(pipe)

  // Hotspots:
  // 1. Red Palm Weevil Acoustic Detection IoT (مجس سوسة النخيل بالصوت والحرارة)
  createHotspot(
    'palm-weevil-iot',
    'مجس سوسة النخيل والمناخ الصوتي IoT',
    new THREE.Vector3(-1.2, 1.2, -0.3),
    0xef4444,
    state
  )

  // 2. Guava Orchard Drip & Soil Probes (شبكة التنقيط ورطوبة جذور الفاكهة)
  createHotspot(
    'orchard-drip',
    'متحكم الري بالتنقيط ومجسات الجذور للجوافة',
    new THREE.Vector3(1.8, -0.3, 1.1),
    0x10b981,
    state
  )

  // 3. Drone Multispectral Canopy Scanner (طائرة فحص قمم النخيل والأشجار)
  createHotspot(
    'canopy-drone',
    'درون الفحص الطيفي ورصد الإنتاجية',
    new THREE.Vector3(0, 3.4, 0.8),
    0x38bdf8,
    state
  )
}

/**
 * SCENE 2: حقول البرسيم الحجازي والرشاش المحوري البيفوت (Alfalfa & Pivot Irrigation Field)
 */
function buildAlfalfaPivotField(state, wireframe) {
  const { objectsGroup } = state

  // Center Pivot Tower (برج نقطة الارتكاز المركزية للبيفوت)
  const pivotCenter = new THREE.Group()
  pivotCenter.position.set(0, -1.35, 0)

  const towerGeom = new THREE.ConeGeometry(0.35, 2.2, 4)
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.9,
    roughness: 0.25,
    wireframe,
  })
  const tower = new THREE.Mesh(towerGeom, metalMat)
  tower.position.y = 1.1
  pivotCenter.add(tower)

  // Rotating Pivot Arm (ذراع الرشاش المحوري الدوار)
  const pivotArm = new THREE.Group()
  pivotArm.position.y = 1.9

  // Truss Pipe
  const armLength = 3.8
  const pipeGeom = new THREE.CylinderGeometry(0.05, 0.05, armLength, 8)
  pipeGeom.rotateZ(Math.PI / 2)
  const pipe = new THREE.Mesh(pipeGeom, metalMat)
  pipe.position.x = armLength / 2
  pivotArm.add(pipe)

  // Support Wheel Tower at end of span
  const wheelGeom = new THREE.CylinderGeometry(0.2, 0.2, 0.08, 12)
  wheelGeom.rotateZ(Math.PI / 2)
  const wheel1 = new THREE.Mesh(wheelGeom, metalMat)
  wheel1.position.set(armLength - 0.2, -1.1, 0.15)
  pivotArm.add(wheel1)
  const wheel2 = wheel1.clone()
  wheel2.position.z = -0.15
  pivotArm.add(wheel2)

  // Water Spray / Mist Droplets from the Pivot
  const sprayCount = 20
  for (let s = 1; s < sprayCount; s++) {
    const sprayDist = (s / sprayCount) * armLength
    const mistCone = new THREE.ConeGeometry(0.18, 0.7, 8, 1, true)
    const mistMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
      wireframe: true,
    })
    const mist = new THREE.Mesh(mistCone, mistMat)
    mist.position.set(sprayDist, -0.4, 0)
    pivotArm.add(mist)
  }

  pivotCenter.add(pivotArm)
  objectsGroup.add(pivotCenter)

  // Animate Pivot Arm slow sweep rotation!
  state.animatedElements.push((time) => {
    pivotArm.rotation.y = time * 0.25
  })

  // Alfalfa Crop Tufts (نبات البرسيم الحجازي المورق)
  const alfalfaCount = 55
  for (let a = 0; a < alfalfaCount; a++) {
    const ang = Math.random() * Math.PI * 2
    const dist = 0.8 + Math.random() * 3.4
    const tuft = new THREE.Group()
    tuft.position.set(Math.cos(ang) * dist, -1.35, Math.sin(ang) * dist)

    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x16a34a,
      emissive: 0x15803d,
      emissiveIntensity: 0.25,
      wireframe,
    })
    const leafGeom = new THREE.ConeGeometry(0.12, 0.45, 5)
    for (let l = 0; l < 3; l++) {
      const leaf = new THREE.Mesh(leafGeom, leafMat)
      leaf.rotation.z = (l - 1) * 0.35
      leaf.position.y = 0.22
      tuft.add(leaf)
    }
    objectsGroup.add(tuft)
  }

  // Hotspots:
  // 1. Pivot Irrigation Telemetry (ضغط مياه البيفوت، سرعة الدوران، والكهرباء)
  createHotspot(
    'pivot-telemetry',
    'وحدة التحكم بالرشاش المحوري البيفوت IoT',
    new THREE.Vector3(2.4, 0.9, 0),
    0x38bdf8,
    state
  )

  // 2. Alfalfa Growth & Soil Moisture Probe (رطوبة البرسيم ومؤشر الحش والبروتين)
  createHotspot(
    'alfalfa-probe',
    'مجس رطوبة تربة البرسيم ومؤشر الحشة القادمة',
    new THREE.Vector3(-1.8, -0.6, 1.6),
    0x10b981,
    state
  )
}

/**
 * SCENE 3: مزارع الأبقار والأغنام والحلاب (Smart Dairy & Sheep Farm)
 */
function buildCattleAndSheepFarm(state, wireframe) {
  const { objectsGroup } = state

  // Modern Open-air Dairy Barn Shelter (جمالون / عنبر مظلل للمواشي)
  const barn = new THREE.Group()
  barn.position.set(0, -1.35, -0.8)

  // Roof Canopy
  const roofGeom = new THREE.BoxGeometry(4.8, 0.08, 2.6)
  const roofMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.8,
    roughness: 0.3,
    wireframe,
  })
  const roof = new THREE.Mesh(roofGeom, roofMat)
  roof.position.y = 2.4
  barn.add(roof)

  // Solar panels on roof
  const solarGeom = new THREE.BoxGeometry(4.4, 0.04, 2.2)
  const solarMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.2,
    metalness: 0.9,
  })
  const solar = new THREE.Mesh(solarGeom, solarMat)
  solar.position.y = 2.46
  barn.add(solar)

  // Steel Pillars
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.9 })
  const pillarGeom = new THREE.CylinderGeometry(0.06, 0.06, 2.4, 8)
  const pillarPositions = [
    [-2.2, 1.2, -1.1],
    [2.2, 1.2, -1.1],
    [-2.2, 1.2, 1.1],
    [2.2, 1.2, 1.1],
  ]
  pillarPositions.forEach(([px, py, pz]) => {
    const p = new THREE.Mesh(pillarGeom, pillarMat)
    p.position.set(px, py, pz)
    barn.add(p)
  })

  // Automated Feed Trough (معلفة أوتوماتيكية)
  const troughGeom = new THREE.BoxGeometry(3.6, 0.35, 0.6)
  const troughMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 })
  const trough = new THREE.Mesh(troughGeom, troughMat)
  trough.position.set(0, 0.2, 0.6)
  barn.add(trough)

  objectsGroup.add(barn)

  // Helper to build a stylized Dairy Cow (بقرة هولشتاين مع طوق ذكي)
  function createCow(x, z, rotY = 0) {
    const cow = new THREE.Group()
    cow.position.set(x, -1.35, z)
    cow.rotation.y = rotY

    // Body (Black & White spotted look)
    const bodyGeom = new THREE.BoxGeometry(1.2, 0.75, 0.65)
    const cowMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.6, wireframe })
    const body = new THREE.Mesh(bodyGeom, cowMat)
    body.position.y = 0.8
    cow.add(body)

    // Black spot
    const spotGeom = new THREE.BoxGeometry(0.5, 0.45, 0.67)
    const spotMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 })
    const spot = new THREE.Mesh(spotGeom, spotMat)
    spot.position.set(0.1, 0.85, 0)
    cow.add(spot)

    // Head
    const headGeom = new THREE.BoxGeometry(0.42, 0.45, 0.45)
    const head = new THREE.Mesh(headGeom, cowMat)
    head.position.set(0.65, 1.1, 0)
    cow.add(head)

    // Smart IoT Telemetry Collar (طوق ذكي لرصد الحرارة والاجترار)
    const collarGeom = new THREE.TorusGeometry(0.28, 0.04, 8, 16)
    const collarMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x34d399,
      emissiveIntensity: 0.8,
    })
    const collar = new THREE.Mesh(collarGeom, collarMat)
    collar.position.set(0.52, 0.95, 0)
    collar.rotation.y = Math.PI / 2
    cow.add(collar)

    // 4 Legs
    const legGeom = new THREE.CylinderGeometry(0.07, 0.07, 0.55, 6)
    const legPositions = [
      [0.4, 0.28, 0.22],
      [0.4, 0.28, -0.22],
      [-0.4, 0.28, 0.22],
      [-0.4, 0.28, -0.22],
    ]
    legPositions.forEach(([lx, ly, lz]) => {
      const leg = new THREE.Mesh(legGeom, cowMat)
      leg.position.set(lx, ly, lz)
      cow.add(leg)
    })

    objectsGroup.add(cow)
    return cow
  }

  // Helper to build a stylized Sheep (خروف مع علامة أذن RFID)
  function createSheep(x, z, rotY = 0) {
    const sheep = new THREE.Group()
    sheep.position.set(x, -1.35, z)
    sheep.rotation.y = rotY

    // Woolly Body (Sphere)
    const woolGeom = new THREE.SphereGeometry(0.42, 10, 10)
    const woolMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9, wireframe })
    const body = new THREE.Mesh(woolGeom, woolMat)
    body.position.y = 0.52
    body.scale.set(1.2, 0.95, 0.85)
    sheep.add(body)

    // Head
    const headGeom = new THREE.BoxGeometry(0.24, 0.26, 0.24)
    const headMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 })
    const head = new THREE.Mesh(headGeom, headMat)
    head.position.set(0.45, 0.72, 0)
    sheep.add(head)

    // RFID Ear Tag Beacon (حلق أذن إلكتروني)
    const tagGeom = new THREE.OctahedronGeometry(0.08, 0)
    const tagMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b })
    const tag = new THREE.Mesh(tagGeom, tagMat)
    tag.position.set(0.45, 0.88, 0.14)
    sheep.add(tag)

    // Legs
    const legGeom = new THREE.CylinderGeometry(0.04, 0.04, 0.35, 6)
    const legPositions = [
      [0.22, 0.18, 0.15],
      [0.22, 0.18, -0.15],
      [-0.22, 0.18, 0.15],
      [-0.22, 0.18, -0.15],
    ]
    legPositions.forEach(([lx, ly, lz]) => {
      const leg = new THREE.Mesh(legGeom, headMat)
      leg.position.set(lx, ly, lz)
      sheep.add(leg)
    })

    objectsGroup.add(sheep)
    return sheep
  }

  createCow(-1.1, 0.3, 0.3)
  createCow(1.2, -0.2, -0.4)
  createSheep(-1.8, 1.4, 0.5)
  createSheep(1.7, 1.2, -0.8)

  // Hotspots:
  // 1. Cattle Health & Rumination IoT Collar (طوق رصد صحة الأبقار وإنتاج الحليب)
  createHotspot(
    'cow-collar-iot',
    'طوق الاستشعار الحيوي للأبقار والحلاب IoT',
    new THREE.Vector3(-0.6, -0.2, 0.3),
    0x10b981,
    state
  )

  // 2. RFID Livestock Weight & Grazing Tag (أقراط الأغنام الذكية ورصد الأوزان)
  createHotspot(
    'sheep-rfid-iot',
    'أقراط RFID الذكية لمتابعة نمو الأغنام والتحصين',
    new THREE.Vector3(1.7, -0.4, 1.2),
    0xf59e0b,
    state
  )

  // 3. Automated Milking & Bulk Tank Monitor (محبس الحلب وخزان التبريد الذكي)
  createHotspot(
    'dairy-tank-iot',
    'مراقبة جودة وتبريد الحليب ومحطة الحلب الآلي',
    new THREE.Vector3(0, 1.5, -0.8),
    0x38bdf8,
    state
  )
}

/**
 * SCENE 4: عنابر الدواجن والتسمين المغلقة (Smart Poultry & Broiler House)
 */
function buildPoultrySmartFarm(state, wireframe) {
  const { objectsGroup } = state

  const poultryBarn = new THREE.Group()
  poultryBarn.position.set(0, -1.35, 0)

  // Modern Closed Poultry House Shed (عنبر دواجن مغلق معزول شطيرة)
  const barnLength = 4.8
  const barnWidth = 2.4
  const barnHeight = 1.6

  const shedGeom = new THREE.BoxGeometry(barnLength, barnHeight, barnWidth)
  const shedMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.6,
    roughness: 0.3,
    wireframe,
  })
  const shed = new THREE.Mesh(shedGeom, shedMat)
  shed.position.y = barnHeight / 2
  poultryBarn.add(shed)

  // Pitched Roof
  const roofGeom = new THREE.ConeGeometry(2.8, 0.8, 4)
  roofGeom.rotateY(Math.PI / 4)
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
  const roof = new THREE.Mesh(roofGeom, roofMat)
  roof.position.y = barnHeight + 0.4
  roof.scale.set(1.4, 1, 0.9)
  poultryBarn.add(roof)

  // High-velocity Tunnel Ventilation Exhaust Fans (مراوح الشفط والتهوية النفقية)
  const fanGroup = new THREE.Group()
  fanGroup.position.set(barnLength / 2 + 0.05, 0.8, 0)

  const fans = []
  const fanPositions = [-0.6, 0.6]
  fanPositions.forEach((fz) => {
    const fanHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.38, 0.1, 16),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8 })
    )
    fanHousing.rotateZ(Math.PI / 2)
    fanHousing.position.z = fz
    fanGroup.add(fanHousing)

    // Spinning Blades
    const bladesGeom = new THREE.BoxGeometry(0.02, 0.65, 0.08)
    const bladesMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.5,
    })
    const blades = new THREE.Mesh(bladesGeom, bladesMat)
    blades.position.set(0.04, 0, fz)
    fanGroup.add(blades)
    fans.push(blades)
  })
  poultryBarn.add(fanGroup)

  // Animate exhaust fan blades rotation!
  state.animatedElements.push((time) => {
    fans.forEach((f) => {
      f.rotation.x = time * 18
    })
  })

  // Feed Storage Silo (صومعة العلف الذكية)
  const siloGroup = new THREE.Group()
  siloGroup.position.set(-barnLength / 2 - 0.7, 0, 0)

  const siloBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 0.48, 2.2, 16),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.25 })
  )
  siloBody.position.y = 1.6
  siloGroup.add(siloBody)

  const siloDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.48, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.9 })
  )
  siloDome.position.y = 2.7
  siloGroup.add(siloDome)

  const siloLegsGeom = new THREE.CylinderGeometry(0.04, 0.04, 0.8, 6)
  for (let l = 0; l < 4; l++) {
    const ang = (l / 4) * Math.PI * 2
    const leg = new THREE.Mesh(siloLegsGeom, new THREE.MeshStandardMaterial({ color: 0x334155 }))
    leg.position.set(Math.cos(ang) * 0.4, 0.4, Math.sin(ang) * 0.4)
    siloGroup.add(leg)
  }
  poultryBarn.add(siloGroup)

  objectsGroup.add(poultryBarn)

  // Hotspots:
  // 1. Climate & Ammonia Gas Sensor (درجة الحرارة، الرطوبة، وغاز الأمونيا)
  createHotspot(
    'poultry-climate-iot',
    'متحكم مناخ عنبر الدواجن وحساسات الأمونيا NH3',
    new THREE.Vector3(0, 1.8, 1.2),
    0xef4444,
    state
  )

  // 2. Feed Silo & Automated Consumption Scale (ميزان استهلاك العلف اليومي FCR)
  createHotspot(
    'feed-silo-iot',
    'حساس وزن صومعة العلف ومعدل التحويل الغذائي FCR',
    new THREE.Vector3(-2.8, 1.4, 0),
    0xf59e0b,
    state
  )

  // 3. Ventilation & Water Intake Flow Meter (معدل استهلاك المياه وتبريد الخلايا)
  createHotspot(
    'poultry-vent-iot',
    'نظام التهوية النفقية ومعدل شرب الطيور الرقمي',
    new THREE.Vector3(2.5, 0.4, 0),
    0x10b981,
    state
  )
}

/**
 * SCENE 5: Central Holographic Core
 */
function buildCentralHubScene(state, wireframe) {
  const { objectsGroup } = state
  const coreGeom = new THREE.IcosahedronGeometry(1.4, 2)
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x052e16,
    emissive: 0x10b981,
    emissiveIntensity: 0.7,
    roughness: 0.2,
    metalness: 0.9,
    wireframe,
  })
  const coreSphere = new THREE.Mesh(coreGeom, coreMat)
  objectsGroup.add(coreSphere)

  createHotspot(
    'core-cloud-iot',
    'سحابة قريب المركزية لمعالجة بيانات المزارع',
    new THREE.Vector3(1.8, 1.4, 0),
    0x38bdf8,
    state
  )
}
