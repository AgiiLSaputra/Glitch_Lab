import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, Dices } from 'lucide-react'
import { EFFECT_MAP } from '@/engine/effects'
import { PRESET_MAP, presetToEffects } from '@/engine/presets'
import { renderScene } from '@/engine/renderer'
import { createDemoArtwork, getDemoArtwork } from '@/lib/demoArtwork'
import { useStudioStore } from '@/store/studioStore'
import { toast } from '@/store/toastStore'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const HERO_PRESETS = ['cyberpunk', 'retro-vhs', 'digital-chaos'] as const

export function HeroPreview() {
  const [active, setActive] = useState<(typeof HERO_PRESETS)[number]>('cyberpunk')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const navigate = useNavigate()
  const loadCanvas = useStudioStore((state) => state.loadCanvas)
  const applyPreset = useStudioStore((state) => state.applyPreset)
  const randomize = useStudioStore((state) => state.randomize)

  const preset = PRESET_MAP[active]
  const effects = useMemo(() => presetToEffects(preset), [preset])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const base = getDemoArtwork(0)
    renderScene(canvas, {
      image: base,
      width: base.width,
      height: base.height,
      effects,
      background: '#08080c',
    })
  }, [effects])

  const openInStudio = async () => {
    try {
      if (!useStudioStore.getState().image) {
        await loadCanvas(createDemoArtwork(1600, 1000, 0), 'Demo artwork.png')
      }
      applyPreset(preset.id)
      navigate('/studio')
      toast(`${preset.name} dimuat ke Studio.`)
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Tidak bisa membuka studio.', 'error')
    }
  }

  const surprise = async () => {
    try {
      if (!useStudioStore.getState().image) {
        await loadCanvas(createDemoArtwork(1600, 1000, 1), 'Demo artwork.png')
      }
      randomize()
      navigate('/studio')
      toast('Eksperimen random dibuat. Lempar lagi di dalam Studio.')
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Tidak bisa memulai eksperimen.', 'error')
    }
  }

  return (
    <div>
      <div className="overflow-hidden rounded-[4px] border border-white/15 bg-ink-900 shadow-[0_24px_60px_-30px_rgba(0,0,0,1)]">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2">
          <span className="flex items-center gap-2 text-[11px] font-medium text-bone-300">
            <span className="h-1.5 w-1.5 rounded-full bg-acid-400" aria-hidden="true" />
            Live preview
          </span>
          <span className="truncate font-mono text-[10px] tabular-nums text-bone-500">
            {preset.name} · 1600 × 1000
          </span>
        </div>

        <div className="relative">
          <canvas
            ref={canvasRef}
            width={1200}
            height={750}
            className="block aspect-[8/5] w-full"
            role="img"
            aria-label={`Glitch Lab demo rendered with the ${preset.name} preset`}
          >
            Demo artwork dengan preset {preset.name}.
          </canvas>
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, rgba(0,0,0,0.25) 0px, rgba(0,0,0,0.25) 1px, transparent 1px, transparent 4px)',
            }}
            aria-hidden="true"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-3 py-2">
          <span className="truncate font-mono text-[10px] text-bone-500">
            {effects
              .slice(0, 3)
              .map((effect) => EFFECT_MAP[effect.type]?.name ?? effect.type)
              .join(' / ')}
          </span>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" onClick={() => void surprise()}>
              <Dices className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Surprise</span>
            </Button>
            <Button variant="primary" size="sm" onClick={() => void openInStudio()}>
              Open look
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-4">
        <span className="text-[11px] text-bone-500">Try</span>
        {HERO_PRESETS.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            aria-pressed={active === id}
            className={cn(
              'cursor-pointer border-b pb-0.5 text-[12px] font-medium transition-colors',
              active === id
                ? 'border-acid-400 text-acid-300'
                : 'border-transparent text-bone-500 hover:text-bone-200',
            )}
          >
            {PRESET_MAP[id].name}
          </button>
        ))}
      </div>
    </div>
  )
}
