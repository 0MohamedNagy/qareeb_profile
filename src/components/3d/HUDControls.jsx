import React from 'react'
import { soundFx } from '../../lib/soundFx'
import {
  IconRotateCcw,
  IconLayers,
  IconSun,
  IconMoon,
  IconSunset,
  IconVolume2,
  IconVolumeX,
  IconMaximize2,
  IconBoxes,
  IconCpu,
  IconCompass,
  IconPalm,
  IconSprout,
  IconCow,
  IconBird,
} from '../Icons'

export function HUDControls({
  activeScene,
  setActiveScene,
  wireframe,
  setWireframe,
  lightingMode,
  setLightingMode,
  autoSpin,
  setAutoSpin,
  exploded,
  setExploded,
  audioMuted,
  setAudioMuted,
  selectedHotspot,
  onCloseHotspot,
}) {
  const sceneTabs = [
    { id: 'palm', label: 'نخيل وفاكهة', icon: IconPalm },
    { id: 'alfalfa', label: 'برسيم وبيفوت', icon: IconSprout },
    { id: 'cattle', label: 'أبقار وأغنام', icon: IconCow },
    { id: 'poultry', label: 'دواجن وتسمين', icon: IconBird },
  ]

  const cycleLighting = () => {
    soundFx.playClick()
    if (lightingMode === 'cyber') setLightingMode('day')
    else if (lightingMode === 'day') setLightingMode('sunset')
    else setLightingMode('cyber')
  }

  const toggleSound = () => {
    const state = soundFx.toggle()
    setAudioMuted(!state)
  }

  return (
    <div className="hud-overlay" aria-label="3D Viewport Controls">
      {/* Top Scene Switcher Pill */}
      <div className="hud-scene-switcher">
        {sceneTabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeScene === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              className={`hud-tab-btn ${isActive ? 'active' : ''}`}
              onClick={() => {
                setActiveScene(tab.id)
                soundFx.playWarp()
              }}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Action Tools Bottom Pill */}
      <div className="hud-tools-bar">
        {/* Auto spin */}
        <button
          type="button"
          title="دوران تلقائي 360°"
          className={`hud-tool-btn ${autoSpin ? 'active' : ''}`}
          onClick={() => {
            setAutoSpin(!autoSpin)
            soundFx.playClick()
          }}
        >
          <IconRotateCcw size={17} />
          <span className="hud-tool-lbl">360°</span>
        </button>

        {/* Wireframe Mode */}
        <button
          type="button"
          title="النمط الشبكي Wireframe"
          className={`hud-tool-btn ${wireframe ? 'active' : ''}`}
          onClick={() => {
            setWireframe(!wireframe)
            soundFx.playClick()
          }}
        >
          <IconBoxes size={17} />
          <span className="hud-tool-lbl">شبكي</span>
        </button>

        {/* Exploded View */}
        <button
          type="button"
          title="تفكيك الأجزاء Exploded View"
          className={`hud-tool-btn ${exploded ? 'active' : ''}`}
          onClick={() => {
            setExploded(!exploded)
            soundFx.playWarp()
          }}
        >
          <IconMaximize2 size={17} />
          <span className="hud-tool-lbl">تفكيك</span>
        </button>

        {/* Lighting mode */}
        <button
          type="button"
          title={`الإضاءة: ${lightingMode}`}
          className="hud-tool-btn"
          onClick={cycleLighting}
        >
          {lightingMode === 'cyber' && <IconMoon size={17} className="emerald-text" />}
          {lightingMode === 'day' && <IconSun size={17} className="amber-text" />}
          {lightingMode === 'sunset' && <IconSunset size={17} className="purple-text" />}
          <span className="hud-tool-lbl">
            {lightingMode === 'cyber' ? 'سايبر' : lightingMode === 'day' ? 'نهاري' : 'غروب'}
          </span>
        </button>

        {/* Sound toggle */}
        <button
          type="button"
          title={audioMuted ? 'تفعيل الصوت' : 'كتم الصوت'}
          className={`hud-tool-btn ${!audioMuted ? 'active' : ''}`}
          onClick={toggleSound}
        >
          {audioMuted ? <IconVolumeX size={17} /> : <IconVolume2 size={17} />}
        </button>
      </div>

      {/* Floating Hotspot Telemetry Card if clicked */}
      {selectedHotspot && (
        <div className="hud-telemetry-modal">
          <div className="hud-telemetry-header">
            <span className="hud-live-tag">LIVE TELEMETRY</span>
            <button
              type="button"
              className="hud-close-btn"
              onClick={() => {
                onCloseHotspot()
                soundFx.playClick()
              }}
            >
              ✕
            </button>
          </div>
          <h4 className="hud-telemetry-title">{selectedHotspot.title}</h4>
          <p className="hud-telemetry-desc">{selectedHotspot.description}</p>
          <div className="hud-telemetry-metrics">
            {selectedHotspot.metrics.map((m, idx) => (
              <div key={idx} className="hud-metric-row">
                <span className="hud-metric-label">{m.label}</span>
                <strong className="hud-metric-val">{m.val}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
