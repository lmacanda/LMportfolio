import { useState } from 'react'
import styles from './StackSection.module.css'

const STACK = [
  'React', 'TypeScript', 'Next.js',
  'Mapbox GL', 'Three.js', 'Supabase',
  'OpenAI API', 'Python', 'Git',
  'Data Visualization', 'Recharts', 'Cheerio',
]

const CERTS = [
  { label: 'Frontend Development', done: true },
  { label: 'Data Science', done: true },
  { label: 'AI Integration — in progress', done: false },
]

export default function StackSection() {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section className={styles.section} aria-labelledby="stack">
      <div className={styles.sectionLabel}>
        <div className={styles.labelLine} />
        <h2 id="stack" className={styles.labelText}>Stack</h2>
      </div>

      <ul className={styles.stackGrid}>
        {STACK.map((item, i) => (
          <li
            key={item}
            className={`${styles.stackItem} ${hovered === i ? styles.hovered : ''}`}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            {hovered === i && <span className={styles.cursorDot} aria-hidden="true" />}
            {item}
          </li>
        ))}
      </ul>

      <ul className={styles.certRow}>
        {CERTS.map(cert => (
          <li key={cert.label} className={styles.cert}>
            <span className={`${styles.certDot} ${!cert.done ? styles.wip : ''}`} aria-hidden="true" />
            {cert.label}
          </li>
        ))}
      </ul>
    </section>
  )
}