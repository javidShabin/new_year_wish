import { useCallback, useEffect, useRef, useState } from 'react'

// Warm, reflective ambient chord progression (Hz): Fmaj7 -> Dm7 -> Bbmaj7 -> Csus4
const CHORDS = [
  [174.61, 220.0, 261.63, 329.63],
  [146.83, 174.61, 220.0, 261.63],
  [116.54, 174.61, 220.0, 293.66],
  [130.81, 174.61, 196.0, 261.63],
]

/**
 * Safe background audio controller.
 * - Uses your custom MP3 if `src` is provided in letterContent.js (e.g. '/audio/ambient.mp3').
 * - When `src` is null, plays a soft, warm built-in Web Audio API ambient piano progression.
 * - Never autoplays before explicit user interaction.
 */
export function useAudio(src) {
  const audioRef = useRef(null)
  const ctxRef = useRef(null)
  const masterGainRef = useRef(null)
  const timerRef = useRef(null)
  const chordIndexRef = useRef(0)
  const [isPlaying, setIsPlaying] = useState(false)

  // Always available — either via custom MP3 or built-in soft ambient synth
  const isAvailable = true

  useEffect(() => {
    if (!src) return undefined

    const audio = new Audio(src)
    audio.loop = true
    audio.volume = 0
    audio.preload = 'metadata'
    audioRef.current = audio

    return () => {
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [src])

  // Clean up Web Audio context on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {})
        ctxRef.current = null
      }
    }
  }, [])

  const fadeHtmlAudio = useCallback((targetVolume, durationMs = 900) => {
    const audio = audioRef.current
    if (!audio) return
    const startVolume = audio.volume
    const startTime = performance.now()

    const step = (now) => {
      const progress = Math.min((now - startTime) / durationMs, 1)
      audio.volume = startVolume + (targetVolume - startVolume) * progress
      if (progress < 1) {
        requestAnimationFrame(step)
      } else if (targetVolume === 0) {
        audio.pause()
      }
    }
    requestAnimationFrame(step)
  }, [])

  const playSoftChord = useCallback(() => {
    const ctx = ctxRef.current
    const master = masterGainRef.current
    if (!ctx || !master || ctx.state !== 'running') return

    const now = ctx.currentTime
    const notes = CHORDS[chordIndexRef.current % CHORDS.length]
    chordIndexRef.current += 1

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const sub = ctx.createOscillator()
      const filter = ctx.createBiquadFilter()
      const noteGain = ctx.createGain()

      // Soft felt-piano-like timbre
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)
      sub.type = 'triangle'
      sub.frequency.setValueAtTime(freq * 2, now)

      const subGain = ctx.createGain()
      subGain.gain.setValueAtTime(0.08, now)

      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(920, now)
      filter.frequency.exponentialRampToValueAtTime(340, now + 4.8)

      const start = now + idx * 0.18
      noteGain.gain.setValueAtTime(0.0001, start)
      noteGain.gain.linearRampToValueAtTime(0.11, start + 0.65)
      noteGain.gain.exponentialRampToValueAtTime(0.0008, start + 5.2)

      osc.connect(filter)
      sub.connect(subGain)
      subGain.connect(filter)
      filter.connect(noteGain)
      noteGain.connect(master)

      osc.start(start)
      sub.start(start)
      osc.stop(start + 5.4)
      sub.stop(start + 5.4)
    })
  }, [])

  const startSynth = useCallback(async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return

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

    master.gain.cancelScheduledValues(ctx.currentTime)
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime)
    master.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 1.4)

    if (!timerRef.current) {
      playSoftChord()
      timerRef.current = window.setInterval(playSoftChord, 4600)
    }
    setIsPlaying(true)
  }, [playSoftChord])

  const stopSynth = useCallback(() => {
    const ctx = ctxRef.current
    const master = masterGainRef.current
    if (timerRef.current) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (ctx && master) {
      master.gain.cancelScheduledValues(ctx.currentTime)
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime)
      master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.7)
    }
    setIsPlaying(false)
  }, [])

  const start = useCallback(async () => {
    if (src && audioRef.current) {
      try {
        await audioRef.current.play()
        setIsPlaying(true)
        fadeHtmlAudio(0.32, 1200)
      } catch {
        setIsPlaying(false)
      }
      return
    }
    try {
      await startSynth()
    } catch {
      setIsPlaying(false)
    }
  }, [fadeHtmlAudio, src, startSynth])

  const toggle = useCallback(async () => {
    if (src && audioRef.current) {
      if (isPlaying) {
        setIsPlaying(false)
        fadeHtmlAudio(0, 600)
      } else {
        await start()
      }
      return
    }
    if (isPlaying) {
      stopSynth()
    } else {
      await startSynth()
    }
  }, [fadeHtmlAudio, isPlaying, src, start, startSynth, stopSynth])

  return {
    isAvailable,
    isPlaying,
    start,
    toggle,
  }
}
