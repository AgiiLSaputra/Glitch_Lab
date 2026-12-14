import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

interface LogoProps {
  compact?: boolean
  className?: string
}

export function Logo({ compact = false, className }: LogoProps) {
  return (
    <Link
      to="/"
      className={cn('group flex items-center gap-2.5', className)}
      aria-label="Glitch Lab home"
    >
      <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-[3px] border border-white/15 bg-ink-900">
        <span className="absolute left-1 h-[3px] w-5 -translate-y-2 bg-acid-400 transition-transform duration-300 group-hover:-translate-y-2.5" />
        <span className="absolute left-2 h-[3px] w-5 bg-neon-500 transition-transform duration-300 group-hover:translate-x-0.5" />
        <span className="absolute left-1 h-[3px] w-4 translate-y-2 bg-acid-400/80 transition-transform duration-300 group-hover:translate-y-2.5" />
      </span>
      {!compact ? (
        <span className="text-sm font-bold tracking-[0.12em] text-bone-50">
          GLITCH<span className="text-acid-400">LAB</span>
        </span>
      ) : null}
    </Link>
  )
}
