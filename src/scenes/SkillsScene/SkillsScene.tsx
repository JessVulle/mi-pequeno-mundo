import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { Avatar } from '../../components/Avatar/Avatar'
import { ParticleField } from '../../components/ParticleField/ParticleField'
import { avatarLines } from '../../data/dialogues'
import { projects } from '../../data/projects'
import { skillGroups } from '../../data/skills'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSound } from '../../hooks/useSound'
import type { SceneProps } from '../../types'
import './SkillsScene.css'

/** Project names whose tags or extra stack include this skill. */
const usedIn = (skill: string) =>
  projects.filter((p) => [...p.tags, ...(p.stack ?? [])].includes(skill)).map((p) => p.name)

const SPINES = [
  '#7c2d2d',
  '#2f5d50',
  '#3d4f9a',
  '#a66a2c',
  '#5b3f78',
  '#8c3b52',
  '#35606f',
  '#9a7b2f',
]

function Shelf({ side }: { side: 'left' | 'right' }) {
  return (
    <div className={`skills__shelf skills__shelf--${side}`}>
      {Array.from({ length: 5 }, (_, row) => (
        <div className="skills__shelf-row" key={row}>
          {Array.from({ length: 7 }, (_, i) => {
            const k = row * 7 + i + (side === 'right' ? 3 : 0)
            return (
              <span
                key={i}
                style={{
                  background: SPINES[k % SPINES.length],
                  height: `${70 + ((k * 17) % 30)}%`,
                  width: `${9 + ((k * 7) % 6)}px`,
                }}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default function SkillsScene({ goTo }: SceneProps) {
  const root = useRef<HTMLElement>(null)
  const [react, setReact] = useState(0)
  // Which skill's scroll is open, and whether it opens toward the right edge of its card.
  // Phones show one group at a time (the tabs); wide screens show all of them.
  const [tab, setTab] = useState(skillGroups[0].id)
  const [picked, setPicked] = useState<{ skill: string; alignRight: boolean } | null>(null)
  const reduced = useReducedMotion()
  const { sfx } = useSound()

  useGSAP(
    () => {
      if (reduced) return
      gsap
        .timeline({ delay: 0.25 })
        .from('.skills__group', {
          opacity: 0,
          y: 24,
          stagger: 0.2,
          duration: 0.5,
          ease: 'power2.out',
        })
        .from(
          '.skills__group .chip',
          {
            opacity: 0,
            scale: 0.6,
            stagger: 0.03,
            duration: 0.25,
            ease: 'back.out(2)',
            clearProps: 'transform,opacity,translate,rotate,scale',
          },
          '-=0.5',
        )
    },
    { scope: root, dependencies: [reduced] },
  )

  // Close the scroll on Escape or a tap anywhere outside it.
  useEffect(() => {
    if (!picked) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPicked(null)
    const onDown = (e: PointerEvent) => {
      if (!(e.target instanceof Element) || !e.target.closest('.skills__skill')) setPicked(null)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [picked])

  const pick = (e: React.MouseEvent<HTMLButtonElement>, skill: string) => {
    sfx.click()
    if (picked?.skill === skill) return setPicked(null)
    const card = e.currentTarget.closest('.skills__group')!.getBoundingClientRect()
    const chip = e.currentTarget.getBoundingClientRect()
    setPicked({ skill, alignRight: chip.left + chip.width / 2 > card.left + card.width / 2 })
    setReact((r) => r + 1)
  }

  return (
    <section className="scene scene--skills" ref={root} aria-labelledby="skills-title">
      <div className="layer layer--bg" aria-hidden="true">
        <div className="skills__window">
          <span className="skills__window-light anim-glow" />
        </div>
        <Shelf side="left" />
        <Shelf side="right" />
        <div className="skills__floor" />
      </div>
      <div className="layer layer--ambient" aria-hidden="true">
        <div className="skills__candles">
          {[0, 1, 2].map((i) => (
            <span className="skills__candle" key={i}>
              <span
                className="skills__flame anim-flicker"
                style={{ animationDelay: `${-i * 0.3}s` }}
              />
            </span>
          ))}
        </div>
        <svg className="skills__crystal anim-glow" viewBox="0 0 40 60">
          <path d="M20 0 L34 18 L28 60 L12 60 L6 18 Z" fill="#b48cf0" />
          <path d="M20 0 L26 18 L20 60 L14 18 Z" fill="#e2d1ff" opacity="0.8" />
        </svg>
        <svg className="skills__crystal skills__crystal--small anim-glow" viewBox="0 0 40 60">
          <path d="M20 0 L34 18 L28 60 L12 60 L6 18 Z" fill="#62d0e8" />
          <path d="M20 0 L26 18 L20 60 L14 18 Z" fill="#d4f6ff" opacity="0.8" />
        </svg>
        <ParticleField kind="sparkles" count={18} />
      </div>

      <div className="scene__content">
        <div className="scene__inner skills__inner">
          <header className="skills__header z-ui">
            <h1 id="skills-title" className="pixel-title">
              HABILIDADES
            </h1>
            <p>Toca una habilidad para ver en qué proyectos la usé</p>
          </header>

          <div className="skills__tabs z-ui">
            {skillGroups.map((g) => (
              <button
                key={g.id}
                type="button"
                className="skills__tab"
                style={{ '--book': g.book } as React.CSSProperties}
                aria-pressed={tab === g.id}
                onClick={() => {
                  sfx.click()
                  setTab(g.id)
                }}
              >
                {g.tab}
              </button>
            ))}
          </div>

          <div className="skills__groups">
            {skillGroups.map((g) => (
              <section
                key={g.id}
                className={`skills__group panel z-ui ${tab === g.id ? '' : 'is-off'}`}
                style={{ '--book': g.book } as React.CSSProperties}
                aria-labelledby={`skills-${g.id}-title`}
              >
                <h2 id={`skills-${g.id}-title`} className="skills__group-title">
                  {g.title}
                </h2>
                <ul className="chips">
                  {g.skills.map((skill) => {
                    const used = usedIn(skill)
                    const open = picked?.skill === skill
                    return (
                      <li key={skill} className={`skills__skill ${open ? 'is-open' : ''}`}>
                        <button
                          type="button"
                          className="chip skills__chip"
                          aria-expanded={open}
                          onClick={(e) => pick(e, skill)}
                        >
                          {skill}
                        </button>
                        {open && (
                          <div
                            className={`skills__scroll ${picked.alignRight ? 'is-right' : ''}`}
                            role="status"
                          >
                            {used.length > 0 ? (
                              <>
                                <p className="skills__scroll-title">✦ Usada en</p>
                                <ul>
                                  {used.map((name) => (
                                    <li key={name}>{name}</li>
                                  ))}
                                </ul>
                                <button
                                  type="button"
                                  className="skills__scroll-link"
                                  onClick={() => goTo(2)}
                                >
                                  Ver proyectos →
                                </button>
                              </>
                            ) : (
                              <p className="skills__scroll-empty">
                                Lo he practicado en cursos, laboratorios y estudio personal.
                              </p>
                            )}
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </section>
            ))}
          </div>

          <div className="skills__hero z-chars">
            <p className="bubble">{avatarLines.skills}</p>
            <Avatar greet="point" reactKey={react} />
          </div>
        </div>
      </div>
    </section>
  )
}
