import { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { useIsCompactViewport, useReducedMotion } from '../../hooks/useReducedMotion'
import './envelope.css'

const SPARK_COUNT = 16

/**
 * Interactive 3D envelope with GSAP-choreographed luxury opening sequence:
 * 1. Wax seal shimmers, releases & bursts into delicate golden sparks
 * 2. Top flap rotates realistically on its hinge, revealing midnight-gold lining
 * 3. Volumetric warm light spills out from inside the envelope
 * 4. Ivory letter glides upward with depth shadow shift and transitions forward
 */
export function Envelope({ initial = 'N', isOpening, onOpenRequest, onOpenComplete }) {
  const rigRef = useRef(null)
  const flapRef = useRef(null)
  const sealRef = useRef(null)
  const letterRef = useRef(null)
  const auraRef = useRef(null)
  const spillRef = useRef(null)
  const haloRef = useRef(null)
  const sparkRefs = useRef([])
  const hasPlayedRef = useRef(false)
  const prefersReduced = useReducedMotion()
  const isCompact = useIsCompactViewport()

  const sparkVectors = useMemo(
    () =>
      Array.from({ length: SPARK_COUNT }, (_, i) => {
        const angle = (Math.PI * 2 * i) / SPARK_COUNT + ((i % 3) - 1) * 0.14
        const distance = 68 + (i % 4) * 26
        return {
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance - 12,
          scale: 0.65 + (i % 3) * 0.45,
        }
      }),
    [],
  )

  // Subtle pointer-driven 3D tilt on desktop while sealed
  useEffect(() => {
    if (isOpening || prefersReduced || isCompact) return undefined

    const handleMove = (event) => {
      const rig = rigRef.current
      if (!rig) return
      const rect = rig.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const nx = Math.max(-1, Math.min(1, (event.clientX - cx) / (window.innerWidth * 0.42)))
      const ny = Math.max(-1, Math.min(1, (event.clientY - cy) / (window.innerHeight * 0.42)))

      gsap.to(rig, {
        rotateX: -ny * 8.5,
        rotateY: nx * 10.5,
        duration: 0.65,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }

    const handleLeave = () => {
      const rig = rigRef.current
      if (!rig) return
      gsap.to(rig, {
        rotateX: 0,
        rotateY: 0,
        duration: 1.0,
        ease: 'power2.out',
      })
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [isOpening, isCompact, prefersReduced])

  // Opening timeline
  useEffect(() => {
    if (!isOpening || hasPlayedRef.current) return undefined
    hasPlayedRef.current = true

    if (prefersReduced) {
      const timer = window.setTimeout(() => onOpenComplete(), 380)
      return () => window.clearTimeout(timer)
    }

    const rig = rigRef.current
    const flap = flapRef.current
    const seal = sealRef.current
    const letter = letterRef.current
    const aura = auraRef.current
    const spill = spillRef.current
    const halo = haloRef.current
    const sparks = sparkRefs.current.filter(Boolean)

    const tl = gsap.timeline({
      onComplete: () => {
        onOpenComplete()
      },
    })

    // Straighten envelope with gentle anticipation lift
    tl.to(rig, {
      rotateX: 0,
      rotateY: 0,
      scale: 1.04,
      duration: 0.34,
      ease: 'power2.out',
    })
      // Wax seal releases
      .to(
        seal,
        {
          scale: 1.24,
          y: -10,
          opacity: 0,
          duration: 0.42,
          ease: 'power2.inOut',
        },
        '-=0.08',
      )
      // Golden sparks radiate outward from the seal
      .fromTo(
        sparks,
        { x: 0, y: 0, opacity: 0, scale: 0.3 },
        {
          x: (i) => sparkVectors[i].x,
          y: (i) => sparkVectors[i].y,
          scale: (i) => sparkVectors[i].scale,
          opacity: 0.95,
          duration: 0.55,
          ease: 'power3.out',
          stagger: 0.012,
        },
        '<0.06',
      )
      .to(
        sparks,
        {
          opacity: 0,
          scale: 0.1,
          y: (i) => sparkVectors[i].y + 20,
          duration: 0.55,
          ease: 'power2.in',
        },
        '-=0.2',
      )
      // Warm glow blooms behind the envelope & halo expands
      .to(
        aura,
        {
          scale: 1.5,
          opacity: 1,
          duration: 1.1,
          ease: 'power2.out',
        },
        0.2,
      )
      .to(
        halo,
        {
          scale: 1.22,
          opacity: 0.15,
          duration: 1.3,
          ease: 'power2.out',
        },
        0.2,
      )
      // Flip top flap open along top hinge
      .to(
        flap,
        {
          rotateX: -178,
          duration: 0.95,
          ease: 'power3.inOut',
          onUpdate: function () {
            if (this.progress() > 0.46) {
              flap.style.zIndex = '2'
            }
          },
        },
        0.35,
      )
      // Golden light spills upward out of the opened envelope
      .to(
        spill,
        {
          opacity: 0.95,
          scaleY: 1.12,
          duration: 0.75,
          ease: 'power2.out',
        },
        0.72,
      )
      // Letter glides upward out of the pocket
      .to(
        letter,
        {
          y: '-70%',
          scale: 1.06,
          rotation: -0.8,
          duration: 1.08,
          ease: 'power3.out',
          boxShadow: '0 28px 70px rgba(0, 0, 0, 0.48), 0 0 38px rgba(246, 227, 180, 0.22)',
        },
        0.86,
      )
      // Seamless handoff into Story scene
      .to(
        rig,
        {
          y: 30,
          scale: 0.95,
          duration: 0.75,
          ease: 'power2.inOut',
        },
        1.78,
      )
      .to(
        letter,
        {
          y: '-120%',
          scale: 1.2,
          opacity: 0,
          duration: 0.72,
          ease: 'power2.in',
        },
        '<',
      )
      .to(
        spill,
        {
          opacity: 0,
          duration: 0.55,
          ease: 'power2.in',
        },
        '<',
      )
      .to(
        rig,
        {
          opacity: 0,
          duration: 0.55,
          ease: 'power2.in',
        },
        '<0.15',
      )

    return () => {
      tl.kill()
    }
  }, [isOpening, onOpenComplete, prefersReduced, sparkVectors])

  const handleClick = () => {
    if (!isOpening) onOpenRequest()
  }

  const handleKeyDown = (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && !isOpening) {
      event.preventDefault()
      onOpenRequest()
    }
  }

  return (
    <div className="envelope-scene">
      {/* Rotating celestial astrolabe ring behind envelope */}
      <svg
        ref={haloRef}
        viewBox="0 0 400 400"
        aria-hidden="true"
        className="envelope-halo-ring orbit-slow"
      >
        <circle
          cx="200"
          cy="200"
          r="176"
          fill="none"
          stroke="url(#haloGold)"
          strokeWidth="0.65"
          strokeDasharray="4 10"
        />
        <circle
          cx="200"
          cy="200"
          r="156"
          fill="none"
          stroke="url(#haloGold)"
          strokeWidth="0.4"
          strokeOpacity="0.55"
        />
        <circle cx="200" cy="24" r="2.2" fill="#f6e3b4" fillOpacity="0.8" />
        <circle cx="200" cy="376" r="1.8" fill="#d4b475" fillOpacity="0.65" />
        <circle cx="24" cy="200" r="1.6" fill="#d4b475" fillOpacity="0.55" />
        <circle cx="376" cy="200" r="2.1" fill="#f6e3b4" fillOpacity="0.75" />
        <defs>
          <linearGradient id="haloGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f6e3b4" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#d4b475" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#f6e3b4" stopOpacity="0.55" />
          </linearGradient>
        </defs>
      </svg>

      <div
        ref={rigRef}
        role="button"
        tabIndex={0}
        aria-label="Open your sealed letter"
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={`envelope-rig ${!isOpening ? 'envelope-idle-float' : ''}`}
      >
        <div ref={auraRef} className="envelope-aura candle-breath" aria-hidden="true" />
        <div ref={spillRef} className="envelope-light-spill" aria-hidden="true" />
        <div className="envelope-shadow" aria-hidden="true" />

        {/* Back panel & midnight gold liner */}
        <div className="envelope-back" aria-hidden="true" />
        <div className="envelope-liner" aria-hidden="true" />

        {/* Rising letter preview tucked inside */}
        <div ref={letterRef} className="envelope-letter" aria-hidden="true">
          <div className="envelope-letter-border" />
          <span className="font-display text-[10px] tracking-[0.28em] uppercase text-[#9e8149]">
            For You · 2027
          </span>
          <div className="my-2.5 h-px w-12 bg-[#d4b475]/65" />
          <div className="mt-1 flex w-full flex-col gap-2 px-2">
            <div className="h-[2px] w-4/5 rounded bg-[#cbb895]/48" />
            <div className="h-[2px] w-full rounded bg-[#cbb895]/38" />
            <div className="h-[2px] w-3/4 rounded bg-[#cbb895]/30" />
            <div className="h-[2px] w-2/3 rounded bg-[#cbb895]/22" />
          </div>
        </div>

        {/* Folded pocket (left, right, bottom flaps) */}
        <div className="envelope-pocket" aria-hidden="true">
          <div className="envelope-flap-left" />
          <div className="envelope-flap-right" />
          <div className="envelope-flap-bottom" />
        </div>

        {/* Top hinged 3D flap */}
        <div ref={flapRef} className="envelope-top-flap-wrap" aria-hidden="true">
          <div className="envelope-top-flap-front">
            <svg
              viewBox="0 0 100 58"
              preserveAspectRatio="none"
              className="envelope-flap-trim"
            >
              <path
                d="M 1.5 0.8 L 50 56 L 98.5 0.8"
                fill="none"
                stroke="rgba(184, 146, 77, 0.44)"
                strokeWidth="0.65"
              />
            </svg>
          </div>
          <div className="envelope-top-flap-back" />
        </div>

        {/* Living sheen across sealed envelope */}
        {!isOpening && <div className="envelope-sheen" aria-hidden="true" />}

        {/* Embossed champagne-gold wax seal */}
        <div ref={sealRef} className="wax-seal" aria-hidden="true">
          <span className="wax-seal-initial">{initial}</span>
        </div>

        {/* Radial golden sparks emitted when wax seal opens */}
        {sparkVectors.map((_, i) => (
          <span
            key={i}
            ref={(el) => {
              sparkRefs.current[i] = el
            }}
            aria-hidden="true"
            className="seal-spark"
          />
        ))}
      </div>
    </div>
  )
}
