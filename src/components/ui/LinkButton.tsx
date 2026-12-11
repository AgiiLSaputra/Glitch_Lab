import type { ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { buttonClasses, type ButtonProps } from './buttonStyles'

interface LinkButtonProps extends LinkProps {
  variant?: ButtonProps['variant']
  size?: ButtonProps['size']
  leadingIcon?: ReactNode
}

export function LinkButton({
  variant,
  size,
  leadingIcon,
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      {leadingIcon}
      {children}
    </Link>
  )
}
