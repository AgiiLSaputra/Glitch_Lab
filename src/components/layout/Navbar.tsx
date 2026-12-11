import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { cn } from '@/lib/utils'

const links = [
  { to: '/studio', label: 'Studio' },
  { to: '/generative', label: 'Generative' },
  { to: '/presets', label: 'Presets' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink-950/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-200',
                  isActive
                    ? 'bg-white/5 text-acid-300'
                    : 'text-bone-400 hover:bg-white/5 hover:text-bone-100',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/studio"
            className="hidden items-center gap-1.5 rounded-lg bg-acid-400 px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-acid-300 sm:inline-flex"
          >
            Open Studio
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="cursor-pointer rounded-lg border border-white/10 p-2 text-bone-300 transition-colors hover:bg-white/5 hover:text-bone-50 lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-white/5 lg:hidden"
          >
            <div className="mx-auto grid w-full max-w-7xl gap-1 px-4 py-3 sm:px-6">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-3 py-2.5 font-mono text-xs uppercase tracking-[0.18em] transition-colors',
                      isActive
                        ? 'bg-white/5 text-acid-300'
                        : 'text-bone-300 hover:bg-white/5 hover:text-bone-50',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
