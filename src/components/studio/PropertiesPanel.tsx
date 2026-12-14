import { RotateCcw, Trash2 } from 'lucide-react'
import { EFFECT_MAP } from '@/engine/effects'
import { useStudioStore } from '@/store/studioStore'
import { Button } from '@/components/ui/Button'
import { Toggle } from '@/components/ui/Toggle'
import { ParamControl } from './ParamControl'

export function PropertiesPanel() {
  const effects = useStudioStore((state) => state.effects)
  const selectedId = useStudioStore((state) => state.selectedId)
  const updateParam = useStudioStore((state) => state.updateParam)
  const resetEffect = useStudioStore((state) => state.resetEffect)
  const toggleEffect = useStudioStore((state) => state.toggleEffect)
  const removeEffect = useStudioStore((state) => state.removeEffect)
  const imageSize = useStudioStore((state) => state.imageSize)
  const projectName = useStudioStore((state) => state.projectName)

  const selected = effects.find((effect) => effect.id === selectedId) ?? null
  const definition = selected ? EFFECT_MAP[selected.type] : null

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center justify-between gap-2 px-3 pb-2 pt-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-bone-400">
          Properties
        </h2>
        {definition ? (
          <span className="text-[11px] font-medium text-acid-300">{definition.name}</span>
        ) : null}
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-4">
        {selected && definition ? (
          <div className="space-y-5">
            <div className="border-y border-white/10 py-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-bone-50">{definition.name}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-bone-500">
                    {definition.tagline}
                  </p>
                </div>
              </div>
              <div className="mt-3 border-t border-white/10 pt-3">
                <Toggle
                  checked={selected.enabled}
                  onChange={() => toggleEffect(selected.id)}
                  label="Effect enabled"
                  description="Matikan untuk membandingkan tanpa menghapus setting."
                />
              </div>
            </div>

            <div className="space-y-4">
              {definition.params.map((param) => (
                <ParamControl
                  key={param.key}
                  definition={param}
                  value={selected.params[param.key] ?? param.defaultValue}
                  onChange={(value) => updateParam(selected.id, param.key, value)}
                />
              ))}
            </div>

            <div className="flex gap-2 border-t border-white/10 pt-3">
              <Button
                variant="secondary"
                size="sm"
                className="flex-1"
                onClick={() => resetEffect(selected.id)}
                leadingIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                Reset params
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => removeEffect(selected.id)}
                leadingIcon={<Trash2 className="h-3.5 w-3.5" aria-hidden="true" />}
                aria-label={`Remove ${definition.name}`}
              >
                Remove
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="border-t border-white/10 pt-5">
              <p className="text-sm font-medium text-bone-200">Belum ada yang dipilih</p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-bone-500">
                Pilih efek di stack untuk mengatur parameternya di sini.
              </p>
            </div>

            <dl className="border-t border-white/10 pt-4 text-xs">
              <div className="flex justify-between gap-3 border-b border-white/10 py-2">
                <dt className="text-bone-500">Name</dt>
                <dd className="truncate text-bone-200">{projectName || 'Untitled'}</dd>
              </div>
              <div className="flex justify-between gap-3 border-b border-white/10 py-2">
                <dt className="text-bone-500">Canvas</dt>
                <dd className="font-mono text-[11px] tabular-nums text-bone-200">
                  {imageSize ? `${imageSize.width} × ${imageSize.height}` : 'Belum ada gambar'}
                </dd>
              </div>
              <div className="flex justify-between gap-3 border-b border-white/10 py-2">
                <dt className="text-bone-500">Effects</dt>
                <dd className="font-mono text-[11px] tabular-nums text-bone-200">
                  {effects.length}
                </dd>
              </div>
            </dl>

            <p className="text-[11px] leading-relaxed text-bone-500">
              Tip: perhatikan urutan efek. Setiap layer diterapkan ke hasil layer di atasnya.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
