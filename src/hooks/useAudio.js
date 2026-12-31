import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Safe background audio controller.
 * - Never autoplays before explicit user interaction.
 * - Gracefully stays ready when no audio asset is provided yet.
 */
export function useAudio(src) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isAvailable] = useState(Boolean(src))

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

  const fadeTo = useCallback((targetVolume, durationMs = 900) => {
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

  const start = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      await audio.play()
      setIsPlaying(true)
      fadeTo(0.32, 1200)
    } catch {
      // Blocked or missing asset — silently keep experience working
      setIsPlaying(false)
    }
  }, [fadeTo])

  const toggle = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      setIsPlaying(false)
      fadeTo(0, 600)
    } else {
      await start()
    }
  }, [fadeTo, isPlaying, start])

  return {
    isAvailable,
    isPlaying,
    start,
    toggle,
  }
}
