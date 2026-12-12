import { ArrowLeft, Orbit } from 'lucide-react'
import { LinkButton } from '@/components/ui/LinkButton'

export function NotFound() {
  return (
    <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-4 py-20">
      <div
        className="grid-lines pointer-events-none absolute inset-0 opacity-50"
        aria-hidden="true"
      />
      <div className="relative max-w-lg text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-bone-500">
          Signal lost
        </p>
        <h1 className="animate-glitch-slice mt-4 font-mono text-7xl font-bold tracking-tighter text-acid-400 sm:text-9xl">
          404
        </h1>
        <p className="mt-4 text-lg font-semibold text-bone-50">Halaman ini glitch keluar frame.</p>
        <p className="mt-2 text-sm leading-relaxed text-bone-400">
          Route yang kamu minta tidak ada. Kembali ke lab dan rusak sesuatu yang benar-benar ada.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LinkButton
            to="/"
            variant="primary"
            leadingIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
          >
            Back home
          </LinkButton>
          <LinkButton
            to="/studio"
            variant="secondary"
            leadingIcon={<Orbit className="h-4 w-4" aria-hidden="true" />}
          >
            Open Studio
          </LinkButton>
        </div>
      </div>
    </div>
  )
}
