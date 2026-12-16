import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef, useState } from 'react'
import { particleCount } from '../../animations/particles'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './ParticleField.css'

type Kind = 'fireflies' | 'petals' | 'sparkles'

/** Ambient particles for layer 2. Static (and fewer) when reduced motion is on. */
export function ParticleField({ kind, count }: { kind: Kind; count: number }) {
  const root = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [n] = useState(() => (reduced ? Math.ceil(count / 3) : particleCount(count)))

  useGSAP(
    () => {
      const r = gsap.utils.random
      gsap.utils.toArray<HTMLElement>('.particle').forEach((p) => {
        gsap.set(p, { left: `${r(0, 100)}%`, top: `${r(kind === 'petals' ? -10 : 15, 95)}%` })
        if (reduced) return
        if (kind === 'fireflies') {
          gsap.to(p, {
            x: () => r(-60, 60),
            y: () => r(-40, 40),
            duration: r(3, 6),
            ease: 'sine.inOut',
            repeat: -1,
            repeatRefresh: true,
          })
          gsap.to(p, {
            opacity: 0.15,
            duration: r(0.8, 2),
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
            delay: r(0, 2),
          })
        } else if (kind === 'petals') {
          gsap
            .fromTo(
              p,
              { y: 0, x: 0, rotation: r(0, 360) },
              {
                y: () => window.innerHeight * 1.15,
                x: r(-80, 80),
                rotation: `+=${r(180, 540)}`,
                duration: r(7, 13),
                ease: 'none',
                repeat: -1,
              },
            )
            .progress(r(0, 1))
        } else {
          gsap.fromTo(
            p,
            { y: 0, opacity: 0, scale: 0.4 },
            {
              y: -r(60, 160),
              opacity: 1,
              scale: 1,
              duration: r(2.5, 4.5),
              ease: 'sine.out',
              repeat: -1,
              delay: r(0, 4),
            },
          )
        }
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <div className={`particles particles--${kind}`} ref={root} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <span className="particle" key={i} />
      ))}
    </div>
  )
}
