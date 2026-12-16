import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import type { ProfileStat } from '../../types'
import './DialogueBox.css'

/** RPG-style text box. All entries are in the DOM from the start; GSAP only reveals them in turn. */
export function DialogueBox({ entries }: { entries: ProfileStat[] }) {
  const root = useRef<HTMLDListElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      gsap.fromTo(
        '.dialogue__entry',
        { opacity: 0, y: 8, clipPath: 'inset(0 100% 0 0)' },
        {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0 0% 0 0)',
          clearProps: 'clipPath',
          duration: 0.7,
          stagger: 0.55,
          ease: 'power2.out',
          delay: 0.5,
        },
      )
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <dl className="dialogue" ref={root}>
      {entries.map((e) => (
        <div className="dialogue__entry" key={e.label}>
          <dt>{e.label}</dt>
          <dd>{e.value}</dd>
        </div>
      ))}
      <span className="dialogue__caret" aria-hidden="true">
        ▼
      </span>
    </dl>
  )
}
