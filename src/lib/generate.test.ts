import { describe, expect, it } from 'vitest'
import {
  GENERATOR_DEFAULTS,
  GENERATOR_MODES,
  renderGenerative,
  type GeneratorOptions,
} from './generate'

type DrawCall = [name: string, ...args: unknown[]]

function createRecordingCanvas() {
  const calls: DrawCall[] = []
  const record =
    (name: string, result?: () => unknown) =>
    (...args: unknown[]) => {
      calls.push([name, ...args])
      return result?.()
    }

  const gradient = { addColorStop: record('addColorStop') }
  const context = {
    clearRect: record('clearRect'),
    fillRect: record('fillRect'),
    createRadialGradient: record('createRadialGradient', () => gradient),
    save: record('save'),
    restore: record('restore'),
    beginPath: record('beginPath'),
    arc: record('arc'),
    ellipse: record('ellipse'),
    stroke: record('stroke'),
    fill: record('fill'),
    translate: record('translate'),
    strokeRect: record('strokeRect'),
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    globalCompositeOperation: 'source-over',
  }

  const canvas = {
    width: 0,
    height: 0,
    getContext: () => context,
  } as unknown as HTMLCanvasElement

  return { canvas, calls }
}

function render(overrides: Partial<GeneratorOptions> = {}) {
  const { canvas, calls } = createRecordingCanvas()
  renderGenerative(canvas, {
    ...GENERATOR_DEFAULTS,
    width: 640,
    height: 400,
    count: 120,
    time: 0,
    ...overrides,
  })
  return calls
}

describe('generative renderer', () => {
  it('produces identical drawing commands for the same seed in every mode', () => {
    for (const mode of GENERATOR_MODES) {
      const first = render({ mode: mode.value, seed: 1234 })
      const second = render({ mode: mode.value, seed: 1234 })

      expect(first.length).toBeGreaterThan(10)
      expect(first).toEqual(second)
    }
  })

  it('produces different geometry for a different seed', () => {
    for (const mode of GENERATOR_MODES) {
      const first = render({ mode: mode.value, seed: 1234 })
      const second = render({ mode: mode.value, seed: 5678 })

      expect(first).not.toEqual(second)
    }
  })

  it('animates with time without changing the seed layout', () => {
    for (const mode of GENERATOR_MODES) {
      const start = render({ mode: mode.value, seed: 42, time: 0 })
      const later = render({ mode: mode.value, seed: 42, time: 900 })

      expect(later.length).toBe(start.length)
      expect(later).not.toEqual(start)
    }
  })
})
