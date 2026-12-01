import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'solid' | 'outline' | 'blush' | 'ghost-light'

const styles: Record<Variant, string> = {
  solid: 'bg-ink text-porcelain hover:bg-ink-soft',
  outline: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-porcelain',
  blush: 'bg-blush text-ink hover:bg-blush-soft',
  'ghost-light': 'border border-porcelain/30 text-porcelain hover:border-porcelain hover:bg-porcelain hover:text-ink',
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
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[0.92rem] font-medium transition-colors duration-200 ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      {icon && <span>{icon}</span>}
    </a>
  )
}
