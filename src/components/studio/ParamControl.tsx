import { useId } from 'react'
import type { ParamDefinition, ParamValue } from '@/engine/types'

interface ParamControlProps {
  definition: ParamDefinition
  value: ParamValue
  onChange: (value: ParamValue) => void
}

function formatValue(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2)
}

export function ParamControl({ definition, value, onChange }: ParamControlProps) {
  const id = useId()

  if (definition.control === 'select') {
    return (
      <div>
        <label
          htmlFor={id}
          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-bone-400"
        >
          {definition.label}
        </label>
        <select
          id={id}
          value={typeof value === 'string' ? value : String(definition.defaultValue)}
          onChange={(event) => onChange(event.target.value)}
          className="w-full cursor-pointer rounded-lg border border-white/10 bg-ink-950 px-2.5 py-2 text-sm text-bone-100 outline-none transition-colors focus:border-acid-400/60"
        >
          {definition.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    )
  }

  const min = definition.min ?? 0
  const max = definition.max ?? 100
  const step = definition.step ?? 1
  const numeric = typeof value === 'number' ? value : Number(definition.defaultValue)
  const percent = Math.min(100, Math.max(0, ((numeric - min) / (max - min)) * 100))
  const unit = definition.unit ?? ''

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="font-mono text-[10px] uppercase tracking-[0.16em] text-bone-400"
        >
          {definition.label}
        </label>
        <span className="font-mono text-[11px] tabular-nums text-bone-200">
          {formatValue(numeric)}
          {unit}
        </span>
      </div>
      <div className="flex items-center gap-2.5">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={numeric}
          onChange={(event) => onChange(Number(event.target.value))}
          className="range flex-1"
          style={{
            background: `linear-gradient(to right, var(--color-acid-400) ${percent}%, var(--color-ink-600) ${percent}%)`,
          }}
        />
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={numeric}
          aria-label={`${definition.label} numeric value`}
          onChange={(event) => {
            const next = Number(event.target.value)
            if (Number.isFinite(next)) onChange(next)
          }}
          className="w-16 rounded-md border border-white/10 bg-ink-950 px-2 py-1.5 text-right font-mono text-[11px] tabular-nums text-bone-100 outline-none transition-colors focus:border-acid-400/60"
        />
      </div>
      {definition.hint ? <p className="mt-1 text-[11px] text-bone-500">{definition.hint}</p> : null}
    </div>
  )
}
