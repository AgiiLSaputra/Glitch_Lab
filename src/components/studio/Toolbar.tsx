import { useEffect, useRef, useState } from 'react'
import {
  ChevronDown,
  Dices,
  Download,
  Eye,
  EyeOff,
  FileImage,
  FileType2,
  Layers,
  Loader2,
  Redo2,
  RotateCcw,
  Save,
  SlidersHorizontal,
  Undo2,
  Upload,
} from 'lucide-react'
import { useStudioStore } from '@/store/studioStore'
import { toast } from '@/store/toastStore'
import { useImageUpload } from '@/hooks/useImageUpload'
import { fitWithin, renderToNewCanvas } from '@/engine/renderer'
import { downloadCanvas, type ImageExportFormat } from '@/lib/export'
import { Button } from '@/components/ui/Button'
import { SaveProjectModal } from './SaveProjectModal'
import { cn } from '@/lib/utils'

interface ToolbarProps {
  onOpenEffects: () => void
  onOpenProperties: () => void
}

export function Toolbar({ onOpenEffects, onOpenProperties }: ToolbarProps) {
  const image = useStudioStore((state) => state.image)
  const projectName = useStudioStore((state) => state.projectName)
  const setProjectName = useStudioStore((state) => state.setProjectName)
  const effects = useStudioStore((state) => state.effects)
  const showOriginal = useStudioStore((state) => state.showOriginal)
  const setShowOriginal = useStudioStore((state) => state.setShowOriginal)
  const undo = useStudioStore((state) => state.undo)
  const redo = useStudioStore((state) => state.redo)
  const randomize = useStudioStore((state) => state.randomize)
  const resetStack = useStudioStore((state) => state.resetStack)
  const canUndo = useStudioStore((state) => state.past.length > 0)
  const canRedo = useStudioStore((state) => state.future.length > 0)

  const { inputRef, openPicker, handleFile, busy } = useImageUpload()
  const [exportOpen, setExportOpen] = useState(false)
  const [saveOpen, setSaveOpen] = useState(false)
  const [exporting, setExporting] = useState(false)
  const exportRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!exportOpen) return
    const onClick = (event: MouseEvent) => {
      if (!exportRef.current?.contains(event.target as Node)) setExportOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExportOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [exportOpen])

  const handleExport = async (format: ImageExportFormat) => {
    if (!image) return
    setExportOpen(false)
    setExporting(true)
    try {
      const size = fitWithin({ width: image.naturalWidth, height: image.naturalHeight }, 4096)
      const canvas = renderToNewCanvas({
        image,
        width: size.width,
        height: size.height,
        effects,
        background: format === 'jpeg' ? '#08080c' : undefined,
      })
      await downloadCanvas(canvas, {
        filename: projectName || 'glitch-lab',
        format,
      })
      toast(`Export ${format.toUpperCase()} selesai pada ${size.width}×${size.height}.`, 'success')
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Export gagal.', 'error')
    } finally {
      setExporting(false)
    }
  }

  const handleRandom = () => {
    randomize()
    toast('Stack random dibuat. Sesuaikan atau lempar lagi.')
  }

  const handleReset = () => {
    resetStack()
    toast('Effect stack dikosongkan. Undo tersedia kalau berubah pikiran.')
  }

  return (
    <div className="border-b border-white/10 bg-ink-900">
      <div className="flex flex-wrap items-center gap-1.5 px-2.5 py-2">
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          onChange={(event) => void handleFile(event.target.files?.[0])}
          aria-label="Upload an image"
        />

        <Button
          variant="primary"
          size="sm"
          onClick={openPicker}
          disabled={busy}
          leadingIcon={<Upload className="h-3.5 w-3.5" aria-hidden="true" />}
        >
          Upload
        </Button>

        <span className="mx-0.5 hidden h-5 w-px bg-white/10 sm:block" aria-hidden="true" />

        <input
          type="text"
          value={projectName}
          onChange={(event) => setProjectName(event.target.value)}
          maxLength={80}
          aria-label="Project name"
          className="hidden w-40 rounded-[3px] border border-transparent bg-transparent px-2 py-1.5 font-sans text-sm font-medium text-bone-100 outline-none transition-colors hover:border-white/10 focus:border-acid-400/50 md:block"
        />

        <div className="ml-auto flex flex-wrap items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenEffects}
            className="border border-white/10 lg:hidden"
            aria-label="Open effects library"
            title="Effects library"
          >
            <Layers className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenProperties}
            className="border border-white/10 lg:hidden"
            aria-label="Open effect properties"
            title="Effect properties"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          </Button>

          <span className="mx-0.5 hidden h-5 w-px bg-white/10 sm:block" aria-hidden="true" />

          <Button
            variant="ghost"
            size="icon"
            onClick={undo}
            disabled={!canUndo}
            aria-label="Undo"
            title="Undo (Ctrl+Z)"
          >
            <Undo2 className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={redo}
            disabled={!canRedo}
            aria-label="Redo"
            title="Redo (Ctrl+Shift+Z)"
          >
            <Redo2 className="h-4 w-4" aria-hidden="true" />
          </Button>

          <span className="mx-0.5 hidden h-5 w-px bg-white/10 sm:block" aria-hidden="true" />

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowOriginal(!showOriginal)}
            className={cn('gap-1.5', showOriginal && 'bg-acid-400/10 text-acid-300')}
            aria-pressed={showOriginal}
            title="Compare with the original image"
          >
            {showOriginal ? (
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{showOriginal ? 'Result' : 'Original'}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleRandom}
            title="Generate a random effect stack"
            leadingIcon={<Dices className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            <span className="hidden md:inline">Random</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleReset}
            disabled={effects.length === 0}
            aria-label="Clear effect stack"
            title="Clear effect stack"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </Button>

          <span className="mx-0.5 hidden h-5 w-px bg-white/10 sm:block" aria-hidden="true" />

          <Button
            variant="secondary"
            size="sm"
            onClick={() => setSaveOpen(true)}
            disabled={!image}
            leadingIcon={<Save className="h-3.5 w-3.5" aria-hidden="true" />}
            title="Save project locally"
          >
            <span className="hidden sm:inline">Save</span>
          </Button>

          <div className="relative" ref={exportRef}>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setExportOpen((open) => !open)}
              disabled={!image || exporting}
              aria-haspopup="menu"
              aria-expanded={exportOpen}
              leadingIcon={
                exporting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                )
              }
            >
              <span className="hidden sm:inline">Export</span>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>

            {exportOpen ? (
              <div
                role="menu"
                aria-label="Export format"
                className="absolute right-0 top-[calc(100%+6px)] z-30 w-56 overflow-hidden rounded-[4px] border border-white/15 bg-ink-900 p-1 shadow-[0_18px_48px_-18px_rgba(0,0,0,1)]"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => void handleExport('png')}
                  className="flex w-full cursor-pointer items-start gap-2.5 rounded-[3px] p-2.5 text-left transition-colors hover:bg-white/5"
                >
                  <FileImage className="mt-0.5 h-4 w-4 text-acid-400" aria-hidden="true" />
                  <span>
                    <span className="block text-sm text-bone-100">PNG</span>
                    <span className="mt-0.5 block text-[11px] text-bone-500">
                      Lossless, transparansi tetap terjaga
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => void handleExport('jpeg')}
                  className="flex w-full cursor-pointer items-start gap-2.5 rounded-[3px] p-2.5 text-left transition-colors hover:bg-white/5"
                >
                  <FileType2 className="mt-0.5 h-4 w-4 text-neon-400" aria-hidden="true" />
                  <span>
                    <span className="block text-sm text-bone-100">JPG</span>
                    <span className="mt-0.5 block text-[11px] text-bone-500">
                      File lebih kecil, background solid
                    </span>
                  </span>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <SaveProjectModal open={saveOpen} onClose={() => setSaveOpen(false)} />
    </div>
  )
}
