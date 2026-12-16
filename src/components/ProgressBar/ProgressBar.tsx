import './ProgressBar.css'

export function ProgressBar({
  labels,
  index,
  onSelect,
}: {
  labels: string[]
  index: number
  onSelect: (i: number) => void
}) {
  return (
    <nav className="progress" aria-label="Progreso de la aventura" data-no-swipe>
      <ol className="progress__list">
        {labels.map((label, i) => (
          <li key={label}>
            <button
              type="button"
              className={`progress__seg ${i <= index ? 'is-done' : ''}`}
              aria-current={i === index ? 'step' : undefined}
              aria-label={`Ir a ${label} (${i + 1} de ${labels.length})`}
              onClick={() => onSelect(i)}
            />
          </li>
        ))}
      </ol>
      <span className="progress__count" aria-hidden="true">
        {index + 1}/{labels.length}
      </span>
    </nav>
  )
}
