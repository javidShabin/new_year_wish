import { Volume2, VolumeX } from 'lucide-react'
import { motion } from 'motion/react'

/**
 * Discreet floating audio control in the top-right corner,
 * harmonized with the crimson-ivory ParticleRays aesthetic.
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
      className="fixed top-4 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-[#ff9270]/35 bg-black/55 text-[#ffe8de] backdrop-blur-md transition-colors hover:border-[#ffd6c4]/75 hover:bg-[#ff4d3d]/18 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9270] sm:top-6 sm:right-6"
    >
      {isPlaying ? (
        <Volume2 className="h-4 w-4" strokeWidth={1.5} />
      ) : (
        <VolumeX className="h-4 w-4 opacity-75" strokeWidth={1.5} />
      )}
    </motion.button>
  )
}
