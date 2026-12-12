import { useNavigate } from 'react-router-dom'
import type { Preset } from '@/engine/presets'
import { createDemoArtwork } from '@/lib/demoArtwork'
import { useStudioStore } from '@/store/studioStore'
import { toast } from '@/store/toastStore'

export function useApplyPreset() {
  const navigate = useNavigate()
  const applyPreset = useStudioStore((state) => state.applyPreset)
  const loadCanvas = useStudioStore((state) => state.loadCanvas)

  return async (preset: Preset, variant = 0) => {
    try {
      if (!useStudioStore.getState().image) {
        await loadCanvas(createDemoArtwork(1600, 1000, variant), 'Demo artwork.png')
      }
      applyPreset(preset.id)
      navigate('/studio')
      toast(`${preset.name} diterapkan. Atur parameternya supaya benar-benar jadi milikmu.`)
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Tidak bisa menerapkan preset itu.', 'error')
    }
  }
}
