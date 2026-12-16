import type { SceneId } from '../types'

/*
 * All sounds are synthesized with the Web Audio API, so the project ships no audio files
 * and has no licensing concerns. Audio starts disabled and the AudioContext is only
 * created after the visitor turns sound on (browsers require a user gesture).
 */

export interface SoundState {
  enabled: boolean
  volume: number
}

let state: SoundState = { enabled: false, volume: 0.5 }
const listeners = new Set<() => void>()
let ctx: AudioContext | null = null
let master: GainNode | null = null
let musicTimer: number | undefined
let currentScene: SceneId = 'welcome'

function emit() {
  listeners.forEach((l) => l())
}

export function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getSnapshot() {
  return state
}

function ensureContext() {
  if (!ctx) {
    ctx = new AudioContext()
    master = ctx.createGain()
    master.connect(ctx.destination)
  }
  master!.gain.value = state.volume * 0.6
  void ctx.resume()
  return ctx
}

export function setEnabled(enabled: boolean) {
  state = { ...state, enabled }
  if (enabled) {
    ensureContext()
    startMusic()
  } else {
    stopMusic()
    void ctx?.suspend()
  }
  emit()
}

export function setVolume(volume: number) {
  state = { ...state, volume }
  if (master) master.gain.value = volume * 0.6
  emit()
}

function tone(
  freq: number,
  dur: number,
  {
    type = 'square',
    gain = 0.12,
    at = 0,
    slideTo,
    force = false,
  }: {
    type?: OscillatorType
    gain?: number
    at?: number
    slideTo?: number
    /** Play even with sound off: only for sounds the visitor explicitly asked for. */
    force?: boolean
  } = {},
) {
  if ((!state.enabled && !force) || !ctx || !master) return
  const t = ctx.currentTime + at
  const osc = ctx.createOscillator()
  const env = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur)
  env.gain.setValueAtTime(0.0001, t)
  env.gain.exponentialRampToValueAtTime(gain, t + 0.015)
  env.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  osc.connect(env).connect(master)
  osc.start(t)
  osc.stop(t + dur + 0.02)
}

export const sfx = {
  coin() {
    tone(988, 0.08)
    tone(1319, 0.3, { at: 0.08 })
  },
  click() {
    tone(660, 0.06, { type: 'triangle', gain: 0.1 })
  },
  bump() {
    tone(180, 0.12, { type: 'square', gain: 0.1, slideTo: 120 })
  },
  sparkle() {
    ;[1568, 2093, 2637].forEach((f, i) => tone(f, 0.18, { type: 'sine', gain: 0.06, at: i * 0.06 }))
  },
  error() {
    tone(200, 0.25, { type: 'sawtooth', gain: 0.06 })
  },
  win() {
    ;[659, 784, 988, 1319].forEach((f, i) => tone(f, 0.14, { gain: 0.05, at: i * 0.09 }))
  },
  meow() {
    tone(620, 0.12, { type: 'sawtooth', gain: 0.05, slideTo: 900 })
    tone(900, 0.32, { type: 'sawtooth', gain: 0.05, at: 0.12, slideTo: 520 })
  },
  whoosh() {
    if (!state.enabled || !ctx || !master) return
    const len = Math.floor(ctx.sampleRate * 0.45)
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len)
    const src = ctx.createBufferSource()
    const filter = ctx.createBiquadFilter()
    const env = ctx.createGain()
    src.buffer = buffer
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(300, ctx.currentTime)
    filter.frequency.exponentialRampToValueAtTime(2400, ctx.currentTime + 0.4)
    env.gain.value = 0.12
    src.connect(filter).connect(env).connect(master)
    src.start()
  },
}

// One short pentatonic phrase per world; null = rest. Frequencies in Hz.
const C = 261.63
const scale = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2].map((r) => C * r)
const themes: Record<SceneId, { notes: (number | null)[]; step: number; type: OscillatorType }> = {
  welcome: { notes: [0, 2, 4, 2, 3, null, 1, 3], step: 0.28, type: 'square' },
  about: { notes: [4, null, 2, null, 3, null, 0, null], step: 0.55, type: 'sine' },
  projects: { notes: [0, 2, 3, 5, 3, 2, null, null], step: 0.32, type: 'triangle' },
  skills: { notes: [5, 3, null, 2, 4, null, 0, null], step: 0.48, type: 'sine' },
  interests: { notes: [2, 4, 5, 4, 2, null, 3, null], step: 0.36, type: 'triangle' },
  ending: { notes: [5, 4, 2, 0, null, 2, 4, null], step: 0.6, type: 'sine' },
}

function startMusic() {
  stopMusic()
  if (!state.enabled) return
  const theme = themes[currentScene]
  let i = 0
  musicTimer = window.setInterval(() => {
    const n = theme.notes[i++ % theme.notes.length]
    if (n !== null) {
      const octave = theme.type === 'square' ? 1 : 0.5
      tone(scale[n] * octave, theme.step * 1.6, { type: theme.type, gain: 0.035 })
    }
  }, theme.step * 1000)
}

function stopMusic() {
  window.clearInterval(musicTimer)
  musicTimer = undefined
}

// Chiptune for the music card. Explicit "Escuchar" press, so it plays even with sound off.
const SONG = [523, 659, 784, 659, 587, 698, 880, 698, 523, 659, 784, 1047, 988, 784, 659, 587]
let songTimer: number | undefined

export function isSongPlaying() {
  return songTimer !== undefined
}

export function playSong() {
  if (songTimer !== undefined) return
  ensureContext()
  stopMusic()
  let step = 0
  songTimer = window.setInterval(() => {
    const f = SONG[step++ % SONG.length]
    tone(f, 0.16, { gain: 0.028, force: true })
    if (step % 4 === 1) tone(f / 4, 0.4, { type: 'triangle', gain: 0.05, force: true })
  }, 190)
}

export function stopSong() {
  if (songTimer === undefined) return
  window.clearInterval(songTimer)
  songTimer = undefined
  if (state.enabled) startMusic()
}

export function setScene(id: SceneId) {
  currentScene = id
  if (state.enabled) startMusic()
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (!state.enabled) return
    if (document.hidden) {
      stopMusic()
      void ctx?.suspend()
    } else {
      void ctx?.resume()
      startMusic()
    }
  })
}
