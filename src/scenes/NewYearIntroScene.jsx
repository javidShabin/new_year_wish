import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { FireworksCanvas } from '../components/Fireworks/FireworksCanvas'
import { letterContent } from '../data/letterContent'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useWishChime } from '../hooks/useWishChime'

/**
 * Opening Scene: Happy New Year 2026 -> 2027 transition right over ParticleRays.
 * The "6" gracefully fades upward into the light while "7" rises smoothly in to form 2027.
 */
export function NewYearIntroScene({ onContinue }) {
  const [elapsed, setElapsed] = useState(false)
  const fireworksRef = useRef(null)
  const prefersReduced = useReducedMotion()
  const { playOpeningChime, playFlipChime } = useWishChime()
  const switched = prefersReduced || elapsed

  // Play magical star-sparkle chime on open (and on first tap if browser restricts autoplay)
  useEffect(() => {
    playOpeningChime()
    const unlock = () => {
      playOpeningChime()
    }
    window.addEventListener('pointerdown', unlock, { once: true, passive: true })
    window.addEventListener('touchstart', unlock, { once: true, passive: true })
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('touchstart', unlock)
    }
  }, [playOpeningChime])

  useEffect(() => {
    if (prefersReduced) return undefined

    const timer = window.setTimeout(() => {
      setElapsed(true)
      playFlipChime()
      // Trigger a subtle celebratory burst right as 2027 arrives
      const w = window.innerWidth
      const h = window.innerHeight
      window.setTimeout(() => fireworksRef.current?.launchAt(w * 0.28, h * 0.26), 80)
      window.setTimeout(() => fireworksRef.current?.launchAt(w * 0.72, h * 0.24), 240)
    }, 1150)

    return () => window.clearTimeout(timer)
  }, [playFlipChime, prefersReduced])

  const handleSkyTap = (event) => {
    if (event.target.closest('button')) return
    fireworksRef.current?.launchAt(event.clientX, event.clientY)
  }

  const eyebrowChars = letterContent.celebration.eyebrow.split('')

  return (
    <motion.section
      key="newyear-intro-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.75, ease: 'easeInOut' } }}
      transition={{ duration: 0.9 }}
      onClick={handleSkyTap}
      className="safe-pad relative z-10 flex min-h-svh w-full cursor-pointer flex-col items-center justify-center px-6 text-center"
    >
      {/* Subtle fireworks rising behind 2027 */}
      <FireworksCanvas ref={fireworksRef} />

      {/* Centerpiece typography */}
      <div className="relative z-10 flex max-w-[740px] flex-col items-center">
        {/* Bold, crisp HAPPY NEW YEAR sliding in gracefully */}
        <motion.p
          aria-label={letterContent.celebration.eyebrow}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 flex flex-wrap items-center justify-center text-[clamp(1.1rem,3.4vw,1.75rem)] font-medium tracking-[0.34em] uppercase text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.85),0_0_24px_rgba(255,77,61,0.45)]"
        >
          {eyebrowChars.map((char, i) => (
            <motion.span
              key={i}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, x: -16, filter: 'blur(5px)' }
              }
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.65,
                delay: prefersReduced ? 0 : 0.15 + i * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.p>

        {/* Standout animated 2026 -> 2027 odometer year */}
        <h1
          aria-label="2027"
          className="font-display relative flex items-center justify-center text-[clamp(5.8rem,24vw,12.8rem)] font-normal leading-[0.94] tracking-[0.045em] select-none"
        >
          {['2', '0', '2'].map((digit, i) => (
            <motion.span
              key={i}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: 34, filter: 'blur(8px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.9,
                delay: prefersReduced ? 0 : 0.4 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="gold-shimmer-text inline-block"
            >
              {digit}
            </motion.span>
          ))}

          {/* Slot where 6 fades upward away and 7 glides in from below */}
          <span className="relative inline-flex h-[1em] w-[0.58em] items-center justify-center overflow-visible">
            {/* Outgoing "6" */}
            <motion.span
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 28, filter: 'blur(8px)' }
              }
              animate={
                switched
                  ? {
                      opacity: 0,
                      y: '-72%',
                      scale: 0.9,
                      filter: 'blur(10px)',
                    }
                  : {
                      opacity: 1,
                      y: '0%',
                      scale: 1,
                      filter: 'blur(0px)',
                    }
              }
              transition={{
                duration: switched ? 0.42 : 0.65,
                delay: switched ? 0 : 0.52,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="gold-shimmer-text absolute inline-block"
            >
              6
            </motion.span>

            {/* Incoming "7" */}
            <motion.span
              initial={{
                opacity: 0,
                y: '72%',
                scale: 0.92,
                filter: 'blur(10px)',
              }}
              animate={
                switched
                  ? {
                      opacity: 1,
                      y: '0%',
                      scale: 1,
                      filter: 'blur(0px)',
                    }
                  : {
                      opacity: 0,
                      y: '72%',
                      scale: 0.92,
                      filter: 'blur(10px)',
                    }
              }
              transition={{
                duration: 0.46,
                delay: switched ? 0.04 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="gold-shimmer-text absolute inline-block"
            >
              7
            </motion.span>

            {/* Soft flash ring behind "7" as it locks into 2027 */}
            {switched && !prefersReduced && (
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0.75, scale: 0.5 }}
                animate={{ opacity: 0, scale: 2.1 }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute h-[0.75em] w-[0.75em] rounded-full bg-[radial-gradient(circle,rgba(255,220,200,0.65)_0%,rgba(255,77,61,0.22)_45%,transparent_72%)]"
              />
            )}
          </span>
        </h1>

        {/* Ornamental divider that draws once 2027 appears */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={switched ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.65, delay: switched ? 0.2 : 0, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="my-7 flex origin-center items-center gap-3 sm:my-8"
        >
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#ff9270]/85 sm:w-24" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#ffd6c4] shadow-[0_0_12px_rgba(255,146,112,0.85)]" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#ff9270]/85 sm:w-24" />
        </motion.div>

        {/* Personal opening dedication */}
        <motion.p
          initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
          animate={
            switched
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 14, filter: 'blur(4px)' }
          }
          transition={{ duration: 0.7, delay: switched ? 0.32 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(1.45rem,4.2vw,2.1rem)] font-light italic tracking-[0.06em] text-[#ffe9df] [text-shadow:0_2px_18px_rgba(0,0,0,0.75)]"
        >
          {letterContent.celebration.introSubtitle}
        </motion.p>

        {/* CTA to open the personal letter */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={switched ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.65, delay: switched ? 0.55 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <button
            type="button"
            onClick={onContinue}
            className="gold-pill-btn"
          >
            <span>{letterContent.welcome.buttonLabel}</span>
            <ArrowRight className="h-4 w-4 opacity-80" strokeWidth={1.35} />
          </button>

          <span className="text-[0.62rem] tracking-[0.26em] uppercase text-[#ffd6c4]/50">
            {letterContent.celebration.tapHint}
          </span>
        </motion.div>
      </div>
    </motion.section>
  )
}
