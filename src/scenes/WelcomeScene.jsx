import { useState } from 'react'
import { motion } from 'motion/react'
import { Envelope } from '../components/Envelope/Envelope'
import { letterContent } from '../data/letterContent'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Scenes 1 & 2 combined seamlessly so there is zero DOM jump during the 3D opening.
 */
export function WelcomeScene({ onOpenStart, onComplete }) {
  const [isOpening, setIsOpening] = useState(false)
  const prefersReduced = useReducedMotion()

  const handleOpenRequest = () => {
    if (isOpening) return
    setIsOpening(true)
    onOpenStart?.()
  }

  const headingWords = letterContent.welcome.heading.split(' ')

  return (
    <motion.section
      key="welcome-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.75, ease: 'easeInOut' } }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      className="safe-pad relative z-10 flex min-h-svh w-full flex-col items-center justify-center px-5"
    >
      {/* Delicate luxury corner frame flourishes */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-4 z-5 sm:inset-7"
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isOpening ? 0 : 0.45, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-0 left-0 h-8 w-8 border-t border-l border-[#ff9270]/55 sm:h-11 sm:w-11"
        />
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isOpening ? 0 : 0.45, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-0 right-0 h-8 w-8 border-t border-r border-[#ff9270]/55 sm:h-11 sm:w-11"
        />
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isOpening ? 0 : 0.45, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-0 left-0 h-8 w-8 border-b border-l border-[#ff9270]/55 sm:h-11 sm:w-11"
        />
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isOpening ? 0 : 0.45, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.64, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-0 bottom-0 h-8 w-8 border-r border-b border-[#ff9270]/55 sm:h-11 sm:w-11"
        />
      </div>

      {/* Subtle eyebrow + word-by-word heading reveal */}
      <motion.div
        animate={isOpening ? { opacity: 0, y: -22, filter: 'blur(4px)' } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 flex flex-col items-center text-center sm:mb-13"
      >
        <motion.p
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10, letterSpacing: '0.45em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.36em' }}
          transition={{ duration: 1.15, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 text-[0.7rem] uppercase text-[#ffb49d]/92"
        >
          {letterContent.welcome.eyebrow}
        </motion.p>

        <h1 className="font-display flex flex-wrap items-center justify-center gap-x-[0.26em] text-[clamp(2.2rem,6.4vw,4.15rem)] font-light leading-[1.12] tracking-[0.02em] text-[#f7f2e8]">
          {headingWords.map((word, i) => (
            <motion.span
              key={i}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: 22, filter: 'blur(6px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 1.0,
                delay: 0.28 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Self-drawing champagne hairline rule */}
        <motion.div
          initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.15, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="mt-4 flex items-center gap-3"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#ff9270]/75 sm:w-16" />
          <span className="h-1 w-1 rotate-45 bg-[#ffd6c4]/90" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#ff9270]/75 sm:w-16" />
        </motion.div>
      </motion.div>

      {/* Centerpiece 3D Sealed Envelope */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.9, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="my-2 w-full"
      >
        <Envelope
          initial={letterContent.meta.sealInitial}
          isOpening={isOpening}
          onOpenRequest={handleOpenRequest}
          onOpenComplete={onComplete}
        />
      </motion.div>

      {/* Quiet instruction + luminous CTA button */}
      <motion.div
        animate={isOpening ? { opacity: 0, y: 22, filter: 'blur(3px)' } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 flex flex-col items-center gap-5 text-center sm:mt-14"
      >
        <motion.p
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.85 }}
          className="font-display text-[1.15rem] italic tracking-[0.04em] text-[#e7decb]/78 sm:text-[1.26rem]"
        >
          {letterContent.welcome.instruction}
        </motion.p>

        <motion.button
          type="button"
          onClick={handleOpenRequest}
          disabled={isOpening}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="gold-pill-btn"
        >
          <span>{letterContent.welcome.buttonLabel}</span>
        </motion.button>
      </motion.div>
    </motion.section>
  )
}
