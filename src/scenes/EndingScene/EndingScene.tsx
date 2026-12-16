import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { pointerParallax } from '../../animations/parallax'
import { Avatar } from '../../components/Avatar/Avatar'
import { SocialIcon } from '../../components/SocialIcon/SocialIcon'
import { avatarLines } from '../../data/dialogues'
import { profile } from '../../data/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import type { SceneProps } from '../../types'
import './EndingScene.css'

const STARS = [
  { x: 60, y: 70, r: 9 },
  { x: 150, y: 40, r: 7 },
  { x: 250, y: 95, r: 10 },
  { x: 330, y: 50, r: 6 },
  { x: 90, y: 160, r: 6 },
  { x: 200, y: 175, r: 8 },
  { x: 370, y: 150, r: 7 },
]

// Brushstroke swirls. Each is drawn as several offset strokes to read like paint.
const SWIRLS = [
  'M-20 120 C40 80 90 130 150 110 S240 60 300 100 S380 140 440 100',
  'M-20 150 C50 120 100 170 170 145 S260 110 320 140 S400 170 440 140',
  'M120 110 C130 80 180 80 185 105 C190 130 150 135 145 115 C142 100 160 96 165 108',
]

export default function EndingScene({ goTo }: SceneProps) {
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return

      gsap
        .timeline({ delay: 0.3 })
        .from('.ending__fin', { scale: 2.4, opacity: 0, duration: 0.8, ease: 'expo.out' })
        .from('.ending__clear', { opacity: 0, letterSpacing: '0.6em', duration: 0.7 }, '-=0.3')
        .from('.ending__hero', { opacity: 0, y: 30, duration: 0.6 }, '-=0.2')
        .from('.ending__bubble', {
          scale: 0,
          transformOrigin: '0% 100%',
          ease: 'back.out(2)',
          duration: 0.4,
        })
        .from('.ending__message', { opacity: 0, y: 12, duration: 0.6 })
        .from('.ending__actions > *', { opacity: 0, y: 12, stagger: 0.12, duration: 0.4 })

      gsap.to('.ending__swirl', { strokeDashoffset: -400, duration: 40, ease: 'none', repeat: -1 })
      gsap.utils.toArray<SVGElement>('.ending__star-halo').forEach((h, i) => {
        gsap.fromTo(
          h,
          { scale: 0.85, opacity: 0.55 },
          {
            scale: 1.15,
            opacity: 1,
            transformOrigin: '50% 50%',
            duration: 1.6 + (i % 3) * 0.5,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
          },
        )
      })
      const stopParallax = pointerParallax(root.current!)
      return stopParallax
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <section className="scene scene--ending" ref={root} aria-labelledby="ending-title">
      <div className="layer layer--bg" aria-hidden="true">
        <svg
          className="ending__sky"
          viewBox="0 0 400 300"
          preserveAspectRatio="xMidYMid slice"
          data-depth="0.4"
        >
          <defs>
            <filter id="paint" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
              <feDisplacementMap in="SourceGraphic" scale="6" />
            </filter>
          </defs>
          <g filter="url(#paint)" fill="none" strokeLinecap="round">
            {SWIRLS.map((d, i) => (
              <g key={i}>
                <path
                  className="ending__swirl"
                  d={d}
                  stroke="#8fb5e8"
                  strokeWidth="9"
                  strokeDasharray="40 14"
                  opacity="0.7"
                />
                <path
                  className="ending__swirl"
                  d={d}
                  stroke="#dfeaf7"
                  strokeWidth="3"
                  strokeDasharray="22 30"
                  transform="translate(0 6)"
                  opacity="0.8"
                />
                <path
                  className="ending__swirl"
                  d={d}
                  stroke="#3f6fc2"
                  strokeWidth="5"
                  strokeDasharray="30 18"
                  transform="translate(0 -8)"
                />
              </g>
            ))}
          </g>
          {STARS.map((s, i) => (
            <g key={i}>
              <circle
                className="ending__star-halo"
                cx={s.x}
                cy={s.y}
                r={s.r * 2.2}
                fill="none"
                stroke="#f5d66b"
                strokeWidth="3"
                strokeDasharray="6 4"
                opacity="0.7"
              />
              <circle cx={s.x} cy={s.y} r={s.r} fill="#fbe38a" />
              <circle cx={s.x} cy={s.y} r={s.r * 0.5} fill="#fff7d0" />
            </g>
          ))}
          <g className="ending__moon">
            <circle
              className="ending__star-halo"
              cx="345"
              cy="95"
              r="34"
              fill="none"
              stroke="#f5d66b"
              strokeWidth="4"
              strokeDasharray="8 5"
            />
            <circle cx="345" cy="95" r="22" fill="#f7cf4a" />
            <circle cx="355" cy="88" r="18" fill="#22356e" />
          </g>
        </svg>
        <svg
          className="ending__land"
          viewBox="0 0 400 160"
          preserveAspectRatio="xMidYMax slice"
          data-depth="1"
        >
          <path
            d="M0 160 L0 60 C60 40 120 70 200 55 C280 40 340 60 400 50 L400 160 Z"
            fill="#26457a"
          />
          <path
            d="M0 160 L0 95 C90 80 160 105 250 90 C320 80 370 92 400 88 L400 160 Z"
            fill="#2d5a3a"
          />
          <g className="ending__village">
            <path d="M268 70 l4 -22 4 22 Z" fill="#14213f" />
            <rect x="240" y="72" width="14" height="10" fill="#1b2d55" />
            <rect x="258" y="70" width="18" height="12" fill="#1b2d55" />
            <rect x="280" y="74" width="12" height="8" fill="#1b2d55" />
            <rect x="244" y="75" width="3" height="3" fill="#ffd46b" />
            <rect x="263" y="74" width="3" height="3" fill="#ffd46b" />
            <rect x="284" y="77" width="3" height="3" fill="#ffd46b" />
          </g>
          <path
            d="M40 160 C30 120 38 80 44 40 C46 20 52 10 54 0 C58 20 64 40 66 70 C70 110 72 140 70 160 Z"
            fill="#1a2a1e"
          />
          <path
            d="M50 150 C46 110 50 70 54 30 M60 150 C62 110 60 80 58 40"
            stroke="#2f4d33"
            strokeWidth="3"
            fill="none"
          />
        </svg>
      </div>

      <div className="scene__content">
        <div className="scene__inner ending__inner">
          <header className="ending__header z-ui">
            <h1 id="ending-title" className="ending__fin pixel-title">
              FIN
            </h1>
            <p className="ending__clear pixel-title">★ GAME CLEAR ★</p>
          </header>

          <div className="ending__hero z-chars">
            <Avatar greet="bye" />
            <p className="ending__bubble bubble">{avatarLines.ending}</p>
          </div>

          <p className="ending__message z-ui">Gracias por visitar mi pequeño mundo ♪</p>

          <div className="ending__actions z-ui">
            <ul className="ending__links">
              {profile.links.map((l) => {
                const mail = l.href.startsWith('mailto:')
                return (
                  <li key={l.href}>
                    <a
                      className="ending__link"
                      href={l.href}
                      {...(mail ? {} : { target: '_blank', rel: 'noreferrer' })}
                      aria-label={
                        mail
                          ? `Escribir un correo a ${l.href.slice(7)}`
                          : `${l.label} (se abre en otra pestaña)`
                      }
                      title={mail ? l.href.slice(7) : l.label}
                    >
                      <SocialIcon label={l.label} />
                    </a>
                  </li>
                )
              })}
            </ul>
            <button type="button" className="pixel-btn ending__restart" onClick={() => goTo(0)}>
              JUEGA DE NUEVO
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
