import { useId } from 'react'
import { useSound } from '../../hooks/useSound'
import './SoundControl.css'

export function SoundControl() {
  const { enabled, volume, setEnabled, setVolume } = useSound()
  const id = useId()

  return (
    <div className="sound" data-no-swipe>
      <button
        type="button"
        className="sound__toggle"
        aria-pressed={enabled}
        aria-label={enabled ? 'Silenciar sonido' : 'Activar sonido'}
        onClick={() => setEnabled(!enabled)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path className="sound__speaker" d="M4 9h4l5-4v14l-5-4H4z" />
          {enabled ? (
            <path d="M16 9c1.2 1.6 1.2 4.4 0 6M18.5 6.5c2.6 3 2.6 8 0 11" />
          ) : (
            <path d="m16 9 5 6m0-6-5 6" />
          )}
        </svg>
      </button>
      {enabled && (
        <>
          <label className="sr-only" htmlFor={id}>
            Volumen
          </label>
          <input
            id={id}
            className="sound__volume"
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
        </>
      )}
    </div>
  )
}
