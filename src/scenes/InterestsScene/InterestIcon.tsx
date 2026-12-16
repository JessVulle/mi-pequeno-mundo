import type { InterestId } from '../../types'

const PATHS: Record<InterestId, React.ReactNode> = {
  games: (
    <>
      <path d="M6 11h4M8 9v4" />
      <circle cx="15.5" cy="10.5" r=".8" />
      <circle cx="17.5" cy="12.5" r=".8" />
      <path d="M7 6h10a4 4 0 0 1 4 4v3a4 4 0 0 1-4 4 3 3 0 0 1-2.5-1.5h-5A3 3 0 0 1 7 17a4 4 0 0 1-4-4v-3a4 4 0 0 1 4-4z" />
    </>
  ),
  anime: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  challenges: (
    <>
      <path d="M3 20l6-11 4 6 3-4 5 9z" />
      <path d="M9 9l1.5 2.5" />
    </>
  ),
  learning: (
    <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 11c.7.6 1 1.3 1 2h5c0-.7.3-1.4 1-2A6 6 0 0 0 12 3z" />
  ),
  reading: (
    <>
      <path d="M3 5c3-1.5 6-1.5 9 1 3-2.5 6-2.5 9-1v13c-3-1.5-6-1.5-9 1-3-2.5-6-2.5-9-1z" />
      <path d="M12 6v13" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V6l10-2v12" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
    </>
  ),
}

export function InterestIcon({ id }: { id: InterestId }) {
  return (
    <svg className="interest-icon" viewBox="0 0 24 24" aria-hidden="true">
      {PATHS[id]}
    </svg>
  )
}
