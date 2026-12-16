import './Navigation.css'

export function Navigation({
  index,
  count,
  onPrev,
  onNext,
}: {
  index: number
  count: number
  onPrev: () => void
  onNext: () => void
}) {
  return (
    <div className="nav-arrows" data-no-swipe>
      {index > 0 && (
        <button
          type="button"
          className="nav-arrow nav-arrow--prev"
          onClick={onPrev}
          aria-label="Mundo anterior"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5 8 12l7 7" />
          </svg>
        </button>
      )}
      {index < count - 1 && (
        <button
          type="button"
          className="nav-arrow nav-arrow--next"
          onClick={onNext}
          aria-label="Siguiente mundo"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 5 7 7-7 7" />
          </svg>
        </button>
      )}
    </div>
  )
}
