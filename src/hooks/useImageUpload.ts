import { useRef, useState } from 'react'
import { useStudioStore } from '@/store/studioStore'
import { toast } from '@/store/toastStore'

export function useImageUpload() {
  const loadFile = useStudioStore((state) => state.loadFile)
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)

  const openPicker = () => inputRef.current?.click()

  const handleFile = async (file: File | null | undefined) => {
    if (!file || busy) return
    setBusy(true)
    try {
      await loadFile(file)
      toast('Gambar dimuat. Mulai tumpuk efek.', 'success')
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Tidak bisa memuat gambar itu.', 'error')
    } finally {
      setBusy(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return { inputRef, openPicker, handleFile, busy }
}
