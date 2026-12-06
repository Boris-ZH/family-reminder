'use client'

import { useEffect, useRef } from 'react'

type Flake = {
  x: number
  y: number
  size: number
  vy: number
  drift: number
  freq: number
  phase: number
  alpha: number
  sprite: number
}

const SPRITE_SIZE = 96
const MAX_FPS = 30
const FRAME_MS = 1000 / MAX_FPS

/** Рисуем снежинку один раз в offscreen-canvas: дальше только drawImage — это дешевле, чем путь на каждый кадр. */
function makeSprite(size: number, rotation: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas

  const c = size / 2

  const glow = ctx.createRadialGradient(c, c, 0, c, c, c * 0.96)
  glow.addColorStop(0, 'rgba(224, 244, 255, 0.55)')
  glow.addColorStop(0.45, 'rgba(147, 208, 255, 0.14)')
  glow.addColorStop(1, 'rgba(147, 208, 255, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, size, size)

  ctx.translate(c, c)
  ctx.rotate(rotation)
  const r = size * 0.34
  ctx.strokeStyle = 'rgba(224, 244, 255, 0.95)'
  ctx.lineWidth = Math.max(1, size * 0.045)
  ctx.lineCap = 'round'

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3)

    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -r)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(0, -r * 0.6)
    ctx.lineTo(r * 0.3, -r * 0.82)
    ctx.moveTo(0, -r * 0.6)
    ctx.lineTo(-r * 0.3, -r * 0.82)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(0, -r * 0.34)
    ctx.lineTo(r * 0.2, -r * 0.52)
    ctx.moveTo(0, -r * 0.34)
    ctx.lineTo(-r * 0.2, -r * 0.52)
    ctx.stroke()
  }

  ctx.beginPath()
  ctx.arc(0, 0, size * 0.028, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(240, 250, 255, 0.95)'
  ctx.fill()

  return canvas
}

export default function NewYearSnow() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const sprites = [0, Math.PI / 6, Math.PI / 3].map((rotation) =>
      makeSprite(SPRITE_SIZE, rotation),
    )

    let flakes: Flake[] = []
    let raf = 0
    let last = 0
    let time = 0
    let width = 0
    let height = 0
    let reduced = false

    const makeFlake = (anywhere: boolean): Flake => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -40,
      size: 14 + Math.random() * 14,
      vy: 14 + Math.random() * 26,
      drift: 8 + Math.random() * 22,
      freq: 0.15 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.32 + Math.random() * 0.5,
      sprite: Math.floor(Math.random() * sprites.length),
    })

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Плотность привязана к площади: на телефоне ~16 снежинок, на десктопе — до 80.
      const count = Math.max(16, Math.min(80, Math.round((width * height) / 20000)))
      flakes = Array.from({ length: count }, () => makeFlake(true))
    }

    const draw = (dt: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height)

      for (const f of flakes) {
        if (animate) {
          f.y += f.vy * dt
          f.x += Math.sin(time * f.freq + f.phase) * f.drift * dt
          if (f.y - f.size * 0.6 > height) {
            f.y = -f.size
            f.x = Math.random() * width
          }
          if (f.x < -f.size) f.x = width + f.size
          else if (f.x > width + f.size) f.x = -f.size
        }

        const twinkle = 0.72 + 0.28 * Math.sin(time * 1.7 + f.phase * 2)
        ctx.globalAlpha = Math.min(1, f.alpha * twinkle)
        ctx.drawImage(
          sprites[f.sprite],
          f.x - f.size / 2,
          f.y - f.size / 2,
          f.size,
          f.size,
        )
      }

      ctx.globalAlpha = 1
    }

    const step = (now: number) => {
      raf = requestAnimationFrame(step)
      if (document.hidden) return
      if (!last) last = now
      const elapsed = now - last
      if (elapsed < FRAME_MS) return
      last = now
      time += Math.min(0.06, elapsed / 1000)
      draw(Math.min(0.06, elapsed / 1000), true)
    }

    const stop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
      last = 0
    }

    const start = () => {
      stop()
      if (reduced) {
        draw(0, false)
        return
      }
      raf = requestAnimationFrame(step)
    }

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const applyMotionPreference = () => {
      reduced = Boolean(motionQuery?.matches)
      start()
    }

    const onResize = () => {
      resize()
      if (reduced) draw(0, false)
      else last = 0
    }

    const onVisibility = () => {
      if (document.hidden) stop()
      else if (!reduced) start()
    }

    resize()
    applyMotionPreference()

    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    motionQuery?.addEventListener?.('change', applyMotionPreference)

    return () => {
      stop()
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      motionQuery?.removeEventListener?.('change', applyMotionPreference)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[40] h-full w-full"
    />
  )
}
