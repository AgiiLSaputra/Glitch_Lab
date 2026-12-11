import { RotateCcw, SlidersHorizontal, Trash2 } from 'lucide-react'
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
      <div className="flex items-center justify-between px-3 pb-2 pt-3">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-500">
          Properties
        </h2>
        {definition ? (
          <span className="font-mono text-[10px] text-acid-300">{definition.name}</span>
        ) : null}
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-4">
        {selected && definition ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-white/10 bg-ink-950/70 p-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-bone-50">{definition.name}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-bone-500">
                    {definition.tagline}
                  </p>
                </div>
              </div>
              <div className="mt-3 border-t border-white/5 pt-3">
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

            <div className="flex gap-2 border-t border-white/5 pt-3">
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
          <div className="space-y-4">
            <div className="rounded-xl border border-dashed border-white/10 px-4 py-8 text-center">
              <SlidersHorizontal className="mx-auto h-5 w-5 text-bone-500" aria-hidden="true" />
              <p className="mt-3 text-sm text-bone-300">Belum ada yang dipilih</p>
              <p className="mx-auto mt-1 max-w-[220px] text-[11px] leading-relaxed text-bone-500">
                Pilih efek di stack untuk mengatur parameternya di sini.
              </p>
            </div>

            <div className="rounded-xl border border-white/5 bg-ink-950/60 p-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone-500">
                Project
              </p>
              <dl className="mt-2.5 space-y-2 text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-bone-500">Name</dt>
                  <dd className="truncate text-bone-200">{projectName || 'Untitled'}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-bone-500">Canvas</dt>
                  <dd className="font-mono text-[11px] text-bone-200">
                    {imageSize ? `${imageSize.width} × ${imageSize.height}` : 'Belum ada gambar'}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-bone-500">Effects</dt>
                  <dd className="font-mono text-[11px] text-bone-200">{effects.length}</dd>
                </div>
              </dl>
            </div>

            <p className="px-1 text-[10px] leading-relaxed text-bone-500">
              Tip: perhatikan urutan efek. Setiap layer diterapkan ke hasil layer di atasnya.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
