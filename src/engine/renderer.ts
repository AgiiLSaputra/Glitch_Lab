import type { CanvasSize, EffectInstance } from './types'
import { EFFECT_MAP } from './effects'

export const PREVIEW_MAX_DIMENSION = 1400

export function fitWithin(size: CanvasSize, maxDimension: number): CanvasSize {
  const scale = Math.min(1, maxDimension / Math.max(size.width, size.height))
  return {
    width: Math.max(1, Math.round(size.width * scale)),
    height: Math.max(1, Math.round(size.height * scale)),
  }
}

export function applyEffects(
  ctx: CanvasRenderingContext2D,
  effects: EffectInstance[],
  onError?: (effect: EffectInstance, error: unknown) => void,
): void {
  for (const effect of effects) {
    if (!effect.enabled) continue
    const definition = EFFECT_MAP[effect.type]
    if (!definition) continue
    try {
      ctx.save()
      definition.apply(ctx, effect.params)
    } catch (error) {
      onError?.(effect, error)
    } finally {
      ctx.restore()
      ctx.filter = 'none'
      ctx.globalCompositeOperation = 'source-over'
    }
  }
}

export interface RenderOptions {
  image: CanvasImageSource
  width: number
  height: number
  effects: EffectInstance[]
  background?: string
  onError?: (effect: EffectInstance, error: unknown) => void
}

export function renderScene(canvas: HTMLCanvasElement, options: RenderOptions): void {
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return

  canvas.width = Math.max(1, Math.round(options.width))
  canvas.height = Math.max(1, Math.round(options.height))
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  if (options.background) {
    ctx.fillStyle = options.background
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }
  ctx.drawImage(options.image, 0, 0, canvas.width, canvas.height)
  applyEffects(ctx, options.effects, options.onError)
}

/** Render a full-resolution offscreen canvas, used for exports and thumbnails. */
export function renderToNewCanvas(options: RenderOptions): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  renderScene(canvas, options)
  return canvas
}

export function canvasSizeOf(canvas: HTMLCanvasElement): CanvasSize {
  return { width: canvas.width, height: canvas.height }
}
