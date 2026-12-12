import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FolderOpen,
  HardDrive,
  Loader2,
  Plus,
  RefreshCw,
  Trash2,
  TriangleAlert,
} from 'lucide-react'
import { deleteProjectRecord, listProjectRecords, type StoredProject } from '@/lib/projects'
import { useStudioStore } from '@/store/studioStore'
import { toast } from '@/store/toastStore'
import { formatRelativeDate } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { LinkButton } from '@/components/ui/LinkButton'
import { Modal } from '@/components/ui/Modal'

function storageErrorMessage(cause: unknown): string {
  return cause instanceof Error ? cause.message : 'Tidak bisa membaca penyimpanan project lokal.'
}

export function ProjectsPage() {
  const navigate = useNavigate()
  const loadStoredProject = useStudioStore((state) => state.openProject)

  const [records, setRecords] = useState<StoredProject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [openingId, setOpeningId] = useState<string | null>(null)
  const [pendingDelete, setPendingDelete] = useState<StoredProject | null>(null)
  const [deleting, setDeleting] = useState(false)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setRecords(await listProjectRecords())
    } catch (cause) {
      setError(storageErrorMessage(cause))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    listProjectRecords()
      .then((loaded) => {
        if (!active) return
        setRecords(loaded)
        setError(null)
      })
      .catch((cause) => {
        if (active) setError(storageErrorMessage(cause))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const handleOpen = async (project: StoredProject) => {
    setOpeningId(project.id)
    try {
      await loadStoredProject(project)
      navigate('/studio')
      toast(`${project.name} dimuat ke Studio.`)
    } catch (cause) {
      toast(cause instanceof Error ? cause.message : 'Tidak bisa membuka project itu.', 'error')
    } finally {
      setOpeningId(null)
    }
  }

  const handleDelete = async () => {
    if (!pendingDelete) return
    setDeleting(true)
    try {
      await deleteProjectRecord(pendingDelete.id)
      setPendingDelete(null)
      await refresh()
      toast('Project dihapus dari perangkat ini.')
    } catch (cause) {
      toast(cause instanceof Error ? cause.message : 'Tidak bisa menghapus project itu.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="relative">
      <div
        className="grid-lines pointer-events-none absolute inset-x-0 top-0 h-72 opacity-40"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-acid-400">
              Local library
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-bone-50 sm:text-5xl">
              My Projects
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-bone-400 sm:text-base">
              Eksperimen yang tersimpan di browser ini. Gambar sumber dan effect stack disimpan
              dengan IndexedDB, bukan di server.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => void refresh()}
              disabled={loading}
              leadingIcon={
                <RefreshCw
                  className={loading ? 'h-4 w-4 animate-spin' : 'h-4 w-4'}
                  aria-hidden="true"
                />
              }
            >
              Refresh
            </Button>
            <LinkButton
              to="/studio"
              variant="primary"
              leadingIcon={<Plus className="h-4 w-4" aria-hidden="true" />}
            >
              New experiment
            </LinkButton>
          </div>
        </div>

        <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-white/5 bg-ink-900/60 px-4 py-3">
          <HardDrive className="mt-0.5 h-4 w-4 shrink-0 text-bone-400" aria-hidden="true" />
          <p className="text-[12px] leading-relaxed text-bone-500">
            Project hanya ada di browser dan perangkat ini. Menghapus site data atau memakai private
            mode akan menghilangkannya. Export gambarnya untuk salinan permanen.
          </p>
        </div>

        {loading ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl border border-white/5 bg-ink-900/40"
              >
                <div className="aspect-[8/5] animate-pulse bg-ink-800" />
                <div className="space-y-2 p-4">
                  <div className="h-4 w-1/2 animate-pulse rounded bg-ink-800" />
                  <div className="h-3 w-3/4 animate-pulse rounded bg-ink-800/70" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="mt-10 rounded-2xl border border-red-500/25 bg-red-500/5 p-8 text-center">
            <TriangleAlert className="mx-auto h-6 w-6 text-red-300" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-bone-50">Storage tidak tersedia</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-bone-400">{error}</p>
            <Button variant="secondary" size="sm" className="mt-5" onClick={() => void refresh()}>
              Try again
            </Button>
          </div>
        ) : records.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-white/10 bg-ink-900/40 px-6 py-16 text-center">
            <FolderOpen className="mx-auto h-7 w-7 text-bone-500" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-semibold text-bone-50">
              Belum ada eksperimen tersimpan
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-bone-400">
              Buat sesuatu di Studio dan tekan Save. Hasilnya akan muncul di sini lengkap dengan
              preview komposisi final.
            </p>
            <LinkButton
              to="/studio"
              variant="primary"
              className="mt-6"
              leadingIcon={<Plus className="h-4 w-4" aria-hidden="true" />}
            >
              Start an experiment
            </LinkButton>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {records.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index, 6) * 0.04 }}
                className="group overflow-hidden rounded-2xl border border-white/5 bg-ink-900/60 transition-colors hover:border-white/15"
              >
                <button
                  type="button"
                  onClick={() => void handleOpen(project)}
                  className="relative block aspect-[8/5] w-full cursor-pointer overflow-hidden bg-ink-950"
                  aria-label={`Open ${project.name}`}
                >
                  <img
                    src={project.thumbnail}
                    alt={`Preview of ${project.name}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
                  {openingId === project.id ? (
                    <span className="absolute inset-0 grid place-items-center bg-ink-950/60">
                      <Loader2 className="h-5 w-5 animate-spin text-acid-300" aria-hidden="true" />
                    </span>
                  ) : null}
                </button>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="truncate text-sm font-semibold text-bone-50">
                        {project.name}
                      </h2>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bone-500">
                        {formatRelativeDate(project.updatedAt)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPendingDelete(project)}
                      className="cursor-pointer rounded-md p-1.5 text-bone-500 transition-colors hover:bg-red-500/10 hover:text-red-300"
                      aria-label={`Delete ${project.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <span className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-bone-400">
                      {project.config.canvas.width} × {project.config.canvas.height}
                    </span>
                    <span className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-bone-400">
                      {project.config.effects.length} effects
                    </span>
                  </div>

                  <div className="mt-3 flex gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="flex-1"
                      onClick={() => void handleOpen(project)}
                      disabled={openingId === project.id}
                    >
                      Open project
                    </Button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <Modal
        open={pendingDelete !== null}
        onClose={() => setPendingDelete(null)}
        title="Delete project?"
        description={
          pendingDelete
            ? `"${pendingDelete.name}" akan dihapus dari browser ini. Tindakan ini tidak bisa dibatalkan.`
            : undefined
        }
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setPendingDelete(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => void handleDelete()}
              disabled={deleting}
              leadingIcon={<Trash2 className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              {deleting ? 'Deleting…' : 'Delete project'}
            </Button>
          </>
        }
      >
        <p className="text-[12px] leading-relaxed text-bone-500">
          Export gambar finalnya dulu kalau ingin menyimpan salinan. Konfigurasi project tidak bisa
          dipulihkan setelah dihapus.
        </p>
      </Modal>
    </div>
  )
}
