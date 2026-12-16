import { useCallback, useEffect, useState } from 'react'

function isTypingOrInDialog(target: EventTarget | null) {
  if (document.querySelector('dialog[open]')) return true
  return target instanceof HTMLElement && target.closest('input, textarea, select') !== null
}

/** Scene index state plus left/right arrow keys. */
export function useNavigation(count: number) {
  const [index, setIndex] = useState(0)

  const goTo = useCallback((i: number) => setIndex(Math.max(0, Math.min(count - 1, i))), [count])
  const next = useCallback(() => setIndex((i) => Math.min(count - 1, i + 1)), [count])
  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || isTypingOrInDialog(e.target)) return
      if (e.key === 'ArrowRight') next()
      else if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  return { index, goTo, next, prev }
}
