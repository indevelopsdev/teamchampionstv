import { BrandMark } from '../../components/BrandMark/BrandMark'
import { Button } from '../../components/Button/Button'
import { CubMascot } from '../../components/CubMascot/CubMascot'
import { FeatureBand } from '../../components/FeatureBand/FeatureBand'
import { SocialIcon } from '../../components/SocialIcon/SocialIcon'
import styles from './Home.module.css'

const YOUTUBE_URL = 'https://www.youtube.com/@teamchampionstv'
const TIKTOK_URL = 'https://www.tiktok.com/@teamchampionstv'
const X_URL = 'https://x.com/teamchampionstv'

export function Home() {
  return (
    <div>
      <div className={styles.grain} />

      <header className={styles.header}>
        <div className={[styles.wrap, styles.hd].join(' ')}>
          <BrandMark subtitle="Cub · TV" />
          <nav className={styles.nav}>
            <a className={styles.navLink} href="#about">
              El canal
            </a>
            <a className={styles.navLink} href="#about">
              La mascota
            </a>
            <Button variant="gradient" href={YOUTUBE_URL} target="_blank" rel="noreferrer">
              Únete
            </Button>
          </nav>
        </div>
      </header>

      <main id="top" className={styles.wrap}>
        <section className={styles.hero}>
          <p className={styles.kicker}>
            Conoce a <b className={styles.kickerAccent}>Cub</b> · la mascota oficial
          </p>

          <CubMascot />

          <div className={styles.word}>
            <span className={styles.wordTeam}>TEAM</span>
            <span className={styles.wordChampions}>CHAMPIONS</span>
          </div>

          <p className={styles.tag}>
            El equipo donde cada partida cuenta. Síguenos para los mejores momentos, retos y gameplays — con Cub
            vigilando cada movimiento.
          </p>
          <p className={styles.handle}>
            <b className={styles.handleAccent}>@TeamChampionsTV</b>
          </p>

          <div className={styles.cta}>
            <SocialIcon platform="youtube" href={YOUTUBE_URL} />
            <SocialIcon platform="tiktok" href={TIKTOK_URL} />
            <SocialIcon platform="x" href={X_URL} />
          </div>

          <div className={styles.scrollcue}>
            <span>Conoce a Cub</span>
            <span className={styles.scrollLine} />
          </div>
        </section>
      </main>

      <FeatureBand />

      <footer className={styles.wrap}>
        <div className={styles.footerRow}>
          <BrandMark />
          <small className={styles.copy}>© 2026 Team Champions · @TeamChampionsTV</small>
        </div>
      </footer>
    </div>
  )
}
