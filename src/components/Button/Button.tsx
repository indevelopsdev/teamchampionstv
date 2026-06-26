import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.css'

type Variant = 'yt' | 'tt' | 'ghost' | 'gradient'
type Size = 'sm' | 'lg'

type CommonProps = {
  variant: Variant
  size?: Size
  children: ReactNode
}

type ButtonAsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type ButtonAsAnchor = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

type ButtonProps = ButtonAsButton | ButtonAsAnchor

function VariantIcon({ variant }: { variant: Variant }) {
  if (variant === 'yt') return <span className={styles.ytIcon} />
  if (variant === 'tt') return <span className={styles.ttIcon}>♪</span>
  return null
}

export function Button({ variant, size = 'sm', className, children, ...rest }: ButtonProps) {
  const classes = [styles.btn, styles[variant], styles[size], className].filter(Boolean).join(' ')

  if (rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        <VariantIcon variant={variant} />
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      <VariantIcon variant={variant} />
      {children}
    </button>
  )
}
