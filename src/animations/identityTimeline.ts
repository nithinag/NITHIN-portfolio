import gsap from 'gsap'
import { Observer } from 'gsap/Observer'

gsap.registerPlugin(Observer)

export interface IdentityScrollController {
  goToStep: (index: number) => void
  nextStep: () => void
  previousStep: () => void
  unlockImmediately: () => void
  destroy: () => void
}

interface CreateIdentitySequenceParams {
  trigger: HTMLElement
  slotElements: (HTMLElement | null)[]
  portraitElement: HTMLElement | null
  totalSteps: number
  initialLocked: boolean
  reducedMotion: boolean
  onStepChange: (index: number) => void
  onLockChange: (locked: boolean) => void
  onExitIntro: () => void
}

const LOCK_CLASS = 'intro-scroll-locked'

export function createIdentityScrollSequence({
  trigger,
  slotElements,
  portraitElement,
  totalSteps,
  initialLocked,
  reducedMotion,
  onStepChange,
  onLockChange,
  onExitIntro,
}: CreateIdentitySequenceParams): IdentityScrollController {
  const validSlots = slotElements.filter((el): el is HTMLElement => el !== null)
  const canLock = !reducedMotion && totalSteps > 1
  const shouldLockInitially = initialLocked && canLock

  let isLocked = shouldLockInitially
  let currentIndex = shouldLockInitially ? 0 : Math.max(0, totalSteps - 1)
  let isTransitioning = false
  let isExitingIntro = false
  let hasLeftIntro = !shouldLockInitially
  let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0

  let activeTween: gsap.core.Timeline | null = null
  let settleTimer: number | null = null
  let exitResetTimer: number | null = null
  let observerInstance: Observer | null = null

  const clearTimers = () => {
    if (settleTimer !== null) {
      window.clearTimeout(settleTimer)
      settleTimer = null
    }
    if (exitResetTimer !== null) {
      window.clearTimeout(exitResetTimer)
      exitResetTimer = null
    }
  }

  const applyDomLock = (locked: boolean) => {
    document.documentElement.classList.toggle(LOCK_CLASS, locked)
    if (locked && window.scrollY !== 0) {
      window.scrollTo(0, 0)
    }
  }

  const syncSlotVisualsImmediate = (targetIndex: number) => {
    validSlots.forEach((slot, idx) => {
      gsap.set(slot, {
        opacity: idx === targetIndex ? 1 : 0,
        y: idx === targetIndex ? 0 : idx > targetIndex ? 36 : -36,
        scale: idx === targetIndex ? 1 : 0.97,
        clipPath:
          idx === targetIndex
            ? 'inset(0% 0% 0% 0%)'
            : idx > targetIndex
              ? 'inset(100% 0% 0% 0%)'
              : 'inset(0% 0% 100% 0%)',
      })
    })
    if (portraitElement) {
      gsap.set(portraitElement, {
        scale: 1 + targetIndex * 0.015,
        y: targetIndex * -4,
      })
    }
  }

  const releaseLock = () => {
    if (!isLocked) return
    isLocked = false
    applyDomLock(false)
    observerInstance?.disable()
    onLockChange(false)
  }

  const reenterIntroLock = () => {
    if (!canLock || isLocked || isExitingIntro) return
    const finalIndex = Math.max(0, totalSteps - 1)
    isLocked = true
    hasLeftIntro = false
    isTransitioning = true

    if (currentIndex !== finalIndex) {
      currentIndex = finalIndex
      onStepChange(finalIndex)
      syncSlotVisualsImmediate(finalIndex)
    }

    applyDomLock(true)
    lastScrollY = 0
    observerInstance?.enable()
    onLockChange(true)

    // Brief momentum guard so a fast upward fling settles cleanly on FUTUREPRENEUR first
    if (settleTimer !== null) window.clearTimeout(settleTimer)
    settleTimer = window.setTimeout(() => {
      isTransitioning = false
      settleTimer = null
    }, 220)
  }

  const exitIntroToPortfolio = () => {
    if (isTransitioning) return
    isExitingIntro = true
    hasLeftIntro = true
    releaseLock()
    onExitIntro()

    if (exitResetTimer !== null) window.clearTimeout(exitResetTimer)
    exitResetTimer = window.setTimeout(() => {
      isExitingIntro = false
      exitResetTimer = null
    }, 850)
  }

  applyDomLock(isLocked)
  onStepChange(currentIndex)
  onLockChange(isLocked)

  const ctx = gsap.context(() => {
    syncSlotVisualsImmediate(currentIndex)

    const transitionTo = (nextIndex: number) => {
      if (
        isTransitioning ||
        nextIndex === currentIndex ||
        nextIndex < 0 ||
        nextIndex >= validSlots.length
      ) {
        return
      }

      const prevIndex = currentIndex
      const direction = nextIndex > prevIndex ? 1 : -1
      isTransitioning = true
      currentIndex = nextIndex
      onStepChange(nextIndex)

      const outgoing = validSlots[prevIndex]
      const incoming = validSlots[nextIndex]

      activeTween?.kill()
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer)
        settleTimer = null
      }

      if (reducedMotion) {
        syncSlotVisualsImmediate(nextIndex)
        isTransitioning = false
        return
      }

      validSlots.forEach((slot, idx) => {
        if (idx !== prevIndex && idx !== nextIndex) {
          gsap.set(slot, {
            opacity: 0,
            y: idx > nextIndex ? 36 : -36,
            scale: 0.97,
            clipPath: idx > nextIndex ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
          })
        }
      })

      const tl = gsap.timeline({
        defaults: { overwrite: 'auto' },
        onComplete: () => {
          // Short cooldown prevents trackpad inertia / rapid wheel events from skipping states
          settleTimer = window.setTimeout(() => {
            isTransitioning = false
            settleTimer = null
          }, 160)
        },
      })
      activeTween = tl

      // 1. Outgoing identity shifts vertically, scales subtly, and clips/fades out
      tl.to(
        outgoing,
        {
          y: direction * -30,
          scale: 0.96,
          opacity: 0,
          clipPath: direction > 0 ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)',
          duration: 0.38,
          ease: 'power3.in',
        },
        0
      )

      // 2-4. Incoming identity enters from below/above via clip-path mask & scale
      tl.fromTo(
        incoming,
        {
          y: direction * 36,
          scale: 0.965,
          opacity: 0,
          clipPath: direction > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
        },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.6,
          ease: 'power3.out',
        },
        0.15
      )

      // 5. Subtle portrait depth response while face remains steady
      if (portraitElement) {
        tl.to(
          portraitElement,
          {
            scale: 1 + nextIndex * 0.015,
            y: nextIndex * -4,
            duration: 0.78,
            ease: 'power2.out',
          },
          0.08
        )
      }
    }

    const handleStepForward = () => {
      if (isTransitioning) return
      if (currentIndex < totalSteps - 1) {
        transitionTo(currentIndex + 1)
      } else {
        exitIntroToPortfolio()
      }
    }

    const handleStepBackward = () => {
      if (isTransitioning) return
      if (currentIndex > 0) {
        transitionTo(currentIndex - 1)
      }
    }

    if (canLock) {
      observerInstance = Observer.create({
        target: window,
        type: 'wheel,touch',
        tolerance: 20,
        preventDefault: true,
        lockAxis: true,
        onChangeY: (self) => {
          if (
            !isLocked ||
            isTransitioning ||
            document.documentElement.classList.contains('mobile-menu-open')
          ) {
            return
          }
          if (Math.abs(self.deltaY) < 8) return

          const isWheel = self.event.type === 'wheel'
          const goingDown = isWheel ? self.deltaY > 0 : self.deltaY < 0

          if (goingDown) {
            handleStepForward()
          } else {
            handleStepBackward()
          }
        },
      })

      if (!isLocked) {
        observerInstance.disable()
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        !isLocked ||
        isTransitioning ||
        document.documentElement.classList.contains('mobile-menu-open')
      ) {
        return
      }
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return

      if (event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ') {
        if (event.key === ' ' && target && (target.tagName === 'BUTTON' || target.tagName === 'A')) {
          return
        }
        event.preventDefault()
        handleStepForward()
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault()
        handleStepBackward()
      }
    }

    const handleScroll = () => {
      const y = window.scrollY

      if (isLocked) {
        if (y !== 0) {
          window.scrollTo(0, 0)
        }
        lastScrollY = 0
        return
      }

      if (y > 24) {
        hasLeftIntro = true
        if (isExitingIntro && y > 60) {
          isExitingIntro = false
          if (exitResetTimer !== null) {
            window.clearTimeout(exitResetTimer)
            exitResetTimer = null
          }
        }
      }

      // Re-engage intro lock cleanly when visitor returns from portfolio to top of #intro
      if (canLock && hasLeftIntro && !isExitingIntro && lastScrollY > 2 && y <= 2) {
        reenterIntroLock()
        return
      }

      lastScrollY = y
    }

    // Fallback for browsers where wheel-up occurs right at scrollY === 0 after returning to top
    const handleWheelAtTop = (event: WheelEvent) => {
      if (!canLock || isLocked || isExitingIntro || isTransitioning) return
      if (window.scrollY <= 2 && event.deltaY < -8) {
        hasLeftIntro = true
        reenterIntroLock()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('wheel', handleWheelAtTop, { passive: true })

    const host = trigger as HTMLElement & {
      __goToStep?: (idx: number) => void
      __nextStep?: () => void
      __prevStep?: () => void
    }
    host.__goToStep = transitionTo
    host.__nextStep = handleStepForward
    host.__prevStep = handleStepBackward

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('wheel', handleWheelAtTop)
      delete host.__goToStep
      delete host.__nextStep
      delete host.__prevStep
    }
  }, trigger)

  const getHost = () =>
    trigger as HTMLElement & {
      __goToStep?: (idx: number) => void
      __nextStep?: () => void
      __prevStep?: () => void
    }

  return {
    goToStep: (index: number) => {
      const clamped = Math.max(0, Math.min(totalSteps - 1, index))
      getHost().__goToStep?.(clamped)
    },
    nextStep: () => {
      getHost().__nextStep?.()
    },
    previousStep: () => {
      getHost().__prevStep?.()
    },
    unlockImmediately: () => {
      clearTimers()
      activeTween?.kill()
      isTransitioning = false
      isExitingIntro = true
      hasLeftIntro = true

      const finalIndex = Math.max(0, totalSteps - 1)
      currentIndex = finalIndex
      onStepChange(finalIndex)
      syncSlotVisualsImmediate(finalIndex)

      releaseLock()

      exitResetTimer = window.setTimeout(() => {
        isExitingIntro = false
        exitResetTimer = null
      }, 950)
    },
    destroy: () => {
      clearTimers()
      activeTween?.kill()
      observerInstance?.kill()
      applyDomLock(false)
      ctx.revert()
    },
  }
}
