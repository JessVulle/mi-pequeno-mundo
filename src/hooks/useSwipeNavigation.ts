import { useEffect, type RefObject } from 'react'

const MIN_DISTANCE = 60

/**
 * Horizontal swipe on touch/pen. Vertical gestures are ignored so inner scrolling keeps
 * working, and elements marked data-no-swipe (sliders, dialogs) are left alone.
 */
export function useSwipeNavigation(
  ref: RefObject<HTMLElement | null>,
  onPrev: () => void,
  onNext: () => void,
) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let start: { x: number; y: number } | null = null

    const down = (e: PointerEvent) => {
      const ignored = e.target instanceof Element && e.target.closest('[data-no-swipe], dialog')
      start = e.pointerType === 'mouse' || ignored ? null : { x: e.clientX, y: e.clientY }
    }
    const up = (e: PointerEvent) => {
      if (!start) return
      const dx = e.clientX - start.x
      const dy = e.clientY - start.y
      start = null
      if (Math.abs(dx) < MIN_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.5) return
      if (dx < 0) onNext()
      else onPrev()
    }
    const cancel = () => (start = null)

    el.addEventListener('pointerdown', down)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', cancel)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', cancel)
    }
  }, [ref, onPrev, onNext])
}
