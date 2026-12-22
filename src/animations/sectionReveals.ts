import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function createSectionReveals(
  container: HTMLElement,
  reducedMotion: boolean
): () => void {
  const ctx = gsap.context(() => {
    const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]', container)
    if (targets.length === 0) return

    if (reducedMotion) {
      gsap.set(targets, { opacity: 1, y: 0, clearProps: 'transform' })
      return
    }

    targets.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      )
    })

    // Ensure trigger positions account for the pinned intro spacer above
    ScrollTrigger.refresh()
  }, container)

  return () => {
    ctx.revert()
  }
}
