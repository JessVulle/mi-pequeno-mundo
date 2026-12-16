import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { profile } from '../../data/profile'
import { GithubIcon } from '../GithubIcon/GithubIcon'
import type { Project } from '../../types'
import './ProjectModal.css'

const github = profile.links.find((l) => l.label === 'GitHub')!
const githubProfile = { label: 'Ver en GitHub', href: github.href }

/** Native <dialog>: focus trap, Escape and focus return come from the browser. */
export function ProjectModal({
  project,
  level,
  onClose,
}: {
  project: Project | null
  level: number
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const d = ref.current!
    if (project && !d.open) d.showModal()
    if (!project && d.open) d.close()
  }, [project])

  useGSAP(
    () => {
      if (!project || reduced) return
      gsap.from(ref.current, {
        scale: 0.85,
        y: 30,
        opacity: 0,
        duration: 0.45,
        ease: 'back.out(1.6)',
      })
    },
    { dependencies: [project, reduced] },
  )

  return (
    <dialog
      ref={ref}
      className="project-modal panel"
      aria-labelledby="project-modal-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {project && (
        <article>
          <p className="project-modal__level">Nivel {level}</p>
          <h2 id="project-modal-title" className="project-modal__title">
            {project.name}
          </h2>
          <p>{project.summary}</p>
          {project.role && (
            <section>
              <h3>Mi participación</h3>
              <p>{project.role}</p>
            </section>
          )}
          {project.value && (
            <section>
              <h3>Valor aportado</h3>
              <p>{project.value}</p>
            </section>
          )}
          <section>
            <h3>Tecnologías y etiquetas</h3>
            <ul className="chips">
              {project.tags.map((t) => (
                <li className="chip" key={t}>
                  {t}
                </li>
              ))}
            </ul>
          </section>
          <div className="project-modal__actions">
            {/* Projects without a public repo fall back to the GitHub profile. */}
            {(project.links.length > 0 ? project.links : [githubProfile]).map((l) => (
              <a
                key={l.href}
                className="pixel-btn project-modal__link"
                href={l.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${l.label} (se abre en otra pestaña)`}
              >
                <GithubIcon />
                {l.label}
              </a>
            ))}
            <button type="button" className="pixel-btn project-modal__close" onClick={onClose}>
              Cerrar
            </button>
          </div>
        </article>
      )}
    </dialog>
  )
}
