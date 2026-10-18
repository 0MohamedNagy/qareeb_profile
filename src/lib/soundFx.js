// Web Audio API Procedural Sound Engine
// Zero external files, ultra-fast, premium cyber/tech audio feedback

class SoundEngine {
  constructor() {
    this.ctx = null
    this.enabled = true
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume()
    }
  }

  toggle() {
    this.enabled = !this.enabled
    return this.enabled
  }

  // Soft high-tech click
  playClick() {
    if (!this.enabled) return
    try {
      this.init()
      if (!this.ctx) return
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(880, this.ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(440, this.ctx.currentTime + 0.06)
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.06)
      osc.connect(gain)
      gain.connect(this.ctx.destination)
      osc.start()
      osc.stop(this.ctx.currentTime + 0.06)
    } catch {
      // Audio context policy safe fail
    }
  }

  // Futuristic warp / switch sound for 3D scene changes
  playWarp() {
    if (!this.enabled) return
    try {
      this.init()
      if (!this.ctx) return
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(220, this.ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(660, this.ctx.currentTime + 0.15)
      gain.gain.setValueAtTime(0.05, this.ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.2)
      osc.connect(gain)
      gain.connect(this.ctx.destination)
      osc.start()
      osc.stop(this.ctx.currentTime + 0.2)
    } catch {
      // Audio context policy safe fail
    }
  }

  // Telemetry blip for 3D node hotspots
  playBlip() {
    if (!this.enabled) return
    try {
      this.init()
      if (!this.ctx) return
      const now = this.ctx.currentTime
      const osc1 = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc1.type = 'sine'
      osc1.frequency.setValueAtTime(1200, now)
      osc1.frequency.exponentialRampToValueAtTime(1800, now + 0.08)
      gain.gain.setValueAtTime(0.03, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08)
      osc1.connect(gain)
      gain.connect(this.ctx.destination)
      osc1.start(now)
      osc1.stop(now + 0.08)
    } catch {
      // Audio context policy safe fail
    }
  }
}

export const soundFx = new SoundEngine()
