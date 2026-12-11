import { cn } from '@/lib/utils'

interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  description?: string
  className?: string
  disabled?: boolean
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
  className,
  disabled,
}: ToggleProps) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-center justify-between gap-3 text-sm',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      <span className="min-w-0">
        <span className="block font-medium text-bone-100">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-xs text-bone-400">{description}</span>
        ) : null}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative h-5 w-9 shrink-0 cursor-pointer rounded-full border transition-colors duration-200',
          checked ? 'border-acid-400/60 bg-acid-400/20' : 'border-white/10 bg-ink-800',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 h-3.5 w-3.5 rounded-full transition-all duration-200',
            checked ? 'left-[18px] bg-acid-400' : 'left-0.5 bg-bone-400',
          )}
        />
      </button>
    </label>
  )
}
