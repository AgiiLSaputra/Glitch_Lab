import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Download, Pause, Play, RefreshCw, Send, Shuffle, Sparkles } from 'lucide-react'
import {
  GENERATOR_DEFAULTS,
  GENERATOR_MODES,
  renderGenerative,
  type GeneratorMode,
  type GeneratorOptions,
} from '@/lib/generate'
import { downloadCanvas } from '@/lib/export'
import { useStudioStore } from '@/store/studioStore'
import { toast } from '@/store/toastStore'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const PREVIEW = { width: 1200, height: 750 }
const EXPORT_SIZE = { width: 1600, height: 1000 }

const MODE_HINTS: Record<GeneratorMode, string> = {
  particles: 'Titik cahaya yang melayang',
  orbits: 'Sistem elips yang berputar',
  lattice: 'Grid geometris yang berdenyut',
}

const defaults: GeneratorOptions = {
  ...GENERATOR_DEFAULTS,
  ...PREVIEW,
  mode: 'particles',
  seed: 4821,
}

interface RangeFieldProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  unit?: string
  onChange: (value: number) => void
}

function RangeField({ label, value, min, max, step, unit = '', onChange }: RangeFieldProps) {
  const percent = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-bone-400">
          {label}
        </span>
        <span className="font-mono text-[11px] tabular-nums text-bone-200">
          {Number.isInteger(value) ? value : value.toFixed(1)}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label={label}
        className="range w-full"
        style={{
          background: `linear-gradient(to right, var(--color-acid-400) ${percent}%, var(--color-ink-600) ${percent}%)`,
        }}
      />
    </div>
  )
}

export function GenerativeLab() {
  const navigate = useNavigate()
  const loadCanvas = useStudioStore((state) => state.loadCanvas)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const optionsRef = useRef<GeneratorOptions>(defaults)
  const originRef = useRef(0)
  const timeRef = useRef(0)

  const [options, setOptions] = useState<GeneratorOptions>(defaults)
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [exporting, setExporting] = useState(false)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    optionsRef.current = options
  }, [options])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let frame = 0
    const baseTime = timeRef.current
    originRef.current = performance.now()
    let lastPaint = 0

    const draw = (now: number) => {
      // Cap the preview at ~30 fps so the main thread stays available for
      // React router transitions and slider input.
      if (playing && now - lastPaint < 32) {
        frame = window.requestAnimationFrame(draw)
        return
      }
      lastPaint = now
      const time = playing ? baseTime + (now - originRef.current) : baseTime
      timeRef.current = time
      renderGenerative(canvas, {
        ...optionsRef.current,
        width: PREVIEW.width,
        height: PREVIEW.height,
        time,
      })
      if (playing) frame = window.requestAnimationFrame(draw)
    }

    if (playing) frame = window.requestAnimationFrame(draw)
    else draw(0)

    return () => window.cancelAnimationFrame(frame)
  }, [options, playing])

  const update = <Key extends keyof GeneratorOptions>(key: Key, value: GeneratorOptions[Key]) => {
    setOptions((previous) => ({ ...previous, [key]: value }))
  }

  const shuffleSeed = () => {
    update('seed', Math.floor(Math.random() * 99999))
  }

  const reset = () => {
    setOptions({ ...defaults })
    originRef.current = performance.now()
    timeRef.current = 0
    toast('Generator di-reset ke sinyal default.')
  }

  const renderExportCanvas = () => {
    const canvas = document.createElement('canvas')
    renderGenerative(canvas, {
      ...optionsRef.current,
      width: EXPORT_SIZE.width,
      height: EXPORT_SIZE.height,
      time: timeRef.current,
    })
    return canvas
  }

  const handleExport = async () => {
    setExporting(true)
    try {
      const canvas = renderExportCanvas()
      await downloadCanvas(canvas, {
        filename: `glitch-lab-${options.mode}`,
        format: 'png',
      })
      toast(`PNG ${EXPORT_SIZE.width}×${EXPORT_SIZE.height} berhasil diexport.`, 'success')
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Export gagal.', 'error')
    } finally {
      setExporting(false)
    }
  }

  const sendToStudio = async () => {
    setSending(true)
    try {
      const canvas = renderExportCanvas()
      await loadCanvas(canvas, `Generated ${options.mode}.png`)
      navigate('/studio')
      toast('Visual generatif dimuat ke Studio. Sekarang tumpuk efek di atasnya.')
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Tidak bisa mengirim ke Studio.', 'error')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="relative">
      <div
        className="grid-lines pointer-events-none absolute inset-x-0 top-0 h-80 opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full opacity-40 blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(198,255,74,0.22), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-acid-400">
              Generative Lab
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-bone-50 sm:text-5xl">
              Mulai dari kosong. Akhiri dengan sinyal.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-bone-400 sm:text-base">
              Bangun visual dari seed, lihat ia bergerak, lalu kirim ke Studio untuk ronde kerusakan
              berikutnya. Setiap mode digenerate lokal di canvas.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              onClick={shuffleSeed}
              leadingIcon={<Shuffle className="h-4 w-4" aria-hidden="true" />}
            >
              New seed
            </Button>
            <Button
              variant="primary"
              onClick={() => void sendToStudio()}
              disabled={sending}
              leadingIcon={
                sending ? (
                  <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )
              }
            >
              Send to Studio
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[320px_1fr] lg:items-start">
          <aside className="order-2 rounded-2xl border border-white/5 bg-ink-900/60 p-4 lg:order-1 lg:sticky lg:top-20">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-500">
                Generator controls
              </h2>
              <button
                type="button"
                onClick={reset}
                className="flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 text-[10px] text-bone-500 transition-colors hover:bg-white/5 hover:text-bone-200"
              >
                <RefreshCw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="mt-3 space-y-1.5">
              {GENERATOR_MODES.map((mode) => (
                <button
                  key={mode.value}
                  type="button"
                  onClick={() => update('mode', mode.value)}
                  aria-pressed={options.mode === mode.value}
                  className={cn(
                    'flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors',
                    options.mode === mode.value
                      ? 'border-acid-400/40 bg-acid-400/5'
                      : 'border-white/5 bg-ink-950/50 hover:border-white/10',
                  )}
                >
                  <span>
                    <span className="block text-sm font-medium text-bone-100">{mode.label}</span>
                    <span className="mt-0.5 block text-[11px] text-bone-500">
                      {MODE_HINTS[mode.value]}
                    </span>
                  </span>
                  <span
                    className={cn(
                      'h-2 w-2 shrink-0 rounded-full',
                      options.mode === mode.value ? 'bg-acid-400' : 'bg-ink-500',
                    )}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-4 border-t border-white/5 pt-4">
              <RangeField
                label="Density"
                value={options.count}
                min={40}
                max={800}
                step={10}
                onChange={(value) => update('count', value)}
              />
              <RangeField
                label="Element size"
                value={options.size}
                min={0.5}
                max={8}
                step={0.1}
                onChange={(value) => update('size', value)}
              />
              <RangeField
                label="Hue"
                value={options.hue}
                min={0}
                max={360}
                step={1}
                unit="°"
                onChange={(value) => update('hue', value)}
              />
              <RangeField
                label="Saturation"
                value={options.saturation}
                min={0}
                max={100}
                step={1}
                unit="%"
                onChange={(value) => update('saturation', value)}
              />

              <div>
                <label
                  htmlFor="generator-seed"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-bone-400"
                >
                  Seed
                </label>
                <div className="flex gap-2">
                  <input
                    id="generator-seed"
                    type="number"
                    min={0}
                    max={99999}
                    value={options.seed}
                    onChange={(event) => {
                      const next = Number(event.target.value)
                      if (Number.isFinite(next)) update('seed', Math.abs(Math.round(next)))
                    }}
                    className="w-full rounded-lg border border-white/10 bg-ink-950 px-2.5 py-2 font-mono text-xs text-bone-100 outline-none transition-colors focus:border-acid-400/60"
                  />
                  <Button
                    variant="secondary"
                    size="icon"
                    onClick={shuffleSeed}
                    aria-label="Shuffle seed"
                    title="Shuffle seed"
                  >
                    <Shuffle className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-5 flex gap-2 border-t border-white/5 pt-4">
              <Button
                variant="secondary"
                size="sm"
                className="flex-1"
                onClick={() => setPlaying((value) => !value)}
                leadingIcon={
                  playing ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )
                }
              >
                {playing ? 'Pause' : 'Play'}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="flex-1"
                onClick={() => void handleExport()}
                disabled={exporting}
                leadingIcon={
                  exporting ? (
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  )
                }
              >
                PNG
              </Button>
            </div>
          </aside>

          <section className="order-1 lg:order-2">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-2xl shadow-black/50">
              <div className="flex items-center justify-between gap-2 border-b border-white/5 px-3 py-2">
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-bone-400">
                  <span
                    className={cn(
                      'h-1.5 w-1.5 rounded-full',
                      playing ? 'animate-pulse-acid bg-acid-400' : 'bg-bone-500',
                    )}
                    aria-hidden="true"
                  />
                  {GENERATOR_MODES.find((mode) => mode.value === options.mode)?.label}
                </span>
                <span className="font-mono text-[10px] text-bone-500">
                  seed {options.seed} · {options.count} elemen
                </span>
              </div>
              <canvas
                ref={canvasRef}
                className="block aspect-[8/5] w-full bg-ink-950"
                role="img"
                aria-label={`Generative ${options.mode} visual`}
              >
                Generative visual
              </canvas>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/5 px-3 py-2.5">
                <span className="font-mono text-[10px] text-bone-500">
                  {playing ? 'Live preview' : 'Paused'} · diexport pada 1600 × 1000
                </span>
                <button
                  type="button"
                  onClick={() => setPlaying((value) => !value)}
                  className="flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bone-400 transition-colors hover:bg-white/5 hover:text-bone-100"
                >
                  {playing ? (
                    <>
                      <Pause className="h-3 w-3" aria-hidden="true" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" aria-hidden="true" /> Play
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/5 bg-ink-900/40 px-4 py-3">
              <p className="text-[12px] leading-relaxed text-bone-500">
                Visual hasil generator bersifat statis setelah dikirim ke Studio. Pakai efek seperti
                RGB Split atau Scanlines untuk mendorongnya lebih jauh.
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => void sendToStudio()}
                disabled={sending}
                leadingIcon={<Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                Open in Studio
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
