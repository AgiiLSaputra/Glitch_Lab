import { describe, expect, it } from 'vitest'
import { EFFECT_DEFINITIONS, EFFECT_MAP, getDefaultParams } from './effects'
import { PRESETS, presetToEffects } from './presets'
import { validateProjectConfig } from './validation'

describe('effect definitions', () => {
  it('declares unique effect types', () => {
    const types = EFFECT_DEFINITIONS.map((effect) => effect.type)
    expect(new Set(types).size).toBe(types.length)
  })

  it('keeps every default within its declared range', () => {
    for (const definition of EFFECT_DEFINITIONS) {
      for (const param of definition.params) {
        const value = getDefaultParams(definition)[param.key]
        if (param.control === 'slider') {
          expect(typeof value).toBe('number')
          expect(value as number).toBeGreaterThanOrEqual(param.min ?? 0)
          expect(value as number).toBeLessThanOrEqual(param.max ?? 1)
        } else {
          expect(param.options?.some((option) => option.value === value)).toBe(true)
        }
      }
    }
  })

  it('only references known effects from presets', () => {
    for (const preset of PRESETS) {
      expect(preset.effects.length).toBeGreaterThan(0)
      for (const effect of preset.effects) {
        expect(EFFECT_MAP[effect.type]).toBeDefined()
      }
    }
  })

  it('builds valid effect instances from a preset', () => {
    const effects = presetToEffects(PRESETS[0])
    expect(effects.length).toBe(PRESETS[0].effects.length)
    for (const effect of effects) {
      expect(effect.enabled).toBe(true)
      expect(effect.id.length).toBeGreaterThan(0)
      expect(EFFECT_MAP[effect.type]).toBeDefined()
    }
    expect(new Set(effects.map((effect) => effect.id)).size).toBe(effects.length)
  })
})

describe('project validation', () => {
  const valid = {
    version: 1,
    projectName: 'Test signal',
    canvas: { width: 800, height: 600 },
    effects: [
      {
        id: 'fx-1',
        type: 'rgb-split',
        enabled: true,
        params: { offset: 999, angle: 45, intensity: 0.5 },
      },
    ],
  }

  it('accepts a valid configuration and clamps parameters', () => {
    const result = validateProjectConfig(valid)
    expect(result.ok).toBe(true)
    if (result.ok) {
      const offset = result.config.effects[0].params.offset
      expect(offset).toBe(40)
      expect(result.config.canvas).toEqual({ width: 800, height: 600 })
    }
  })

  it('rejects an unsupported version', () => {
    expect(validateProjectConfig({ ...valid, version: 2 }).ok).toBe(false)
  })

  it('rejects unknown effect types', () => {
    const result = validateProjectConfig({
      ...valid,
      effects: [{ id: 'x', type: 'explode', enabled: true, params: {} }],
    })
    expect(result.ok).toBe(false)
  })

  it('rejects invalid canvas dimensions', () => {
    const result = validateProjectConfig({
      ...valid,
      canvas: { width: 0, height: 600 },
    })
    expect(result.ok).toBe(false)
  })

  it('fills missing parameters with defaults', () => {
    const result = validateProjectConfig({
      ...valid,
      effects: [{ type: 'noise', params: {} }],
    })
    expect(result.ok).toBe(true)
    if (result.ok) {
      expect(result.config.effects[0].params.amount).toBe(0.16)
      expect(result.config.effects[0].enabled).toBe(true)
    }
  })
})
