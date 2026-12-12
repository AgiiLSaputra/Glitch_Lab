import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Dices,
  Download,
  Layers,
  Orbit,
  SlidersHorizontal,
  Sparkles,
  Wand2,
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

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.45, ease: 'easeOut' as const },
}

const stats = [
  { value: '06', label: 'Visual effects' },
  { value: '08', label: 'Curated presets' },
  { value: '03', label: 'Generator modes' },
  { value: '100%', label: 'Local processing' },
]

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
      <section className="relative overflow-hidden border-b border-white/5">
        <div
          className="grid-lines pointer-events-none absolute inset-0 opacity-70"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full opacity-40 blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(198,255,74,0.28), transparent 70%)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-32 top-24 h-[560px] w-[560px] rounded-full opacity-50 blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.34), transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-400">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-acid-400" />
              </span>
              Playground kreatif interaktif
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[0.92] tracking-tight text-bone-50 sm:text-6xl xl:text-7xl">
              <span className="block">MAKE IT</span>
              <span className="animate-glitch-slice block text-acid-400">GLITCH.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-bone-300 sm:text-lg">
              Upload gambar, tumpuk color tear dan digital noise, lalu ciptakan sesuatu yang baru
              dari nol. Glitch Lab adalah bench eksperimen real-time untuk kekacauan visual — tanpa
              akun, tanpa upload, tanpa aturan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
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

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-bone-500">
              <span>No account required</span>
              <span aria-hidden="true">·</span>
              <span>Runs offline after load</span>
              <span aria-hidden="true">·</span>
              <span>PNG / JPG export</span>
            </div>
          </div>

          <div className="lg:pl-4">
            <HeroPreview />
          </div>
        </div>
      </section>

      <section className="border-b border-white/5 bg-ink-900/30">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 divide-x divide-white/5 px-4 sm:px-6 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="px-4 py-7 text-center first:pl-0 last:pr-0 sm:px-6">
              <p className="font-mono text-2xl font-semibold tabular-nums text-acid-300 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-bone-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-acid-400">
            01 — Why it exists
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-bone-50 sm:text-4xl">
            Satu canvas. Interferensi tanpa akhir.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-bone-400 sm:text-base">
            Sebagian besar editor memberi filter yang sudah jadi. Glitch Lab memberi kamu knob,
            urutan, dan jalan keluar. Setiap efek adalah layer yang bisa didorong, dibengkokkan,
            dimatikan, dan digabung.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.06 }}
              className="group rounded-xl border border-white/5 bg-ink-900/50 p-5 transition-colors hover:border-white/10 hover:bg-ink-900/80"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-ink-950 text-acid-400">
                  <feature.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-bone-600">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold text-bone-50">{feature.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-bone-400">{feature.body}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/5 bg-ink-900/30">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <motion.div {...fadeUp} className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-acid-400">
                02 — The arsenal
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-bone-50 sm:text-4xl">
                Enam cara merusak sinyal.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-bone-400">
              Klik efek mana pun untuk memasukkannya ke Studio. Tumpuk, ubah urutan, dan atur tiap
              efek lewat parameter live.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {EFFECT_DEFINITIONS.map((effect) => (
              <button
                key={effect.type}
                type="button"
                onClick={() => void startWithEffect(effect.type)}
                className="group flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-white/5 bg-ink-950/60 p-4 text-left transition-colors hover:border-acid-400/25 hover:bg-ink-900"
              >
                <span>
                  <span className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-bone-100">{effect.name}</span>
                    <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-bone-500">
                      {effect.category}
                    </span>
                  </span>
                  <span className="mt-1.5 block text-[12px] leading-relaxed text-bone-500">
                    {effect.tagline}
                  </span>
                  <span className="mt-2 block font-mono text-[9px] uppercase tracking-[0.14em] text-bone-600">
                    {effect.params.length} parameter
                  </span>
                </span>
                <ArrowUpRight
                  className="mt-0.5 h-4 w-4 shrink-0 text-bone-600 transition-colors group-hover:text-acid-400"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <motion.div {...fadeUp} className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neon-400">
              03 — Presets
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-bone-50 sm:text-4xl">
              Mulai dari satu look, lalu rusak semuanya.
            </h2>
          </div>
          <Link
            to="/presets"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-bone-400 transition-colors hover:text-acid-300"
          >
            All 8 presets
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </motion.div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PRESETS.slice(0, 4).map((preset, index) => (
            <motion.button
              key={preset.id}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.05 }}
              type="button"
              onClick={() => void applyPreset(preset, index % 3)}
              className="group cursor-pointer overflow-hidden rounded-xl border border-white/5 bg-ink-900/60 text-left transition-colors hover:border-white/15"
            >
              <div className="relative aspect-[8/5] overflow-hidden">
                <PresetPreview preset={preset} variant={index % 3} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-2 left-2 rounded border border-white/10 bg-ink-950/80 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-bone-300 backdrop-blur">
                  Apply
                </span>
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-bone-100">{preset.name}</p>
                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-bone-500">
                  {preset.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="border-t border-white/5">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900/70 p-8 sm:p-12">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-50 blur-[90px]"
              style={{
                background: 'radial-gradient(circle, rgba(198,255,74,0.3), transparent 70%)',
              }}
              aria-hidden="true"
            />
            <div className="relative flex flex-wrap items-end justify-between gap-8">
              <div className="max-w-xl">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-acid-400">
                  Ready when you are
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-bone-50 sm:text-4xl">
                  Rusak sesuatu yang indah.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-bone-400">
                  Upload foto, generate sinyal, atau biarkan stack random yang memutuskan. Semuanya
                  terjadi di perangkatmu.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => navigate('/studio')}
                  leadingIcon={<Wand2 className="h-4 w-4" aria-hidden="true" />}
                >
                  Open Studio
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate('/generative')}
                  leadingIcon={<Orbit className="h-4 w-4" aria-hidden="true" />}
                >
                  Generative Lab
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
