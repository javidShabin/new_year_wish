import { useEffect } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { LetterPaper } from '../components/Letter/LetterPaper'
import { letterContent } from '../data/letterContent'

/**
 * Scene 4: The Main Personal Letter (Malayalam).
 * Includes a razor-thin reading progress hairline and tactile fanned cotton stationery.
 */
export function LetterScene({ onComplete }) {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  })

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <motion.section
      key="letter-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.85, ease: 'easeInOut' } }}
      transition={{ duration: 0.9 }}
      className="safe-pad relative z-10 flex min-h-svh w-full flex-col items-center justify-start px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Ultra-thin coral-ivory reading progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 right-0 left-0 z-40 h-[2px] origin-left bg-gradient-to-r from-[#ff4d3d] via-[#ffd6c4] to-[#ff9270] shadow-[0_0_12px_rgba(255,146,112,0.55)]"
      />

      {/* Quiet editorial label above letter */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.12 }}
        className="font-display mb-9 text-[1.1rem] italic tracking-[0.06em] text-[#ffe8de]/85 sm:mb-12 sm:text-[1.22rem]"
      >
        For you, in quiet words
      </motion.p>

      {/* Main Malayalam letter sheet */}
      <LetterPaper
        dateLabel={letterContent.meta.dateLabel}
        initial={letterContent.meta.sealInitial}
        letter={letterContent.letter}
      />

      {/* Editorial underline CTA to the finale */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 pb-8 sm:mt-18"
      >
        <button type="button" onClick={onComplete} className="gold-pill-btn">
          <span>{letterContent.letter.continueLabel}</span>
          <ArrowRight className="h-4 w-4 opacity-80" strokeWidth={1.35} />
        </button>
      </motion.div>
    </motion.section>
  )
}
