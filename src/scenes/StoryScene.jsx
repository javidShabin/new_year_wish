import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { letterContent } from '../data/letterContent'
import { useReducedMotion } from '../hooks/useReducedMotion'

const AUTO_ADVANCE_MS = 5200

/**
 * Scene 3: Emotional Introduction.
 * Word-by-word cinematic poetic reveals paired with a golden auto-progress line.
 * Readers can also tap anywhere to advance at their own unhurried pace.
 */
export function StoryScene({ onComplete }) {
  const [index, setIndex] = useState(0)
  const prefersReduced = useReducedMotion()
  const lines = letterContent.story
  const isLast = index === lines.length - 1

  const advance = useCallback(() => {
    if (isLast) {
      onComplete()
    } else {
      setIndex((prev) => prev + 1)
    }
  }, [isLast, onComplete])

  useEffect(() => {
    if (isLast) return undefined
    const timer = window.setTimeout(() => {
      setIndex((prev) => prev + 1)
    }, AUTO_ADVANCE_MS)
    return () => window.clearTimeout(timer)
  }, [index, isLast])

  return (
    <motion.section
      key="story-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.85, ease: 'easeInOut' } }}
      transition={{ duration: 0.9 }}
      onClick={!isLast ? advance : undefined}
      className="safe-pad relative z-10 flex min-h-svh w-full cursor-pointer flex-col items-center justify-center px-6 text-center select-none"
    >
      {/* Top poetic hairline diamond ornament */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="mb-10 flex items-center justify-center gap-3.5"
      >
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#ff9270]/60 sm:w-14" />
        <span className="font-display text-[10px] text-[#ffd6c4]/85">✦</span>
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#ff9270]/60 sm:w-14" />
      </motion.div>

      {/* Word-by-word cinematic quote reveal */}
      <div className="flex min-h-[200px] w-full max-w-[760px] items-center justify-center sm:min-h-[230px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: -16, filter: 'blur(5px)' }
            }
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display flex flex-wrap items-center justify-center gap-x-[0.28em] gap-y-[0.06em] text-[clamp(1.65rem,4.8vw,2.85rem)] font-light italic leading-[1.48] tracking-[0.015em] text-[#f7f2e8]"
          >
            {lines[index].split(' ').map((word, wIdx, arr) => (
              <motion.span
                key={`${index}-${wIdx}`}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: 16, filter: 'blur(6px)' }
                }
                animate={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 1, y: 0, filter: 'blur(0px)' }
                }
                transition={{
                  duration: 0.85,
                  delay: prefersReduced ? 0 : wIdx * 0.095,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {wIdx === 0 ? `“${word}` : wIdx === arr.length - 1 ? `${word}”` : word}
              </motion.span>
            ))}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Progress segments with live filling indicator */}
      <div
        aria-hidden="true"
        className="mt-12 flex items-center justify-center gap-3"
      >
        {lines.map((_, i) => (
          <div
            key={i}
            className="relative h-[2px] w-10 overflow-hidden rounded-full bg-[#f6f1e6]/16 sm:w-12"
          >
            {i < index && <span className="absolute inset-0 bg-[#ff9270]/60" />}
            {i === index && (
              <motion.span
                key={`fill-${index}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: isLast ? 1.2 : AUTO_ADVANCE_MS / 1000,
                  ease: 'linear',
                }}
                className="absolute inset-0 origin-left bg-gradient-to-r from-[#ff4d3d] to-[#ffd6c4]"
              />
            )}
          </div>
        ))}
      </div>

      {/* Tap hint or final continue button */}
      <div className="mt-10 flex h-12 items-center justify-center">
        <AnimatePresence mode="wait">
          {!isLast ? (
            <motion.span
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-[0.68rem] tracking-[0.26em] uppercase text-[#e7decb]/46"
            >
              {letterContent.storyHint}
            </motion.span>
          ) : (
            <motion.button
              key="continue"
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onComplete()
              }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="gold-pill-btn"
            >
              <span>{letterContent.storyContinueLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  )
}
