import { Volume2, VolumeX } from 'lucide-react'
import { motion } from 'motion/react'

/**
 * Discreet floating audio control in the top-right corner.
 * Only renders an active toggle when an audio source is configured.
 */
export function MusicControl({ isAvailable, isPlaying, onToggle }) {
  if (!isAvailable) return null

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.8 }}
      aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
      title={isPlaying ? 'Mute music' : 'Play music'}
      className="fixed top-4 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-[#d4b475]/30 bg-[#0b1020]/60 text-[#f3dfad] backdrop-blur-md transition-colors hover:border-[#f3dfad]/70 hover:bg-[#d4b475]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4b475] sm:top-6 sm:right-6"
    >
      {isPlaying ? <Volume2 className="h-4 w-4" strokeWidth={1.5} /> : <VolumeX className="h-4 w-4 opacity-75" strokeWidth={1.5} />}
    </motion.button>
  )
}
