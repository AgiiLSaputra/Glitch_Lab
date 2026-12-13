import { create } from 'zustand'
import { EFFECT_DEFINITIONS, EFFECT_MAP, getDefaultParams } from '@/engine/effects'
import { PRESET_MAP, presetToEffects } from '@/engine/presets'
import type { EffectInstance, EffectType, ParamValue } from '@/engine/types'
import { clamp, createId, isSupportedImageFile, MAX_UPLOAD_BYTES } from '@/engine/utils'
import { loadImageElement } from '@/lib/image'
import type { StoredProject } from '@/lib/projects'

interface ImageSize {
  width: number
  height: number
}

interface HistoryEntry {
  effects: EffectInstance[]
  selectedId: string | null
}

export interface StudioState {
  image: HTMLImageElement | null
  imageName: string
  imageSize: ImageSize | null
  effects: EffectInstance[]
  selectedId: string | null
  projectName: string
  projectId: string | null
  showOriginal: boolean
  zoom: number
  past: HistoryEntry[]
  future: HistoryEntry[]
  lastTag: string
  lastTagAt: number

  loadFile: (file: File) => Promise<void>
  loadDataUrl: (dataUrl: string, name?: string) => Promise<void>
  loadCanvas: (canvas: HTMLCanvasElement, name?: string) => Promise<void>
  clearCanvas: () => void
  openProject: (project: StoredProject) => Promise<void>

  addEffect: (type: EffectType) => void
  removeEffect: (id: string) => void
  updateParam: (id: string, key: string, value: ParamValue) => void
  resetEffect: (id: string) => void
  toggleEffect: (id: string) => void
  moveEffect: (id: string, direction: -1 | 1) => void
  selectEffect: (id: string | null) => void

  setProjectName: (name: string) => void
  setProjectId: (id: string | null) => void
  setShowOriginal: (show: boolean) => void
  setZoom: (zoom: number) => void
  applyPreset: (presetId: string) => void
  randomize: () => void
  resetStack: () => void
  undo: () => void
  redo: () => void
}

function cloneEffects(effects: EffectInstance[]): EffectInstance[] {
  return effects.map((effect) => ({ ...effect, params: { ...effect.params } }))
}

function snapshot(state: StudioState): HistoryEntry {
  return { effects: cloneEffects(state.effects), selectedId: state.selectedId }
}

function commit(
  state: StudioState,
  effects: EffectInstance[],
  tag: string,
  selectedId = state.selectedId,
): Partial<StudioState> {
  const now = Date.now()
  const coalesce = tag === state.lastTag && now - state.lastTagAt < 650
  return {
    effects,
    selectedId,
    past: coalesce ? state.past : [...state.past.slice(-59), snapshot(state)],
    future: [],
    lastTag: tag,
    lastTagAt: now,
  }
}

function randomParams(type: EffectType): Record<string, ParamValue> {
  const definition = EFFECT_MAP[type]
  const params: Record<string, ParamValue> = {}
  for (const param of definition.params) {
    if (param.control === 'select' && param.options && param.options.length > 0) {
      const option = param.options[Math.floor(Math.random() * param.options.length)]
      params[param.key] = option?.value ?? param.defaultValue
      continue
    }
    const min = param.min ?? 0
    const max = param.max ?? 1
    const raw = min + Math.random() * (max - min)
    if (param.step && param.step >= 1) {
      params[param.key] = Math.round(raw)
    } else if (param.step) {
      params[param.key] = Number((Math.round(raw / param.step) * param.step).toFixed(3))
    } else {
      params[param.key] = Number(raw.toFixed(3))
    }
  }
  return params
}

export const useStudioStore = create<StudioState>((set, get) => ({
  image: null,
  imageName: '',
  imageSize: null,
  effects: [],
  selectedId: null,
  projectName: 'Untitled experiment',
  projectId: null,
  showOriginal: false,
  zoom: 1,
  past: [],
  future: [],
  lastTag: '',
  lastTagAt: 0,

  loadFile: async (file) => {
    if (!isSupportedImageFile(file)) {
      throw new Error('Tipe file tidak didukung. Pakai PNG, JPG, WEBP, atau GIF.')
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      throw new Error('File itu lebih dari 20 MB. Coba gambar yang lebih kecil.')
    }
    const url = URL.createObjectURL(file)
    try {
      const image = await loadImageElement(url)
      const cleanName = file.name
        .replace(/\.[^.]+$/, '')
        .replace(/[_-]+/g, ' ')
        .trim()
      set({
        image,
        imageName: file.name,
        imageSize: { width: image.naturalWidth, height: image.naturalHeight },
        projectName: cleanName || 'Untitled experiment',
        projectId: null,
        zoom: 1,
      })
    } finally {
      URL.revokeObjectURL(url)
    }
  },

  loadDataUrl: async (dataUrl, name) => {
    const image = await loadImageElement(dataUrl)
    set({
      image,
      imageName: name ?? 'generated-visual.png',
      imageSize: { width: image.naturalWidth, height: image.naturalHeight },
      projectName: name?.replace(/\.[^.]+$/, '') ?? 'Generative signal',
      projectId: null,
      zoom: 1,
    })
  },

  loadCanvas: async (canvas, name) => {
    await get().loadDataUrl(canvas.toDataURL('image/png'), name)
  },

  clearCanvas: () => {
    set({
      image: null,
      imageName: '',
      imageSize: null,
      effects: [],
      selectedId: null,
      projectName: 'Untitled experiment',
      projectId: null,
      showOriginal: false,
      zoom: 1,
      past: [],
      future: [],
      lastTag: '',
      lastTagAt: 0,
    })
  },

  openProject: async (project) => {
    const image = await loadImageElement(project.source)
    set({
      image,
      imageName: `${project.name}.png`,
      imageSize: {
        width: project.config.canvas.width,
        height: project.config.canvas.height,
      },
      projectName: project.config.projectName,
      projectId: project.id,
      effects: cloneEffects(project.config.effects),
      selectedId: project.config.effects[0]?.id ?? null,
      showOriginal: false,
      zoom: 1,
      past: [],
      future: [],
      lastTag: '',
      lastTagAt: 0,
    })
  },

  addEffect: (type) => {
    const definition = EFFECT_MAP[type]
    if (!definition) return
    const effect: EffectInstance = {
      id: createId('fx'),
      type,
      enabled: true,
      params: getDefaultParams(definition),
    }
    set((state) => ({
      ...commit(state, [...state.effects, effect], `add:${effect.id}`, effect.id),
    }))
  },

  removeEffect: (id) =>
    set((state) => {
      const effects = state.effects.filter((effect) => effect.id !== id)
      if (effects.length === state.effects.length) return {}
      const selectedId = state.selectedId === id ? (effects[0]?.id ?? null) : state.selectedId
      return { ...commit(state, effects, `remove:${id}`, selectedId) }
    }),

  updateParam: (id, key, value) =>
    set((state) => {
      const effect = state.effects.find((item) => item.id === id)
      if (!effect) return {}
      const definition = EFFECT_MAP[effect.type]
      const param = definition.params.find((item) => item.key === key)
      if (!param) return {}

      let nextValue = value
      if (param.control === 'slider' && typeof value === 'number') {
        nextValue = clamp(
          value,
          param.min ?? Number.NEGATIVE_INFINITY,
          param.max ?? Number.POSITIVE_INFINITY,
        )
      }

      const effects = state.effects.map((item) =>
        item.id === id ? { ...item, params: { ...item.params, [key]: nextValue } } : item,
      )
      return { ...commit(state, effects, `param:${id}:${key}`) }
    }),

  resetEffect: (id) =>
    set((state) => {
      const effect = state.effects.find((item) => item.id === id)
      if (!effect) return {}
      const definition = EFFECT_MAP[effect.type]
      const effects = state.effects.map((item) =>
        item.id === id ? { ...item, params: getDefaultParams(definition) } : item,
      )
      return { ...commit(state, effects, `reset:${id}`) }
    }),

  toggleEffect: (id) =>
    set((state) => {
      const effects = state.effects.map((effect) =>
        effect.id === id ? { ...effect, enabled: !effect.enabled } : effect,
      )
      return { ...commit(state, effects, `toggle:${id}`) }
    }),

  moveEffect: (id, direction) =>
    set((state) => {
      const index = state.effects.findIndex((effect) => effect.id === id)
      const target = index + direction
      if (index < 0 || target < 0 || target >= state.effects.length) return {}
      const effects = [...state.effects]
      const [item] = effects.splice(index, 1)
      effects.splice(target, 0, item)
      return { ...commit(state, effects, `move:${id}:${direction}`) }
    }),

  selectEffect: (id) => set({ selectedId: id }),

  setProjectName: (name) => set({ projectName: name }),

  setProjectId: (projectId) => set({ projectId }),

  setShowOriginal: (showOriginal) => set({ showOriginal }),

  setZoom: (zoom) => set({ zoom: clamp(zoom, 0.25, 3) }),

  applyPreset: (presetId) => {
    const preset = PRESET_MAP[presetId]
    if (!preset) return
    const effects = presetToEffects(preset)
    set((state) => ({
      ...commit(state, effects, `preset:${presetId}`, effects[0]?.id ?? null),
    }))
  },

  randomize: () => {
    const pool = [...EFFECT_DEFINITIONS]
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }
    const count = 2 + Math.floor(Math.random() * 3)
    const effects: EffectInstance[] = pool.slice(0, count).map((definition) => ({
      id: createId('fx'),
      type: definition.type,
      enabled: true,
      params: randomParams(definition.type),
    }))
    set((state) => ({
      ...commit(state, effects, `random:${Date.now()}`, effects[0]?.id ?? null),
    }))
  },

  resetStack: () =>
    set((state) => ({
      ...commit(state, [], `clear:${Date.now()}`, null),
    })),

  undo: () =>
    set((state) => {
      const previous = state.past[state.past.length - 1]
      if (!previous) return {}
      const effects = cloneEffects(previous.effects)
      return {
        effects,
        selectedId:
          previous.selectedId && effects.some((effect) => effect.id === previous.selectedId)
            ? previous.selectedId
            : (effects[0]?.id ?? null),
        past: state.past.slice(0, -1),
        future: [snapshot(state), ...state.future].slice(0, 60),
        lastTag: '',
        lastTagAt: 0,
      }
    }),

  redo: () =>
    set((state) => {
      const next = state.future[0]
      if (!next) return {}
      const effects = cloneEffects(next.effects)
      return {
        effects,
        selectedId:
          next.selectedId && effects.some((effect) => effect.id === next.selectedId)
            ? next.selectedId
            : (effects[0]?.id ?? null),
        past: [...state.past.slice(-59), snapshot(state)],
        future: state.future.slice(1),
        lastTag: '',
        lastTagAt: 0,
      }
    }),
}))
