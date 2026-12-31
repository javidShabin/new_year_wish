import { useRef } from 'react'
import { motion } from 'motion/react'
import { RotateCcw } from 'lucide-react'
import { FireworksCanvas } from '../components/Fireworks/FireworksCanvas'
import { letterContent } from '../data/letterContent'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Scene 5: Memorable Finale — Happy New Year 2027.
 * Sits cleanly over the full-screen ParticleRays background with animated
 * letter-by-letter HAPPY NEW YEAR, per-digit 2027, and champagne fireworks.
 */
export function CelebrationScene({ onReplay }) {
  const fireworksRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const handleSkyTap = (event) => {
    if (event.target.closest('button')) return
    fireworksRef.current?.launchAt(event.clientX, event.clientY)
  }

  const eyebrowChars = letterContent.celebration.eyebrow.split('')
  const yearDigits = letterContent.celebration.year.split('')

  return (
    <motion.section
      key="celebration-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7 } }}
      transition={{ duration: 1.0 }}
      onClick={handleSkyTap}
      className="safe-pad relative z-10 flex min-h-svh w-full cursor-pointer flex-col items-center justify-center px-6 text-center"
    >
      {/* Golden fireworks & willow rain floating right over ParticleRays */}
      <FireworksCanvas ref={fireworksRef} />

      {/* Rotating celestial golden halo behind 2027 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.72 }}
        animate={{ opacity: 0.36, scale: 1 }}
        transition={{ duration: 1.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-4 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 420 420"
          className="orbit-reverse h-[min(92vw,540px)] w-[min(92vw,540px)]"
        >
          <circle
            cx="210"
            cy="210"
            r="168"
            fill="none"
            stroke="#ff9270"
            strokeWidth="0.55"
            strokeDasharray="2 10"
          />
          <circle
            cx="210"
            cy="210"
            r="138"
            fill="none"
            stroke="#ffd6c4"
            strokeWidth="0.35"
            strokeOpacity="0.45"
          />
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (Math.PI * 2 * i) / 12
            const x1 = 210 + Math.cos(angle) * 144
            const y1 = 210 + Math.sin(angle) * 144
            const x2 = 210 + Math.cos(angle) * 162
            const y2 = 210 + Math.sin(angle) * 162
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#ffb49d"
                strokeWidth="0.7"
                strokeOpacity="0.6"
              />
            )
          })}
        </svg>
      </motion.div>

      {/* Finale typography with cinematic per-letter + per-digit animations */}
      <div className="relative z-10 flex max-w-[720px] flex-col items-center">
        {/* Bold, crisp HAPPY NEW YEAR sliding in */}
        <motion.p
          aria-label={letterContent.celebration.eyebrow}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center text-[clamp(1.1rem,3.4vw,1.72rem)] font-medium tracking-[0.34em] uppercase text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.85),0_0_24px_rgba(255,77,61,0.45)]"
        >
          {eyebrowChars.map((char, i) => (
            <motion.span
              key={i}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, x: -14, filter: 'blur(5px)' }
              }
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.65,
                delay: prefersReduced ? 0 : 0.18 + i * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.p>

        {/* Bold standout 2027 reveal */}
        <h2
          aria-label={letterContent.celebration.year}
          className="font-display mt-2 flex items-center justify-center gap-[0.045em] text-[clamp(5.6rem,23vw,12rem)] font-normal leading-[0.94]"
        >
          {yearDigits.map((digit, i) => (
            <motion.span
              key={i}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: 46, scale: 0.78, rotateX: -28, filter: 'blur(10px)' }
              }
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 1.15,
                delay: prefersReduced ? 0 : 0.78 + i * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="gold-shimmer-text inline-block"
            >
              {digit}
            </motion.span>
          ))}
        </h2>

        {/* Self-drawing golden divider */}
        <motion.div
          initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 1.48, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="my-7 flex origin-center items-center gap-3 sm:my-9"
        >
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#ff9270]/85 sm:w-24" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#ffd6c4] shadow-[0_0_12px_rgba(255,146,112,0.85)]" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#ff9270]/85 sm:w-24" />
        </motion.div>

        {/* Wishing message */}
        <motion.p
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18, filter: 'blur(5px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.15, delay: 1.72, ease: [0.22, 1, 0.36, 1] }}
          className="font-display max-w-[560px] text-[clamp(1.25rem,3.6vw,1.72rem)] font-light leading-[1.6] text-[#f7f2e8] drop-shadow-[0_2px_16px_rgba(0,0,0,0.65)]"
        >
          {letterContent.celebration.message}
        </motion.p>

        {/* Heartfelt closing */}
        <motion.p
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 2.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mt-8 text-[1.22rem] italic tracking-[0.04em] text-[#ffd5c6] drop-shadow-[0_0_18px_rgba(255,77,61,0.48)] sm:text-[1.38rem]"
        >
          {letterContent.celebration.signature}
        </motion.p>

        {/* Quiet replay + interactive sky hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 2.8 }}
          className="mt-12 flex flex-col items-center gap-5"
        >
          <span className="text-[0.65rem] tracking-[0.28em] uppercase text-[#f6e3b4]/62">
            {letterContent.celebration.tapHint}
          </span>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 rounded-full border border-[#d4b475]/38 bg-black/45 px-5 py-2 text-[0.7rem] tracking-[0.22em] uppercase text-[#f6e3b4]/90 backdrop-blur-md transition-all hover:border-[#fff0c8]/80 hover:bg-[#d4b475]/18 hover:text-[#fff6dc]"
          >
            <RotateCcw className="h-3 w-3" strokeWidth={1.6} />
            <span>{letterContent.celebration.replayLabel}</span>
          </button>
        </motion.div>
      </div>
    </motion.section>
  )
}
