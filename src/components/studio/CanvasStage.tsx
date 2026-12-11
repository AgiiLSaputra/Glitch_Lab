import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ImagePlus, Loader2, Minus, Plus, Scan, Sparkles, Upload } from 'lucide-react'
import { fitWithin, PREVIEW_MAX_DIMENSION, renderScene } from '@/engine/renderer'
import { createDemoArtwork } from '@/lib/demoArtwork'
import { useStudioStore } from '@/store/studioStore'
import { toast } from '@/store/toastStore'
import { useImageUpload } from '@/hooks/useImageUpload'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export function CanvasStage() {
  const image = useStudioStore((state) => state.image)
  const imageName = useStudioStore((state) => state.imageName)
  const effects = useStudioStore((state) => state.effects)
  const showOriginal = useStudioStore((state) => state.showOriginal)
  const zoom = useStudioStore((state) => state.zoom)
  const setZoom = useStudioStore((state) => state.setZoom)
  const loadCanvas = useStudioStore((state) => state.loadCanvas)
  const { inputRef, openPicker, handleFile, busy } = useImageUpload()

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ width: 0, height: 0 })
  const [isRendering, setIsRendering] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  const previewSize = useMemo(
    () =>
      image
        ? fitWithin(
            { width: image.naturalWidth, height: image.naturalHeight },
            PREVIEW_MAX_DIMENSION,
          )
        : null,
    [image],
  )

  useEffect(() => {
    const node = containerRef.current
    if (!node) return
    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect
      if (rect) setBox({ width: rect.width, height: rect.height })
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!image || !previewSize || !canvas) {
      setIsRendering(false)
      return
    }
    setIsRendering(true)
    const frame = window.requestAnimationFrame(() => {
      renderScene(canvas, {
        image,
        width: previewSize.width,
        height: previewSize.height,
        effects: showOriginal ? [] : effects,
        onError: (effect, error) => {
          console.warn(`Effect "${effect.type}" failed`, error)
        },
      })
      setIsRendering(false)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [image, previewSize, effects, showOriginal])

  const availableWidth = Math.max(0, box.width - 64)
  const availableHeight = Math.max(0, box.height - 64)
  const fitScale =
    previewSize && availableWidth > 0
      ? Math.min(availableWidth / previewSize.width, availableHeight / previewSize.height, 1)
      : 1
  const displayScale = fitScale * zoom
  const displayWidth = previewSize ? Math.max(1, Math.round(previewSize.width * displayScale)) : 0
  const displayHeight = previewSize ? Math.max(1, Math.round(previewSize.height * displayScale)) : 0

  const activeEffects = effects.filter((effect) => effect.enabled).length

  const loadDemo = async () => {
    try {
      const variant = Math.floor(Math.random() * 3)
      const canvas = createDemoArtwork(1600, 1000, variant)
      await loadCanvas(canvas, 'Demo artwork.png')
      toast('Demo artwork dimuat. Coba preset atau tumpuk efek.', 'success')
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Tidak bisa membuat demo artwork.', 'error')
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative min-h-0 flex-1 overflow-auto bg-ink-950"
      onDragOver={(event) => {
        event.preventDefault()
        setDragOver(true)
      }}
      onDragLeave={(event) => {
        if (event.currentTarget === event.target) setDragOver(false)
      }}
      onDrop={(event) => {
        event.preventDefault()
        setDragOver(false)
        void handleFile(event.dataTransfer.files?.[0])
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="hidden"
        onChange={(event) => void handleFile(event.target.files?.[0])}
        aria-label="Upload an image"
      />

      <div className="grid-lines flex min-h-full items-center justify-center p-8">
        {image && previewSize ? (
          <div className="relative shrink-0 rounded-sm ring-1 ring-white/10">
            <div className="checker overflow-hidden rounded-sm shadow-2xl shadow-black/70">
              <canvas
                ref={canvasRef}
                width={previewSize.width}
                height={previewSize.height}
                style={{ width: displayWidth, height: displayHeight }}
                className="block max-w-none"
                role="img"
                aria-label={`Effect preview${imageName ? ` of ${imageName}` : ''}`}
              >
                Browser-mu tidak mendukung rendering canvas.
              </canvas>
            </div>
          </div>
        ) : null}

        {!image ? (
          <div className="w-full max-w-lg rounded-2xl border border-dashed border-white/10 bg-ink-900/70 p-8 text-center backdrop-blur">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-ink-950">
              <ImagePlus className="h-5 w-5 text-acid-400" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-bone-50">Canvas-mu masih kosong</h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-bone-400">
              Upload gambar, generate dari nol, atau lepas file di area mana pun.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <Button
                variant="primary"
                onClick={openPicker}
                disabled={busy}
                leadingIcon={<Upload className="h-4 w-4" aria-hidden="true" />}
              >
                Upload image
              </Button>
              <Button
                variant="secondary"
                onClick={() => void loadDemo()}
                leadingIcon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
              >
                Load demo artwork
              </Button>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-bone-500">
              PNG · JPG · WEBP · GIF — maks. 20 MB
            </p>
            <p className="mt-2 text-[11px] text-bone-500">
              Mau mulai dari nol?{' '}
              <Link
                to="/generative"
                className="text-acid-300 underline decoration-acid-400/40 underline-offset-2 hover:text-acid-200"
              >
                Open Generative Lab
              </Link>
            </p>
          </div>
        ) : null}
      </div>

      {dragOver ? (
        <div className="pointer-events-none absolute inset-3 z-20 grid place-items-center rounded-xl border-2 border-dashed border-acid-400/70 bg-acid-400/5">
          <p className="rounded-lg bg-ink-950/90 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-acid-300">
            Lepas untuk memuat gambar
          </p>
        </div>
      ) : null}

      {image ? (
        <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-wrap items-center gap-1.5">
          <span className="rounded-md border border-white/10 bg-ink-950/85 px-2 py-1 font-mono text-[10px] text-bone-300 backdrop-blur">
            {image.naturalWidth} × {image.naturalHeight}
          </span>
          <span className="rounded-md border border-white/10 bg-ink-950/85 px-2 py-1 font-mono text-[10px] text-bone-300 backdrop-blur">
            {activeEffects} efek
          </span>
          {showOriginal ? (
            <span className="rounded-md border border-acid-400/40 bg-acid-400/10 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-acid-300 backdrop-blur">
              Original
            </span>
          ) : null}
        </div>
      ) : null}

      {isRendering && image ? (
        <div
          className="absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-md border border-white/10 bg-ink-950/85 px-2 py-1 font-mono text-[10px] text-bone-400 backdrop-blur"
          role="status"
          aria-live="polite"
        >
          <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
          Merender
        </div>
      ) : null}

      {image ? (
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-0.5 rounded-lg border border-white/10 bg-ink-950/85 p-1 backdrop-blur">
          <button
            type="button"
            onClick={() => setZoom(zoom - 0.1)}
            className="grid h-7 w-7 cursor-pointer place-items-center rounded text-bone-300 transition-colors hover:bg-white/10 hover:text-bone-50"
            aria-label="Zoom out"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="min-w-[42px] text-center font-mono text-[10px] tabular-nums text-bone-300">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom(zoom + 0.1)}
            className="grid h-7 w-7 cursor-pointer place-items-center rounded text-bone-300 transition-colors hover:bg-white/10 hover:text-bone-50"
            aria-label="Zoom in"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="mx-0.5 h-4 w-px bg-white/10" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setZoom(1)}
            className={cn(
              'grid h-7 w-7 cursor-pointer place-items-center rounded text-bone-300 transition-colors hover:bg-white/10 hover:text-bone-50',
              zoom === 1 && 'text-acid-300',
            )}
            aria-label="Fit to screen"
            title="Fit to screen"
          >
            <Scan className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  )
}
