import type { ParamValue } from './types'

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function num(params: Record<string, ParamValue>, key: string, fallback: number): number {
  const value = params[key]
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

export function str(params: Record<string, ParamValue>, key: string, fallback: string): string {
  const value = params[key]
  return typeof value === 'string' ? value : fallback
}

/** Small deterministic PRNG so presets and seeds reproduce the same output. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Deterministic per-block noise value in the 0..1 range. */
export function blockNoise(x: number, y: number, seed: number): number {
  const value = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453
  return value - Math.floor(value)
}

export function createId(prefix = 'fx'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`
}

export function copyCanvas(ctx: CanvasRenderingContext2D): HTMLCanvasElement {
  const copy = document.createElement('canvas')
  copy.width = ctx.canvas.width
  copy.height = ctx.canvas.height
  const copyCtx = copy.getContext('2d')
  if (copyCtx) copyCtx.drawImage(ctx.canvas, 0, 0)
  return copy
}

export function isSupportedImageFile(file: File): boolean {
  const supported = ['image/png', 'image/jpeg', 'image/webp', 'image/gif']
  if (supported.includes(file.type)) return true
  return /\.(png|jpe?g|webp|gif)$/i.test(file.name)
}

export const MAX_UPLOAD_BYTES = 20 * 1024 * 1024
