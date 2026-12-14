import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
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
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'relative py-5 text-[13px] font-medium tracking-tight transition-colors duration-150',
                  isActive ? 'text-bone-50' : 'text-bone-400 hover:text-bone-100',
                  isActive &&
                    'after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-acid-400',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {pathname !== '/studio' ? (
            <Link
              to="/studio"
              className="hidden items-center gap-1.5 rounded-[4px] bg-acid-400 px-3 py-2 text-[13px] font-semibold text-ink-950 transition-colors hover:bg-acid-300 sm:inline-flex"
            >
              Open Studio
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : null}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="cursor-pointer rounded-[4px] border border-white/15 p-2 text-bone-300 transition-colors hover:bg-white/5 hover:text-bone-50 lg:hidden"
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
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <div className="mx-auto grid w-full max-w-7xl gap-0.5 px-4 py-3 sm:px-6">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-[4px] px-3 py-2.5 text-sm font-medium transition-colors',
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
