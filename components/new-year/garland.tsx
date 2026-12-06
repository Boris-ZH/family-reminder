'use client'

import { useEffect, useRef } from 'react'

type Bulb = {
  x: number
  y: number
  color: number
  phase: number
  speed: number
}

type PaletteEntry = { core: string; glow: string }

const PALETTE: PaletteEntry[] = [
  { core: '#e0f2fe', glow: 'rgba(224, 242, 254,' },
  { core: '#7dd3fc', glow: 'rgba(125, 211, 252,' },
  { core: '#38bdf8', glow: 'rgba(56, 189, 248,' },
  { core: '#a5b4fc', glow: 'rgba(165, 180, 252,' },
  { core: '#fcd34d', glow: 'rgba(252, 211, 77,' },
]

const SPRITE_SIZE = 96
const INSET = 16
const CORNER_RADIUS = 22
const BULB_SPACING = 52
const MAX_FPS = 30
const FRAME_MS = 1000 / MAX_FPS

function makeGlowSprite(colorIndex: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = SPRITE_SIZE
  canvas.height = SPRITE_SIZE
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas

  const c = SPRITE_SIZE / 2
  const { core, glow } = PALETTE[colorIndex]

  const gradient = ctx.createRadialGradient(c, c, 0, c, c, c)
  gradient.addColorStop(0, `${glow}0.95)`)
  gradient.addColorStop(0.16, `${glow}0.55)`)
  gradient.addColorStop(0.42, `${glow}0.16)`)
  gradient.addColorStop(1, `${glow}0)`)
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE)

  ctx.beginPath()
  ctx.arc(c, c, 6.5, 0, Math.PI * 2)
  ctx.fillStyle = core
  ctx.fill()

  ctx.beginPath()
  ctx.arc(c - 2, c - 2.4, 2.4, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
  ctx.fill()

  return canvas
}

/** Точки вдоль скруглённого прямоугольника с равным шагом — по ним висит гирлянда. */
function framePoints(
  width: number,
  height: number,
  inset: number,
  radius: number,
  spacing: number,
): { x: number; y: number }[] {
  const left = inset
  const right = width - inset
  const top = inset
  const bottom = height - inset
  const r = Math.max(6, Math.min(radius, (right - left) / 2, (bottom - top) / 2))
  const points: { x: number; y: number }[] = []

  const line = (x1: number, y1: number, x2: number, y2: number) => {
    const length = Math.hypot(x2 - x1, y2 - y1)
    const count = Math.max(1, Math.round(length / spacing))
    for (let i = 0; i < count; i++) {
      const t = i / count
      points.push({ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t })
    }
  }

  const arc = (cx: number, cy: number, from: number, to: number) => {
    const length = Math.abs(to - from) * r
    const count = Math.max(1, Math.round(length / spacing))
    for (let i = 0; i < count; i++) {
      const angle = from + ((to - from) * i) / count
      points.push({ x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r })
    }
  }

  line(left + r, top, right - r, top)
  arc(right - r, top + r, -Math.PI / 2, 0)
  line(right, top + r, right, bottom - r)
  arc(right - r, bottom - r, 0, Math.PI / 2)
  line(right - r, bottom, left + r, bottom)
  arc(left + r, bottom - r, Math.PI / 2, Math.PI)
  line(left, bottom - r, left, top + r)
  arc(left + r, top + r, Math.PI, Math.PI * 1.5)

  return points
}

export default function NewYearGarland() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const sprites = PALETTE.map((_, index) => makeGlowSprite(index))

    let bulbs: Bulb[] = []
    let raf = 0
    let last = 0
    let time = 0
    let width = 0
    let height = 0
    let reduced = false

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      bulbs = framePoints(width, height, INSET, CORNER_RADIUS, BULB_SPACING).map(
        (point, index) => ({
          ...point,
          color: index % PALETTE.length,
          phase: Math.random() * Math.PI * 2,
          speed: 1.2 + Math.random() * 1.6,
        }),
      )
    }

    const drawWire = () => {
      if (bulbs.length === 0) return

      ctx.beginPath()
      ctx.moveTo(bulbs[0].x, bulbs[0].y)
      for (let i = 1; i < bulbs.length; i++) {
        ctx.lineTo(bulbs[i].x, bulbs[i].y)
      }
      ctx.closePath()

      // Мягкое свечение вокруг провода.
      ctx.lineWidth = 6
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.09)'
      ctx.stroke()

      ctx.lineWidth = 1.2
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.32)'
      ctx.stroke()
    }

    const draw = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height)
      drawWire()

      for (const bulb of bulbs) {
        const pulse = animate
          ? 0.5 + 0.5 * Math.sin(time * bulb.speed + bulb.phase)
          : 0.85
        const size = 30 * (0.88 + 0.16 * pulse)

        ctx.globalAlpha = 0.45 + 0.55 * pulse
        ctx.drawImage(
          sprites[bulb.color],
          bulb.x - size / 2,
          bulb.y - size / 2,
          size,
          size,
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
      draw(true)
    }

    const stop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
      last = 0
    }

    const start = () => {
      stop()
      if (reduced) {
        draw(false)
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
      if (reduced) draw(false)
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
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  )
}
