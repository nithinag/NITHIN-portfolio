import gsap from 'gsap'
import type { PointerOffset } from '../hooks/usePointerPosition'

export interface ParallaxController {
  update: (offset: PointerOffset) => void
  destroy: () => void
}

export function createHeroParallax(
  portraitTarget: HTMLElement | null,
  typographyTarget: HTMLElement | null,
  reducedMotion: boolean
): ParallaxController {
  if (reducedMotion || !portraitTarget) {
    return {
      update: () => {},
      destroy: () => {},
    }
  }

  const mm = gsap.matchMedia()
  let movePortraitX: gsap.QuickToFunc | null = null
  let movePortraitY: gsap.QuickToFunc | null = null
  let moveTextX: gsap.QuickToFunc | null = null
  let moveTextY: gsap.QuickToFunc | null = null

  mm.add('(pointer: fine) and (min-width: 1024px)', () => {
    movePortraitX = gsap.quickTo(portraitTarget, 'x', { duration: 0.85, ease: 'power3.out' })
    movePortraitY = gsap.quickTo(portraitTarget, 'y', { duration: 0.85, ease: 'power3.out' })

    if (typographyTarget) {
      moveTextX = gsap.quickTo(typographyTarget, 'x', { duration: 0.9, ease: 'power3.out' })
      moveTextY = gsap.quickTo(typographyTarget, 'y', { duration: 0.9, ease: 'power3.out' })
    }

    return () => {
      gsap.set([portraitTarget, typographyTarget].filter(Boolean), { x: 0, y: 0 })
      movePortraitX = null
      movePortraitY = null
      moveTextX = null
      moveTextY = null
    }
  })

  return {
    update: ({ x, y }: PointerOffset) => {
      // Restrained studio parallax so portrait edges remain sealed
      movePortraitX?.(x * -10)
      movePortraitY?.(y * -6)
      moveTextX?.(x * 3.5)
      moveTextY?.(y * 2)
    },
    destroy: () => {
      mm.revert()
    },
  }
}
