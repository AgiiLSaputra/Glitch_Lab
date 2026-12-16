import { beforeEach, describe, expect, it, vi } from 'vitest'

const { loadImageElementMock } = vi.hoisted(() => ({ loadImageElementMock: vi.fn() }))

vi.mock('@/lib/image', () => ({ loadImageElement: loadImageElementMock }))

import { useStudioStore } from './studioStore'

const fakeImage = { naturalWidth: 1600, naturalHeight: 1000 } as HTMLImageElement
const fakeCanvas = {
  toDataURL: () => 'data:image/png;base64,AAAA',
} as unknown as HTMLCanvasElement

describe('studio handoff', () => {
  beforeEach(() => {
    loadImageElementMock.mockReset()
    loadImageElementMock.mockResolvedValue(fakeImage)
    useStudioStore.getState().clearCanvas()
  })

  it('loads a generated canvas as a fresh project source', async () => {
    useStudioStore.getState().setProjectName('Project sebelumnya')

    await useStudioStore.getState().loadCanvas(fakeCanvas, 'Generated particles 4821.png')

    const state = useStudioStore.getState()
    expect(loadImageElementMock).toHaveBeenCalledWith('data:image/png;base64,AAAA')
    expect(state.image).toBe(fakeImage)
    expect(state.imageName).toBe('Generated particles 4821.png')
    expect(state.imageSize).toEqual({ width: 1600, height: 1000 })
    expect(state.projectName).toBe('Generated particles 4821')
    expect(state.projectId).toBeNull()
    expect(state.zoom).toBe(1)
  })

  it('keeps the current effect stack when a generated canvas arrives', async () => {
    useStudioStore.getState().addEffect('rgb-split')

    await useStudioStore.getState().loadCanvas(fakeCanvas, 'Generated orbits 12.png')

    expect(useStudioStore.getState().effects).toHaveLength(1)
    expect(useStudioStore.getState().effects[0].type).toBe('rgb-split')
  })
})
