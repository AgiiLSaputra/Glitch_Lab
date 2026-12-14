import { ArrowDown, ArrowUp, Eye, EyeOff, RotateCcw, Trash2 } from 'lucide-react'
import { EFFECT_MAP } from '@/engine/effects'
import { useStudioStore } from '@/store/studioStore'
import { cn } from '@/lib/utils'

const iconButton =
  'grid h-7 w-7 cursor-pointer place-items-center rounded-[3px] text-bone-500 transition-colors hover:bg-white/5 hover:text-bone-100 disabled:pointer-events-none disabled:opacity-30'

export function EffectStack() {
  const effects = useStudioStore((state) => state.effects)
  const selectedId = useStudioStore((state) => state.selectedId)
  const selectEffect = useStudioStore((state) => state.selectEffect)
  const toggleEffect = useStudioStore((state) => state.toggleEffect)
  const moveEffect = useStudioStore((state) => state.moveEffect)
  const removeEffect = useStudioStore((state) => state.removeEffect)
  const resetStack = useStudioStore((state) => state.resetStack)

  return (
    <div className="flex max-h-[46%] min-h-[140px] shrink-0 flex-col border-b border-white/10">
      <div className="flex items-center justify-between gap-2 px-3 pb-2 pt-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-bone-400">
          Effect stack
        </h2>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] tabular-nums text-bone-500">
            {effects.filter((effect) => effect.enabled).length}/{effects.length} on
          </span>
          {effects.length > 0 ? (
            <button
              type="button"
              onClick={resetStack}
              className="flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 text-[10px] text-bone-500 transition-colors hover:bg-white/5 hover:text-bone-200"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Clear
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto px-2.5 pb-2.5">
        {effects.map((effect, index) => {
          const definition = EFFECT_MAP[effect.type]
          const selected = effect.id === selectedId
          return (
            <div
              key={effect.id}
              className={cn(
                'flex items-center gap-1 rounded-[3px] border pr-1 transition-colors',
                selected
                  ? 'border-acid-400/40 bg-acid-400/5'
                  : 'border-white/10 bg-ink-950/60 hover:border-white/10',
                !effect.enabled && 'opacity-60',
              )}
            >
              <button
                type="button"
                onClick={() => selectEffect(effect.id)}
                className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 py-2 pl-2 text-left"
                aria-label={`Select ${definition.name}`}
              >
                <span className="font-mono text-[10px] tabular-nums text-bone-500">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className={cn(
                    'truncate text-xs font-medium',
                    effect.enabled ? 'text-bone-100' : 'text-bone-400 line-through',
                  )}
                >
                  {definition.name}
                </span>
              </button>

              <div className="flex shrink-0 items-center">
                <button
                  type="button"
                  className={iconButton}
                  onClick={() => moveEffect(effect.id, -1)}
                  disabled={index === 0}
                  aria-label={`Move ${definition.name} earlier`}
                >
                  <ArrowUp className="h-3 w-3" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={iconButton}
                  onClick={() => moveEffect(effect.id, 1)}
                  disabled={index === effects.length - 1}
                  aria-label={`Move ${definition.name} later`}
                >
                  <ArrowDown className="h-3 w-3" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={iconButton}
                  onClick={() => toggleEffect(effect.id)}
                  aria-label={
                    effect.enabled ? `Disable ${definition.name}` : `Enable ${definition.name}`
                  }
                  aria-pressed={effect.enabled}
                >
                  {effect.enabled ? (
                    <Eye className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <EyeOff className="h-3 w-3" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  className={cn(iconButton, 'hover:text-red-300')}
                  onClick={() => removeEffect(effect.id)}
                  aria-label={`Remove ${definition.name}`}
                >
                  <Trash2 className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </div>
          )
        })}

        {effects.length === 0 ? (
          <div className="border-t border-white/10 px-1 py-5">
            <p className="text-xs text-bone-300">Belum ada efek di stack.</p>
            <p className="mt-1 text-[11px] text-bone-500">Pilih satu dari library untuk mulai.</p>
          </div>
        ) : null}
      </div>
    </div>
  )
}
