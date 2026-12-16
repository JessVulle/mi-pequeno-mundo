import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef, useState } from 'react'
import { Avatar } from '../../components/Avatar/Avatar'
import { ProjectModal } from '../../components/ProjectModal/ProjectModal'
import { projects } from '../../data/projects'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSound } from '../../hooks/useSound'
import type { Project } from '../../types'
import './ProjectsScene.css'

export default function ProjectsScene() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState<Project | null>(null)
  const reduced = useReducedMotion()
  const { sfx } = useSound()

  const { contextSafe } = useGSAP(
    () => {
      if (reduced) return
      gsap.from('.projects__card', {
        x: (i) => (i % 2 ? 60 : -60),
        opacity: 0,
        rotation: (i) => (i % 2 ? 3 : -3),
        stagger: 0.12,
        duration: 0.6,
        ease: 'back.out(1.4)',
        delay: 0.3,
        clearProps: 'transform,opacity,translate,rotate,scale',
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  const select = contextSafe((e: React.MouseEvent<HTMLButtonElement>, p: Project) => {
    sfx.click()
    if (reduced) return setOpen(p)
    gsap
      .timeline({ onComplete: () => setOpen(p) })
      .to(e.currentTarget, { scale: 0.96, duration: 0.08 })
      .to(e.currentTarget, { scale: 1, duration: 0.25, ease: 'back.out(3)' })
  })

  const level = open ? projects.indexOf(open) + 1 : 0

  return (
    <section className="scene scene--projects" ref={root} aria-labelledby="projects-title">
      <div className="layer layer--bg" aria-hidden="true">
        <svg className="projects__hills" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice">
          <path
            d="M0 120 L0 60 C60 30 120 50 180 45 C250 40 300 20 400 40 L400 120 Z"
            fill="#8fd17a"
          />
          <path
            d="M0 120 L0 85 C80 70 160 90 240 78 C300 70 360 80 400 72 L400 120 Z"
            fill="#5fb653"
          />
          <g fill="#3f8f3c">
            <circle cx="40" cy="66" r="9" />
            <circle cx="52" cy="62" r="11" />
            <circle cx="350" cy="52" r="10" />
            <circle cx="362" cy="56" r="8" />
          </g>
        </svg>
      </div>
      <div className="layer layer--ambient" aria-hidden="true">
        {[
          { top: '10%', dur: 60, delay: -5, w: 8 },
          { top: '30%', dur: 85, delay: -50, w: 6 },
          { top: '55%', dur: 110, delay: -20, w: 10 },
        ].map((c, i) => (
          <span
            key={i}
            className="projects__cloud anim-drift"
            style={{
              top: c.top,
              width: `${c.w}rem`,
              animationDuration: `${c.dur}s`,
              animationDelay: `${c.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="scene__content">
        <div className="scene__inner projects__inner">
          <header className="projects__header z-ui">
            <div className="projects__portrait">
              <Avatar variant="portrait" />
            </div>
            <div>
              <h1 id="projects-title" className="pixel-title projects__title">
                PROYECTOS
              </h1>
              <p>Elige un nivel</p>
            </div>
          </header>

          <ol className="projects__list z-ui">
            {projects.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  className="projects__card panel"
                  onClick={(e) => select(e, p)}
                  aria-haspopup="dialog"
                >
                  <span className="projects__level">NIVEL {i + 1}</span>
                  <span className="projects__name">{p.name}</span>
                  <span className="projects__summary">{p.summary}</span>
                  <span className="chips">
                    {p.tags.map((t) => (
                      <span className="chip" key={t}>
                        {t}
                      </span>
                    ))}
                  </span>
                  <span className="projects__more" aria-hidden="true">
                    Ver nivel &gt;
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <ProjectModal project={open} level={level} onClose={() => setOpen(null)} />
    </section>
  )
}
