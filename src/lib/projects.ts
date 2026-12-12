import type { CanvasSize, EffectInstance, ProjectConfig } from '@/engine/types'
import { fitWithin, renderToNewCanvas } from '@/engine/renderer'
import { createId } from '@/engine/utils'
import { canvasPreviewDataUrl } from './export'

export interface StoredProject {
  id: string
  name: string
  updatedAt: number
  config: ProjectConfig
  source: string
  thumbnail: string
}

const DB_NAME = 'glitch-lab'
const DB_VERSION = 1
const STORE_NAME = 'projects'

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('Browser ini tidak mendukung IndexedDB, jadi project tidak bisa disimpan.'))
      return
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const database = request.result
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: 'id' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () =>
      reject(request.error ?? new Error('Tidak bisa membuka penyimpanan project lokal.'))
  })
}

async function withStore<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const database = await openDatabase()
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, mode)
      const store = transaction.objectStore(STORE_NAME)
      const request = run(store)
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error ?? new Error('Operasi local storage gagal.'))
    })
  } finally {
    database.close()
  }
}

export async function listProjectRecords(): Promise<StoredProject[]> {
  const records = await withStore<StoredProject[]>('readonly', (store) => store.getAll())
  return records.sort((a, b) => b.updatedAt - a.updatedAt)
}

export async function saveProjectRecord(project: StoredProject): Promise<void> {
  await withStore<IDBValidKey>('readwrite', (store) => store.put(project))
}

export async function deleteProjectRecord(id: string): Promise<void> {
  await withStore<undefined>('readwrite', (store) => store.delete(id))
}

export function buildProjectConfig(
  projectName: string,
  canvas: CanvasSize,
  effects: EffectInstance[],
): ProjectConfig {
  return {
    version: 1,
    projectName,
    canvas,
    effects: effects.map((effect) => ({
      ...effect,
      params: { ...effect.params },
    })),
  }
}

export function imageToSourceDataUrl(image: HTMLImageElement, maxDimension = 2400): string {
  const size = fitWithin({ width: image.naturalWidth, height: image.naturalHeight }, maxDimension)
  const canvas = document.createElement('canvas')
  canvas.width = size.width
  canvas.height = size.height
  const ctx = canvas.getContext('2d')
  if (!ctx) return image.src
  ctx.fillStyle = '#08080c'
  ctx.fillRect(0, 0, size.width, size.height)
  ctx.drawImage(image, 0, 0, size.width, size.height)
  return canvas.toDataURL('image/jpeg', 0.92)
}

export function renderProjectThumbnail(
  image: HTMLImageElement,
  effects: EffectInstance[],
  maxDimension = 560,
): string {
  const size = fitWithin({ width: image.naturalWidth, height: image.naturalHeight }, maxDimension)
  const canvas = renderToNewCanvas({
    image,
    width: size.width,
    height: size.height,
    effects,
    background: '#08080c',
  })
  return canvasPreviewDataUrl(canvas)
}

export function createStoredProject(
  name: string,
  image: HTMLImageElement,
  effects: EffectInstance[],
  id = createId('project'),
): StoredProject {
  const size = { width: image.naturalWidth, height: image.naturalHeight }
  const config = buildProjectConfig(name, size, effects)
  return {
    id,
    name: config.projectName,
    updatedAt: Date.now(),
    config,
    source: imageToSourceDataUrl(image),
    thumbnail: renderProjectThumbnail(image, effects),
  }
}
