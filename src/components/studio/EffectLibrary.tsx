import { useMemo, useState } from 'react'
import { Plus, Search } from 'lucide-react'
import { EFFECT_DEFINITIONS } from '@/engine/effects'
import type { EffectCategory } from '@/engine/types'
import { useStudioStore } from '@/store/studioStore'
import { cn } from '@/lib/utils'

const CATEGORY_LABELS: Record<EffectCategory, string> = {
  color: 'Color',
  texture: 'Texture',
  distortion: 'Distortion',
}

const CATEGORY_DOTS: Record<EffectCategory, string> = {
  color: 'bg-neon-400',
  texture: 'bg-acid-400',
  distortion: 'bg-cyan-400',
}

const filters: Array<{ value: 'all' | EffectCategory; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'color', label: 'Color' },
  { value: 'texture', label: 'Texture' },
  { value: 'distortion', label: 'Distortion' },
]

export function EffectLibrary() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<'all' | EffectCategory>('all')
  const effects = useStudioStore((state) => state.effects)
  const addEffect = useStudioStore((state) => state.addEffect)

  const counts = useMemo(() => {
    const map = new Map<string, number>()
    for (const effect of effects) {
      map.set(effect.type, (map.get(effect.type) ?? 0) + 1)
    }
    return map
  }, [effects])

  const filtered = EFFECT_DEFINITIONS.filter((definition) => {
    const matchesCategory = category === 'all' || definition.category === category
    const term = query.trim().toLowerCase()
    const matchesQuery =
      term.length === 0 ||
      definition.name.toLowerCase().includes(term) ||
      definition.tagline.toLowerCase().includes(term)
    return matchesCategory && matchesQuery
  })

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-white/5 p-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-500">
            Effect library
          </h2>
          <span className="font-mono text-[10px] text-bone-500">{EFFECT_DEFINITIONS.length}</span>
        </div>
        <div className="relative mt-2.5">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-bone-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari efek"
            aria-label="Search effects"
            className="w-full rounded-lg border border-white/10 bg-ink-950 py-2 pl-8 pr-3 text-xs text-bone-100 placeholder:text-bone-500 outline-none transition-colors focus:border-acid-400/50"
          />
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setCategory(filter.value)}
              aria-pressed={category === filter.value}
              className={cn(
                'cursor-pointer rounded-md px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors',
                category === filter.value
                  ? 'bg-white/10 text-bone-50'
                  : 'text-bone-500 hover:bg-white/5 hover:text-bone-300',
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 space-y-1.5 overflow-y-auto p-2.5">
        {filtered.map((definition) => {
          const count = counts.get(definition.type) ?? 0
          return (
            <button
              key={definition.type}
              type="button"
              onClick={() => addEffect(definition.type)}
              className="group flex w-full cursor-pointer items-start gap-2.5 rounded-lg border border-transparent p-2.5 text-left transition-colors hover:border-white/10 hover:bg-white/5"
            >
              <span
                className={cn(
                  'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full',
                  CATEGORY_DOTS[definition.category],
                )}
                aria-hidden="true"
              />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium text-bone-100">
                    {definition.name}
                  </span>
                  {count > 0 ? (
                    <span className="rounded bg-acid-400/15 px-1.5 py-0.5 font-mono text-[9px] text-acid-300">
                      ×{count}
                    </span>
                  ) : null}
                </span>
                <span className="mt-0.5 block text-[11px] leading-snug text-bone-500">
                  {definition.tagline}
                </span>
                <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.14em] text-bone-600">
                  {CATEGORY_LABELS[definition.category]} · {definition.params.length} parameter
                </span>
              </span>
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border border-white/10 text-bone-500 transition-colors group-hover:border-acid-400/40 group-hover:text-acid-300">
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          )
        })}
        {filtered.length === 0 ? (
          <p className="px-3 py-8 text-center text-xs text-bone-500">
            Tidak ada efek yang cocok dengan pencarian itu.
          </p>
        ) : null}
      </div>

      <div className="border-t border-white/5 px-3 py-2.5">
        <p className="text-[10px] leading-relaxed text-bone-500">
          Klik efek untuk menambahkannya ke stack. Efek diterapkan sesuai urutan.
        </p>
      </div>
    </div>
  )
}
