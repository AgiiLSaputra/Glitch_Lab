import type { EffectInstance, EffectType, ParamValue } from './types'
import { EFFECT_MAP, getDefaultParams } from './effects'
import { createId } from './utils'

export interface PresetEffect {
  type: EffectType
  params?: Record<string, ParamValue>
}

export interface Preset {
  id: string
  name: string
  description: string
  tags: string[]
  effects: PresetEffect[]
}

export const PRESETS: Preset[] = [
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    description: 'Neon acid menembus feed kota yang retak.',
    tags: ['neon', 'cinematic', 'color'],
    effects: [
      { type: 'rgb-split', params: { offset: 14, angle: 0, intensity: 0.85 } },
      { type: 'color-shift', params: { hue: 120, saturation: 135, contrast: 110 } },
      { type: 'noise', params: { amount: 0.08, scale: 1, mode: 'mono' } },
      { type: 'scanlines', params: { spacing: 4, thickness: 1, opacity: 0.22 } },
    ],
  },
  {
    id: 'retro-vhs',
    name: 'Retro VHS',
    description: 'Wobble pita, error tracking, dan warna yang pudar.',
    tags: ['analog', 'nostalgic', 'texture'],
    effects: [
      { type: 'digital-tear', params: { slices: 6, height: 10, displacement: 18, seed: 12 } },
      { type: 'noise', params: { amount: 0.22, scale: 2, mode: 'rgb' } },
      { type: 'scanlines', params: { spacing: 3, thickness: 1, opacity: 0.4 } },
      { type: 'color-shift', params: { hue: 15, saturation: 85, contrast: 95 } },
    ],
  },
  {
    id: 'digital-chaos',
    name: 'Digital Chaos',
    description: 'Semua gagal bersamaan, dan justru terlihat indah.',
    tags: ['chaotic', 'heavy', 'glitch'],
    effects: [
      { type: 'rgb-split', params: { offset: 26, angle: 45, intensity: 1 } },
      { type: 'digital-tear', params: { slices: 18, height: 26, displacement: 70, seed: 5 } },
      { type: 'pixelate', params: { size: 4 } },
      { type: 'noise', params: { amount: 0.3, scale: 1, mode: 'rgb' } },
    ],
  },
  {
    id: 'broken-signal',
    name: 'Broken Signal',
    description: 'Transmisi yang kehilangan cengkeraman pada frame.',
    tags: ['signal', 'minimal', 'distortion'],
    effects: [
      { type: 'digital-tear', params: { slices: 10, height: 40, displacement: 110, seed: 21 } },
      { type: 'scanlines', params: { spacing: 8, thickness: 2, opacity: 0.5 } },
      { type: 'noise', params: { amount: 0.12, scale: 1, mode: 'mono' } },
    ],
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    description: 'Hitam putih kontras tinggi, dan segala di antaranya.',
    tags: ['minimal', 'editorial', 'contrast'],
    effects: [
      { type: 'color-shift', params: { hue: 0, saturation: 0, contrast: 135 } },
      { type: 'noise', params: { amount: 0.1, scale: 1, mode: 'mono' } },
      { type: 'scanlines', params: { spacing: 6, thickness: 1, opacity: 0.18 } },
      { type: 'pixelate', params: { size: 3 } },
    ],
  },
  {
    id: 'dream-distortion',
    name: 'Dream Distortion',
    description: 'Drift warna lembut dan kabut kromatik tipis.',
    tags: ['soft', 'dreamy', 'color'],
    effects: [
      { type: 'color-shift', params: { hue: -40, saturation: 120, contrast: 100 } },
      { type: 'noise', params: { amount: 0.12, scale: 3, mode: 'mono' } },
      { type: 'rgb-split', params: { offset: 5, angle: 90, intensity: 0.4 } },
      { type: 'scanlines', params: { spacing: 10, thickness: 1, opacity: 0.12 } },
    ],
  },
  {
    id: 'neon-noise',
    name: 'Neon Noise',
    description: 'Static pekat dengan denyut listrik.',
    tags: ['neon', 'noisy', 'vivid'],
    effects: [
      { type: 'color-shift', params: { hue: 160, saturation: 165, contrast: 105 } },
      { type: 'noise', params: { amount: 0.34, scale: 1, mode: 'rgb' } },
      { type: 'scanlines', params: { spacing: 5, thickness: 1, opacity: 0.18 } },
      { type: 'pixelate', params: { size: 2 } },
    ],
  },
  {
    id: 'analog-decay',
    name: 'Analog Decay',
    description: 'Film lawas, debu, dan tracking yang tak stabil.',
    tags: ['analog', 'grain', 'moody'],
    effects: [
      { type: 'noise', params: { amount: 0.25, scale: 4, mode: 'rgb', seed: 9 } },
      { type: 'scanlines', params: { spacing: 5, thickness: 2, opacity: 0.32 } },
      { type: 'digital-tear', params: { slices: 5, height: 14, displacement: 22, seed: 33 } },
      { type: 'color-shift', params: { hue: -12, saturation: 90, contrast: 98 } },
    ],
  },
]

export const PRESET_MAP: Record<string, Preset> = Object.fromEntries(
  PRESETS.map((preset) => [preset.id, preset]),
)

export function presetToEffects(preset: Preset): EffectInstance[] {
  return preset.effects.flatMap((item) => {
    const definition = EFFECT_MAP[item.type]
    if (!definition) return []
    return [
      {
        id: createId('preset'),
        type: item.type,
        enabled: true,
        params: { ...getDefaultParams(definition), ...item.params },
      },
    ]
  })
}
