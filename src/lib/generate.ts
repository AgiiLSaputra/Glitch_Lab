import { clamp, mulberry32 } from '@/engine/utils'

export type GeneratorMode = 'particles' | 'orbits' | 'lattice'

export const GENERATOR_MODES: Array<{ value: GeneratorMode; label: string }> = [
  { value: 'particles', label: 'Particle field' },
  { value: 'orbits', label: 'Orbital rings' },
  { value: 'lattice', label: 'Signal lattice' },
]

export interface GeneratorOptions {
  mode: GeneratorMode
  width: number
  height: number
  count: number
  size: number
  hue: number
  saturation: number
  background: string
  seed: number
  time: number
}

export const GENERATOR_DEFAULTS: GeneratorOptions = {
  mode: 'particles',
  width: 1600,
  height: 1000,
  count: 220,
  size: 2.4,
  hue: 82,
  saturation: 90,
  background: '#050507',
  seed: 4821,
  time: 0,
}

function hsla(hue: number, saturation: number, lightness: number, alpha = 1): string {
  return `hsla(${hue % 360}, ${clamp(saturation, 0, 100)}%, ${clamp(lightness, 0, 100)}%, ${alpha})`
}

export function renderGenerative(canvas: HTMLCanvasElement, options: GeneratorOptions): void {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const { width, height, mode, count, size, hue, saturation, seed, time } = options
  const targetWidth = Math.max(1, Math.round(width))
  const targetHeight = Math.max(1, Math.round(height))
  if (canvas.width !== targetWidth) canvas.width = targetWidth
  if (canvas.height !== targetHeight) canvas.height = targetHeight

  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = options.background
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const backdrop = ctx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    0,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.75,
  )
  backdrop.addColorStop(0, hsla(hue, saturation * 0.5, 16, 0.55))
  backdrop.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = backdrop
  ctx.fillRect(0, 0, width, height)

  const seconds = time / 1000
  const random = mulberry32(seed)

  if (mode === 'particles') {
    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    for (let i = 0; i < count; i++) {
      const baseX = random() * width
      const baseY = random() * height
      const speed = 0.2 + random() * 1.4
      const drift = random() * Math.PI * 2
      const x = baseX + Math.cos(seconds * speed + drift) * (12 + random() * 42)
      const y = baseY + Math.sin(seconds * speed * 0.8 + drift) * (10 + random() * 34)
      const radius = Math.max(0.6, size * (0.25 + random() * 1.4))
      const light = 45 + random() * 30
      const alpha = 0.25 + random() * 0.75
      const particleHue = hue + (random() - 0.5) * 50

      // A soft halo drawn as a second circle reads as a glow without the
      // per-shape cost of canvas shadowBlur, which cannot hold 30 fps.
      ctx.fillStyle = hsla(particleHue, saturation, 60, alpha * 0.16)
      ctx.beginPath()
      ctx.arc(x, y, radius * 3.2, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = hsla(particleHue, saturation, light, alpha)
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
  }

  if (mode === 'orbits') {
    const cx = width / 2
    const cy = height / 2
    const orbitCount = 10
    const pointsPerOrbit = Math.max(2, Math.round(count / orbitCount))

    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    for (let orbit = 0; orbit < orbitCount; orbit++) {
      const radiusX = width * (0.06 + (orbit / orbitCount) * 0.4)
      const radiusY = radiusX * (0.42 + (orbit % 3) * 0.12)
      const tilt = 0.18 + orbit * 0.11

      ctx.strokeStyle = hsla(hue + orbit * 12, saturation, 60, 0.12)
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.ellipse(cx, cy, radiusX, radiusY, tilt, 0, Math.PI * 2)
      ctx.stroke()

      for (let point = 0; point < pointsPerOrbit; point++) {
        const angle = (point / pointsPerOrbit) * Math.PI * 2 + seconds * (0.14 + orbit * 0.02)
        const x =
          cx +
          Math.cos(angle) * radiusX * Math.cos(tilt) -
          Math.sin(angle) * radiusY * Math.sin(tilt)
        const y =
          cy +
          Math.cos(angle) * radiusX * Math.sin(tilt) +
          Math.sin(angle) * radiusY * Math.cos(tilt)
        const radius = Math.max(0.5, size * (0.4 + random() * 0.9))
        const pointHue = hue + orbit * 14 + random() * 20
        const light = 60 + random() * 25

        ctx.fillStyle = hsla(pointHue, saturation, 62, 0.14)
        ctx.beginPath()
        ctx.arc(x, y, radius * 3, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = hsla(pointHue, saturation, light, 0.85)
        ctx.beginPath()
        ctx.arc(x, y, radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.restore()
  }

  if (mode === 'lattice') {
    const columns = Math.max(4, Math.round(Math.sqrt((count * width) / height)))
    const rows = Math.max(4, Math.round(count / columns))
    const cellW = width / columns
    const cellH = height / rows
    const element = Math.min(cellW, cellH) * 0.34

    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    ctx.translate(cellW / 2, cellH / 2)
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const phase = Math.sin(seconds * 1.4 + (row + column) * 0.35)
        const scale = 0.22 + size * 0.12 + (phase + 1) * 0.28
        const x = column * cellW + (random() - 0.5) * cellW * 0.18
        const y = row * cellH + (random() - 0.5) * cellH * 0.18
        const side = element * scale * 2
        const light = 42 + (phase + 1) * 14
        ctx.strokeStyle = hsla(hue + (row / rows) * 90, saturation, light, 0.55)
        ctx.lineWidth = Math.max(0.6, size * 0.4)
        ctx.strokeRect(x - side / 2, y - side / 2, side, side)
        if ((row + column) % 5 === 0) {
          ctx.fillStyle = hsla(hue + 40, saturation, 66, 0.25)
          ctx.fillRect(x - side / 2, y - side / 2, side, side)
        }
      }
    }
    ctx.restore()
  }

  const vignette = ctx.createRadialGradient(
    width / 2,
    height / 2,
    Math.min(width, height) * 0.25,
    width / 2,
    height / 2,
    Math.max(width, height) * 0.72,
  )
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)')
  vignette.addColorStop(1, 'rgba(0, 0, 0, 0.6)')
  ctx.fillStyle = vignette
  ctx.fillRect(0, 0, width, height)
}
