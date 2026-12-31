import { motion } from 'motion/react'
import sketchTalking from '../../assets/sketches/sketch-1-talking.jpg'
import sketchUmbrella from '../../assets/sketches/sketch-2-umbrella.jpg'
import sketchPaperPlane from '../../assets/sketches/sketch-3-paperplane.jpg'
import sketchLanterns from '../../assets/sketches/sketch-4-lanterns.jpg'
import sketchTea from '../../assets/sketches/sketch-5-tea.jpg'
import sketchSparklers from '../../assets/sketches/sketch-6-sparklers.jpg'
import { useReducedMotion } from '../../hooks/useReducedMotion'

// Six backgroundless pencil & ink sketches flowing softly behind the Malayalam text
const BACKGROUND_SKETCHES = [
  {
    src: sketchTalking,
    alt: 'Friends sitting together talking under a crescent moon',
    className: 'top-[4%] right-[-10px] w-[210px] sm:right-2 sm:w-[270px]',
  },
  {
    src: sketchTea,
    alt: 'Friends sharing warm tea and conversation',
    className: 'top-[20%] left-[-14px] w-[205px] sm:left-1 sm:w-[265px]',
  },
  {
    src: sketchUmbrella,
    alt: 'Friends walking side by side under an umbrella',
    className: 'top-[37%] right-[-12px] w-[215px] sm:right-2 sm:w-[275px]',
  },
  {
    src: sketchPaperPlane,
    alt: 'Friends smiling with a paper plane drifting between them',
    className: 'top-[54%] left-[-14px] w-[210px] sm:left-2 sm:w-[270px]',
  },
  {
    src: sketchSparklers,
    alt: 'Friends holding glowing New Year sparklers',
    className: 'top-[71%] right-[-10px] w-[200px] sm:right-3 sm:w-[255px]',
  },
  {
    src: sketchLanterns,
    alt: 'Friends looking up together at floating sky lanterns',
    className: 'bottom-[2%] left-[-8px] w-[215px] sm:left-3 sm:w-[270px]',
  },
]

const maskStyle = {
  filter: 'contrast(1.18) brightness(1.09)',
  WebkitMaskImage:
    'radial-gradient(ellipse 88% 86% at 50% 50%, #000 58%, transparent 100%)',
  maskImage:
    'radial-gradient(ellipse 88% 86% at 50% 50%, #000 58%, transparent 100%)',
}

/**
 * Museum-grade warm ivory cotton-paper stationery designed for heartfelt Malayalam reading.
 * Features 6 custom hand-drawn friendship sketches seamlessly blended with zero background
 * behind the text down the entire length of the letter.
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
        className="ivory-paper relative overflow-hidden rounded-[5px] px-7 py-12 sm:px-13 sm:py-16 md:px-16 md:py-18"
      >
        {/* Backgroundless hand-drawn friendship sketches flowing behind the text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[5px]"
        >
          {BACKGROUND_SKETCHES.map((sketch, i) => (
            <motion.img
              key={i}
              src={sketch.src}
              alt=""
              loading="lazy"
              initial={prefersReduced ? { opacity: 0.27 } : { opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 0.27, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute select-none object-contain mix-blend-multiply ${sketch.className}`}
              style={maskStyle}
            />
          ))}
        </div>

        {/* Fine double hairline stationery frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 z-1 rounded-[3px] border border-[#b99b7c]/32 sm:inset-4"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[17px] z-1 rounded-[2px] border border-[#b99b7c]/15 sm:inset-[22px]"
        />

        {/* Delicate corner hairline ticks */}
        <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 z-1 h-2 w-2 border-t border-l border-[#9e473c]/48 sm:top-4 sm:left-4" />
        <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 z-1 h-2 w-2 border-t border-r border-[#9e473c]/48 sm:top-4 sm:right-4" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 z-1 h-2 w-2 border-b border-l border-[#9e473c]/48 sm:bottom-4 sm:left-4" />
        <span aria-hidden="true" className="pointer-events-none absolute right-3 bottom-3 z-1 h-2 w-2 border-r border-b border-[#9e473c]/48 sm:right-4 sm:bottom-4" />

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

        {/* Malayalam letter text sitting crisply above the seamless ink sketches */}
        <div className="relative z-10">
          <motion.p
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            className="font-malayalam mb-3 text-[1.18rem] font-medium leading-[1.95] text-[#1f1712] sm:text-[1.28rem]"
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

              if (isHighlight) {
                return (
                  <motion.blockquote
                    key={idx}
                    variants={lineVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    className="font-malayalam my-8 border-l-2 border-[#9e473c]/75 pl-5 text-[1.03rem] font-medium leading-[2.12] text-[#1f1712] sm:my-9 sm:pl-6 sm:text-[1.1rem]"
                  >
                    {text}
                  </motion.blockquote>
                )
              }

              return (
                <motion.p
                  key={idx}
                  variants={lineVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  className="font-malayalam text-[1rem] font-normal leading-[2.16] tracking-[0.005em] text-[#2c231c] sm:text-[1.07rem] sm:leading-[2.22]"
                >
                  {text}
                </motion.p>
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
            <p className="font-malayalam text-[0.95rem] leading-[1.9] text-[#5e4c41]">
              {letter.closing}
            </p>
            <p className="font-malayalam mt-1.5 text-[1.1rem] font-medium text-[#1f1712] sm:text-[1.16rem]">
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
