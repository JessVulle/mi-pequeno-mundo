import gsap from 'gsap'

/**
 * Moves every [data-depth] element inside root against the pointer. Call it inside
 * useGSAP so the quickTo tweens are cleaned up; it returns the listener cleanup.
 */
export function pointerParallax(root: HTMLElement) {
  const layers = gsap.utils.toArray<HTMLElement>('[data-depth]', root).map((el) => ({
    depth: Number(el.dataset.depth),
    x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
    y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
  }))
  const onMove = (e: PointerEvent) => {
    const nx = e.clientX / window.innerWidth - 0.5
    const ny = e.clientY / window.innerHeight - 0.5
    layers.forEach((l) => {
      l.x(-nx * l.depth * 28)
      l.y(-ny * l.depth * 14)
    })
  }
  window.addEventListener('pointermove', onMove)
  return () => window.removeEventListener('pointermove', onMove)
}
