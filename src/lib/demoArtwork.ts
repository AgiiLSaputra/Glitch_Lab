import { mulberry32 } from '@/engine/utils'

interface Palette {
  glowA: string
  glowB: string
  glowC: string
  baseA: string
  baseB: string
  baseC: string
}

const PALETTES: Palette[] = [
  {
    glowA: 'rgba(198, 255, 74, 0.5)',
    glowB: 'rgba(139, 92, 246, 0.55)',
    glowC: 'rgba(34, 211, 238, 0.35)',
    baseA: '#08080d',
    baseB: '#160f2b',
    baseC: '#06130f',
  },
  {
    glowA: 'rgba(255, 72, 176, 0.45)',
    glowB: 'rgba(255, 196, 61, 0.4)',
    glowC: 'rgba(139, 92, 246, 0.5)',
    baseA: '#0a070d',
    baseB: '#241026',
    baseC: '#100818',
  },
  {
    glowA: 'rgba(34, 211, 238, 0.45)',
    glowB: 'rgba(198, 255, 74, 0.4)',
    glowC: 'rgba(59, 130, 246, 0.4)',
    baseA: '#05080d',
    baseB: '#0a1a26',
    baseC: '#061410',
  },
]

export function createDemoArtwork(width = 1600, height = 1000, variant = 0): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas

  const palette = PALETTES[variant % PALETTES.length]
  const random = mulberry32(1337 + variant * 97)

  const base = ctx.createLinearGradient(0, 0, width, height)
  base.addColorStop(0, palette.baseA)
  base.addColorStop(0.55, palette.baseB)
  base.addColorStop(1, palette.baseC)
  ctx.fillStyle = base
  ctx.fillRect(0, 0, width, height)

  const glow = (x: number, y: number, radius: number, color: string) => {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
    gradient.addColorStop(0, color)
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = gradient
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
  }

  glow(width * 0.22, height * 0.3, width * 0.42, palette.glowA)
  glow(width * 0.75, height * 0.25, width * 0.4, palette.glowB)
  glow(width * 0.6, height * 0.85, width * 0.45, palette.glowC)

  ctx.save()
  ctx.globalAlpha = 0.16
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = 1
  const grid = Math.round(width / 32)
  for (let x = grid; x < width; x += grid) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, height)
    ctx.stroke()
  }
  for (let y = grid; y < height; y += grid) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(width, y)
    ctx.stroke()
  }
  ctx.restore()

  ctx.save()
  ctx.translate(width * 0.5, height * 0.52)
  for (let ring = 0; ring < 4; ring++) {
    ctx.beginPath()
    ctx.arc(0, 0, width * (0.1 + ring * 0.06), 0, Math.PI * 2)
    ctx.strokeStyle = ring % 2 === 0 ? 'rgba(198, 255, 74, 0.35)' : 'rgba(139, 92, 246, 0.35)'
    ctx.lineWidth = ring === 0 ? 3 : 1.5
    ctx.stroke()
  }
  ctx.beginPath()
  ctx.arc(0, 0, width * 0.17, -0.5, Math.PI * 0.9)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)'
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.restore()

  ctx.save()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const fontSize = Math.round(width * 0.155)
  ctx.font = `700 ${fontSize}px "Space Grotesk Variable", "Space Grotesk", sans-serif`
  const textX = width * 0.5
  const textY = height * 0.52

  ctx.globalAlpha = 0.55
  ctx.fillStyle = '#8b5cf6'
  ctx.fillText('GLITCH', textX - fontSize * 0.035, textY)
  ctx.fillStyle = '#22d3ee'
  ctx.fillText('GLITCH', textX + fontSize * 0.03, textY + fontSize * 0.012)

  const fill = ctx.createLinearGradient(0, textY - fontSize / 2, 0, textY + fontSize / 2)
  fill.addColorStop(0, '#f4f4ee')
  fill.addColorStop(0.55, '#c6ff4a')
  fill.addColorStop(1, '#8b5cf6')
  ctx.globalAlpha = 1
  ctx.fillStyle = fill
  ctx.fillText('GLITCH', textX, textY)
  ctx.restore()

  ctx.save()
  ctx.textAlign = 'center'
  ctx.font = `500 ${Math.round(width * 0.018)}px "JetBrains Mono Variable", monospace`
  ctx.fillStyle = 'rgba(244, 244, 238, 0.75)'
  ctx.fillText(
    'E X P E R I M E N T   ·   D I S T O R T   ·   C R E A T E',
    width * 0.5,
    textY + fontSize * 0.75,
  )
  ctx.restore()

  ctx.save()
  ctx.fillStyle = 'rgba(244, 244, 238, 0.55)'
  ctx.font = `500 ${Math.round(width * 0.011)}px "JetBrains Mono Variable", monospace`
  ctx.fillText(
    `SIGNAL 0${variant + 1} / FRAME ${Math.round(random() * 900 + 100)}`,
    width * 0.055,
    height * 0.08,
  )
  ctx.textAlign = 'right'
  ctx.fillText(`${width} × ${height}`, width * 0.945, height * 0.08)
  ctx.restore()

  const barcodeX = width * 0.055
  const barcodeY = height * 0.885
  for (let i = 0; i < 42; i++) {
    const barWidth = 1 + Math.floor(random() * 4)
    ctx.fillStyle = i % 3 === 0 ? 'rgba(198, 255, 74, 0.85)' : 'rgba(244, 244, 238, 0.65)'
    ctx.fillRect(barcodeX + i * 7, barcodeY, barWidth, height * 0.06)
  }

  ctx.save()
  ctx.strokeStyle = 'rgba(198, 255, 74, 0.55)'
  ctx.lineWidth = 1.5
  const crossX = width * 0.88
  const crossY = height * 0.84
  ctx.beginPath()
  ctx.arc(crossX, crossY, width * 0.018, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(crossX - width * 0.03, crossY)
  ctx.lineTo(crossX + width * 0.03, crossY)
  ctx.moveTo(crossX, crossY - width * 0.03)
  ctx.lineTo(crossX, crossY + width * 0.03)
  ctx.stroke()
  ctx.restore()

  ctx.save()
  for (let i = 0; i < 900; i++) {
    const x = random() * width
    const y = random() * height
    const radius = random() * 1.6
    ctx.fillStyle =
      i % 7 === 0 ? 'rgba(198, 255, 74, 0.35)' : `rgba(255, 255, 255, ${0.05 + random() * 0.1})`
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()

  const vignette = ctx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    width * 0.2,
    width * 0.5,
    height * 0.5,
    width * 0.75,
  )
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)')
  vignette.addColorStop(1, 'rgba(0, 0, 0, 0.55)')
  ctx.fillStyle = vignette
  ctx.fillRect(0, 0, width, height)

  return canvas
}

export function demoArtworkDataUrl(variant = 0): string {
  return createDemoArtwork(1600, 1000, variant).toDataURL('image/png')
}

const demoCache = new Map<number, HTMLCanvasElement>()

/** Shared, cached demo artwork used for preset thumbnails and page previews. */
export function getDemoArtwork(variant = 0): HTMLCanvasElement {
  const key = Math.abs(variant) % PALETTES.length
  const cached = demoCache.get(key)
  if (cached) return cached
  const canvas = createDemoArtwork(1200, 750, key)
  demoCache.set(key, canvas)
  return canvas
}

export function canvasToDataUrl(
  canvas: HTMLCanvasElement,
  type = 'image/png',
  quality?: number,
): string {
  return canvas.toDataURL(type, quality)
}
