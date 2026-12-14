import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, Dices, Sparkles } from 'lucide-react'
import { PRESETS } from '@/engine/presets'
import { createDemoArtwork } from '@/lib/demoArtwork'
import { useStudioStore } from '@/store/studioStore'
import { toast } from '@/store/toastStore'
import { useApplyPreset } from '@/hooks/useApplyPreset'
import { PresetPreview } from '@/components/presets/PresetPreview'
import { Button } from '@/components/ui/Button'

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
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold leading-tight tracking-[-0.025em] text-bone-50 sm:text-5xl">
            Delapan titik awal. Salah arah tanpa batas.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-bone-400 sm:text-base">
            Preset hanyalah effect stack yang punya pendapat. Terapkan satu, lalu bongkar di Studio
            — semua parameternya tetap bisa diedit.
          </p>
        </div>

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

      <div className="mt-10 grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {PRESETS.map((preset, index) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => void applyPreset(preset, index % 3)}
            aria-label={`Apply ${preset.name} preset`}
            className="group block text-left"
          >
            <div className="overflow-hidden rounded-[3px] border border-white/10 bg-ink-950">
              <div className="relative aspect-[8/5] overflow-hidden">
                <PresetPreview preset={preset} variant={index % 3} />
                <span className="absolute right-2 top-2 rounded-[2px] bg-ink-950/90 px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-bone-300">
                  {preset.effects.length} layers
                </span>
              </div>
            </div>

            <div className="mt-3 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-[15px] font-semibold text-bone-50 transition-colors group-hover:text-acid-300">
                  {preset.name}
                </h2>
                <p className="mt-1 text-[12px] leading-relaxed text-bone-500">
                  {preset.description}
                </p>
                <p className="mt-2 text-[11px] capitalize tracking-[0.01em] text-bone-500">
                  {preset.tags.join(' · ')}
                </p>
              </div>
              <ArrowUpRight
                className="mt-0.5 h-4 w-4 shrink-0 text-bone-600 transition-colors group-hover:text-acid-400"
                aria-hidden="true"
              />
            </div>
          </button>
        ))}
      </div>

      <p className="mt-10 max-w-2xl text-[12px] leading-relaxed text-bone-500">
        Menerapkan preset ke canvas kosong akan memuat demo artwork bawaan supaya hasilnya langsung
        terlihat. Ganti dengan gambarmu kapan saja.
      </p>
    </div>
  )
}
