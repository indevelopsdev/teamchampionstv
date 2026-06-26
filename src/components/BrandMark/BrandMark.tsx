import { useId } from 'react'
import styles from './BrandMark.module.css'

const TC_HEX = '100,8 184,56 184,168 100,216 16,168 16,56'
const TC_STAR = '100,50 105.9,65.9 122.8,66.6 109.5,77.1 114.1,93.4 100,84 85.9,93.4 90.5,77.1 77.2,66.6 94.1,65.9'

type BrandMarkProps = {
  subtitle?: string
  size?: number
}

export function BrandMark({ subtitle, size = 34 }: BrandMarkProps) {
  const uid = useId().replace(/:/g, '')

  return (
    <a className={styles.logo} href="#top">
      <span className={styles.disc} style={{ width: size, height: size }}>
        <span className={styles.discRing} />
        <span className={styles.discBand} />
        <svg viewBox="0 0 200 224" className={styles.shield} aria-hidden="true">
          <defs>
            <linearGradient id={uid} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="var(--tc-g1)" />
              <stop offset="0.5" stopColor="var(--tc-g2)" />
              <stop offset="1" stopColor="var(--tc-g3)" />
            </linearGradient>
          </defs>
          <polygon fill="var(--tc-void)" points={TC_HEX} />
          <polygon fill="var(--tc-gold)" points={TC_STAR} />
          <text fill="var(--tc-frost)" x="100" y="172" textAnchor="middle" className={styles.letters}>
            TC
          </text>
          <polygon fill="none" stroke={`url(#${uid})`} strokeWidth="9" strokeLinejoin="round" points={TC_HEX} />
        </svg>
      </span>
      <div>
        <b className={styles.name}>Team Champions</b>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </div>
    </a>
  )
}
