import { useCallback, useEffect, useRef } from 'react'

// Crystalline celesta / fairy-star sparkle chime frequencies (Cmaj9 shimmer)
const OPENING_SPARKLE = [1046.5, 1318.51, 1567.98, 1975.53, 2093.0, 2637.02]
const YEAR_FLIP_SPARKLE = [1318.51, 1567.98, 2093.0, 2637.02]

/**
 * Generates a delicate, magical twinkling star / wish chime sound using Web Audio API.
 * Plays cleanly with zero external files and layers softly with background music.
 */
export function useWishChime() {
  const ctxRef = useRef(null)
  const playedOpeningRef = useRef(false)

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {})
        ctxRef.current = null
      }
    }
  }, [])

  const getContext = useCallback(async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx()
    }
    if (ctxRef.current.state === 'suspended') {
      try {
        await ctxRef.current.resume()
      } catch {
        return null
      }
    }
    return ctxRef.current.state === 'running' ? ctxRef.current : null
  }, [])

  const playSparkleArpeggio = useCallback(
    async (notes, stepSec = 0.085, baseGain = 0.14) => {
      const ctx = await getContext()
      if (!ctx) return false

      const now = ctx.currentTime
      notes.forEach((freq, i) => {
        const start = now + i * stepSec

        // Pure crystalline bell fundamental
        const osc = ctx.createOscillator()
        const shimmer = ctx.createOscillator()
        const gain = ctx.createGain()
        const shimmerGain = ctx.createGain()

        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, start)

        // Delicate high harmonic glint for that "star twinkle" sheen
        shimmer.type = 'triangle'
        shimmer.frequency.setValueAtTime(freq * 2, start)
        shimmerGain.gain.setValueAtTime(0.18, start)

        gain.gain.setValueAtTime(0.0001, start)
        gain.gain.linearRampToValueAtTime(baseGain * (1 - i * 0.06), start + 0.018)
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.85)

        osc.connect(gain)
        shimmer.connect(shimmerGain)
        shimmerGain.connect(gain)
        gain.connect(ctx.destination)

        osc.start(start)
        shimmer.start(start)
        osc.stop(start + 1.95)
        shimmer.stop(start + 1.95)
      })
      return true
    },
    [getContext],
  )

  const playOpeningChime = useCallback(async () => {
    if (playedOpeningRef.current) return false
    const ok = await playSparkleArpeggio(OPENING_SPARKLE, 0.08, 0.13)
    if (ok) playedOpeningRef.current = true
    return ok
  }, [playSparkleArpeggio])

  const playFlipChime = useCallback(() => {
    return playSparkleArpeggio(YEAR_FLIP_SPARKLE, 0.065, 0.11)
  }, [playSparkleArpeggio])

  return { playOpeningChime, playFlipChime }
}
