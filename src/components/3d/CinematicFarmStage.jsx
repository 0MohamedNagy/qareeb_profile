import React, { useRef, useState, useEffect } from 'react'
import { soundFx } from '../../lib/soundFx'
import { hotspotInfo } from '../../data/telemetryData'
import {
  IconPalm,
  IconSprout,
  IconCow,
  IconBird,
  IconRotateCcw,
  IconVolume2,
  IconVolumeX,
} from '../Icons'

/**
 * 3D Cinematic Motion Stage (Video-Like Experience)
 * Features:
 * - Continuous slow cinematic camera motion (Ken Burns / 3D Dolly Glide)
 * - Auto Video Reel Mode with timer bar cycling through all farm ecosystems
 * - Live camera viewfinder HUD ([● REC], timecode, 4K 60FPS, corner reticles)
 * - Procedural floating mist/spores canvas layer
 * - Interactive 3D perspective tilt reacting to cursor
 * - Glowing IoT hotspot beacons with Live Telemetry
 */
export function CinematicFarmStage({
  activeScene = 'palm',
  onSceneChange,
  audioMuted,
  setAudioMuted,
}) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [selectedHotspot, setSelectedHotspot] = useState(null)
  const [isPlayingReel, setIsPlayingReel] = useState(true)
  const [reelProgress, setReelProgress] = useState(0)
  const [timecode, setTimecode] = useState('00:02:14:08')

  const farmList = ['palm', 'alfalfa', 'cattle', 'poultry']

  const farmData = {
    palm: {
      id: 'palm',
      title: 'بساتين النخيل وشجر الفاكهة (الجوافة والموالح)',
      image: '/images/palm_orchard.jpg',
      badge: 'ري بالتنقيط · كشف سوسة النخيل · مراقبة التمور',
      tagline: 'SCENE 01 / ORCHARD AUTOMATION',
      hotspots: [
        {
          id: 'palm-weevil-iot',
          title: 'مجس سوسة النخيل الصوتي',
          x: 18,
          y: 38,
          color: '#ef4444',
        },
        {
          id: 'orchard-drip',
          title: 'شبكة التنقيط ورطوبة الجذور',
          x: 72,
          y: 78,
          color: '#10b981',
        },
        {
          id: 'canopy-drone',
          title: 'طيف قمم الأشجار NDVI',
          x: 52,
          y: 28,
          color: '#38bdf8',
        },
      ],
    },
    alfalfa: {
      id: 'alfalfa',
      title: 'حقول البرسيم الحجازي والرشاش المحوري البيفوت',
      image: '/images/alfalfa_pivot.jpg',
      badge: 'بيفوت محوري · جودة البروتين · جدولة الحش',
      tagline: 'SCENE 02 / PIVOT IRRIGATION',
      hotspots: [
        {
          id: 'pivot-telemetry',
          title: 'متحكم الرشاش المحوري البيفوت',
          x: 74,
          y: 38,
          color: '#38bdf8',
        },
        {
          id: 'alfalfa-probe',
          title: 'مجس رطوبة البرسيم وموعد الحشة',
          x: 34,
          y: 72,
          color: '#10b981',
        },
      ],
    },
    cattle: {
      id: 'cattle',
      title: 'مزارع الأبقار والحلاب وتسمين الأغنام',
      image: '/images/cattle_sheep.jpg',
      badge: 'أطواق حيوية · رصد الاجترار والحرارة · أقراط RFID',
      tagline: 'SCENE 03 / DAIRY & LIVESTOCK',
      hotspots: [
        {
          id: 'cow-collar-iot',
          title: 'طوق الاستشعار الحيوي للأبقار',
          x: 24,
          y: 62,
          color: '#10b981',
        },
        {
          id: 'sheep-rfid-iot',
          title: 'أقراط الأغنام الذكية ورصد الوزن',
          x: 76,
          y: 75,
          color: '#f59e0b',
        },
        {
          id: 'dairy-tank-iot',
          title: 'خزان تبريد الحليب والمحلب الآلي',
          x: 58,
          y: 42,
          color: '#38bdf8',
        },
      ],
    },
    poultry: {
      id: 'poultry',
      title: 'عنابر الدواجن والتسمين والبياض المغلقة',
      image: '/images/poultry_farm.jpg',
      badge: 'مناخ آلي · حساسات أمونيا · موازين FCR العلف',
      tagline: 'SCENE 04 / POULTRY CLIMATE',
      hotspots: [
        {
          id: 'poultry-climate-iot',
          title: 'متحكم مناخ العنبر وغاز الأمونيا',
          x: 39,
          y: 32,
          color: '#ef4444',
        },
        {
          id: 'feed-silo-iot',
          title: 'ميزان سحب العلف اللحظي FCR',
          x: 21,
          y: 52,
          color: '#f59e0b',
        },
        {
          id: 'poultry-vent-iot',
          title: 'التهوية النفقية وخطوط الشرب',
          x: 78,
          y: 42,
          color: '#10b981',
        },
      ],
    },
  }

  const currentFarm = farmData[activeScene] || farmData.palm

  // Timecode animation clock
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date()
      const ms = Math.floor(now.getMilliseconds() / 40)
        .toString()
        .padStart(2, '0')
      const sec = now.getSeconds().toString().padStart(2, '0')
      const min = now.getMinutes().toString().padStart(2, '0')
      setTimecode(`00:${min}:${sec}:${ms}`)
    }, 80)
    return () => clearInterval(timer)
  }, [])

  // Auto Video Reel cycling every 7 seconds
  useEffect(() => {
    if (!isPlayingReel) {
      setReelProgress(0)
      return
    }

    const duration = 7000
    const interval = 50
    let elapsed = 0

    const timer = setInterval(() => {
      elapsed += interval
      setReelProgress(Math.min(100, (elapsed / duration) * 100))

      if (elapsed >= duration) {
        elapsed = 0
        const currentIdx = farmList.indexOf(activeScene)
        const nextIdx = (currentIdx + 1) % farmList.length
        onSceneChange(farmList[nextIdx])
        setSelectedHotspot(null)
        soundFx.playWarp()
      }
    }, interval)

    return () => clearInterval(timer)
  }, [isPlayingReel, activeScene])

  // Continuous Camera Drift & Mouse Parallax
  useEffect(() => {
    let frame = 0
    let id
    const loop = () => {
      frame += 0.015
      setTilt((t) => {
        // Continuous Ken Burns cinematic drift
        const autoX = Math.sin(frame * 0.7) * 2.8
        const autoY = Math.cos(frame * 0.5) * 3.5

        if (Math.abs(t.x) < 0.6 && Math.abs(t.y) < 0.6) {
          return { x: autoX, y: autoY }
        }
        return t
      })
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, [])

  // Ambient floating mist / light particles canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = (canvas.width = canvas.offsetWidth || 800)
    let h = (canvas.height = canvas.offsetHeight || 500)

    const particles = []
    const count = 35
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.5 + 0.5,
        vx: (Math.random() - 0.3) * 0.4,
        vy: (Math.random() - 0.7) * 0.4,
        alpha: Math.random() * 0.5 + 0.2,
      })
    }

    let animId
    const renderParticles = () => {
      ctx.clearRect(0, 0, w, h)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(254, 240, 138, ${p.alpha})`
        ctx.fill()
      })
      animId = requestAnimationFrame(renderParticles)
    }
    renderParticles()

    const onResize = () => {
      if (!canvas) return
      w = canvas.width = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
    }
  }, [activeScene])

  const handleMouseMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    const tiltX = (y / (rect.height / 2)) * -8
    const tiltY = (x / (rect.width / 2)) * 8
    setTilt({ x: tiltX, y: tiltY })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
  }

  const toggleSound = () => {
    const s = soundFx.toggle()
    setAudioMuted(!s)
  }

  const activeHotspotData = selectedHotspot ? hotspotInfo[selectedHotspot] : null

  return (
    <div
      ref={containerRef}
      className="cinematic-3d-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px' }}
    >
      {/* 3D Moving Video Canvas Layer */}
      <div
        className="cinematic-canvas-layer"
        style={{
          transform: `rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg) scale3d(1.06, 1.06, 1.06)`,
          transition: 'transform 0.15s ease-out',
        }}
      >
        <img
          key={currentFarm.image}
          src={currentFarm.image}
          alt={currentFarm.title}
          className="cinematic-bg-img"
        />

        {/* Ambient Mist & Light Spores Canvas */}
        <canvas ref={canvasRef} className="cinematic-mist-canvas" />

        {/* Cinematic Vignette & Anamorphic Lighting */}
        <div className="cinematic-vignette" />
        <div className="cinematic-scanlines" />
        <div className="cinematic-lens-flare" />

        {/* Interactive Glowing 3D Hotspot Beacons */}
        {currentFarm.hotspots.map((h) => {
          const isSelected = selectedHotspot === h.id
          return (
            <div
              key={h.id}
              id={`beacon-${h.id}`}
              className={`cinematic-hotspot-beacon ${isSelected ? 'active' : ''}`}
              style={{
                left: `${h.x}%`,
                top: `${h.y}%`,
                '--beacon-color': h.color,
              }}
              onClick={(e) => {
                e.stopPropagation()
                soundFx.playBlip()
                setSelectedHotspot(isSelected ? null : h.id)
              }}
            >
              <div className="beacon-ring-outer" />
              <div className="beacon-ring-middle" />
              <div className="beacon-dot" />
              <div className="beacon-tag">
                <span className="beacon-tag-dot" />
                <span className="beacon-tag-text">{h.title}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Cinematic Camera Viewfinder Overlays */}
      <div className="viewfinder-corner tl" />
      <div className="viewfinder-corner tr" />
      <div className="viewfinder-corner bl" />
      <div className="viewfinder-corner br" />
      <div className="viewfinder-crosshair" />

      {/* Top Video Feed Status Banner */}
      <div className="viewfinder-top-bar">
        <div className="rec-status-chip">
          <span className="rec-red-dot" />
          <span className="rec-text">REC · LIVE FEED</span>
          <span className="rec-fps">4K · 60FPS</span>
        </div>
        <div className="timecode-display">{timecode}</div>
        <div className="scene-tagline-chip">{currentFarm.tagline}</div>
      </div>

      {/* Floating Scene Switcher Tabs */}
      <div className="cinematic-hud-top">
        {[
          { id: 'palm', label: 'نخيل وفاكهة', icon: IconPalm },
          { id: 'alfalfa', label: 'برسيم وبيفوت', icon: IconSprout },
          { id: 'cattle', label: 'أبقار وأغنام', icon: IconCow },
          { id: 'poultry', label: 'عنابر دواجن', icon: IconBird },
        ].map((tab) => {
          const Icon = tab.icon
          const isSel = activeScene === tab.id
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              className={`cinematic-tab-btn ${isSel ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                onSceneChange(tab.id)
                setSelectedHotspot(null)
                soundFx.playWarp()
              }}
            >
              <Icon size={18} />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Auto Video Reel Progress Bar */}
      {isPlayingReel && (
        <div className="reel-progress-track">
          <div
            className="reel-progress-fill"
            style={{ width: `${reelProgress}%` }}
          />
        </div>
      )}

      {/* Floating Bottom HUD Controls */}
      <div className="cinematic-hud-bottom">
        <div className="hud-badge-info">
          <span className="pulse-indicator" />
          <strong>{currentFarm.title}</strong>
          <span className="hud-badge-sub">| {currentFarm.badge}</span>
        </div>

        <div className="hud-controls-group">
          {/* Reel Play/Pause Toggle */}
          <button
            type="button"
            className={`hud-mini-btn ${isPlayingReel ? 'active' : ''}`}
            title={isPlayingReel ? 'إيقاف الجولة السينمائية مؤقتاً' : 'تشغيل العرض التلقائي'}
            onClick={() => {
              setIsPlayingReel(!isPlayingReel)
              soundFx.playClick()
            }}
          >
            <span className="reel-play-icon">{isPlayingReel ? '❚❚' : '▶'}</span>
            <span>{isPlayingReel ? 'جولة فيديو نشطة' : 'تشغيل الفيديو'}</span>
          </button>

          <button
            type="button"
            className={`hud-mini-btn ${!audioMuted ? 'active' : ''}`}
            title={audioMuted ? 'تفعيل الصوت' : 'كتم الصوت'}
            onClick={toggleSound}
          >
            {audioMuted ? <IconVolumeX size={16} /> : <IconVolume2 size={16} />}
          </button>
        </div>
      </div>

      {/* Floating Live Telemetry Modal when clicking any Beacon */}
      {activeHotspotData && (
        <div className="cinematic-telemetry-modal">
          <div className="telemetry-modal-head">
            <div className="telemetry-live-badge">
              <span className="dot-live" />
              <span>LIVE SENSOR TELEMETRY</span>
            </div>
            <button
              type="button"
              className="telemetry-close-btn"
              onClick={() => {
                setSelectedHotspot(null)
                soundFx.playClick()
              }}
            >
              ✕
            </button>
          </div>
          <h4 className="telemetry-modal-title">{activeHotspotData.title}</h4>
          <p className="telemetry-modal-desc">{activeHotspotData.description}</p>
          <div className="telemetry-metrics-grid">
            {activeHotspotData.metrics.map((m, idx) => (
              <div key={idx} className="telemetry-metric-item">
                <span className="metric-label">{m.label}</span>
                <strong className="metric-val">{m.val}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
