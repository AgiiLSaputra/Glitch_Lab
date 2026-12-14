import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Dices,
  Download,
  Layers,
  Orbit,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import { EFFECT_DEFINITIONS } from '@/engine/effects'
import { PRESETS } from '@/engine/presets'
import { createDemoArtwork } from '@/lib/demoArtwork'
import { useStudioStore } from '@/store/studioStore'
import { toast } from '@/store/toastStore'
import { useApplyPreset } from '@/hooks/useApplyPreset'
import { HeroPreview } from '@/components/home/HeroPreview'
import { PresetPreview } from '@/components/presets/PresetPreview'
import { Button } from '@/components/ui/Button'

const features = [
  {
    icon: Layers,
    title: 'Stack without limits',
    body: 'Gabungkan efek, ubah urutan chain, dan matikan layer mana pun tanpa kehilangan setting-nya. Satu efek gagal tidak akan menjatuhkan canvas.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Tune it live',
    body: 'Slider langsung memperbarui preview saat digeser. Kontrol seed membuat noise dan tear tetap reproducible saat kamu menemukan chaos yang pas.',
  },
  {
    icon: Download,
    title: 'Keep what you make',
    body: 'Export PNG atau JPG resolusi penuh, atau simpan seluruh project — gambar sumber, stack, dan setting — di browser.',
  },
  {
    icon: Orbit,
    title: 'Generate from zero',
    body: 'Tidak punya gambar sumber? Buat particle field, orbital ring, dan signal lattice dari seed, lalu kirim langsung ke Studio.',
  },
]

export function Home() {
  const navigate = useNavigate()
  const loadCanvas = useStudioStore((state) => state.loadCanvas)
  const addEffect = useStudioStore((state) => state.addEffect)
  const randomize = useStudioStore((state) => state.randomize)
  const applyPreset = useApplyPreset()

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

  const startWithEffect = async (type: (typeof EFFECT_DEFINITIONS)[number]['type']) => {
    try {
      if (!useStudioStore.getState().image) {
        await loadCanvas(createDemoArtwork(1600, 1000, 2), 'Demo artwork.png')
      }
      addEffect(type)
      navigate('/studio')
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Tidak bisa membuka studio.', 'error')
    }
  }

  return (
    <div>
      <section className="border-b border-white/10">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-16 lg:py-20">
          <div>
            <h1 className="text-5xl font-bold leading-[0.9] tracking-[-0.035em] text-bone-50 sm:text-6xl xl:text-[5.25rem]">
              <span className="block">MAKE IT</span>
              <span className="animate-glitch-slice block text-acid-400">GLITCH.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-bone-300 sm:text-[17px]">
              Upload gambar, tumpuk color tear dan digital noise, lalu ciptakan sesuatu yang baru
              dari nol. Glitch Lab adalah bench eksperimen real-time untuk kekacauan visual — tanpa
              akun, tanpa upload, tanpa aturan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/studio')}
                leadingIcon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
              >
                Open the Studio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => void surprise()}
                leadingIcon={<Dices className="h-4 w-4" aria-hidden="true" />}
              >
                Surprise me
              </Button>
            </div>

            <p className="mt-8 max-w-xl text-[13px] leading-relaxed text-bone-500">
              6 effects · 8 presets · 3 generator modes. Semua diproses di perangkatmu, tanpa akun
              dan tanpa upload.
            </p>
          </div>

          <HeroPreview />
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-bone-50 sm:text-4xl">
              Satu canvas. Interferensi tanpa akhir.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-bone-400 sm:text-[15px]">
              Sebagian besar editor memberi filter yang sudah jadi. Glitch Lab memberi kamu knob,
              urutan, dan jalan keluar. Setiap efek adalah layer yang bisa didorong, dibengkokkan,
              dimatikan, dan digabung.
            </p>
          </div>

          <div>
            {features.map((feature) => (
              <article
                key={feature.title}
                className="grid grid-cols-[auto_1fr] gap-x-4 border-t border-white/10 py-6 first:border-t-0 first:pt-0 last:pb-0"
              >
                <feature.icon className="mt-0.5 h-4 w-4 text-acid-400" aria-hidden="true" />
                <div>
                  <h3 className="text-[15px] font-semibold text-bone-50">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-bone-400">{feature.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-ink-900/40">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.02em] text-bone-50 sm:text-4xl">
              Enam cara merusak sinyal.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-bone-400">
              Klik efek mana pun untuk memasukkannya ke Studio. Tumpuk, ubah urutan, dan atur tiap
              efek lewat parameter live.
            </p>
          </div>

          <div className="mt-8 border-t border-white/10">
            {EFFECT_DEFINITIONS.map((effect) => (
              <button
                key={effect.type}
                type="button"
                onClick={() => void startWithEffect(effect.type)}
                className="group flex w-full flex-col gap-1 border-b border-white/10 py-4 text-left transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:gap-5"
              >
                <span className="sm:w-44 sm:shrink-0">
                  <span className="text-sm font-semibold text-bone-100 transition-colors group-hover:text-acid-300">
                    {effect.name}
                  </span>
                </span>
                <span className="min-w-0 flex-1 text-[13px] leading-relaxed text-bone-500">
                  {effect.tagline}
                </span>
                <span className="font-mono text-[11px] tabular-nums text-bone-500 sm:w-24 sm:text-right">
                  {effect.params.length} params
                </span>
                <ArrowUpRight
                  className="hidden h-4 w-4 shrink-0 text-bone-600 transition-colors group-hover:text-acid-400 sm:block"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.02em] text-bone-50 sm:text-4xl">
            Mulai dari satu look, lalu rusak semuanya.
          </h2>
          <Link
            to="/presets"
            className="inline-flex items-center gap-1.5 text-[13px] text-bone-400 transition-colors hover:text-acid-300"
          >
            All 8 presets
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {PRESETS.slice(0, 4).map((preset, index) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => void applyPreset(preset, index % 3)}
              className="group text-left"
            >
              <div className="overflow-hidden rounded-[3px] border border-white/10">
                <div className="relative aspect-[8/5] overflow-hidden">
                  <PresetPreview preset={preset} variant={index % 3} />
                </div>
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-3">
                <span className="text-sm font-semibold text-bone-100">{preset.name}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-bone-600 transition-colors group-hover:text-acid-400"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-bone-500">
                {preset.description}
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="border-t border-ink-950/20 bg-acid-400 text-ink-950">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-8 px-4 py-14 sm:px-6 lg:py-20">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold leading-[1.05] tracking-[-0.025em] sm:text-4xl lg:text-5xl">
              Rusak sesuatu yang indah.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-950/70 sm:text-[15px]">
              Upload foto, generate sinyal, atau biarkan stack random yang memutuskan. Semuanya
              terjadi di perangkatmu.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/studio"
              className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-ink-950 px-4 text-sm font-semibold text-acid-300 transition-colors hover:bg-ink-800"
            >
              Open Studio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/generative"
              className="inline-flex h-11 items-center gap-2 rounded-[4px] border border-ink-950/30 px-4 text-sm font-semibold text-ink-950 transition-colors hover:bg-ink-950/10"
            >
              Generative Lab
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
