import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useStudioStore } from '@/store/studioStore'
import { Toolbar } from '@/components/studio/Toolbar'
import { EffectLibrary } from '@/components/studio/EffectLibrary'
import { EffectStack } from '@/components/studio/EffectStack'
import { PropertiesPanel } from '@/components/studio/PropertiesPanel'
import { CanvasStage } from '@/components/studio/CanvasStage'
import { cn } from '@/lib/utils'

type MobilePanel = 'effects' | 'properties' | null

export function Studio() {
  const [mobilePanel, setMobilePanel] = useState<MobilePanel>(null)
  const undo = useStudioStore((state) => state.undo)
  const redo = useStudioStore((state) => state.redo)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobilePanel(null)
      const target = event.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return
      const modifier = event.ctrlKey || event.metaKey
      if (!modifier) return
      const key = event.key.toLowerCase()
      if (key === 'z') {
        event.preventDefault()
        if (event.shiftKey) redo()
        else undo()
      } else if (key === 'y') {
        event.preventDefault()
        redo()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [undo, redo])

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (query.matches) setMobilePanel(null)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return (
    <div className="flex h-[calc(100dvh-4rem)] min-h-[540px] flex-col bg-ink-950">
      <Toolbar
        onOpenEffects={() => setMobilePanel('effects')}
        onOpenProperties={() => setMobilePanel('properties')}
      />

      <div className="relative flex min-h-0 flex-1">
        <aside className="hidden w-[268px] shrink-0 overflow-hidden border-r border-white/5 bg-ink-900/40 lg:block">
          <EffectLibrary />
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <CanvasStage />
        </section>

        <aside className="hidden w-[336px] shrink-0 flex-col overflow-hidden border-l border-white/5 bg-ink-900/40 lg:flex">
          <EffectStack />
          <PropertiesPanel />
        </aside>

        <AnimatePresence>
          {mobilePanel ? (
            <motion.div
              key="studio-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-0 z-30 bg-black/60 lg:hidden"
              onClick={() => setMobilePanel(null)}
              aria-hidden="true"
            />
          ) : null}

          {mobilePanel ? (
            <motion.aside
              key="studio-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={mobilePanel === 'effects' ? 'Effects library' : 'Stack and properties'}
              initial={{ x: mobilePanel === 'effects' ? -48 : 48, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: mobilePanel === 'effects' ? -48 : 48, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={cn(
                'absolute inset-y-0 z-40 flex w-[min(360px,90vw)] flex-col overflow-hidden border-white/10 bg-ink-900 lg:hidden',
                mobilePanel === 'effects' ? 'left-0 border-r' : 'right-0 border-l',
              )}
            >
              <div className="flex items-center justify-between border-b border-white/5 px-3 py-2.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-400">
                  {mobilePanel === 'effects' ? 'Effects' : 'Stack & properties'}
                </p>
                <button
                  type="button"
                  onClick={() => setMobilePanel(null)}
                  className="cursor-pointer rounded-lg p-1.5 text-bone-400 transition-colors hover:bg-white/5 hover:text-bone-100"
                  aria-label="Close panel"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-hidden">
                {mobilePanel === 'effects' ? (
                  <EffectLibrary />
                ) : (
                  <div className="flex h-full flex-col">
                    <EffectStack />
                    <PropertiesPanel />
                  </div>
                )}
              </div>
            </motion.aside>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  )
}
