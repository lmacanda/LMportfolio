import { useEffect, useRef, useState } from 'react'
import styles from './ProjectFrame.module.css'
import { useLang } from '../context/LangContext'
import { useMotion } from '../motion'
import { liveLabel, type Project, type Tile } from '../data/projects'

interface Dot { x: number; y: number; vx: number; vy: number; r: number; o: number; color: string }

function CornerDots() {
  const moving = useMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dotsRef = useRef<Dot[]>([])
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const W = canvas.width = COLS * GRID_SIZE
    const H = canvas.height = ROWS * GRID_SIZE

    const colors = ['rgba(0,229,160,', 'rgba(155,79,150,']
    if (!dotsRef.current.length) dotsRef.current = Array.from({ length: 7 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 2 + 1.5,
      o: Math.random() * 0.5 + 0.4,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))

    function draw() {
      if (!ctx) return
      ctx.clearRect(0, 0, W, H)
      const dots = dotsRef.current
      for (const d of dots) {
        if (moving) { d.x += d.vx; d.y += d.vy }
        if (d.x < 0 || d.x > W) d.vx *= -1
        if (d.y < 0 || d.y > H) d.vy *= -1
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = `${d.color}${d.o})`
        ctx.fill()
      }
      if (moving) rafRef.current = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(rafRef.current)
  }, [moving])

  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
}

const GRID_SIZE = 22
const COLS = 5
const ROWS = 4

function CornerDetail() {
  const w = COLS * GRID_SIZE
  const h = ROWS * GRID_SIZE
  return (
    <div className={styles.cornerDetail} aria-hidden="true" style={{ width: w, height: h }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 200 160"
        preserveAspectRatio="xMaxYMin meet"
        style={{ position: 'absolute', inset: 0 }}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="cFade" cx="100%" cy="0%" r="90%">
            <stop offset="0%"   stopColor="white" />
            <stop offset="100%" stopColor="black" />
          </radialGradient>
          <mask id="cMask">
            <rect width="200" height="160" fill="url(#cFade)" />
          </mask>
        </defs>

        <g mask="url(#cMask)">
          <line x1="188" y1="0"  x2="191" y2="72"  stroke="rgba(0,229,160,0.55)" strokeWidth="0.5" />
          <line x1="164" y1="0"  x2="166" y2="96"  stroke="rgba(0,229,160,0.5)"  strokeWidth="0.5" />
          <line x1="139" y1="0"  x2="140" y2="117" stroke="rgba(0,229,160,0.45)" strokeWidth="0.5" />
          <line x1="112" y1="14" x2="112" y2="138" stroke="rgba(0,229,160,0.4)"  strokeWidth="0.5" />
          <line x1="89"  y1="0"  x2="88"  y2="160" stroke="rgba(0,229,160,0.4)"  strokeWidth="0.5" />
          <line x1="63"  y1="32" x2="61"  y2="160" stroke="rgba(0,229,160,0.35)" strokeWidth="0.5" />
          <line x1="42"  y1="51" x2="38"  y2="160" stroke="rgba(0,229,160,0.3)"  strokeWidth="0.5" />
          <line x1="18"  y1="72" x2="12"  y2="160" stroke="rgba(0,229,160,0.2)"  strokeWidth="0.5" />

          <line x1="112" y1="11"  x2="200" y2="8"   stroke="rgba(0,229,160,0.55)" strokeWidth="0.5" />
          <line x1="63"  y1="32"  x2="200" y2="30"  stroke="rgba(0,229,160,0.5)"  strokeWidth="0.5" />
          <line x1="42"  y1="50"  x2="200" y2="49"  stroke="rgba(0,229,160,0.45)" strokeWidth="0.5" />
          <line x1="18"  y1="72"  x2="200" y2="72"  stroke="rgba(0,229,160,0.4)"  strokeWidth="0.5" />
          <line x1="0"   y1="96"  x2="164" y2="97"  stroke="rgba(0,229,160,0.3)"  strokeWidth="0.5" />
          <line x1="0"   y1="117" x2="112" y2="119" stroke="rgba(0,229,160,0.22)" strokeWidth="0.5" />
          <line x1="0"   y1="138" x2="63"  y2="141" stroke="rgba(0,229,160,0.15)" strokeWidth="0.5" />

          <line x1="139" y1="0"  x2="200" y2="44"  stroke="rgba(155,79,150,0.22)" strokeWidth="0.5" />
          <line x1="89"  y1="11" x2="200" y2="85"  stroke="rgba(155,79,150,0.16)" strokeWidth="0.5" />
          <line x1="18"  y1="72" x2="89"  y2="160" stroke="rgba(155,79,150,0.1)"  strokeWidth="0.5" />

          <circle cx="188" cy="11"  r="1.2" fill="rgba(0,229,160,0.9)"  />
          <circle cx="164" cy="11"  r="1.5" fill="rgba(0,229,160,0.85)" />
          <circle cx="164" cy="32"  r="1.2" fill="rgba(0,229,160,0.8)"  />
          <circle cx="139" cy="32"  r="1.8" fill="rgba(0,229,160,0.85)" />
          <circle cx="139" cy="50"  r="1.2" fill="rgba(0,229,160,0.7)"  />
          <circle cx="112" cy="50"  r="1.5" fill="rgba(0,229,160,0.65)" />
          <circle cx="112" cy="72"  r="1.2" fill="rgba(0,229,160,0.6)"  />
          <circle cx="89"  cy="32"  r="1.2" fill="rgba(0,229,160,0.55)" />
          <circle cx="89"  cy="72"  r="1.5" fill="rgba(0,229,160,0.5)"  />
          <circle cx="63"  cy="72"  r="1.2" fill="rgba(0,229,160,0.4)"  />
          <circle cx="63"  cy="96"  r="1.5" fill="rgba(0,229,160,0.35)" />
          <circle cx="42"  cy="96"  r="1.2" fill="rgba(0,229,160,0.3)"  />

          <circle cx="139" cy="11"  r="1.5" fill="rgba(155,79,150,0.8)"  />
          <circle cx="112" cy="32"  r="1.2" fill="rgba(155,79,150,0.6)"  />
          <circle cx="89"  cy="50"  r="1.5" fill="rgba(155,79,150,0.5)"  />
          <circle cx="63"  cy="117" r="1.0" fill="rgba(155,79,150,0.3)"  />

          <circle cx="152" cy="22"  r="0.8" fill="rgba(0,229,160,0.4)"   />
          <circle cx="101" cy="61"  r="0.8" fill="rgba(0,229,160,0.3)"   />
          <circle cx="175" cy="58"  r="0.8" fill="rgba(0,229,160,0.25)"  />
          <circle cx="78"  cy="108" r="0.8" fill="rgba(155,79,150,0.25)" />
        </g>
      </svg>

      <CornerDots />
    </div>
  )
}

/* ── Enlarged view: native <dialog>, so Esc and focus are handled for us ── */
function Lightbox({ tile, project, onClose }: { tile: Tile; project: Project; onClose: () => void }) {
  const { lang } = useLang()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = overflow }
  }, [])

  return (
    <dialog
      ref={ref}
      className={styles.lightbox}
      aria-label={project.label}
      onClose={onClose}
      onClick={e => { if (e.target === ref.current) ref.current?.close() }}
    >
      <div className={styles.lightboxInner}>
        <div className={styles.lightboxBar}>
          <span>{project.label}</span>
          <button type="button" className={styles.lightboxClose} onClick={() => ref.current?.close()}>
            {lang === 'EN' ? 'Close' : 'Fechar'}
          </button>
        </div>
        <img src={tile.src} alt={tile.alt[lang]} className={styles.lightboxImg} />
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.lightboxLink}
          aria-label={liveLabel(project.label, lang)}
        >
          {lang === 'EN' ? 'View live →' : 'Ver projeto →'}
        </a>
      </div>
    </dialog>
  )
}

function Tiles({ tiles, eager, onOpen }: { tiles: Tile[]; eager?: boolean; onOpen: (tile: Tile) => void }) {
  const { lang } = useLang()

  return (
    <>
      {tiles.map(tile => (
        <button
          key={tile.src}
          type="button"
          className={styles.tile}
          aria-haspopup="dialog"
          onClick={() => onOpen(tile)}
        >
          {/* lazy: the bento that is hidden at this screen size is never downloaded */}
          <img
            src={tile.src}
            alt={tile.alt[lang]}
            width={tile.width}
            height={tile.height}
            loading={eager ? 'eager' : 'lazy'}
            style={{ objectPosition: tile.focus }}
          />
        </button>
      ))}
    </>
  )
}

interface ProjectImageProps {
  project: Project
  /** Load the images straight away: only for the project at the top of the page. */
  eager?: boolean
}

export default function ProjectImage({ project, eager }: ProjectImageProps) {
  const { lang } = useLang()
  const [openTile, setOpenTile] = useState<Tile | null>(null)

  return (
    <div className={styles.imageSide}>
      <CornerDetail />

      <div className={`${styles.bento} ${styles[project.layout]} ${project.phoneTiles ? styles.notOnPhone : ''}`}>
        <Tiles tiles={project.tiles} eager={eager} onOpen={setOpenTile} />
      </div>

      {project.phoneTiles && (
        <div className={`${styles.bento} ${styles.phoneOnly}`}>
          <Tiles tiles={project.phoneTiles} onOpen={setOpenTile} />
        </div>
      )}

      <div className={styles.stackFooter}>
        <span className={styles.coordLabel}>{project.coords}</span>
        {project.inProgress && (
          <span className={styles.viewBtn}>
            {lang === 'EN' ? 'In progress' : 'Em desenvolvimento'}
          </span>
        )}
      </div>

      {openTile && <Lightbox tile={openTile} project={project} onClose={() => setOpenTile(null)} />}
    </div>
  )
}
