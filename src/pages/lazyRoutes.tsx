import { lazy, Suspense, type ReactNode } from 'react'

export const Home = lazy(() => import('./Home').then((module) => ({ default: module.Home })))
export const Studio = lazy(() => import('./Studio').then((module) => ({ default: module.Studio })))
export const GenerativeLab = lazy(() =>
  import('./GenerativeLab').then((module) => ({ default: module.GenerativeLab })),
)
export const PresetsPage = lazy(() =>
  import('./PresetsPage').then((module) => ({ default: module.PresetsPage })),
)
export const ProjectsPage = lazy(() =>
  import('./ProjectsPage').then((module) => ({ default: module.ProjectsPage })),
)
export const AboutPage = lazy(() =>
  import('./AboutPage').then((module) => ({ default: module.AboutPage })),
)
export const NotFound = lazy(() =>
  import('./NotFound').then((module) => ({ default: module.NotFound })),
)

export function Page({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-[60vh] place-items-center" role="status" aria-live="polite">
          <p className="animate-pulse font-mono text-[10px] uppercase tracking-[0.24em] text-bone-500">
            Loading signal…
          </p>
        </div>
      }
    >
      {children}
    </Suspense>
  )
}
