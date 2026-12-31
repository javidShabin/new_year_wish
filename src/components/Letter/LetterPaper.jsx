import { Fragment } from 'react'
import { motion } from 'motion/react'
import sketchTalking from '../../assets/sketches/sketch-1-talking.jpg'
import sketchUmbrella from '../../assets/sketches/sketch-2-umbrella.jpg'
import sketchPaperPlane from '../../assets/sketches/sketch-3-paperplane.jpg'
import sketchLanterns from '../../assets/sketches/sketch-4-lanterns.jpg'
import { useReducedMotion } from '../../hooks/useReducedMotion'

// Editorial pencil & sepia-crimson ink sketches placed thoughtfully between paragraphs
const INLINE_SKETCHES = {
  1: { src: sketchTalking, alt: 'Hand-drawn sketch of two friends sitting together talking under a crescent moon' },
  2: { src: sketchUmbrella, alt: 'Hand-drawn sketch of two friends walking side by side under an umbrella' },
  4: { src: sketchPaperPlane, alt: 'Hand-drawn sketch of two friends smiling with a paper plane drifting between them' },
  6: { src: sketchLanterns, alt: 'Hand-drawn sketch of two friends looking up together at glowing sky lanterns' },
}

/**
 * Museum-grade warm ivory cotton-paper stationery designed for heartfelt Malayalam reading.
 * Weaves four custom hand-drawn pencil & sepia-crimson friendship sketches seamlessly onto the paper.
 */
export function LetterPaper({ dateLabel, initial = 'N', letter }) {
  const prefersReduced = useReducedMotion()

  const lineVariants = {
    hidden: prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18, filter: 'blur(3px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  const sketchVariants = {
    hidden: prefersReduced ? { opacity: 0.92 } : { opacity: 0, y: 20, scale: 0.96 },
    visible: {
      opacity: 0.92,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.05,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <div style={{ perspective: '1400px' }} className="relative mx-auto w-full max-w-[660px]">
      {/* Animated fanned backing sheets that gracefully settle underneath */}
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? { opacity: 0.7, rotate: -1.6 } : { opacity: 0, rotate: 0, y: 26, scale: 0.94 }}
        animate={{ opacity: 0.72, rotate: -1.8, y: 6, scale: 1 }}
        transition={{ duration: 1.25, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 rounded-[5px] bg-[#e6dac6] shadow-[0_28px_75px_rgba(0,0,0,0.68)]"
      />
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? { opacity: 0.82, rotate: 0.9 } : { opacity: 0, rotate: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 0.82, rotate: 1.0, y: 2, scale: 1 }}
        transition={{ duration: 1.15, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 rounded-[5px] bg-[#efe5d5] shadow-[0_18px_50px_rgba(0,0,0,0.48)]"
      />

      {/* Primary ivory cotton letter sheet unfolding gently into view */}
      <motion.article
        initial={
          prefersReduced
            ? { opacity: 1 }
            : { opacity: 0, y: 42, scale: 0.94, rotateX: 11 }
        }
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'top center' }}
        className="ivory-paper relative rounded-[5px] px-7 py-12 sm:px-13 sm:py-16 md:px-16 md:py-18"
      >
        {/* Fine double hairline stationery frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[3px] border border-[#b99b7c]/32 sm:inset-4"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[17px] rounded-[2px] border border-[#b99b7c]/15 sm:inset-[22px]"
        />

        {/* Delicate corner hairline ticks */}
        <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 h-2 w-2 border-t border-l border-[#9e473c]/48 sm:top-4 sm:left-4" />
        <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 h-2 w-2 border-t border-r border-[#9e473c]/48 sm:top-4 sm:right-4" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-2 w-2 border-b border-l border-[#9e473c]/48 sm:bottom-4 sm:left-4" />
        <span aria-hidden="true" className="pointer-events-none absolute right-3 bottom-3 h-2 w-2 border-r border-b border-[#9e473c]/48 sm:right-4 sm:bottom-4" />

        {/* Stationery crest: crimson wax monogram echoing the envelope */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.72, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mb-8 flex flex-col items-center gap-3 sm:mb-10"
        >
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : {
                    boxShadow: [
                      '0 4px 14px rgba(105,16,10,0.38), inset 0 1px 2px rgba(255,214,200,0.45)',
                      '0 6px 20px rgba(168,35,25,0.52), inset 0 1px 3px rgba(255,224,212,0.62)',
                      '0 4px 14px rgba(105,16,10,0.38), inset 0 1px 2px rgba(255,214,200,0.45)',
                    ],
                  }
            }
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_26%,#e86250_0%,#a82319_58%,#650f09_100%)]"
          >
            <span className="font-display text-lg font-medium leading-none text-[#ffeae2]">
              {initial}
            </span>
          </motion.div>

          <motion.div
            initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full origin-center items-center gap-4"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b99b7c]/55" />
            <span className="font-display text-[11px] tracking-[0.28em] uppercase text-[#7a6152]">
              {dateLabel}
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#b99b7c]/55" />
          </motion.div>
        </motion.div>

        {/* Letter content with hand-drawn sketches woven gently between sections */}
        <div className="relative z-10">
          <motion.p
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            className="font-malayalam mb-3 text-[1.18rem] font-medium leading-[1.95] text-[#241c17] sm:text-[1.28rem]"
          >
            {letter.salutation}
          </motion.p>

          {letter.heading && (
            <motion.p
              variants={lineVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              className="font-display mb-7 text-[1.24rem] font-medium italic tracking-[0.03em] text-[#8f241a] sm:mb-8 sm:text-[1.36rem]"
            >
              {letter.heading}
            </motion.p>
          )}

          <div className="space-y-6 sm:space-y-7">
            {letter.paragraphs.map((paragraph, idx) => {
              const isHighlight = typeof paragraph === 'object' && paragraph.highlight
              const text = typeof paragraph === 'object' ? paragraph.text : paragraph
              const sketch = INLINE_SKETCHES[idx]

              return (
                <Fragment key={idx}>
                  {isHighlight ? (
                    <motion.blockquote
                      variants={lineVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.25 }}
                      className="font-malayalam my-8 border-l-2 border-[#9e473c]/70 pl-5 text-[1.03rem] font-medium leading-[2.1] text-[#241c17] sm:my-9 sm:pl-6 sm:text-[1.1rem]"
                    >
                      {text}
                    </motion.blockquote>
                  ) : (
                    <motion.p
                      variants={lineVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.2 }}
                      className="font-malayalam text-[1rem] font-normal leading-[2.14] tracking-[0.005em] text-[#352b24] sm:text-[1.07rem] sm:leading-[2.2]"
                    >
                      {text}
                    </motion.p>
                  )}

                  {sketch && (
                    <motion.figure
                      variants={sketchVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.22 }}
                      className="my-6 flex justify-center sm:my-8"
                    >
                      <img
                        src={sketch.src}
                        alt={sketch.alt}
                        loading="lazy"
                        className="w-[min(86%,310px)] select-none rounded-sm object-contain mix-blend-multiply sm:w-[340px]"
                        style={{
                          WebkitMaskImage:
                            'radial-gradient(ellipse 92% 90% at 50% 50%, #000 72%, transparent 100%)',
                          maskImage:
                            'radial-gradient(ellipse 92% 90% at 50% 50%, #000 72%, transparent 100%)',
                        }}
                      />
                    </motion.figure>
                  )}
                </Fragment>
              )
            })}
          </div>

          {/* Quiet closing divider */}
          <motion.div
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            aria-hidden="true"
            className="my-10 flex items-center gap-3.5 sm:my-12"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#b99b7c]/45 to-[#9e473c]/40" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#9e473c]/58" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#b99b7c]/45 to-[#9e473c]/40" />
          </motion.div>

          {/* Closing & signature */}
          <motion.div
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            className="flex flex-col items-end text-right"
          >
            <p className="font-malayalam text-[0.95rem] leading-[1.9] text-[#6a574b]">
              {letter.closing}
            </p>
            <p className="font-malayalam mt-1.5 text-[1.1rem] font-medium text-[#241c17] sm:text-[1.16rem]">
              {letter.signature}
            </p>
          </motion.div>
        </div>

        {/* Subtle stationery colophon */}
        <div
          aria-hidden="true"
          className="relative z-10 mt-8 flex items-center justify-between border-t border-[#c4ae95]/30 pt-4"
        >
          <span className="font-display text-[11px] italic tracking-[0.14em] text-[#8d7463]/75">
            A Letter You Didn&rsquo;t Expect
          </span>
          <span className="font-display text-[11px] tracking-[0.22em] text-[#8d7463]/75">
            2027
          </span>
        </div>
      </motion.article>
    </div>
  )
}
