import { useCallback, useEffect, useRef, useState } from 'react'

// Nostalgic Malayalam film-score inspired melody in Mohanam raga (C D E G A)
// [frequencyHz, beatOffset, durationSec, gain]
const PHRASE_LENGTH_SEC = 16.0

const MELODY_PHRASE = [
  // Gentle opening phrase — warm, longing, familiar
  [329.63, 0.2, 1.5, 0.16], // E4
  [392.0, 1.6, 1.4, 0.18],  // G4
  [440.0, 2.9, 2.1, 0.2],   // A4
  [392.0, 4.9, 1.2, 0.16],  // G4
  [329.63, 6.0, 1.6, 0.15], // E4
  [293.66, 7.4, 1.2, 0.14], // D4
  [261.63, 8.5, 2.2, 0.17], // C4

  // Answering tender phrase
  [392.0, 10.6, 1.1, 0.16], // G4
  [440.0, 11.6, 1.2, 0.18], // A4
  [523.25, 12.7, 1.7, 0.19],// C5
  [440.0, 14.2, 1.0, 0.15], // A4
  [392.0, 15.1, 1.8, 0.16], // G4
]

// Soft acoustic pluck / harp accompaniment in Mohanam
const PLUCK_PATTERN = [
  [130.81, 0.0],  // C3
  [196.0, 1.0],   // G3
  [261.63, 2.0],  // C4
  [196.0, 3.0],   // G3
  [220.0, 4.0],   // A3
  [164.81, 5.0],  // E3
  [196.0, 6.0],   // G3
  [261.63, 7.0],  // C4
  [146.83, 8.0],  // D3
  [220.0, 9.0],   // A3
  [261.63, 10.0], // C4
  [196.0, 11.0],  // G3
  [130.81, 12.0], // C3
  [196.0, 13.0],  // G3
  [293.66, 14.0], // D4
  [196.0, 15.0],  // G3
]

/**
 * Always-on nostalgic Malayalam-style ambient instrumental (Mohanam raga flute + warm drone + soft plucks).
 * Attempts autoplay immediately on load and seamlessly unlocks on first tap if browser restricts autoplay.
 * Also supports a custom MP3 if `src` is provided in letterContent.js.
 */
export function useAudio(src) {
  const audioRef = useRef(null)
  const ctxRef = useRef(null)
  const masterGainRef = useRef(null)
  const droneStartedRef = useRef(false)
  const timerRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    if (!src) return undefined
    const audio = new Audio(src)
    audio.loop = true
    audio.volume = 0.42
    audio.preload = 'auto'
    audioRef.current = audio
    return () => {
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [src])

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {})
        ctxRef.current = null
      }
    }
  }, [])

  // Warm soft bansuri-like drone (C3 + G3)
  const ensureDrone = useCallback((ctx, master) => {
    if (droneStartedRef.current) return
    droneStartedRef.current = true

    const now = ctx.currentTime
    const freqs = [130.81, 196.0] // C3 & G3 (Sa + Pa)

    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator()
      const filter = ctx.createBiquadFilter()
      const g = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(f, now)

      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(340, now)

      g.gain.setValueAtTime(0.0001, now)
      g.gain.linearRampToValueAtTime(i === 0 ? 0.095 : 0.055, now + 2.5)

      osc.connect(filter)
      filter.connect(g)
      g.connect(master)
      osc.start(now)
    })
  }, [])

  // Soft expressive flute note with gentle breathy vibrato
  const playFluteNote = useCallback((ctx, master, freq, startOffset, duration, peakGain) => {
    const start = ctx.currentTime + startOffset
    const osc = ctx.createOscillator()
    const overtone = ctx.createOscillator()
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    const filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, start)

    overtone.type = 'triangle'
    overtone.frequency.setValueAtTime(freq * 2, start)
    const overtoneGain = ctx.createGain()
    overtoneGain.gain.setValueAtTime(0.08, start)

    // Subtle human-like vibrato
    lfo.type = 'sine'
    lfo.frequency.setValueAtTime(4.8, start)
    lfoGain.gain.setValueAtTime(0, start)
    lfoGain.gain.linearRampToValueAtTime(freq * 0.0085, start + 0.45)
    lfo.connect(lfoGain)
    lfoGain.connect(osc.frequency)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1600, start)
    filter.frequency.exponentialRampToValueAtTime(820, start + duration)

    // Smooth breathy attack & decay
    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.linearRampToValueAtTime(peakGain, start + Math.min(0.28, duration * 0.3))
    gain.gain.exponentialRampToValueAtTime(peakGain * 0.72, start + duration * 0.75)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration + 0.6)

    osc.connect(filter)
    overtone.connect(overtoneGain)
    overtoneGain.connect(filter)
    filter.connect(gain)
    gain.connect(master)

    osc.start(start)
    overtone.start(start)
    lfo.start(start)
    osc.stop(start + duration + 0.75)
    overtone.stop(start + duration + 0.75)
    lfo.stop(start + duration + 0.75)
  }, [])

  // Soft warm harp/guitar pluck
  const playPluck = useCallback((ctx, master, freq, startOffset) => {
    const start = ctx.currentTime + startOffset
    const osc = ctx.createOscillator()
    const filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, start)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1250, start)
    filter.frequency.exponentialRampToValueAtTime(380, start + 1.4)

    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.linearRampToValueAtTime(0.085, start + 0.035)
    gain.gain.exponentialRampToValueAtTime(0.0005, start + 1.75)

    osc.connect(filter)
    filter.connect(gain)
    gain.connect(master)

    osc.start(start)
    osc.stop(start + 1.85)
  }, [])

  const schedulePhrase = useCallback(() => {
    const ctx = ctxRef.current
    const master = masterGainRef.current
    if (!ctx || !master || ctx.state !== 'running') return

    for (const [freq, offset, duration, gain] of MELODY_PHRASE) {
      playFluteNote(ctx, master, freq, offset, duration, gain)
    }
    for (const [freq, offset] of PLUCK_PATTERN) {
      playPluck(ctx, master, freq, offset)
    }
  }, [playFluteNote, playPluck])

  const startSynth = useCallback(async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return false

    if (!ctxRef.current) {
      const ctx = new AudioCtx()
      const master = ctx.createGain()
      master.gain.setValueAtTime(0.0001, ctx.currentTime)
      master.connect(ctx.destination)
      ctxRef.current = ctx
      masterGainRef.current = master
    }

    const ctx = ctxRef.current
    const master = masterGainRef.current
    if (ctx.state === 'suspended') {
      await ctx.resume()
    }

    if (ctx.state !== 'running') return false

    master.gain.cancelScheduledValues(ctx.currentTime)
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime)
    master.gain.linearRampToValueAtTime(0.92, ctx.currentTime + 1.0)

    ensureDrone(ctx, master)

    if (!timerRef.current) {
      schedulePhrase()
      timerRef.current = window.setInterval(schedulePhrase, PHRASE_LENGTH_SEC * 1000)
    }

    setIsPlaying(true)
    return true
  }, [ensureDrone, schedulePhrase])

  const start = useCallback(async () => {
    if (src && audioRef.current) {
      try {
        await audioRef.current.play()
        setIsPlaying(true)
        return true
      } catch {
        return false
      }
    }
    try {
      return await startSynth()
    } catch {
      return false
    }
  }, [src, startSynth])

  return {
    isPlaying,
    start,
  }
}
