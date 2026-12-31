import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { useIsCompactViewport, useReducedMotion } from '../../hooks/useReducedMotion'

const PALETTES = [
  ['#fff5ee', '#ffbfa8', '#ff644f'],
  ['#fff0e4', '#ff9270', '#ff4d3d'],
  ['#ffeadb', '#ffd0b8', '#ff7b62'],
  ['#fff6f0', '#ffb096', '#e84a3b'],
]

/**
 * Luxury champagne-gold fireworks engine on HTML5 <canvas>.
 * - Three signature burst styles: Chrysanthemum, Ring Halo, and cascading Golden Willow rain
 * - Soft floating horizon embers rising slowly into the midnight sky
 * - Exposes launchAt(x, y) via ref so tapping anywhere launches a wish firework
 */
export const FireworksCanvas = forwardRef(function FireworksCanvas(_, ref) {
  const canvasRef = useRef(null)
  const launchFnRef = useRef(() => {})
  const prefersReduced = useReducedMotion()
  const isCompact = useIsCompactViewport()

  useImperativeHandle(ref, () => ({
    launchAt: (x, y) => launchFnRef.current(x, y),
  }))

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d')
    let width = window.innerWidth
    let height = window.innerHeight
    let frameId = null
    let timerId = null

    const dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.5 : 2)
    const maxParticles = isCompact ? 340 : 680

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const rockets = []
    const particles = []
    const flashes = []

    // Soft rising champagne bokeh lanterns along the lower sky
    const embers = Array.from({ length: isCompact ? 12 : 24 }, () => ({
      x: Math.random() * width,
      y: height + Math.random() * height * 0.5,
      r: Math.random() * 2.6 + 1.1,
      vy: -(Math.random() * 0.55 + 0.25),
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.36 + 0.14,
    }))

    const createBurst = (x, y, scale = 1, forcedStyle = null) => {
      if (particles.length > maxParticles) return
      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)]
      const roll = Math.random()
      const style =
        forcedStyle || (roll < 0.36 ? 'willow' : roll < 0.68 ? 'ring' : 'chrysanthemum')

      const count = Math.round(
        (style === 'willow' ? (isCompact ? 48 : 82) : isCompact ? 46 : 78) * scale,
      )

      flashes.push({
        x,
        y,
        r: 0,
        maxR: (isCompact ? 95 : 145) * scale,
        alpha: style === 'willow' ? 0.52 : 0.42,
      })

      for (let i = 0; i < count; i += 1) {
        const angle =
          style === 'ring'
            ? (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.08
            : Math.random() * Math.PI * 2

        const speed =
          style === 'ring'
            ? (Math.random() * 0.6 + 3.0) * scale
            : style === 'willow'
              ? (Math.random() * 2.4 + 1.3) * scale
              : (Math.pow(Math.random(), 0.55) * 4.1 + 0.85) * scale

        const color = palette[Math.floor(Math.random() * palette.length)]

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay:
            style === 'willow'
              ? Math.random() * 0.0065 + 0.0055
              : Math.random() * 0.01 + 0.008,
          gravity: style === 'willow' ? 0.052 : 0.036,
          drag: style === 'willow' ? 0.972 : 0.981,
          size: style === 'willow' ? Math.random() * 1.5 + 0.85 : Math.random() * 1.9 + 0.9,
          color,
          twinkle: Math.random() > 0.42,
          trailLen: style === 'willow' ? 11 : 6,
          trail: [{ x, y }],
        })
      }

      // Luminous inner ivory-gold crown
      const coreCount = isCompact ? 12 : 20
      for (let i = 0; i < coreCount; i += 1) {
        const angle = Math.random() * Math.PI * 2
        const speed = Math.random() * 1.5 + 0.35
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: 0.017,
          gravity: 0.025,
          drag: 0.96,
          size: 1.6,
          color: '#fffaf0',
          twinkle: true,
          trailLen: 4,
          trail: [{ x, y }],
        })
      }
    }

    const launchRocket = (targetX, targetY, style = null) => {
      if (prefersReduced) {
        createBurst(targetX, targetY, 0.78, style)
        return
      }
      const startX = targetX + (Math.random() - 0.5) * 100
      const startY = height + 12
      const flightFrames = isCompact ? 42 : 48
      const gravity = 0.058
      const vx = (targetX - startX) / flightFrames
      const vy = (targetY - startY - 0.5 * gravity * flightFrames * flightFrames) / flightFrames

      rockets.push({
        x: startX,
        y: startY,
        vx,
        vy,
        gravity,
        life: flightFrames,
        style,
        trail: [],
      })
    }

    launchFnRef.current = (x, y) => {
      const safeX = Math.max(width * 0.08, Math.min(width * 0.92, x))
      const safeY = Math.max(height * 0.08, Math.min(height * 0.58, y))
      launchRocket(safeX, safeY)
    }

    const scheduleNext = (delay) => {
      timerId = window.setTimeout(() => {
        const burstX = width * (0.14 + Math.random() * 0.72)
        const burstY = height * (0.12 + Math.random() * 0.34)
        launchRocket(burstX, burstY)

        if (!isCompact && Math.random() > 0.42) {
          window.setTimeout(() => {
            launchRocket(
              width * (0.16 + Math.random() * 0.68),
              height * (0.13 + Math.random() * 0.32),
            )
          }, 260)
        }
        scheduleNext(isCompact ? 1450 + Math.random() * 750 : 1150 + Math.random() * 680)
      }, delay)
    }

    if (prefersReduced) {
      ctx.clearRect(0, 0, width, height)
      const spots = [
        [width * 0.22, height * 0.26],
        [width * 0.78, height * 0.22],
        [width * 0.5, height * 0.17],
      ]
      for (const [sx, sy] of spots) {
        const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 105)
        glow.addColorStop(0, 'rgba(255, 244, 214, 0.34)')
        glow.addColorStop(0.5, 'rgba(212, 180, 117, 0.09)')
        glow.addColorStop(1, 'rgba(212, 180, 117, 0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(sx, sy, 105, 0, Math.PI * 2)
        ctx.fill()
      }
      window.addEventListener('resize', resize, { passive: true })
      return () => window.removeEventListener('resize', resize)
    }

    // Grand opening triple volley
    window.setTimeout(() => launchRocket(width * 0.25, height * 0.28, 'willow'), 120)
    window.setTimeout(() => launchRocket(width * 0.75, height * 0.24, 'chrysanthemum'), 420)
    window.setTimeout(() => launchRocket(width * 0.5, height * 0.18, 'willow'), 760)
    scheduleNext(1250)

    const tick = (time) => {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0, 0, 0, 0.145)'
      ctx.fillRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'

      // Floating golden horizon embers
      for (const e of embers) {
        e.y += e.vy
        e.x += Math.sin(time * 0.0008 + e.phase) * 0.32
        if (e.y < -18) {
          e.y = height + 18
          e.x = Math.random() * width
        }
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 4.5)
        grad.addColorStop(0, `rgba(255, 243, 212, ${e.alpha})`)
        grad.addColorStop(0.45, `rgba(212, 180, 117, ${e.alpha * 0.32})`)
        grad.addColorStop(1, 'rgba(212, 180, 117, 0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(e.x, e.y, e.r * 4.5, 0, Math.PI * 2)
        ctx.fill()
      }

      // Burst flashes
      for (let i = flashes.length - 1; i >= 0; i -= 1) {
        const f = flashes[i]
        f.r += (f.maxR - f.r) * 0.16
        f.alpha *= 0.89
        if (f.alpha < 0.015) {
          flashes.splice(i, 1)
          continue
        }
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r)
        grad.addColorStop(0, `rgba(255, 246, 222, ${f.alpha})`)
        grad.addColorStop(0.42, `rgba(212, 180, 117, ${f.alpha * 0.38})`)
        grad.addColorStop(1, 'rgba(212, 180, 117, 0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Ascending rockets
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i]
        r.trail.push({ x: r.x, y: r.y })
        if (r.trail.length > 9) r.trail.shift()

        r.x += r.vx
        r.vy += r.gravity
        r.y += r.vy
        r.life -= 1

        if (r.trail.length > 1) {
          ctx.strokeStyle = 'rgba(246, 227, 180, 0.62)'
          ctx.lineWidth = 1.6
          ctx.beginPath()
          ctx.moveTo(r.trail[0].x, r.trail[0].y)
          for (let t = 1; t < r.trail.length; t += 1) {
            ctx.lineTo(r.trail[t].x, r.trail[t].y)
          }
          ctx.stroke()
        }

        ctx.fillStyle = 'rgba(255, 248, 226, 0.95)'
        ctx.beginPath()
        ctx.arc(r.x, r.y, 2.0, 0, Math.PI * 2)
        ctx.fill()

        if (r.life <= 0) {
          createBurst(r.x, r.y, isCompact ? 0.92 : 1.08, r.style)
          rockets.splice(i, 1)
        }
      }

      // Spark particles & willow rain trails
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i]
        p.trail.push({ x: p.x, y: p.y })
        if (p.trail.length > p.trailLen) p.trail.shift()

        p.vx *= p.drag
        p.vy *= p.drag
        p.vy += p.gravity
        p.x += p.vx
        p.y += p.vy
        p.alpha -= p.decay

        if (p.alpha <= 0.01) {
          particles.splice(i, 1)
          continue
        }

        const flicker = p.twinkle ? 0.68 + Math.random() * 0.32 : 1
        ctx.globalAlpha = Math.max(0, p.alpha * flicker)

        if (p.trail.length > 1) {
          ctx.strokeStyle = p.color
          ctx.lineWidth = p.size * 0.72
          ctx.lineCap = 'round'
          ctx.beginPath()
          ctx.moveTo(p.trail[0].x, p.trail[0].y)
          for (let t = 1; t < p.trail.length; t += 1) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y)
          }
          ctx.stroke()
        }

        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 0.85, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    window.addEventListener('resize', resize, { passive: true })

    return () => {
      if (frameId) cancelAnimationFrame(frameId)
      if (timerId) window.clearTimeout(timerId)
      window.removeEventListener('resize', resize)
    }
  }, [isCompact, prefersReduced])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-2"
    />
  )
})
