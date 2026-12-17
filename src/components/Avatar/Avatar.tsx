import { useGSAP } from '@gsap/react'
import { useRef, type CSSProperties } from 'react'
import { hop, idleLoops, spriteLoop } from '../../animations/character'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './Avatar.css'

/*
 * Painted illustrations in public/avatar: jessica.webp stands still; each greeting is a strip
 * of same-size frames side by side. Replace those files to change the avatar.
 */
const SRC = '/avatar/jessica.webp'

function pose(name: string, step: number) {
  return {
    src: `/avatar/${name}.webp`,
    w: 480,
    h: 600,
    frames: 2,
    steps: [
      [0, step],
      [1, step],
    ] as [number, number][],
  }
}

const GREETINGS = {
  // One hand: up, tilted, wide, tilted.
  hello: {
    src: '/avatar/wave.webp',
    w: 726,
    h: 600,
    frames: 3,
    steps: [
      [0, 0.14],
      [1, 0.14],
      [2, 0.14],
      [1, 0.14],
    ],
  },
  // Both hands, timing taken from the original GIF.
  bye: {
    src: '/avatar/bye.webp',
    w: 1216,
    h: 744,
    frames: 4,
    steps: [
      [0, 0.15],
      [1, 0.14],
      [2, 0.18],
      [3, 0.14],
    ],
  },
  // About world: holds her backpack straps, timing taken from the original GIF.
  backpack: {
    src: '/avatar/backpack.webp',
    w: 824,
    h: 596,
    frames: 4,
    steps: [
      [0, 0.65],
      [1, 0.25],
      [2, 0.45],
      [3, 0.35],
    ],
  },
  // Achievements window: shows off a star, timing taken from the original GIF.
  star: {
    src: '/avatar/star.webp',
    w: 904,
    h: 612,
    frames: 4,
    steps: [
      [0, 0.5],
      [1, 0.3],
      [2, 0.65],
      [3, 0.3],
    ],
  },
  // Skills world: points at the skills, four frames of 0.24 s.
  point: {
    src: '/avatar/point.webp',
    w: 1120,
    h: 600,
    frames: 4,
    steps: [
      [0, 0.24],
      [1, 0.24],
      [2, 0.24],
      [3, 0.24],
    ],
  },
  // Interests world: one pose per card, two frames each (timing from the original GIFs).
  games: pose('games', 0.32),
  anime: pose('anime', 0.55),
  challenges: pose('challenges', 0.35),
  learning: pose('learning', 0.55),
  reading: pose('reading', 0.5),
  music: pose('music', 0.42),
} satisfies Record<
  string,
  { src: string; w: number; h: number; frames: number; steps: [number, number][] }
>

interface AvatarProps {
  /** Change this number to make the avatar hop. */
  reactKey?: number
  /** Play an animated pose (waving, or an interest) instead of standing still. */
  greet?: keyof typeof GREETINGS
  variant?: 'full' | 'portrait'
  className?: string
}

export function Avatar({ reactKey = 0, greet, variant = 'full', className = '' }: AvatarProps) {
  const root = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const full = variant === 'full'
  const anim = full && greet ? GREETINGS[greet] : null

  useGSAP(
    () => {
      if (!full || reduced) return
      // While waving she only breathes: swaying on top of the hand motion looks odd.
      idleLoops(root.current!.querySelector('.avatar__sway')!, !anim)
      if (anim) spriteLoop(root.current!.querySelector('img')!, anim.steps)
    },
    { scope: root, dependencies: [full, reduced, anim], revertOnUpdate: true },
  )

  useGSAP(
    () => {
      if (full && reactKey > 0 && !reduced) hop(root.current!)
    },
    { scope: root, dependencies: [reactKey] },
  )

  return (
    <div
      ref={root}
      className={`avatar avatar--${variant} ${anim ? 'avatar--sprite' : ''} ${className}`}
      style={
        anim
          ? ({
              '--frames': anim.frames,
              aspectRatio: `${anim.w / anim.frames} / ${anim.h}`,
            } as CSSProperties)
          : undefined
      }
    >
      <div className="avatar__sway">
        <img
          src={anim ? anim.src : SRC}
          width={anim ? anim.w : 420}
          height={anim ? anim.h : 1353}
          alt="Ilustración de Jessica: cabello castaño largo y ondulado, suéter rojo con parches de flores, falda oscura"
          draggable={false}
        />
      </div>
    </div>
  )
}
