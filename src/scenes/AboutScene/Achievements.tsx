import { useEffect, useRef } from 'react'
import { Avatar } from '../../components/Avatar/Avatar'
import { profile } from '../../data/profile'

/** Native <dialog>: focus trap, Escape and focus return come from the browser. */
export function Achievements({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="bag panel"
      aria-labelledby="bag-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="bag__hero" aria-hidden="true">
        <Avatar greet="star" />
      </div>
      <h2 id="bag-title" className="bag__title pixel-title">
        Mochila de logros
      </h2>
      <ul className="bag__list">
        {profile.certifications.map((c) => (
          <li key={c.name} className="bag__item">
            <strong>{c.name}</strong>
            <span>
              {c.issuer} · {c.date}
            </span>
            {c.href && (
              <a
                className="bag__link"
                href={c.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ver credencial de ${c.name} (se abre en otra pestaña)`}
              >
                Ver credencial ↗
              </a>
            )}
          </li>
        ))}
      </ul>
      <button type="button" className="pixel-btn bag__close" onClick={onClose}>
        Cerrar
      </button>
    </dialog>
  )
}
