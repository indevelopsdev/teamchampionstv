import styles from './FeatureBand.module.css'

const FEATURES = [
  {
    n: '01',
    title: 'Te sigue a todos lados',
    body: 'Mueve el cursor por la pantalla: Cub gira la mirada y te observa donde estés. Pruébalo arriba.',
  },
  {
    n: '02',
    title: 'Pixel, puro estilo',
    body: 'Construido pixel a pixel con la paleta de la marca: azul eléctrico, violeta arena y rosa de impacto.',
  },
  {
    n: '03',
    title: 'La cara del equipo',
    body: 'Cub aparece en outros, miniaturas, stickers y avatares.',
  },
]

export function FeatureBand() {
  return (
    <section id="about" className={styles.band}>
      <div className={styles.feats}>
        {FEATURES.map((feature) => (
          <div key={feature.n} className={styles.feat}>
            <div className={styles.n}>{feature.n}</div>
            <h3 className={styles.title}>{feature.title}</h3>
            <p className={styles.body}>{feature.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
