import gsap from 'gsap'

export function createHeroTimeline(root: HTMLElement, immediate: boolean): () => void {
  const ctx = gsap.context(() => {
    const stage = root.querySelector<HTMLElement>('[data-hero-stage]')
    const portrait = root.querySelector<HTMLElement>('[data-hero-portrait]')
    const name = root.querySelector<HTMLElement>('[data-hero-name]')
    const identity = root.querySelector<HTMLElement>('[data-hero-identity]')
    const headline = root.querySelector<HTMLElement>('[data-hero-headline]')
    const header = document.querySelector<HTMLElement>('[data-hero-header]')
    const controls = root.querySelector<HTMLElement>('[data-hero-controls]')

    if (immediate) {
      gsap.set([stage, portrait, name, identity, headline, header, controls].filter(Boolean), {
        clearProps: 'all',
        opacity: 1,
        y: 0,
        yPercent: 0,
        scale: 1,
        clipPath: 'inset(0 0% 0 0)',
      })
      return
    }

    // Initial pre-entrance states
    if (stage) gsap.set(stage, { opacity: 0 })
    if (portrait) gsap.set(portrait, { opacity: 0, scale: 1.05 })
    if (name) gsap.set(name, { clipPath: 'inset(0 100% 0 0)', opacity: 1 })
    if (identity) gsap.set(identity, { opacity: 0, y: 16 })
    if (headline) gsap.set(headline, { yPercent: 108, opacity: 1 })
    if (header) gsap.set(header, { opacity: 0, y: -12 })
    if (controls) gsap.set(controls, { opacity: 0, y: 12 })

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
    })

    // 1. Background fades in
    if (stage) {
      tl.to(stage, { opacity: 1, duration: 0.45, ease: 'power2.out' }, 0)
    }

    // 2. Primary portrait reveals through opacity and scale
    if (portrait) {
      tl.to(
        portrait,
        {
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: 'power2.out',
        },
        0.12
      )
    }

    // 3. Personal name enters using a clip-path reveal
    if (name) {
      tl.to(
        name,
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.78,
          ease: 'power3.inOut',
        },
        0.6
      )
    }

    // 4. Professional descriptor fades upward
    if (identity) {
      tl.to(
        identity,
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
        },
        0.78
      )
    }

    // 5. Main headline reveals with a vertical text mask
    if (headline) {
      tl.to(
        headline,
        {
          yPercent: 0,
          duration: 0.9,
          ease: 'power4.out',
        },
        0.84
      )
    }

    // 6. Navigation and bottom controls appear with a subtle fade and movement
    const chromeTargets = [header, controls].filter(Boolean)
    if (chromeTargets.length > 0) {
      tl.to(
        chromeTargets,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
        },
        1.0
      )
    }
  }, root)

  return () => {
    ctx.revert()
  }
}
