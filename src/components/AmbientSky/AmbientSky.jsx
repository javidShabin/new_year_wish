import { useEffect, useRef } from 'react'
import { useIsCompactViewport, useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Rich, living midnight sky:
 * - Soft breathing sapphire & antique-gold nebula auroras
 * - Twinkling starfield with subtle depth parallax
 * - Occasional delicate shooting stars with champagne tails
 * - Drifting golden dust motes
 * - Subtle interactive stardust trail on pointer move / touch drag
 */
export function AmbientSky({ intensity = 1 }) {
  const canvasRef = useRef(null)
  const prefersReduced = useReducedMotion()
  const isCompact = useIsCompactViewport()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d')
    let width = window.innerWidth
    let height = window.innerHeight
    let frameId = null
    let lastShootTime = performance.now() + 2600

    const dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.5 : 2)
    const starCount = Math.round((isCompact ? 68 : 135) * intensity)
    const dustCount = Math.round((isCompact ? 20 : 40) * intensity)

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

    const stars = Array.from({ length: starCount }, () => {
      const depth = Math.random() * 0.8 + 0.2
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: (Math.random() * 1.35 + 0.25) * depth,
        baseAlpha: (Math.random() * 0.55 + 0.2) * depth,
        twinkleSpeed: Math.random() * 0.0022 + 0.0006,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() > 0.65,
        cross: Math.random() > 0.91,
        depth,
      }
    })

    const dust = Array.from({ length: dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.0 + 0.7,
      vy: -(Math.random() * 0.26 + 0.07),
      vx: (Math.random() - 0.5) * 0.16,
      alpha: Math.random() * 0.44 + 0.12,
      driftPhase: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.0018 + 0.0008,
    }))

    const shootingStars = []
    const pointerTrail = []
    const pointer = { x: width * 0.5, y: height * 0.5, tx: width * 0.5, ty: height * 0.5 }

    const spawnShootingStar = () => {
      const fromLeft = Math.random() > 0.35
      const startX = fromLeft ? Math.random() * width * 0.55 : width * (0.45 + Math.random() * 0.5)
      const startY = Math.random() * height * 0.35
      const angle = (fromLeft ? 0.34 : Math.PI - 0.34) + (Math.random() - 0.5) * 0.18
      const speed = Math.random() * 5 + 7.5
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: Math.random() * 0.012 + 0.014,
        len: Math.random() * 90 + 110,
      })
    }

    const onPointerMove = (event) => {
      if (prefersReduced) return
      const x = event.clientX
      const y = event.clientY
      pointer.tx = x
      pointer.ty = y

      if (pointerTrail.length < (isCompact ? 18 : 42)) {
        if (Math.random() > (isCompact ? 0.55 : 0.25)) {
          pointerTrail.push({
            x: x + (Math.random() - 0.5) * 10,
            y: y + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 0.6,
            vy: -Math.random() * 0.7 - 0.15,
            r: Math.random() * 1.8 + 0.7,
            alpha: Math.random() * 0.65 + 0.25,
            decay: Math.random() * 0.018 + 0.016,
          })
        }
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height)

      // Smooth pointer interpolation for subtle depth parallax
      pointer.x += (pointer.tx - pointer.x) * 0.03
      pointer.y += (pointer.ty - pointer.y) * 0.03
      const px = (pointer.x / width - 0.5) * 18
      const py = (pointer.y / height - 0.5) * 12

      // Breathing celestial aurora clouds
      const breathe = prefersReduced ? 0 : Math.sin(time * 0.00035) * 0.12
      const aurora1 = ctx.createRadialGradient(
        width * 0.28 + Math.sin(time * 0.00018) * 60,
        height * 0.34 + Math.cos(time * 0.00022) * 35,
        0,
        width * 0.28,
        height * 0.34,
        Math.max(width, height) * 0.52,
      )
      aurora1.addColorStop(0, `rgba(42, 62, 112, ${0.18 + breathe * 0.25})`)
      aurora1.addColorStop(0.55, 'rgba(18, 28, 56, 0.07)')
      aurora1.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = aurora1
      ctx.fillRect(0, 0, width, height)

      const aurora2 = ctx.createRadialGradient(
        width * 0.74 - Math.sin(time * 0.00016) * 55,
        height * 0.62 + Math.sin(time * 0.00021) * 40,
        0,
        width * 0.74,
        height * 0.62,
        Math.max(width, height) * 0.48,
      )
      aurora2.addColorStop(0, `rgba(212, 180, 117, ${0.075 + breathe * 0.12})`)
      aurora2.addColorStop(0.5, 'rgba(158, 129, 73, 0.03)')
      aurora2.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = aurora2
      ctx.fillRect(0, 0, width, height)

      // Twinkling stars with delicate four-point glint on the brightest ones
      for (const s of stars) {
        const twinkle = prefersReduced
          ? 0.85
          : 0.42 + 0.58 * Math.sin(time * s.twinkleSpeed + s.phase)
        const sx = s.x - px * s.depth
        const sy = s.y - py * s.depth
        const alpha = s.baseAlpha * twinkle
        const color = s.warm
          ? `rgba(246, 226, 176, ${alpha})`
          : `rgba(232, 238, 252, ${alpha})`

        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2)
        ctx.fill()

        if (s.cross && alpha > 0.45) {
          const arm = s.r * 5.2
          ctx.strokeStyle = s.warm
            ? `rgba(246, 226, 176, ${alpha * 0.5})`
            : `rgba(232, 238, 252, ${alpha * 0.4})`
          ctx.lineWidth = 0.7
          ctx.beginPath()
          ctx.moveTo(sx - arm, sy)
          ctx.lineTo(sx + arm, sy)
          ctx.moveTo(sx, sy - arm)
          ctx.lineTo(sx, sy + arm)
          ctx.stroke()
        }
      }

      // Drifting golden dust motes
      for (const d of dust) {
        if (!prefersReduced) {
          d.y += d.vy
          d.x += d.vx + Math.sin(time * 0.0007 + d.driftPhase) * 0.14
          if (d.y < -16) {
            d.y = height + 16
            d.x = Math.random() * width
          }
          if (d.x < -16) d.x = width + 16
          if (d.x > width + 16) d.x = -16
        }

        const pulse = prefersReduced
          ? 0.8
          : 0.6 + 0.4 * Math.sin(time * d.pulseSpeed + d.driftPhase)
        const a = d.alpha * pulse
        const grad = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 4.4)
        grad.addColorStop(0, `rgba(255, 244, 214, ${a})`)
        grad.addColorStop(0.4, `rgba(212, 180, 117, ${a * 0.38})`)
        grad.addColorStop(1, 'rgba(212, 180, 117, 0)')

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r * 4.4, 0, Math.PI * 2)
        ctx.fill()
      }

      // Occasional delicate shooting stars
      if (!prefersReduced && time - lastShootTime > 5200 + Math.random() * 2400) {
        spawnShootingStar()
        lastShootTime = time
      }

      for (let i = shootingStars.length - 1; i >= 0; i -= 1) {
        const st = shootingStars[i]
        st.x += st.vx
        st.y += st.vy
        st.life -= st.decay

        if (st.life <= 0) {
          shootingStars.splice(i, 1)
          continue
        }

        const norm = Math.hypot(st.vx, st.vy) || 1
        const tx = st.x - (st.vx / norm) * st.len
        const ty = st.y - (st.vy / norm) * st.len
        const grad = ctx.createLinearGradient(st.x, st.y, tx, ty)
        grad.addColorStop(0, `rgba(255, 246, 222, ${st.life * 0.85})`)
        grad.addColorStop(0.35, `rgba(212, 180, 117, ${st.life * 0.4})`)
        grad.addColorStop(1, 'rgba(212, 180, 117, 0)')

        ctx.strokeStyle = grad
        ctx.lineWidth = 1.6
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(st.x, st.y)
        ctx.lineTo(tx, ty)
        ctx.stroke()

        ctx.fillStyle = `rgba(255, 249, 232, ${st.life})`
        ctx.beginPath()
        ctx.arc(st.x, st.y, 1.8, 0, Math.PI * 2)
        ctx.fill()
      }

      // Interactive golden stardust trail
      for (let i = pointerTrail.length - 1; i >= 0; i -= 1) {
        const pt = pointerTrail[i]
        pt.x += pt.vx
        pt.y += pt.vy
        pt.alpha -= pt.decay

        if (pt.alpha <= 0.01) {
          pointerTrail.splice(i, 1)
          continue
        }

        const glow = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.r * 3.5)
        glow.addColorStop(0, `rgba(255, 244, 214, ${pt.alpha})`)
        glow.addColorStop(0.45, `rgba(212, 180, 117, ${pt.alpha * 0.45})`)
        glow.addColorStop(1, 'rgba(212, 180, 117, 0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, pt.r * 3.5, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!prefersReduced) {
        frameId = requestAnimationFrame(drawFrame)
      }
    }

    if (prefersReduced) {
      drawFrame(0)
    } else {
      frameId = requestAnimationFrame(drawFrame)
    }

    window.addEventListener('resize', resize, { passive: true })
    return () => {
      if (frameId) cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [intensity, isCompact, prefersReduced])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-1"
    />
  )
}
