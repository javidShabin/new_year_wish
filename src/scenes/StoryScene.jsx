import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { letterContent } from '../data/letterContent'
import { useReducedMotion } from '../hooks/useReducedMotion'

const AUTO_ADVANCE_MS = 3300

/**
 * Scene 3: Playful, anticipation-building teaser quotes before the letter opens.
 * Snappy spring-driven word reveals that build curiosity and excitement.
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
      exit={{ opacity: 0, transition: { duration: 0.65, ease: 'easeInOut' } }}
      transition={{ duration: 0.7 }}
      onClick={!isLast ? advance : undefined}
      className="safe-pad relative z-10 flex min-h-svh w-full cursor-pointer flex-col items-center justify-center px-6 text-center select-none"
    >
      {/* Delicate pulsing spark indicator */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="mb-8 flex items-center justify-center gap-3"
      >
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#ff9270]/65 sm:w-14" />
        <motion.span
          animate={prefersReduced ? undefined : { scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="font-display text-xs text-[#ffd6c4]"
        >
          ✦
        </motion.span>
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#ff9270]/65 sm:w-14" />
      </motion.div>

      {/* Snappy, curious word-by-word reveal */}
      <div className="flex min-h-[190px] w-full max-w-[740px] items-center justify-center sm:min-h-[220px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: -22, scale: 0.96, filter: 'blur(5px)' }
            }
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="font-display flex flex-wrap items-center justify-center gap-x-[0.26em] gap-y-[0.06em] text-[clamp(1.8rem,5.2vw,3.1rem)] font-normal italic leading-[1.4] tracking-[0.015em] text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.8)]"
          >
            {lines[index].split(' ').map((word, wIdx) => (
              <motion.span
                key={`${index}-${wIdx}`}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: 20, scale: 0.92, filter: 'blur(5px)' }
                }
                animate={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
                }
                transition={
                  prefersReduced
                    ? { duration: 0.3 }
                    : {
                        type: 'spring',
                        stiffness: 240,
                        damping: 20,
                        delay: wIdx * 0.065,
                      }
                }
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Live filling step dots */}
      <div
        aria-hidden="true"
        className="mt-10 flex items-center justify-center gap-3"
      >
        {lines.map((_, i) => (
          <div
            key={i}
            className="relative h-[2px] w-10 overflow-hidden rounded-full bg-white/18 sm:w-12"
          >
            {i < index && <span className="absolute inset-0 bg-[#ff9270]/75" />}
            {i === index && (
              <motion.span
                key={`fill-${index}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: isLast ? 0.9 : AUTO_ADVANCE_MS / 1000,
                  ease: 'linear',
                }}
                className="absolute inset-0 origin-left bg-gradient-to-r from-[#ff4d3d] to-[#fff0e8]"
              />
            )}
          </div>
        ))}
      </div>

      {/* Tap hint or exciting editorial CTA */}
      <div className="mt-10 flex h-12 items-center justify-center">
        <AnimatePresence mode="wait">
          {!isLast ? (
            <motion.span
              key="hint"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="text-[0.68rem] tracking-[0.26em] uppercase text-[#ffd6c4]/62"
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
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 220,
                damping: 20,
                delay: 0.65,
              }}
              className="gold-pill-btn"
            >
              <span>{letterContent.storyContinueLabel}</span>
              <ArrowRight className="h-4 w-4 opacity-85" strokeWidth={1.35} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  )
}
