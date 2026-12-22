import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined' || sectionIds.length === 0) return

    const intersectingRatios = new Map<string, number>()

    const resolveActive = () => {
      // At the intro stage, no section below is active
      if (window.scrollY < 80) {
        setActiveId(null)
        return
      }

      // Ensure final section activates cleanly at bottom of document
      const scrollBottom = window.innerHeight + window.scrollY
      const docHeight = document.documentElement.scrollHeight
      if (scrollBottom >= docHeight - 24) {
        setActiveId(sectionIds[sectionIds.length - 1] ?? null)
        return
      }

      let bestId: string | null = null
      let bestRatio = 0
      for (const id of sectionIds) {
        const ratio = intersectingRatios.get(id) ?? 0
        if (ratio > bestRatio) {
          bestRatio = ratio
          bestId = id
        }
      }

      if (bestId) {
        setActiveId(bestId)
        return
      }

      // Fallback when between sections: pick the last section whose top passed the header band
      const triggerY = 140
      let fallbackId: string | null = null
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= triggerY && rect.bottom > 80) {
          fallbackId = id
        }
      }
      setActiveId(fallbackId)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id
          if (!id) continue
          if (entry.isIntersecting) {
            intersectingRatios.set(id, entry.intersectionRatio)
          } else {
            intersectingRatios.delete(id)
          }
        }
        resolveActive()
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    )

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    const handleScrollBoundary = () => {
      resolveActive()
    }

    window.addEventListener('scroll', handleScrollBoundary, { passive: true })
    resolveActive()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScrollBoundary)
    }
  }, [sectionIds])

  return activeId
}
