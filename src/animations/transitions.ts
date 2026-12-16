import gsap from 'gsap'

/** Iris wipe: a dark circle closes over the current world, then opens on the next one. */
export function sceneOut(stage: HTMLElement, iris: HTMLElement, dir: number, reduced: boolean) {
  if (reduced) return gsap.to(stage, { opacity: 0, duration: 0.15 })
  return gsap
    .timeline()
    .to(stage, { x: -dir * 50, scale: 0.98, duration: 0.45, ease: 'power2.in' }, 0)
    .fromTo(
      iris,
      { clipPath: 'circle(0% at 50% 50%)', visibility: 'visible' },
      { clipPath: 'circle(75% at 50% 50%)', duration: 0.45, ease: 'power2.in' },
      0,
    )
}

export function sceneIn(stage: HTMLElement, iris: HTMLElement, dir: number, reduced: boolean) {
  if (reduced) return gsap.fromTo(stage, { opacity: 0 }, { opacity: 1, duration: 0.2 })
  return gsap
    .timeline()
    .set(stage, { opacity: 1 })
    .fromTo(
      stage,
      { x: dir * 50, scale: 0.98 },
      { x: 0, scale: 1, duration: 0.6, ease: 'power3.out' },
      0,
    )
    .fromTo(
      iris,
      { clipPath: 'circle(75% at 50% 50%)' },
      { clipPath: 'circle(0% at 50% 50%)', duration: 0.55, ease: 'power2.out' },
      0,
    )
    .set(iris, { visibility: 'hidden' })
    .set(stage, { clearProps: 'transform' })
}
