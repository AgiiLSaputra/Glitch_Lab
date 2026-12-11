import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Dices, Sparkles } from 'lucide-react'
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
    <div className="relative">
      <div
        className="absolute -inset-6 -z-10 rounded-[2rem] opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(60% 60% at 30% 30%, rgba(198,255,74,0.18), transparent 70%), radial-gradient(50% 50% at 75% 65%, rgba(139,92,246,0.3), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900/90 shadow-2xl shadow-black/70 backdrop-blur">
        <div className="flex items-center justify-between gap-2 border-b border-white/5 px-3 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-ink-500" />
            <span className="h-2 w-2 rounded-full bg-ink-500" />
            <span className="h-2 w-2 rounded-full bg-acid-400/70" />
          </div>
          <span className="truncate font-mono text-[9px] uppercase tracking-[0.2em] text-bone-500">
            Live preview · {preset.name}
          </span>
          <span className="font-mono text-[9px] text-acid-300">1600 × 1000</span>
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
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 1px, transparent 1px, transparent 4px)',
            }}
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent" />

          <motion.div
            className="absolute left-3 top-3 hidden items-center gap-1.5 rounded-md border border-white/10 bg-ink-950/85 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-bone-300 backdrop-blur sm:flex"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-acid-400" aria-hidden="true" />
            signal active
          </motion.div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-t border-white/5 p-2.5">
          {effects.slice(0, 3).map((effect) => (
            <span
              key={effect.id}
              className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-bone-400"
            >
              {EFFECT_MAP[effect.type]?.name ?? effect.type}
            </span>
          ))}
          <div className="ml-auto flex gap-1.5">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => void surprise()}
              title="Generate a random look"
            >
              <Dices className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Surprise</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => void openInStudio()}
              leadingIcon={<Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              Open look
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-bone-500">Try</span>
        {HERO_PRESETS.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            aria-pressed={active === id}
            className={cn(
              'cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors',
              active === id
                ? 'border-acid-400/40 bg-acid-400/10 text-acid-300'
                : 'border-white/10 bg-white/[0.02] text-bone-400 hover:border-white/20 hover:text-bone-200',
            )}
          >
            {PRESET_MAP[id].name}
          </button>
        ))}
      </div>
    </div>
  )
}
