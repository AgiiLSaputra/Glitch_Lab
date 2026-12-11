import { useState } from 'react'
import { Save } from 'lucide-react'
import { useStudioStore } from '@/store/studioStore'
import { toast } from '@/store/toastStore'
import { createStoredProject, saveProjectRecord } from '@/lib/projects'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'

interface SaveProjectModalProps {
  open: boolean
  onClose: () => void
}

export function SaveProjectModal({ open, onClose }: SaveProjectModalProps) {
  const image = useStudioStore((state) => state.image)
  const effects = useStudioStore((state) => state.effects)
  const projectName = useStudioStore((state) => state.projectName)
  const projectId = useStudioStore((state) => state.projectId)
  const setProjectName = useStudioStore((state) => state.setProjectName)
  const setProjectId = useStudioStore((state) => state.setProjectId)

  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    if (!image) {
      toast('Tambahkan gambar sebelum menyimpan project ini.', 'error')
      return
    }
    const finalName = projectName.trim() || 'Untitled experiment'
    setSaving(true)
    try {
      const record = createStoredProject(finalName, image, effects, projectId ?? undefined)
      await saveProjectRecord(record)
      setProjectName(record.name)
      setProjectId(record.id)
      toast('Project tersimpan lokal di perangkat ini.', 'success')
      onClose()
    } catch (error) {
      toast(
        error instanceof Error ? error.message : 'Gagal menyimpan. Project-mu tidak tersimpan.',
        'error',
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Save project"
      description="Project disimpan di browser ini dengan IndexedDB. Semuanya tetap di perangkat ini."
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => void handleSave()}
            disabled={saving || !image}
            leadingIcon={<Save className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            {saving ? 'Saving…' : projectId ? 'Update project' : 'Save project'}
          </Button>
        </>
      }
    >
      <label
        htmlFor="project-name"
        className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-bone-400"
      >
        Project name
      </label>
      <input
        id="project-name"
        type="text"
        value={projectName}
        maxLength={80}
        onChange={(event) => setProjectName(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') void handleSave()
        }}
        placeholder="Untitled experiment"
        className="w-full rounded-lg border border-white/10 bg-ink-950 px-3 py-2.5 text-sm text-bone-50 placeholder:text-bone-500 outline-none transition-colors focus:border-acid-400/60"
      />
      <p className="mt-3 text-[11px] leading-relaxed text-bone-500">
        Gambar sumber dikompres untuk penyimpanan lokal. Export PNG untuk salinan resolusi penuh
        dari hasil final.
      </p>
    </Modal>
  )
}
