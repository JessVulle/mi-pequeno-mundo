import gsap from 'gsap'

/** One-shot burst of small squares from (x, y) inside container. Removes its own nodes. */
export function burst(container: HTMLElement, x: number, y: number, colors: string[], count = 10) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span')
    p.setAttribute('aria-hidden', 'true')
    Object.assign(p.style, {
      position: 'absolute',
      left: `${x}px`,
      top: `${y}px`,
      width: '6px',
      height: '6px',
      background: colors[i % colors.length],
      pointerEvents: 'none',
      zIndex: '6',
    })
    container.appendChild(p)
    const angle = (Math.PI * 2 * i) / count + gsap.utils.random(-0.3, 0.3)
    const dist = gsap.utils.random(28, 60)
    gsap.to(p, {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      rotation: gsap.utils.random(-180, 180),
      opacity: 0,
      duration: gsap.utils.random(0.5, 0.8),
      ease: 'power2.out',
      onComplete: () => p.remove(),
    })
  }
}

/** Fewer ambient particles on small screens. */
export function particleCount(base: number) {
  return Math.round(base * (window.innerWidth < 600 ? 0.6 : 1))
}
