import { EFFECT_MAP, getDefaultParams } from './effects'
import type { EffectInstance, EffectType, ParamValue, ProjectConfig } from './types'
import { clamp } from './utils'

export type ValidationResult = { ok: true; config: ProjectConfig } | { ok: false; error: string }

const MAX_EFFECTS = 48
const MAX_DIMENSION = 8192

function fail(error: string): ValidationResult {
  return { ok: false, error }
}

function sanitizeParams(type: string, input: unknown): Record<string, ParamValue> {
  const definition = EFFECT_MAP[type]
  const defaults = getDefaultParams(definition)
  if (!input || typeof input !== 'object') return defaults

  const source = input as Record<string, unknown>
  const output: Record<string, ParamValue> = { ...defaults }
  for (const param of definition.params) {
    const value = source[param.key]
    if (param.control === 'select') {
      if (typeof value === 'string' && param.options?.some((option) => option.value === value)) {
        output[param.key] = value
      }
      continue
    }
    if (typeof value === 'number' && Number.isFinite(value)) {
      output[param.key] = clamp(
        value,
        param.min ?? Number.NEGATIVE_INFINITY,
        param.max ?? Number.POSITIVE_INFINITY,
      )
    }
  }
  return output
}

export function validateProjectConfig(input: unknown): ValidationResult {
  if (!input || typeof input !== 'object') {
    return fail('File project harus berisi objek JSON.')
  }
  const record = input as Record<string, unknown>
  if (record.version !== 1) {
    return fail('Versi project tidak didukung. Build ini mengharapkan versi 1.')
  }

  const canvas = record.canvas
  if (!canvas || typeof canvas !== 'object') {
    return fail('Informasi canvas project tidak ada.')
  }
  const { width, height } = canvas as Record<string, unknown>
  if (
    typeof width !== 'number' ||
    typeof height !== 'number' ||
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width < 1 ||
    height < 1 ||
    width > MAX_DIMENSION ||
    height > MAX_DIMENSION
  ) {
    return fail(`Canvas size must be between 1 and ${MAX_DIMENSION} pixels.`)
  }

  if (!Array.isArray(record.effects)) {
    return fail('Daftar efek project tidak ada.')
  }
  if (record.effects.length > MAX_EFFECTS) {
    return fail(`A project can hold at most ${MAX_EFFECTS} effects.`)
  }

  const effects: EffectInstance[] = []
  for (const [index, item] of record.effects.entries()) {
    if (!item || typeof item !== 'object') {
      return fail(`Effect #${index + 1} is not a valid object.`)
    }
    const effect = item as Record<string, unknown>
    if (typeof effect.type !== 'string' || !EFFECT_MAP[effect.type]) {
      return fail(`Effect #${index + 1} uses an unknown effect type.`)
    }
    const type = effect.type as EffectType
    effects.push({
      id:
        typeof effect.id === 'string' && effect.id.length > 0
          ? effect.id
          : `imported-${index}-${type}`,
      type,
      enabled: effect.enabled !== false,
      params: sanitizeParams(type, effect.params),
    })
  }

  return {
    ok: true,
    config: {
      version: 1,
      projectName:
        typeof record.projectName === 'string' && record.projectName.trim().length > 0
          ? record.projectName.trim().slice(0, 120)
          : 'Untitled experiment',
      canvas: { width: Math.round(width), height: Math.round(height) },
      effects,
    },
  }
}

export function parseProjectJson(text: string): ValidationResult {
  try {
    return validateProjectConfig(JSON.parse(text))
  } catch {
    return fail('File bukan JSON yang valid.')
  }
}
