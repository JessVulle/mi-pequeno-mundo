import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { Avatar } from '../../components/Avatar/Avatar'
import { ParticleField } from '../../components/ParticleField/ParticleField'
import { avatarLines } from '../../data/dialogues'
import { interests } from '../../data/interests'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSound } from '../../hooks/useSound'
import type { InterestId } from '../../types'
import { isSongPlaying, playSong, stopSong } from '../../utils/audio'
import { BugHunt } from './BugHunt'
import { InterestIcon } from './InterestIcon'
import './InterestsScene.css'

function Tree({ side }: { side: 'left' | 'right' }) {
  return (
    <svg className={`interests__tree interests__tree--${side}`} viewBox="0 0 200 320">
      <rect x="92" y="150" width="16" height="170" fill="#6b4a3a" />
      <g fill="#ffb6d1">
        <circle cx="100" cy="90" r="70" />
        <circle cx="55" cy="120" r="45" />
        <circle cx="148" cy="120" r="45" />
      </g>
      <g fill="#ffd3e4">
        <circle cx="85" cy="70" r="30" />
        <circle cx="130" cy="95" r="26" />
        <circle cx="55" cy="110" r="22" />
      </g>
    </svg>
  )
}

export default function InterestsScene() {
  const root = useRef<HTMLElement>(null)
  const [flipped, setFlipped] = useState<Set<InterestId>>(new Set())
  const [music, setMusic] = useState(isSongPlaying)
  const [game, setGame] = useState(false)
  const [react, setReact] = useState(0)
  // The avatar acts out the last card tapped.
  const [pose, setPose] = useState<InterestId>()
  const reduced = useReducedMotion()
  const { sfx } = useSound()

  useEffect(() => stopSong, []) // leaving the world stops the song

  useGSAP(
    () => {
      if (reduced) return
      gsap.from('.flip', {
        opacity: 0,
        scale: 0.7,
        y: 20,
        stagger: 0.08,
        duration: 0.5,
        ease: 'back.out(1.8)',
        delay: 0.2,
        clearProps: 'transform,opacity,translate,rotate,scale',
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  const flip = (id: InterestId) => {
    setFlipped((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
    setPose(id)
    setReact((r) => r + 1)
    sfx.click()
  }

  const toggleMusic = () => {
    if (isSongPlaying()) stopSong()
    else playSong()
    setMusic(isSongPlaying())
  }

  return (
    <section className="scene scene--interests" ref={root} aria-labelledby="interests-title">
      <div className="layer layer--bg" aria-hidden="true">
        <Tree side="left" />
        <Tree side="right" />
      </div>
      <div className="layer layer--ambient" aria-hidden="true">
        <ParticleField kind="petals" count={30} />
      </div>

      <div className="scene__content">
        <div className="scene__inner interests__inner">
          <header className="interests__header z-ui">
            <h1 id="interests-title" className="pixel-title">
              ME GUSTA
            </h1>
            <p>Toca una tarjeta</p>
          </header>

          <ul className="likes z-ui">
            {interests.map((it) => {
              const isFlipped = flipped.has(it.id)
              return (
                <li
                  key={it.id}
                  className={`flip ${isFlipped ? 'is-flipped' : ''} ${it.id === 'music' && music ? 'is-music' : ''}`}
                >
                  <button
                    type="button"
                    className="flip-in"
                    aria-pressed={isFlipped}
                    onClick={() => flip(it.id)}
                  >
                    <span className="face front" style={{ background: it.color }}>
                      <InterestIcon id={it.id} />
                      <b>
                        {it.label}
                        {it.id === 'music' && (
                          <span className="eq" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                        )}
                      </b>
                    </span>
                    <span className={`face back ${it.action ? 'has-action' : ''}`}>{it.back}</span>
                  </button>

                  {isFlipped && it.action === 'game' && (
                    <button
                      type="button"
                      className="pbtn red flip-action"
                      onClick={() => setGame(true)}
                    >
                      ▶ Jugar
                    </button>
                  )}
                  {isFlipped && it.action === 'music' && (
                    <button type="button" className="pbtn flip-action" onClick={toggleMusic}>
                      {music ? '■ Pausar' : '▶ Escuchar'}
                    </button>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="interests__hero z-chars">
            <Avatar greet={pose} reactKey={react} />
            <p className="bubble talk">{avatarLines.interests}</p>
          </div>
        </div>
      </div>

      <BugHunt open={game} onClose={() => setGame(false)} />
    </section>
  )
}
