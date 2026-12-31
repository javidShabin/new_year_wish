import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import ParticleRays from './components/ParticleRays/ParticleRays'
import { YouTubeAudio } from './components/YouTubeAudio/YouTubeAudio'
import { letterContent } from './data/letterContent'
import { useIsCompactViewport } from './hooks/useReducedMotion'
import { CelebrationScene } from './scenes/CelebrationScene'
import { LetterScene } from './scenes/LetterScene'
import { NewYearIntroScene } from './scenes/NewYearIntroScene'
import { StoryScene } from './scenes/StoryScene'
import { WelcomeScene } from './scenes/WelcomeScene'

const RAY_PRESETS = {
  intro: { intensity: 1.12, spread: 1, length: 1.04, rayCount: 12, angle: 0 },
  welcome: { intensity: 1.05, spread: 1, length: 1, rayCount: 12, angle: 0 },
  story: { intensity: 0.92, spread: 1, length: 1, rayCount: 12, angle: 0 },
  letter: { intensity: 0.55, spread: 1.08, length: 1, rayCount: 12, angle: 0 },
  celebration: { intensity: 1.08, spread: 1.05, length: 1.05, rayCount: 12, angle: 0 },
}

export function App() {
  const [scene, setScene] = useState('intro')
  const isCompact = useIsCompactViewport()

  const handleReplay = useCallback(() => {
    setScene('intro')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const rays = RAY_PRESETS[scene]

  return (
    <MotionConfig reducedMotion="user">
      <main className="midnight-backdrop relative min-h-svh w-full overflow-x-clip">
        {/* Background audio from official YouTube Short (loops continuously, default ON) */}
        <YouTubeAudio videoId={letterContent.audio.youtubeVideoId} />

        {/* Exact React Bits ParticleRays background */}
        <div aria-hidden="true" className="fixed inset-0 z-0 h-full w-full">
          <ParticleRays
            color="#ff4d3d"
            particleColor="#ff9270"
            intensity={rays.intensity}
            spread={rays.spread}
            length={rays.length}
            rayCount={rays.rayCount}
            angle={rays.angle}
            originX={0.5}
            particleCount={isCompact ? 9000 : 16500}
            particleSize={1}
            speed={1}
            sparkle={1}
            hoverRadius={0.16}
            rippleStrength={1}
            rippleSpeed={1}
            intro={true}
            introDuration={1.6}
          />
        </div>

        {/* Scene flow: 2026->2027 Intro -> 3D Envelope -> Story -> Malayalam Letter -> Finale */}
        <AnimatePresence mode="wait">
          {scene === 'intro' && (
            <NewYearIntroScene
              key="intro"
              onContinue={() => setScene('welcome')}
            />
          )}

          {scene === 'welcome' && (
            <WelcomeScene
              key="welcome"
              onComplete={() => setScene('story')}
            />
          )}

          {scene === 'story' && (
            <StoryScene key="story" onComplete={() => setScene('letter')} />
          )}

          {scene === 'letter' && (
            <LetterScene key="letter" onComplete={() => setScene('celebration')} />
          )}

          {scene === 'celebration' && (
            <CelebrationScene key="celebration" onReplay={handleReplay} />
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  )
}

export default App
