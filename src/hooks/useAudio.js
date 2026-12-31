import { useCallback, useEffect, useRef, useState } from 'react'

// Soft warm cinema pad chords (Hz) — used only as a quiet placeholder until you drop in public/audio/bgm.mp3
const CHORDS = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [146.83, 174.61, 220.0, 293.66], // Dm9
  [130.81, 196.0, 246.94, 329.63], // Cmaj7
  [130.81, 196.0, 220.0, 261.63],  // C6
]

/**
 * Background music hook:
 * - Plays your real Malayalam movie instrumental MP3 seamlessly when `src` is set (e.g. '/audio/bgm.mp3').
 * - Falls back cleanly to a very soft, glitch-free warm ambient pad if no MP3 is configured yet.
 */
export function useAudio(src) {
  const audioRef = useRef(null)
  const ctxRef = useRef(null)
  const masterGainRef = useRef(null)
  const timerRef = useRef(null)
  const chordIndexRef = useRef(0)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    if (!src) return undefined
    const audio = new Audio(src)
    audio.loop = true
    audio.volume = 0.45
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

  const playWarmPad = useCallback(() => {
    const ctx = ctxRef.current
    const master = masterGainRef.current
    if (!ctx || !master || ctx.state !== 'running') return

    const now = ctx.currentTime
    const notes = CHORDS[chordIndexRef.current % CHORDS.length]
    chordIndexRef.current += 1

    notes.forEach((freq) => {
      const osc = ctx.createOscillator()
      const filter = ctx.createBiquadFilter()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)

      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(620, now)

      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.linearRampToValueAtTime(0.06, now + 1.8)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 6.4)

      osc.connect(filter)
      filter.connect(gain)
      gain.connect(master)

      osc.start(now)
      osc.stop(now + 6.6)
    })
  }, [])

  const startSynth = useCallback(async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return false

    if (!ctxRef.current) {
      const ctx = new AudioCtx()
      const master = ctx.createGain()
      master.gain.setValueAtTime(0.85, ctx.currentTime)
      master.connect(ctx.destination)
      ctxRef.current = ctx
      masterGainRef.current = master
    }

    const ctx = ctxRef.current
    if (ctx.state === 'suspended') {
      await ctx.resume()
    }
    if (ctx.state !== 'running') return false

    if (!timerRef.current) {
      playWarmPad()
      timerRef.current = window.setInterval(playWarmPad, 5600)
    }
    setIsPlaying(true)
    return true
  }, [playWarmPad])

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
