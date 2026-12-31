import { useEffect, useRef } from 'react'
import styles from './Nav.module.css'
import { useLang } from '../context/LangContext'
import { useMotion } from '../motion'
import { HTML_LANG, PATHS, type Lang } from '../data/seo'

function SparklingLink() {
  const { lang } = useLang()
  const moving = useMotion()
  const linkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const link = linkRef.current
    if (!link || !moving) return

    let frame: number
    let t = 0

    const sparks = Array.from({ length: 4 }, () => {
      const el = document.createElement('span')
      el.className = styles.spark
      link.appendChild(el)
      return el
    })

    function animate() {
      t += 0.03
      sparks.forEach((spark, i) => {
        const angle = (t + i * (Math.PI / 2)) % (Math.PI * 2)
        const rx = link!.offsetWidth / 2 + 6
        const ry = link!.offsetHeight / 2 + 6
        const cx = link!.offsetWidth / 2
        const cy = link!.offsetHeight / 2
        const x = cx + Math.cos(angle) * rx
        const y = cy + Math.sin(angle) * ry
        const pulse = Math.sin(t * 2 + i) * 0.5 + 0.5
        spark.style.left = `${x - 1.5}px`
        spark.style.top = `${y - 1.5}px`
        spark.style.opacity = String(pulse * 0.8)
        spark.style.transform = `scale(${0.5 + pulse * 0.8})`
      })
      frame = requestAnimationFrame(animate)
    }

    animate()
    return () => {
      cancelAnimationFrame(frame)
      sparks.forEach(s => s.remove())
    }
  }, [moving])

  return (
    <div className={styles.secretWrap}>
      <a
        ref={linkRef}
        href="https://three-js-portfolio-kohl.vercel.app/"
        className={styles.secretLink}
        target="_blank"
        rel="noopener noreferrer"
        lang="en"
        aria-label="enter the room, my 3D portfolio (opens in a new tab)"
        style={{ position: 'relative', display: 'inline-block' }}
      >
        <span className={styles.secretArrow} aria-hidden="true">↳ </span>enter the room
      </a>

      {/* Visible under 640px only — see .secretNote in Nav.module.css */}
      <span className={styles.secretNote}>
        {lang === 'EN'
          ? 'better experience on laptop'
          : 'melhor experiência em computador'}
      </span>
    </div>
  )
}

/* A real link, so search engines can follow it. A normal click switches in place. */
function LangLink({ to, label }: { to: Lang; label: string }) {
  const { lang, setLang } = useLang()

  return (
    <a
      href={PATHS[to]}
      hrefLang={to.toLowerCase()}
      lang={HTML_LANG[to]}
      aria-label={`${to}, ${label}`}
      aria-current={lang === to ? 'page' : undefined}
      className={`${styles.lang} ${lang === to ? styles.active : ''}`}
      onClick={e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        setLang(to)
      }}
    >
      {to}
    </a>
  )
}

export default function Nav() {
  const { lang } = useLang()

  return (
    <header className={styles.nav}>
      <div className={styles.navLeft}>
        <div className={styles.logo}>LM</div>
        <SparklingLink />
      </div>

      <div className={styles.navRight}>
        <nav className={styles.langToggle} aria-label={lang === 'EN' ? 'Language' : 'Idioma'}>
          <LangLink to="EN" label="English" />
          <span className={styles.sep} aria-hidden="true">/</span>
          <LangLink to="PT" label="Português" />
        </nav>
      </div>
    </header>
  )
}