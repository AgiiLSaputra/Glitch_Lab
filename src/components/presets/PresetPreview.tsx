import { useEffect, useRef } from 'react'
import { fitWithin, renderScene } from '@/engine/renderer'
import { presetToEffects, type Preset } from '@/engine/presets'
import { getDemoArtwork } from '@/lib/demoArtwork'
import { cn } from '@/lib/utils'

interface PresetPreviewProps {
  preset: Preset
  variant?: number
  className?: string
  maxDimension?: number
}

export function PresetPreview({
  preset,
  variant = 0,
  className,
  maxDimension = 560,
}: PresetPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const base = getDemoArtwork(variant)
    const size = fitWithin({ width: base.width, height: base.height }, maxDimension)
    renderScene(canvas, {
      image: base,
      width: size.width,
      height: size.height,
      effects: presetToEffects(preset),
      background: '#08080c',
    })
  }, [preset, variant, maxDimension])

  return (
    <canvas
      ref={canvasRef}
      className={cn('h-full w-full object-cover', className)}
      aria-label={`${preset.name} preset preview`}
      role="img"
    >
      {preset.name} preview
    </canvas>
  )
}
