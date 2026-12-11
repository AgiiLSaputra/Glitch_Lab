import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  leadingIcon?: ReactNode
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-acid-400 text-ink-950 hover:bg-acid-300 active:bg-acid-500 shadow-[0_0_24px_rgba(198,255,74,0.18)]',
  secondary:
    'border border-white/10 bg-ink-800 text-bone-100 hover:border-white/20 hover:bg-ink-700',
  ghost: 'text-bone-300 hover:bg-white/5 hover:text-bone-50',
  danger: 'border border-red-500/30 bg-red-500/10 text-red-300 hover:bg-red-500/20',
  outline: 'border border-acid-400/40 text-acid-300 hover:bg-acid-400/10',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-8 gap-1.5 px-3 text-xs',
  md: 'h-10 gap-2 px-4 text-sm',
  lg: 'h-12 gap-2.5 px-6 text-sm',
  icon: 'h-9 w-9 p-0',
}

export function buttonClasses(
  variant: ButtonVariant = 'secondary',
  size: ButtonSize = 'md',
  className?: string,
): string {
  return cn(
    'inline-flex cursor-pointer items-center justify-center rounded-lg font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-40',
    variants[variant],
    sizes[size],
    className,
  )
}
