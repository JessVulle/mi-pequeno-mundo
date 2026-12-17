import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef, useState } from 'react'
import { pointerParallax } from '../../animations/parallax'
import { Avatar } from '../../components/Avatar/Avatar'
import { DialogueBox } from '../../components/DialogueBox/DialogueBox'
import { ParticleField } from '../../components/ParticleField/ParticleField'
import { profile } from '../../data/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Achievements } from './Achievements'
import './AboutScene.css'

const STARS = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 23) % 45}%`,
  delay: `${-(i % 7) * 0.45}s`,
  size: i % 5 === 0 ? 3 : 2,
}))

export default function AboutScene() {
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const [bag, setBag] = useState(false)

  useGSAP(
    () => {
      if (reduced) return
      gsap
        .timeline()
        .from('.about__heading', { opacity: 0, x: -20, duration: 0.5 })
        .from(
          '.about__card',
          { opacity: 0, y: 30, rotation: 4, duration: 0.6, ease: 'back.out(1.6)' },
          '-=0.2',
        )
        .from('.about__tagline', { opacity: 0, duration: 0.8 }, '+=2')
      gsap.to('.about__clouds', { xPercent: -50, duration: 80, ease: 'none', repeat: -1 })
      return pointerParallax(root.current!)
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <section className="scene scene--about" ref={root} aria-labelledby="about-title">
      <div className="layer layer--bg" aria-hidden="true">
        <div className="about__stars">
          {STARS.map((s, i) => (
            <span
              key={i}
              className="about__star anim-twinkle"
              style={{
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                animationDelay: s.delay,
              }}
            />
          ))}
        </div>
        <div className="about__moon" data-depth="0.3" />
        <svg
          className="about__mountains"
          data-depth="0.6"
          viewBox="0 0 400 140"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            d="M0 140 L0 80 C40 60 60 30 100 40 C140 50 150 80 190 70 C230 60 250 20 300 30 C340 40 370 70 400 60 L400 140 Z"
            fill="#4b3d7a"
          />
          <path
            d="M0 140 L0 100 C50 80 90 90 130 80 C180 70 220 100 270 90 C320 80 360 95 400 85 L400 140 Z"
            fill="#3a2f63"
          />
          <g fill="#ffd27a" opacity="0.8">
            <circle cx="250" cy="104" r="1.2" />
            <circle cx="262" cy="108" r="1" />
            <circle cx="274" cy="102" r="1.2" />
          </g>
        </svg>
        <svg
          className="about__meadow"
          data-depth="1.2"
          viewBox="0 0 400 120"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            d="M0 120 L0 40 C80 20 160 50 240 35 C310 22 360 40 400 30 L400 120 Z"
            fill="#2a3f4f"
          />
          <path
            d="M0 120 L0 70 C100 55 200 80 300 62 C350 55 380 60 400 58 L400 120 Z"
            fill="#1f3340"
          />
        </svg>
      </div>

      <div className="layer layer--ambient" aria-hidden="true">
        <div className="about__clouds" data-depth="0.4">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="about__grass">
          {Array.from({ length: 14 }, (_, i) => (
            <span
              key={i}
              className={`about__flower anim-sway ${i % 3 === 0 ? 'is-white' : ''}`}
              style={{
                left: `${i * 7.3 + 1}%`,
                animationDelay: `${-i * 0.37}s`,
                height: `${30 + ((i * 13) % 30)}px`,
              }}
            />
          ))}
        </div>
        <ParticleField kind="fireflies" count={22} />
      </div>

      <div className="scene__content">
        <div className="scene__inner about__inner">
          <h1 id="about-title" className="about__heading pixel-title z-ui">
            JUGADOR 1
          </h1>

          <div className="about__party">
            <button
              type="button"
              className="z-chars about__hero"
              onClick={() => setBag(true)}
              aria-label="Ver mis logros"
            >
              <Avatar greet="backpack" />
            </button>
            <figure className="about__card z-ui">
              <div className="about__portrait">
                <Avatar variant="portrait" />
              </div>
              <figcaption>
                <strong className="pixel-title">{profile.name.toUpperCase()}</strong>
                <span className="about__class">Clase</span>
                <span>{profile.role}</span>
              </figcaption>
              <button
                type="button"
                className="pixel-btn about__bag-btn"
                onClick={() => setBag(true)}
              >
                Mochila de logros
              </button>
            </figure>
          </div>

          <div className="about__stats z-ui">
            <DialogueBox entries={profile.stats} />
          </div>
          <p className="about__tagline z-ui">{profile.tagline}</p>
        </div>
      </div>
      <Achievements open={bag} onClose={() => setBag(false)} />
    </section>
  )
}
