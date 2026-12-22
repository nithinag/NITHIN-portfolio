import { useEffect } from 'react'

export interface PointerOffset {
  x: number
  y: number
}

interface UsePointerPositionOptions {
  enabled: boolean
  onMove: (offset: PointerOffset) => void
}

/**
 * Tracks normalized viewport pointer coordinates [-1, 1] without triggering React re-renders.
 */
export function usePointerPosition({ enabled, onMove }: UsePointerPositionOptions): void {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return

    const finePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)')
    if (!finePointer.matches) return

    const handlePointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1
      const ny = (event.clientY / window.innerHeight) * 2 - 1
      onMove({ x: nx, y: ny })
    }

    const handlePointerLeave = () => {
      onMove({ x: 0, y: 0 })
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('mouseleave', handlePointerLeave)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('mouseleave', handlePointerLeave)
    }
  }, [enabled, onMove])
}
