export function scrollToSection(id: string, reducedMotion: boolean) {
  const target = document.getElementById(id)
  if (!target) return

  const headerEl = document.querySelector<HTMLElement>('header')
  const headerHeight = headerEl ? Math.round(headerEl.getBoundingClientRect().height) : 72
  const y = target.getBoundingClientRect().top + window.scrollY - headerHeight

  window.scrollTo({
    top: Math.max(0, y),
    behavior: reducedMotion ? 'auto' : 'smooth',
  })
}
