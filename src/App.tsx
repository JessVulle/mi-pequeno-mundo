import { useGSAP } from '@gsap/react'
import { lazy, Suspense, useEffect, useRef, useState, type ComponentType } from 'react'
import { sceneIn, sceneOut } from './animations/transitions'
import { Cat } from './components/Cat/Cat'
import { Navigation } from './components/Navigation/Navigation'
import { ProgressBar } from './components/ProgressBar/ProgressBar'
import { SoundControl } from './components/SoundControl/SoundControl'
import { useNavigation } from './hooks/useNavigation'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useSwipeNavigation } from './hooks/useSwipeNavigation'
import type { SceneId, SceneProps } from './types'
import { setScene, sfx } from './utils/audio'

type Loader = () => Promise<{ default: ComponentType<SceneProps> }>

const SCENES: { id: SceneId; label: string; load: Loader }[] = [
  { id: 'welcome', label: 'Bienvenida', load: () => import('./scenes/WelcomeScene/WelcomeScene') },
  { id: 'about', label: 'Sobre mí', load: () => import('./scenes/AboutScene/AboutScene') },
  {
    id: 'projects',
    label: 'Proyectos',
    load: () => import('./scenes/ProjectsScene/ProjectsScene'),
  },
  { id: 'skills', label: 'Habilidades', load: () => import('./scenes/SkillsScene/SkillsScene') },
  {
    id: 'interests',
    label: 'Mis gustos',
    load: () => import('./scenes/InterestsScene/InterestsScene'),
  },
  { id: 'ending', label: 'Despedida', load: () => import('./scenes/EndingScene/EndingScene') },
]
const COMPONENTS = SCENES.map((s) => lazy(s.load))
const LABELS = SCENES.map((s) => s.label)

export default function App() {
  const { index, goTo, next, prev } = useNavigation(SCENES.length)
  // `shown` lags behind `index` while the exit transition plays.
  const [shown, setShown] = useState(index)
  const dir = useRef(1)
  const latest = useRef(index)
  const app = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const iris = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useSwipeNavigation(app, prev, next)

  useEffect(() => {
    latest.current = index
  }, [index])

  useGSAP(
    () => {
      if (index === shown) return
      dir.current = index > shown ? 1 : -1
      sfx.whoosh()
      sceneOut(stage.current!, iris.current!, dir.current, reduced).eventCallback(
        'onComplete',
        () => setShown(latest.current),
      )
    },
    { dependencies: [index] },
  )

  useGSAP(
    () => {
      if (shown !== 0 || dir.current !== 1)
        sceneIn(stage.current!, iris.current!, dir.current, reduced)
    },
    { dependencies: [shown] },
  )

  useEffect(() => {
    setScene(SCENES[shown].id)
    document.title = `${SCENES[shown].label} · Jessica, mi pequeño mundo`
    void SCENES[shown + 1]?.load() // warm up the next world
  }, [shown])

  const Scene = COMPONENTS[shown]

  return (
    <div className="app" ref={app}>
      <ProgressBar labels={LABELS} index={index} onSelect={goTo} />
      <SoundControl />
      <Cat key={SCENES[shown].id} sceneId={SCENES[shown].id} />

      <main className="stage" ref={stage}>
        <Suspense fallback={<p className="scene-loading">Cargando mundo…</p>}>
          <Scene next={next} goTo={goTo} />
        </Suspense>
      </main>

      <div className="iris" ref={iris} aria-hidden="true" />
      <Navigation index={index} count={SCENES.length} onPrev={prev} onNext={next} />
      <p className="sr-only" aria-live="polite">
        Mundo {shown + 1} de {SCENES.length}: {SCENES[shown].label}
      </p>
    </div>
  )
}
