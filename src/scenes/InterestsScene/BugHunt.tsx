import { useEffect, useRef, useState } from 'react'
import { useSound } from '../../hooks/useSound'
import './BugHunt.css'

const DURATION = 20
const LIFETIME = 1500
const BEST_KEY = 'w5-best-bugs'

type Kind = 'bug' | 'feature'
interface Target {
  id: number
  kind: Kind
  x: number
  y: number
  hit?: 'ok' | 'bad'
}

/** Half sprite mirrored left-right, as in the original pixel maps. */
function Sprite({ rows, palette }: { rows: string[]; palette: Record<string, string> }) {
  const full = rows.map((r) => r + [...r].reverse().join(''))
  return (
    <svg
      viewBox={`0 0 ${full[0].length} ${full.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {full.flatMap((row, y) =>
        [...row].map((ch, x) =>
          palette[ch] ? (
            <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={palette[ch]} />
          ) : null,
        ),
      )}
    </svg>
  )
}

const Bug = () => (
  <Sprite
    rows={['k...', '.k..', '..kk', '.kgg', 'kggr', 'kggg', '.kgg', 'k.kk']}
    palette={{ k: '#1b1330', g: '#5ed36b', r: '#ff4d4d' }}
  />
)
const Heart = () => (
  <Sprite rows={['.pp.', 'pppp', 'pppp', '.ppp', '..pp', '...p']} palette={{ p: '#ff7eb6' }} />
)

const getBest = () => {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0
  } catch {
    return 0 // storage blocked
  }
}
const saveBest = (v: number) => {
  try {
    localStorage.setItem(BEST_KEY, String(v))
  } catch {
    // storage blocked: the record just is not kept
  }
}

function rank(score: number) {
  if (score >= 16) return 'QA leyenda'
  if (score >= 10) return 'QA con ojo clínico'
  if (score >= 5) return 'QA en entrenamiento'
  return 'QA novata… ¡otra vez!'
}

/** "Atrapa los bugs": tap bugs (+1), avoid features (-2), 20 seconds. */
export function BugHunt({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const arena = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<'intro' | 'play' | 'end'>('intro')
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(DURATION)
  const [best, setBest] = useState(getBest)
  const [targets, setTargets] = useState<Target[]>([])
  const [shake, setShake] = useState(false)
  const timeRef = useRef(DURATION)
  const scoreRef = useRef(0)
  const { sfx } = useSound()

  useEffect(() => {
    const d = dialog.current!
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  // Game loop: one-second clock plus a spawner that speeds up as time runs out.
  useEffect(() => {
    if (phase !== 'play') return
    let nextId = 0
    let spawnTimer = 0
    const clock = window.setInterval(() => {
      timeRef.current -= 1
      setTime(timeRef.current)
      if (timeRef.current > 0) return
      const b = Math.max(getBest(), scoreRef.current)
      saveBest(b)
      setBest(b)
      setTargets([])
      setPhase('end')
      sfx.win()
    }, 1000)
    const spawn = () => {
      const a = arena.current
      if (a) {
        const t: Target = {
          id: nextId++,
          kind: Math.random() < 0.26 ? 'feature' : 'bug',
          x: Math.random() * Math.max(10, a.clientWidth - 50),
          y: Math.random() * Math.max(10, a.clientHeight - 50),
        }
        setTargets((ts) => [...ts, t])
        window.setTimeout(() => setTargets((ts) => ts.filter((o) => o.id !== t.id)), LIFETIME)
      }
      spawnTimer = window.setTimeout(spawn, Math.max(380, 800 - (DURATION - timeRef.current) * 22))
    }
    spawn()
    return () => {
      window.clearInterval(clock)
      window.clearTimeout(spawnTimer)
    }
  }, [phase, sfx])

  const addScore = (n: number) => {
    scoreRef.current = Math.max(0, scoreRef.current + n)
    setScore(scoreRef.current)
  }

  const start = () => {
    timeRef.current = DURATION
    setTime(DURATION)
    scoreRef.current = 0
    setScore(0)
    setTargets([])
    setPhase('play')
    sfx.sparkle()
  }

  const close = () => {
    setPhase('intro')
    setTargets([])
    onClose()
  }

  const hit = (t: Target) => {
    if (phase !== 'play' || t.hit) return
    const bad = t.kind === 'feature'
    if (bad) {
      addScore(-2)
      setShake(true)
      window.setTimeout(() => setShake(false), 300)
      sfx.error()
    } else {
      addScore(1)
      sfx.bump()
    }
    setTargets((ts) => ts.map((o) => (o.id === t.id ? { ...o, hit: bad ? 'bad' : 'ok' } : o)))
    window.setTimeout(() => setTargets((ts) => ts.filter((o) => o.id !== t.id)), 320)
  }

  return (
    <dialog ref={dialog} className="game" aria-label="Minijuego: atrapa los bugs" onClose={close}>
      <div className="game-top">
        <span className="pill" aria-label={`Tiempo: ${time} segundos`}>
          ⏱ {time}
        </span>
        <span className="pill" aria-label={`Bugs: ${score}`}>
          🐞 {score}
        </span>
        <span className="pill" aria-label={`Récord: ${best}`}>
          ★ {best}
        </span>
        <span className="grow" />
        <button type="button" className="game-close" onClick={close} aria-label="Cerrar minijuego">
          ✕
        </button>
      </div>

      <div ref={arena} className={`game-arena ${shake ? 'shake' : ''}`}>
        {targets.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`target ${t.hit === 'ok' ? 'is-squashed' : ''} ${t.hit === 'bad' ? 'is-bad' : ''}`}
            style={{ left: t.x, top: t.y }}
            onPointerDown={() => hit(t)}
            onClick={(e) => e.detail === 0 && hit(t)}
            aria-label={t.kind === 'feature' ? 'Feature, no tocar' : 'Bug, tocar'}
          >
            {t.kind === 'feature' ? <Heart /> : <Bug />}
          </button>
        ))}

        {phase !== 'play' && (
          <div className="game-overlay">
            {phase === 'intro' ? (
              <>
                <h3>ATRAPA LOS BUGS</h3>
                <p>
                  Tienes {DURATION} segundos. Toca cada <b>bug</b> para reportarlo. ¡Cuidado! Los
                  corazones son <b>features</b>: no se aplastan.
                </p>
                <div className="game-legend">
                  <span className="game-legend-bug">
                    <Bug />
                  </span>
                  <span className="game-legend-heart">
                    <Heart />
                  </span>
                </div>
                <button type="button" className="pbtn red" onClick={start}>
                  ▶ Empezar
                </button>
                <button type="button" className="pbtn alt" onClick={close}>
                  Salir
                </button>
              </>
            ) : (
              <>
                <h3>REPORTE DE HALLAZGOS</h3>
                <p aria-live="polite">
                  <b>{score}</b> bugs reportados · récord <b>{best}</b>
                </p>
                <p>
                  Nivel alcanzado: <b>{rank(score)}</b>
                </p>
                <button type="button" className="pbtn red" onClick={start}>
                  ↻ Jugar otra vez
                </button>
                <button type="button" className="pbtn alt" onClick={close}>
                  Volver
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </dialog>
  )
}
