import styles from './ProjectFrame.module.css'
import { useLang } from '../context/LangContext'
import ProjectImage from './ProjectImage'
import { PROJECTS, type Project } from '../data/projects'

/* ── Text side ── */
interface ProjectTextProps {
  project: Project
}

function ProjectText({ project }: ProjectTextProps) {
  const { lang } = useLang()

  return (
    <div className={styles.textSide}>
      <div className={styles.projectMeta}>
        <span className={styles.projectIndex}>{project.index}</span>
        <span className={styles.projectYear}>{project.year}</span>
      </div>
      <h2 className={styles.projectTitle}>{project.label}</h2>
      <div className={styles.projectTags}>
        {project.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
      </div>
      <p className={styles.projectDesc}>{project.description[lang]}</p>

      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.projectLink}
      >
        {lang === 'EN' ? 'View live →' : 'Ver projeto →'}
      </a>
    </div>
  )
}

/* ── Row: composes text + image sides ── */
interface ProjectRowProps {
  project: Project
  flip?: boolean
}

function ProjectRow({ project, flip = false }: ProjectRowProps) {
  return (
    <div className={styles.projectRow}>
      {flip ? (
        <>
          <ProjectImage project={project} />
          <ProjectText project={project} />
        </>
      ) : (
        <>
          <ProjectText project={project} />
          <ProjectImage project={project} />
        </>
      )}
    </div>
  )
}

export default function ProjectFrame() {
  const { lang } = useLang()

  return (
    <section className={styles.section}>
      <div className={styles.sectionLabel}>
        <span className={styles.labelText}>
          {lang === 'EN' ? 'Projects' : 'Projetos'}
        </span>
        <div className={styles.labelLine} />
      </div>

      <div className={styles.projectList}>
        {PROJECTS.map((project, i) => (
          <ProjectRow key={project.id} project={project} flip={i % 2 !== 0} />
        ))}
      </div>
    </section>
  )
}