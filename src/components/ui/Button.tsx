import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'solid' | 'outline' | 'blush' | 'light' | 'ghost-light'

const styles: Record<Variant, string> = {
  solid: 'bg-ink text-porcelain hover:bg-rose',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-porcelain',
  blush: 'bg-blush text-ink hover:bg-porcelain',
  light: 'bg-porcelain text-ink hover:bg-blush',
  'ghost-light': 'border border-porcelain/70 text-porcelain hover:bg-porcelain hover:text-ink',
}

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  icon?: ReactNode
  external?: boolean
}

export function ButtonLink({ variant = 'solid', icon, external, className = '', children, ...rest }: Props) {
  return (
    <a
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
      className={`caps inline-flex min-h-13 items-center justify-center gap-2.5 px-7 transition-colors duration-300 ${styles[variant]} ${className}`}
    >
      {children}
      {icon}
    </a>
  )
}
