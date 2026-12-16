import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef, useState } from 'react'
import { burst } from '../../animations/particles'
import { Avatar } from '../../components/Avatar/Avatar'
import { PixelArt } from '../../components/PixelArt/PixelArt'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSound } from '../../hooks/useSound'
import type { SceneProps } from '../../types'
import './WelcomeScene.css'

const coinPalette = { k: '#7a4a00', y: '#f7c842', w: '#fff4b0', o: '#d9951a' }
const coinRows = [
  '..kkkk..',
  '.kyyyyk.',
  'kywyyyok',
  'kywyyyok',
  'kywyyyok',
  'kywyyyok',
  '.kyyyok.',
  '..kkkk..',
]
const cloudPalette = { w: '#ffffff', b: '#d6efff' }
const cloudRows = [
  '.....wwww.......',
  '...wwwwwwww.....',
  '.wwwwwwwwwwwww..',
  'wwwwwwwwwwwwwwww',
  'wwwwwwwwwwwwwwww',
  '.bbbbbbbbbbbbbb.',
]
const GOLD = ['#f7c842', '#fff4b0', '#d9951a']
const COINS = [
  { id: 'c1', left: '9%', top: '8%' },
  { id: 'c2', left: '21%', top: '8%' },
  { id: 'c3', right: '20%', top: '33%' },
  { id: 'c4', right: '11%', top: '33%' },
  { id: 'c5', right: '2%', top: '33%' },
]
const BLOCKS = [
  { id: 'b1', right: '24%', top: '4%' },
  { id: 'b2', left: '6%', top: '50%' },
]
const BLOCK_COINS = 3

function CoinIcon() {
  return (
    <svg viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden="true">
      <PixelArt rows={coinRows} palette={coinPalette} />
    </svg>
  )
}

export default function WelcomeScene({ next }: SceneProps) {
  const root = useRef<HTMLElement>(null)
  const world = useRef<HTMLDivElement>(null)
  const [coins, setCoins] = useState(0)
  const [blockHits, setBlockHits] = useState<Record<string, number>>({})
  const [react, setReact] = useState(0)
  const reduced = useReducedMotion()
  const { sfx } = useSound()

  const { contextSafe } = useGSAP(
    () => {
      if (reduced) return
      gsap
        .timeline({ delay: 0.2 })
        .from('.welcome__title span', {
          y: -60,
          opacity: 0,
          stagger: 0.06,
          ease: 'bounce.out',
          duration: 0.8,
        })
        .from('.welcome__subtitle', { opacity: 0, y: 10 }, '-=0.3')
        .from('.welcome__start', { scale: 0, ease: 'back.out(2)', duration: 0.5 }, '-=0.1')
        .from(
          '.welcome__object',
          { scale: 0, stagger: 0.05, ease: 'back.out(2)', duration: 0.4 },
          '-=0.3',
        )
      gsap.to('.welcome__start', {
        scale: 1.05,
        repeat: -1,
        yoyo: true,
        duration: 0.7,
        ease: 'sine.inOut',
        delay: 2,
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  const sparkleAt = (el: Element) => {
    const w = world.current!.getBoundingClientRect()
    const b = el.getBoundingClientRect()
    burst(world.current!, b.left - w.left + b.width / 2, b.top - w.top + b.height / 2, GOLD)
  }

  const earn = () => {
    setCoins((c) => c + 1)
    setReact((r) => r + 1)
    sfx.coin()
  }

  // eslint-disable-next-line react/refs -- contextSafe only wraps a click handler
  const collectCoin = contextSafe((e: React.MouseEvent<HTMLButtonElement>) => {
    const el = e.currentTarget
    if (el.dataset.busy) return
    el.dataset.busy = '1'
    earn()
    sparkleAt(el)
    gsap
      .timeline({ onComplete: () => delete el.dataset.busy })
      .to(el, { y: -40, opacity: 0, duration: reduced ? 0 : 0.35, ease: 'power2.out' })
      .set(el, { y: 0 }, '+=4')
      .to(el, { opacity: 1, duration: 0.4 })
  })

  // eslint-disable-next-line react/refs -- contextSafe only wraps a click handler
  const hitBlock = contextSafe((e: React.MouseEvent<HTMLButtonElement>, id: string) => {
    const el = e.currentTarget
    const hits = blockHits[id] ?? 0
    if (!reduced)
      gsap.fromTo(
        el,
        { y: 0 },
        { y: -12, duration: 0.1, yoyo: true, repeat: 1, ease: 'power1.out' },
      )
    sfx.bump()
    if (hits >= BLOCK_COINS) return
    setBlockHits((h) => ({ ...h, [id]: hits + 1 }))
    earn()
    const pop = el.parentElement!.querySelector('.welcome__pop')!
    gsap.fromTo(
      pop,
      { y: 0, opacity: 1 },
      { y: -48, opacity: 0, duration: reduced ? 0.01 : 0.6, ease: 'power2.out' },
    )
    sparkleAt(el)
  })

  return (
    <section className="scene scene--welcome" ref={root} aria-labelledby="welcome-title">
      <div className="layer layer--bg" aria-hidden="true">
        <svg
          className="welcome__mountains"
          viewBox="0 0 400 120"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            d="M0 120 L60 40 L110 120 Z M90 120 L170 20 L250 120 Z M230 120 L300 50 L370 120 Z M340 120 L390 60 L440 120 Z"
            fill="#8bb3d9"
          />
          <path
            d="M152 42 L170 20 L188 42 L180 38 L170 46 L160 38 Z M48 56 L60 40 L72 56 L64 53 L56 58 Z M290 62 L300 50 L310 62 L303 60 L297 64 Z"
            fill="#fff"
          />
        </svg>
        <svg className="welcome__hills" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice">
          <path
            d="M-10 120 C20 40 90 40 120 120 Z M210 120 C240 30 330 30 360 120 Z"
            fill="#3c9a3f"
          />
          <path
            d="M80 120 C110 60 190 60 230 120 Z M320 120 C340 70 400 70 420 120 Z"
            fill="#56b84a"
          />
          <circle cx="56" cy="78" r="3" fill="#2d7a32" />
          <circle cx="286" cy="66" r="3" fill="#2d7a32" />
          <circle cx="150" cy="92" r="2.5" fill="#3c9a3f" />
        </svg>
        <div className="welcome__ground" />
      </div>

      <div className="layer layer--ambient" aria-hidden="true">
        {[
          { top: '14%', dur: 70, delay: -10, size: 7 },
          { top: '24%', dur: 95, delay: -60, size: 5 },
          { top: '8%', dur: 120, delay: -90, size: 4 },
        ].map((c, i) => (
          <svg
            key={i}
            className="welcome__cloud anim-drift"
            viewBox="0 0 16 6"
            shapeRendering="crispEdges"
            style={{
              top: c.top,
              width: `${c.size}rem`,
              animationDuration: `${c.dur}s`,
              animationDelay: `${c.delay}s`,
            }}
          >
            <PixelArt rows={cloudRows} palette={cloudPalette} />
          </svg>
        ))}
        <div className="welcome__flowers">
          {['#ff8fb1', '#ffe066', '#ff8fb1', '#ffffff', '#ffe066', '#ff8fb1'].map((color, i) => (
            <span
              key={i}
              className="welcome__flower anim-sway"
              style={{ color, animationDelay: `${-i * 0.7}s` }}
            />
          ))}
        </div>
      </div>

      <div className="scene__content">
        <div className="scene__inner">
          <header className="welcome__header z-ui">
            <h1 id="welcome-title" className="welcome__title pixel-title" aria-label="Jessica">
              {'JESSICA'.split('').map((ch, i) => (
                <span key={i} aria-hidden="true">
                  {ch}
                </span>
              ))}
            </h1>
            <p className="welcome__subtitle pixel-title">MI PEQUEÑO MUNDO</p>
            <button type="button" className="pixel-btn welcome__start" onClick={next}>
              PRESS START
            </button>
            <p className="welcome__coins pixel-title" aria-live="polite">
              <CoinIcon />
              <span className="sr-only">Monedas:</span>× {String(coins).padStart(2, '0')}
            </p>
          </header>

          <div className="welcome__world" ref={world}>
            <div
              className="welcome__platform welcome__object"
              style={{ left: '2%', top: '20%', width: '32%' }}
            />
            <div
              className="welcome__platform welcome__object"
              style={{ right: '0', top: '45%', width: '30%' }}
            />

            {COINS.map(({ id, ...pos }) => (
              <button
                key={id}
                type="button"
                className="welcome__coin welcome__object z-fx"
                style={pos}
                onClick={collectCoin}
                aria-label="Recoger moneda"
              >
                <CoinIcon />
              </button>
            ))}

            {BLOCKS.map(({ id, ...pos }) => {
              const left = BLOCK_COINS - (blockHits[id] ?? 0)
              return (
                <div key={id} className="welcome__block-wrap welcome__object z-fx" style={pos}>
                  <span className="welcome__pop" aria-hidden="true">
                    <CoinIcon />
                  </span>
                  <button
                    type="button"
                    className={`welcome__block ${left === 0 ? 'is-empty' : ''}`}
                    onClick={(e) => hitBlock(e, id)}
                    aria-label={`Golpear bloque estrella, ${left === 0 ? 'vacío' : `quedan ${left} monedas`}`}
                  >
                    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
                      <rect width="16" height="16" fill="#5a2c0c" />
                      <rect x="1" y="1" width="14" height="14" className="welcome__block-face" />
                      <rect x="1" y="1" width="14" height="1" fill="#ffe7a1" opacity=".7" />
                      <rect x="2" y="2" width="1" height="1" fill="#5a2c0c" />
                      <rect x="13" y="2" width="1" height="1" fill="#5a2c0c" />
                      <rect x="2" y="13" width="1" height="1" fill="#5a2c0c" />
                      <rect x="13" y="13" width="1" height="1" fill="#5a2c0c" />
                      <path
                        d="M8 3.5 9.3 6.6 12.5 6.8 10 8.9 10.9 12 8 10.3 5.1 12 6 8.9 3.5 6.8 6.7 6.6Z"
                        fill="#fff6d6"
                        shapeRendering="geometricPrecision"
                      />
                    </svg>
                  </button>
                </div>
              )
            })}

            <div className="welcome__hero z-chars">
              <Avatar greet="hello" reactKey={react} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
