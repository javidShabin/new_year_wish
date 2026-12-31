import { motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Museum-grade warm ivory cotton-paper stationery designed for heartfelt Malayalam reading.
 * Features a subtle fanned backing sheet, crimson wax crest, double hairline borders,
 * and unhurried paragraph-by-paragraph ink reveals.
 */
export function LetterPaper({ dateLabel, initial = 'N', letter }) {
  const prefersReduced = useReducedMotion()

  const lineVariants = {
    hidden: prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16, filter: 'blur(2px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.95,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 36, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[660px]"
    >
      {/* Subtle fanned second sheet underneath for tactile paper depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -rotate-[1.6deg] translate-y-1.5 rounded-[5px] bg-[#e6dac6] opacity-70 shadow-[0_26px_70px_rgba(0,0,0,0.65)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rotate-[0.9deg] translate-y-0.5 rounded-[5px] bg-[#efe5d5] opacity-80 shadow-[0_18px_48px_rgba(0,0,0,0.45)]"
      />

      {/* Primary ivory cotton letter sheet */}
      <article className="ivory-paper relative rounded-[5px] px-7 py-12 sm:px-13 sm:py-16 md:px-16 md:py-18">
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
        <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 h-2 w-2 border-t border-l border-[#9e473c]/45 sm:top-4 sm:left-4" />
        <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 h-2 w-2 border-t border-r border-[#9e473c]/45 sm:top-4 sm:right-4" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-2 w-2 border-b border-l border-[#9e473c]/45 sm:bottom-4 sm:left-4" />
        <span aria-hidden="true" className="pointer-events-none absolute right-3 bottom-3 h-2 w-2 border-r border-b border-[#9e473c]/45 sm:right-4 sm:bottom-4" />

        {/* Stationery crest: small crimson wax monogram echoing the envelope */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col items-center gap-3 sm:mb-10"
        >
          <div
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_26%,#e35b49_0%,#a82319_60%,#69100a_100%)] shadow-[0_4px_14px_rgba(105,16,10,0.38),inset_0_1px_2px_rgba(255,214,200,0.45)]"
          >
            <span className="font-display text-lg font-medium leading-none text-[#ffeae2]">
              {initial}
            </span>
          </div>

          <div className="flex w-full items-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b99b7c]/50" />
            <span className="font-display text-[11px] tracking-[0.28em] uppercase text-[#7a6152]">
              {dateLabel}
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#b99b7c]/50" />
          </div>
        </motion.div>

        {/* Salutation */}
        <motion.p
          variants={lineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="font-malayalam mb-7 text-[1.18rem] font-medium leading-[1.95] text-[#241c17] sm:mb-8 sm:text-[1.28rem]"
        >
          {letter.salutation}
        </motion.p>

        {/* Malayalam body paragraphs — generous rhythm & calm espresso ink */}
        <div className="space-y-6 sm:space-y-7">
          {letter.paragraphs.map((paragraph, idx) => (
            <motion.p
              key={idx}
              variants={lineVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="font-malayalam text-[1rem] font-normal leading-[2.12] tracking-[0.005em] text-[#352b24] sm:text-[1.07rem] sm:leading-[2.18]"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        {/* Quiet closing divider */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="my-10 flex origin-center items-center gap-3.5 sm:my-12"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#b99b7c]/45 to-[#9e473c]/40" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#9e473c]/55" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#b99b7c]/45 to-[#9e473c]/40" />
        </motion.div>

        {/* Closing & signature */}
        <motion.div
          variants={lineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-col items-end text-right"
        >
          <p className="font-malayalam text-[0.95rem] leading-[1.9] text-[#6a574b]">
            {letter.closing}
          </p>
          <p className="font-malayalam mt-1.5 text-[1.1rem] font-medium text-[#241c17] sm:text-[1.16rem]">
            {letter.signature}
          </p>
        </motion.div>

        {/* Subtle stationery colophon */}
        <div
          aria-hidden="true"
          className="mt-8 flex items-center justify-between border-t border-[#c4ae95]/30 pt-4"
        >
          <span className="font-display text-[11px] italic tracking-[0.14em] text-[#8d7463]/75">
            A Letter You Didn&rsquo;t Expect
          </span>
          <span className="font-display text-[11px] tracking-[0.22em] text-[#8d7463]/75">
            2027
          </span>
        </div>
      </article>
    </motion.div>
  )
}
