import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Dices, Sparkles } from 'lucide-react'
import { PRESETS } from '@/engine/presets'
import { createDemoArtwork } from '@/lib/demoArtwork'
import { useStudioStore } from '@/store/studioStore'
import { toast } from '@/store/toastStore'
import { useApplyPreset } from '@/hooks/useApplyPreset'
import { PresetPreview } from '@/components/presets/PresetPreview'
import { Button } from '@/components/ui/Button'

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: 'easeOut' as const },
}

export function PresetsPage() {
  const applyPreset = useApplyPreset()
  const navigate = useNavigate()
  const loadCanvas = useStudioStore((state) => state.loadCanvas)
  const randomize = useStudioStore((state) => state.randomize)

  const randomLook = async () => {
    try {
      if (!useStudioStore.getState().image) {
        await loadCanvas(createDemoArtwork(1600, 1000, 2), 'Demo artwork.png')
      }
      randomize()
      navigate('/studio')
      toast('Eksperimen random dibuat. Terus lempar sampai pas.')
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Tidak bisa memulai eksperimen.', 'error')
    }
  }

  return (
    <div className="relative">
      <div
        className="grid-lines pointer-events-none absolute inset-x-0 top-0 h-80 opacity-50"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neon-400">
              Preset gallery
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-bone-50 sm:text-5xl">
              Delapan titik awal. Salah arah tanpa batas.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-bone-400 sm:text-base">
              Preset hanyalah effect stack yang punya pendapat. Terapkan satu, lalu bongkar di
              Studio — semua parameternya tetap bisa diedit.
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              onClick={() => void randomLook()}
              leadingIcon={<Dices className="h-4 w-4" aria-hidden="true" />}
            >
              Random instead
            </Button>
            <Button
              variant="primary"
              onClick={() => navigate('/studio')}
              leadingIcon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
            >
              Open Studio
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRESETS.map((preset, index) => (
            <motion.article
              key={preset.id}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: Math.min(index, 6) * 0.04 }}
              className="group overflow-hidden rounded-2xl border border-white/5 bg-ink-900/60 transition-colors hover:border-white/15"
            >
              <button
                type="button"
                onClick={() => void applyPreset(preset, index % 3)}
                className="relative block aspect-[8/5] w-full cursor-pointer overflow-hidden"
                aria-label={`Apply ${preset.name} preset`}
              >
                <PresetPreview preset={preset} variant={index % 3} />
                <span className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 flex flex-wrap gap-1">
                  {preset.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/10 bg-ink-950/80 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-bone-400 backdrop-blur"
                    >
                      {tag}
                    </span>
                  ))}
                </span>
                <span className="absolute right-2.5 top-2.5 rounded border border-white/10 bg-ink-950/80 px-1.5 py-0.5 font-mono text-[9px] text-acid-300 backdrop-blur">
                  {preset.effects.length} layers
                </span>
              </button>

              <div className="flex flex-col gap-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold text-bone-50">{preset.name}</h2>
                    <p className="mt-1 text-[12px] leading-relaxed text-bone-500">
                      {preset.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-bone-600 transition-colors group-hover:text-acid-400"
                    aria-hidden="true"
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => void applyPreset(preset, index % 3)}
                >
                  Apply preset
                </Button>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-center text-[11px] leading-relaxed text-bone-500">
          Menerapkan preset ke canvas kosong akan memuat demo artwork bawaan supaya hasilnya
          langsung terlihat. Ganti dengan gambarmu kapan saja.
        </p>
      </div>
    </div>
  )
}
