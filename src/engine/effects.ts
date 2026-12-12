import type { EffectDefinition, ParamValue } from './types'
import { clamp, copyCanvas, num, str } from './utils'

const rgbSplit: EffectDefinition = {
  type: 'rgb-split',
  name: 'RGB Split',
  tagline: 'Pisahkan channel warna dan biarkan saling bergeser.',
  category: 'color',
  acceptedTypes: 'RGB channel offset',
  params: [
    {
      key: 'offset',
      label: 'Offset',
      control: 'slider',
      min: 0,
      max: 40,
      step: 1,
      defaultValue: 8,
      unit: 'px',
    },
    {
      key: 'angle',
      label: 'Direction',
      control: 'slider',
      min: 0,
      max: 360,
      step: 5,
      defaultValue: 0,
      unit: '°',
    },
    {
      key: 'intensity',
      label: 'Intensity',
      control: 'slider',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 1,
    },
  ],
  apply(ctx, params) {
    const offset = num(params, 'offset', 8)
    const angle = (num(params, 'angle', 0) * Math.PI) / 180
    const intensity = clamp(num(params, 'intensity', 1), 0, 1)
    if (offset === 0 || intensity === 0) return

    const { width, height } = ctx.canvas
    const source = ctx.getImageData(0, 0, width, height)
    const output = ctx.createImageData(width, height)
    const dx = Math.round(Math.cos(angle) * offset)
    const dy = Math.round(Math.sin(angle) * offset)

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const index = (y * width + x) * 4
        const redX = clamp(x + dx, 0, width - 1)
        const redY = clamp(y + dy, 0, height - 1)
        const blueX = clamp(x - dx, 0, width - 1)
        const blueY = clamp(y - dy, 0, height - 1)
        const red = source.data[(redY * width + redX) * 4]
        const green = source.data[index + 1]
        const blue = source.data[(blueY * width + blueX) * 4 + 2]
        output.data[index] = source.data[index] + (red - source.data[index]) * intensity
        output.data[index + 1] = green
        output.data[index + 2] =
          source.data[index + 2] + (blue - source.data[index + 2]) * intensity
        output.data[index + 3] = source.data[index + 3]
      }
    }
    ctx.putImageData(output, 0, 0)
  },
}

const noise: EffectDefinition = {
  type: 'noise',
  name: 'Noise Generator',
  tagline: 'Grain, static, dan interferensi sinyal dalam satu layer.',
  category: 'texture',
  acceptedTypes: 'Signal grain',
  params: [
    {
      key: 'amount',
      label: 'Amount',
      control: 'slider',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.16,
    },
    {
      key: 'scale',
      label: 'Scale',
      control: 'slider',
      min: 1,
      max: 16,
      step: 1,
      defaultValue: 1,
      unit: 'px',
    },
    { key: 'seed', label: 'Seed', control: 'slider', min: 0, max: 999, step: 1, defaultValue: 11 },
    {
      key: 'mode',
      label: 'Type',
      control: 'select',
      defaultValue: 'mono',
      options: [
        { label: 'Monochrome', value: 'mono' },
        { label: 'RGB', value: 'rgb' },
      ],
    },
  ],
  apply(ctx, params) {
    const amount = clamp(num(params, 'amount', 0.16), 0, 1)
    if (amount === 0) return
    const scale = Math.max(1, Math.round(num(params, 'scale', 1)))
    const seed = num(params, 'seed', 11)
    const colored = str(params, 'mode', 'mono') === 'rgb'
    const { width, height } = ctx.canvas
    const image = ctx.getImageData(0, 0, width, height)
    const data = image.data

    for (let y = 0; y < height; y++) {
      const by = Math.floor(y / scale)
      for (let x = 0; x < width; x++) {
        const index = (y * width + x) * 4
        const bx = Math.floor(x / scale)
        if (colored) {
          const r = hash(bx, by, seed)
          const g = hash(bx, by, seed + 37)
          const b = hash(bx, by, seed + 71)
          data[index] = clamp(data[index] + (r - 0.5) * 255 * amount, 0, 255)
          data[index + 1] = clamp(data[index + 1] + (g - 0.5) * 255 * amount, 0, 255)
          data[index + 2] = clamp(data[index + 2] + (b - 0.5) * 255 * amount, 0, 255)
        } else {
          const delta = (hash(bx, by, seed) - 0.5) * 255 * amount
          data[index] = clamp(data[index] + delta, 0, 255)
          data[index + 1] = clamp(data[index + 1] + delta, 0, 255)
          data[index + 2] = clamp(data[index + 2] + delta, 0, 255)
        }
      }
    }
    ctx.putImageData(image, 0, 0)
  },
}

function hash(x: number, y: number, seed: number): number {
  const value = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453
  return value - Math.floor(value)
}

const scanlines: EffectDefinition = {
  type: 'scanlines',
  name: 'Scanlines',
  tagline: 'Garis CRT klasik untuk nuansa layar analog.',
  category: 'texture',
  acceptedTypes: 'CRT overlay',
  params: [
    {
      key: 'spacing',
      label: 'Spacing',
      control: 'slider',
      min: 2,
      max: 24,
      step: 1,
      defaultValue: 5,
      unit: 'px',
    },
    {
      key: 'thickness',
      label: 'Thickness',
      control: 'slider',
      min: 1,
      max: 12,
      step: 1,
      defaultValue: 1,
      unit: 'px',
    },
    {
      key: 'opacity',
      label: 'Opacity',
      control: 'slider',
      min: 0.02,
      max: 0.9,
      step: 0.01,
      defaultValue: 0.3,
    },
  ],
  apply(ctx, params) {
    const spacing = Math.max(1, Math.round(num(params, 'spacing', 5)))
    const thickness = Math.max(1, Math.round(num(params, 'thickness', 1)))
    const opacity = clamp(num(params, 'opacity', 0.3), 0, 1)
    if (opacity === 0) return
    const { width, height } = ctx.canvas
    ctx.save()
    ctx.fillStyle = `rgba(0, 0, 0, ${opacity})`
    for (let y = 0; y < height; y += spacing) {
      ctx.fillRect(0, y, width, Math.min(thickness, height - y))
    }
    ctx.restore()
  },
}

const pixelate: EffectDefinition = {
  type: 'pixelate',
  name: 'Pixelate',
  tagline: 'Pecah gambar jadi blok-blok warna yang kasar.',
  category: 'distortion',
  acceptedTypes: 'Block quantize',
  params: [
    {
      key: 'size',
      label: 'Pixel size',
      control: 'slider',
      min: 2,
      max: 64,
      step: 1,
      defaultValue: 8,
      unit: 'px',
    },
  ],
  apply(ctx, params) {
    const size = Math.max(2, Math.round(num(params, 'size', 8)))
    const { width, height } = ctx.canvas
    const small = document.createElement('canvas')
    small.width = Math.max(1, Math.round(width / size))
    small.height = Math.max(1, Math.round(height / size))
    const smallCtx = small.getContext('2d')
    if (!smallCtx) return
    smallCtx.imageSmoothingEnabled = true
    smallCtx.drawImage(ctx.canvas, 0, 0, small.width, small.height)

    ctx.save()
    ctx.imageSmoothingEnabled = false
    ctx.clearRect(0, 0, width, height)
    ctx.drawImage(small, 0, 0, small.width, small.height, 0, 0, width, height)
    ctx.restore()
  },
}

const colorShift: EffectDefinition = {
  type: 'color-shift',
  name: 'Color Shift',
  tagline: 'Dorong hue, saturation, dan contrast ke wilayah baru.',
  category: 'color',
  acceptedTypes: 'HSL remap',
  params: [
    {
      key: 'hue',
      label: 'Hue',
      control: 'slider',
      min: -180,
      max: 180,
      step: 1,
      defaultValue: 30,
      unit: '°',
    },
    {
      key: 'saturation',
      label: 'Saturation',
      control: 'slider',
      min: 0,
      max: 220,
      step: 1,
      defaultValue: 110,
      unit: '%',
    },
    {
      key: 'contrast',
      label: 'Contrast',
      control: 'slider',
      min: 40,
      max: 180,
      step: 1,
      defaultValue: 100,
      unit: '%',
    },
  ],
  apply(ctx, params) {
    const hue = num(params, 'hue', 30)
    const saturation = num(params, 'saturation', 110)
    const contrast = num(params, 'contrast', 100)
    if (hue === 0 && saturation === 100 && contrast === 100) return

    const copy = copyCanvas(ctx)
    ctx.save()
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
    ctx.filter = `hue-rotate(${hue}deg) saturate(${saturation}%) contrast(${contrast}%)`
    ctx.drawImage(copy, 0, 0)
    ctx.restore()
  },
}

const digitalTear: EffectDefinition = {
  type: 'digital-tear',
  name: 'Digital Tear',
  tagline: 'Iris frame dan geser potongannya ke samping.',
  category: 'distortion',
  acceptedTypes: 'Row displacement',
  params: [
    {
      key: 'slices',
      label: 'Slices',
      control: 'slider',
      min: 1,
      max: 30,
      step: 1,
      defaultValue: 8,
    },
    {
      key: 'height',
      label: 'Slice height',
      control: 'slider',
      min: 2,
      max: 80,
      step: 1,
      defaultValue: 16,
      unit: 'px',
    },
    {
      key: 'displacement',
      label: 'Displacement',
      control: 'slider',
      min: -160,
      max: 160,
      step: 1,
      defaultValue: 26,
      unit: 'px',
    },
    { key: 'seed', label: 'Seed', control: 'slider', min: 0, max: 999, step: 1, defaultValue: 3 },
  ],
  apply(ctx, params) {
    const slices = Math.max(1, Math.round(num(params, 'slices', 8)))
    const sliceHeight = Math.max(1, Math.round(num(params, 'height', 16)))
    const displacement = num(params, 'displacement', 26)
    const seed = num(params, 'seed', 3)
    if (displacement === 0) return

    const { width, height } = ctx.canvas
    const source = ctx.getImageData(0, 0, width, height)
    const output = ctx.createImageData(width, height)
    output.data.set(source.data)

    let cursor = 0
    for (let i = 0; i < slices && cursor < height; i++) {
      const start = Math.floor(hash(i, 0, seed) * height)
      const span = Math.min(height - start, 2 + Math.floor(hash(i, 1, seed) * sliceHeight))
      const shift = Math.round((hash(i, 2, seed) * 2 - 1) * displacement)
      if (span <= 0) continue

      for (let y = start; y < start + span; y++) {
        for (let x = 0; x < width; x++) {
          const sourceX = (((x - shift) % width) + width) % width
          const from = (y * width + sourceX) * 4
          const to = (y * width + x) * 4
          output.data[to] = source.data[from]
          output.data[to + 1] = source.data[from + 1]
          output.data[to + 2] = source.data[from + 2]
          output.data[to + 3] = source.data[from + 3]
        }
      }
      cursor = start + span
    }
    ctx.putImageData(output, 0, 0)
  },
}

export const EFFECT_DEFINITIONS: EffectDefinition[] = [
  rgbSplit,
  colorShift,
  pixelate,
  noise,
  scanlines,
  digitalTear,
]

export const EFFECT_MAP: Record<string, EffectDefinition> = Object.fromEntries(
  EFFECT_DEFINITIONS.map((definition) => [definition.type, definition]),
)

export function getDefaultParams(definition: EffectDefinition): Record<string, ParamValue> {
  return Object.fromEntries(definition.params.map((param) => [param.key, param.defaultValue]))
}
