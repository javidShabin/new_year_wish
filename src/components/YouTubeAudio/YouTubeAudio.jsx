import { useEffect, useRef } from 'react'

/**
 * Official YouTube IFrame Player API audio controller.
 * Loops the selected YouTube video's audio cleanly in the background
 * with zero downloaded/hosted MP3 files.
 * Starts immediately where allowed, and reliably unlocks on first user gesture.
 */
export function YouTubeAudio({ videoId }) {
  const containerRef = useRef(null)
  const playerRef = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!videoId) return undefined

    let destroyed = false

    const startPlayback = () => {
      const player = playerRef.current
      if (!player || typeof player.playVideo !== 'function') return
      try {
        player.unMute?.()
        player.setVolume?.(75)
        player.playVideo()
        startedRef.current = true
      } catch {
        // Browser blocked until next gesture
      }
    }

    const createPlayer = () => {
      if (destroyed || !containerRef.current || !window.YT?.Player) return

      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId,
        width: '1',
        height: '1',
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          loop: 1,
          modestbranding: 1,
          playlist: videoId, // Required for single-video looping
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            if (destroyed) return
            try {
              event.target.setVolume(75)
              event.target.unMute()
              event.target.playVideo()
            } catch {
              // Will retry on first tap/click
            }
          },
          onStateChange: (event) => {
            // Keep looping seamlessly if it ever hits ENDED (state 0)
            if (event.data === 0) {
              try {
                event.target.seekTo(0)
                event.target.playVideo()
              } catch {
                // ignore
              }
            }
          },
        },
      })
    }

    // Load YouTube IFrame API script once
    if (window.YT?.Player) {
      createPlayer()
    } else {
      const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]')
      const prevCallback = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.()
        createPlayer()
      }
      if (!existing) {
        const tag = document.createElement('script')
        tag.src = 'https://www.youtube.com/iframe_api'
        tag.async = true
        document.body.appendChild(tag)
      }
    }

    // Unlock audio on the very first touch, click, or keypress if autoplay was blocked
    const unlock = () => {
      startPlayback()
      if (startedRef.current) {
        window.removeEventListener('pointerdown', unlock)
        window.removeEventListener('touchstart', unlock)
        window.removeEventListener('keydown', unlock)
      }
    }

    window.addEventListener('pointerdown', unlock, { passive: true })
    window.addEventListener('touchstart', unlock, { passive: true })
    window.addEventListener('keydown', unlock, { passive: true })

    return () => {
      destroyed = true
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('touchstart', unlock)
      window.removeEventListener('keydown', unlock)
      try {
        playerRef.current?.destroy?.()
      } catch {
        // ignore
      }
      playerRef.current = null
    }
  }, [videoId])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed -top-10 -left-10 h-px w-px overflow-hidden opacity-0"
    >
      <div ref={containerRef} />
    </div>
  )
}
