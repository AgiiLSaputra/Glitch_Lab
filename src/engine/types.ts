export type EffectType =
  'rgb-split' | 'noise' | 'scanlines' | 'pixelate' | 'color-shift' | 'digital-tear'

export type EffectCategory = 'color' | 'texture' | 'distortion'

export type ParamValue = number | string

export interface SelectOption {
  label: string
  value: string
}

export interface ParamDefinition {
  key: string
  label: string
  control: 'slider' | 'select'
  min?: number
  max?: number
  step?: number
  options?: SelectOption[]
  defaultValue: ParamValue
  unit?: string
  hint?: string
}

export interface EffectDefinition {
  type: EffectType
  name: string
  tagline: string
  category: EffectCategory
  acceptedTypes: string
  params: ParamDefinition[]
  apply: (ctx: CanvasRenderingContext2D, params: Record<string, ParamValue>) => void
}

export interface EffectInstance {
  id: string
  type: EffectType
  enabled: boolean
  params: Record<string, ParamValue>
}

export interface CanvasSize {
  width: number
  height: number
}

export interface ProjectConfig {
  version: 1
  projectName: string
  canvas: CanvasSize
  effects: EffectInstance[]
}
