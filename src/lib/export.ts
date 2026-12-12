import { sanitizeFilename } from './utils'

export type ImageExportFormat = 'png' | 'jpeg'

export interface ExportOptions {
  filename: string
  format: ImageExportFormat
  quality?: number
  background?: string
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob)
        else reject(new Error('Browser tidak bisa mengenkode gambar ini.'))
      },
      type,
      quality,
    )
  })
}

export async function downloadCanvas(
  canvas: HTMLCanvasElement,
  options: ExportOptions,
): Promise<void> {
  let source = canvas
  if (options.format === 'jpeg') {
    source = document.createElement('canvas')
    source.width = canvas.width
    source.height = canvas.height
    const ctx = source.getContext('2d')
    if (!ctx) throw new Error('Canvas tidak tersedia di browser ini.')
    ctx.fillStyle = options.background ?? '#08080c'
    ctx.fillRect(0, 0, source.width, source.height)
    ctx.drawImage(canvas, 0, 0)
  }

  const type = options.format === 'png' ? 'image/png' : 'image/jpeg'
  const blob = await canvasToBlob(
    source,
    type,
    options.format === 'jpeg' ? (options.quality ?? 0.94) : undefined,
  )
  const extension = options.format === 'png' ? 'png' : 'jpg'
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${sanitizeFilename(options.filename) || 'glitch-lab'}.${extension}`
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1500)
}

export function canvasPreviewDataUrl(
  canvas: HTMLCanvasElement,
  type = 'image/jpeg',
  quality = 0.72,
): string {
  return canvas.toDataURL(type, quality)
}
