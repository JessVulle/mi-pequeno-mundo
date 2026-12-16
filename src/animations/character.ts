import gsap from 'gsap'

/** Gentle breathing and a slow sway from the feet. Moves the whole picture, so it never deforms. */
export function idleLoops(target: Element, sway = true) {
  const loop = { ease: 'sine.inOut', yoyo: true, repeat: -1 }
  gsap.to(target, { scaleY: 1.012, duration: 2.2, ...loop })
  if (sway) gsap.fromTo(target, { rotation: -1.2 }, { rotation: 1.2, duration: 3.2, ...loop })
}

/** Happy hop with a little squash before and after the jump. */
export function hop(target: Element) {
  return gsap
    .timeline()
    .to(target, { scaleY: 0.94, scaleX: 1.04, duration: 0.1, ease: 'power1.out' })
    .to(target, { y: -26, scaleY: 1.04, scaleX: 0.97, duration: 0.2, ease: 'power2.out' })
    .to(target, { y: 0, scaleY: 1, scaleX: 1, duration: 0.2, ease: 'power2.in' })
    .to(target, { scaleY: 0.96, scaleX: 1.03, duration: 0.08, yoyo: true, repeat: 1 })
}

/** Plays sprite frames forever: each step is [frame index, seconds on screen]. */
export function spriteLoop(target: HTMLElement, steps: [number, number][]) {
  const tl = gsap.timeline({ repeat: -1 })
  let t = 0
  for (const [f, d] of steps) {
    tl.set(target, { '--f': f }, t)
    t += d
  }
  return tl.set({}, {}, t)
}
