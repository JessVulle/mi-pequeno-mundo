import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { catLines } from '../../data/dialogues'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSound } from '../../hooks/useSound'
import type { SceneId } from '../../types'
import { PixelArt } from '../PixelArt/PixelArt'
import './Cat.css'

const palette = { k: '#2a1a12', o: '#f29a38', d: '#c8641e', w: '#fff3df', p: '#f4a0a0' }

// 20 x 17 grid. Body and tail are separate so the tail can wag on its own pivot.
const body = [
  '.kk..........kk.....',
  '.kok........kok.....',
  '.kpok......kopk.....',
  '.koookkkkkkoook.....',
  'kooooooooooooook....',
  'koooododdodooook....',
  'koowkoooooowkook....',
  'kookkoooooookkok....',
  'kpoooooppooooopk....',
  '.koowwwkkwwwook.....',
  '..kkoowwwwwwookk....',
  '..koooowwwwooook....',
  '.kodowwwwwwwwodok...',
  '.kodowwwwwwwwodok...',
  '.koooowwwwwwoooook..',
  '.kowwkoooooookwwok..',
  '..kkkkkkkkkkkkkkk...',
]
const tail = [
  '..................kk',
  '.................kok',
  '.................kok',
  '................kodk',
  '...............kok..',
  '...............kok..',
  '..............kok...',
]
const blink = ['...oo......oo...', '...kk......kk...']

export function Cat({ sceneId }: { sceneId: SceneId }) {
  const root = useRef<HTMLDivElement>(null)
  const [line, setLine] = useState<string | null>(null)
  const count = useRef(0)
  const reduced = useReducedMotion()
  const { sfx } = useSound()

  useEffect(() => {
    if (!line) return
    const t = window.setTimeout(() => setLine(null), 4000)
    return () => window.clearTimeout(t)
  }, [line])

  const { contextSafe } = useGSAP(
    () => {
      const closed = root.current!.querySelector('.cat-blink')!
      let call: gsap.core.Tween
      const doBlink = () => {
        gsap.timeline().set(closed, { opacity: 1 }).set(closed, { opacity: 0 }, 0.14)
        call = gsap.delayedCall(gsap.utils.random(2.5, 6), doBlink)
      }
      call = gsap.delayedCall(2, doBlink)
      if (!reduced) {
        gsap.fromTo(
          '.cat-tail',
          { rotation: -6 },
          {
            rotation: 8,
            svgOrigin: '15 7',
            duration: 1.4,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
          },
        )
      }
      return () => call.kill()
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  )

  // eslint-disable-next-line react/refs -- contextSafe only wraps a click handler
  const onPet = contextSafe(() => {
    const lines = catLines[sceneId]
    setLine(lines[count.current++ % lines.length])
    sfx.meow()
    if (reduced) return
    gsap
      .timeline()
      .to('.cat-sprite', { y: -16, duration: 0.18, ease: 'power2.out' })
      .to('.cat-sprite', { y: 0, duration: 0.3, ease: 'bounce.out' })
    gsap.fromTo(
      '.cat-tail',
      { rotation: -20 },
      { rotation: 20, svgOrigin: '15 7', duration: 0.12, yoyo: true, repeat: 5 },
    )
  })

  return (
    <div className="cat" ref={root}>
      <button
        type="button"
        className="cat__button"
        onClick={onPet}
        aria-label="Acariciar al gatito"
      >
        <svg
          className="cat-sprite"
          viewBox="0 0 20 17"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <g transform="translate(0 9)">
            <PixelArt rows={tail} palette={palette} className="cat-tail" />
          </g>
          <PixelArt rows={body} palette={palette} />
          <g className="cat-blink" opacity="0" transform="translate(0 6)">
            <PixelArt rows={blink} palette={palette} />
          </g>
        </svg>
        <span className="cat__hint" aria-hidden="true">
          Toca al gatito
        </span>
      </button>
      <p className="cat__bubble bubble" aria-live="polite" hidden={!line}>
        {line}
      </p>
    </div>
  )
}
