import { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { createHeroParallax, type ParallaxController } from '../animations/heroParallax'
import { createHeroTimeline } from '../animations/heroTimeline'
import {
  createIdentityScrollSequence,
  type IdentityScrollController,
} from '../animations/identityTimeline'
import { HERO_CONTENT } from '../data/heroContent'
import { usePointerPosition, type PointerOffset } from '../hooks/usePointerPosition'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { scrollToSection } from '../utils/scroll'
import { HeroControls } from './HeroControls'
import { HeroIdentity } from './HeroIdentity'
import { HeroPortrait } from './HeroPortrait'

export interface IntroHandle {
  unlockImmediately: () => void
}

interface HeroProps {
  controllerRef?: React.RefObject<IntroHandle | null>
}

function shouldStartLocked(): boolean {
  if (typeof window === 'undefined') return true
  const hash = window.location.hash
  const hasTargetHash = Boolean(hash && hash !== '#intro')
  return !hasTargetHash && window.scrollY < 10
}

export function Hero({ controllerRef }: HeroProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLElement>(null)
  const portraitParallaxRef = useRef<HTMLDivElement>(null)
  const portraitDepthRef = useRef<HTMLDivElement>(null)
  const typographyParallaxRef = useRef<HTMLDivElement>(null)
  const identitySlotRefs = useRef<(HTMLDivElement | null)[]>([])

  const parallaxControllerRef = useRef<ParallaxController | null>(null)
  const identityControllerRef = useRef<IdentityScrollController | null>(null)

  const [activeIdentityIndex, setActiveIdentityIndex] = useState(0)
  const [introLocked, setIntroLocked] = useState<boolean>(shouldStartLocked)
  const [controlsVisible, setControlsVisible] = useState<boolean>(true)
  const prefersReducedMotion = useReducedMotion()

  const setIdentitySlotRef = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      identitySlotRefs.current[index] = el
    },
    []
  )

  useImperativeHandle(
    controllerRef,
    () => ({
      unlockImmediately: () => {
        identityControllerRef.current?.unlockImmediately()
      },
    }),
    []
  )

  // 1. Initial 7-step directed GSAP entrance sequence
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const skipEntrance = prefersReducedMotion || !shouldStartLocked()
    return createHeroTimeline(root, skipEntrance)
  }, [prefersReducedMotion])

  // 2. Reversible scroll-locked 3-state identity sequence (ENGINEER <-> INNOVATOR <-> FUTUREPRENEUR)
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const controller = createIdentityScrollSequence({
      trigger: stage,
      slotElements: identitySlotRefs.current,
      portraitElement: portraitDepthRef.current,
      totalSteps: HERO_CONTENT.identities.length,
      initialLocked: shouldStartLocked(),
      reducedMotion: prefersReducedMotion,
      onStepChange: setActiveIdentityIndex,
      onLockChange: setIntroLocked,
      onExitIntro: () => scrollToSection('about', prefersReducedMotion),
    })

    identityControllerRef.current = controller
    return () => {
      controller.destroy()
      identityControllerRef.current = null
    }
  }, [prefersReducedMotion])

  // 3. Ensure browser back/forward or hash changes never keep the document locked
  useEffect(() => {
    const handleHashOrPop = () => {
      const hash = window.location.hash
      if ((hash && hash !== '#intro') || window.scrollY > 10) {
        identityControllerRef.current?.unlockImmediately()
      }
    }

    const handleScrollVisibility = () => {
      setControlsVisible(introLocked || window.scrollY <= 36)
    }

    handleScrollVisibility()
    window.addEventListener('hashchange', handleHashOrPop)
    window.addEventListener('popstate', handleHashOrPop)
    window.addEventListener('scroll', handleScrollVisibility, { passive: true })

    return () => {
      window.removeEventListener('hashchange', handleHashOrPop)
      window.removeEventListener('popstate', handleHashOrPop)
      window.removeEventListener('scroll', handleScrollVisibility)
    }
  }, [introLocked])

  // 4. Subtle desktop pointer parallax
  useEffect(() => {
    const controller = createHeroParallax(
      portraitParallaxRef.current,
      typographyParallaxRef.current,
      prefersReducedMotion
    )
    parallaxControllerRef.current = controller
    return () => {
      controller.destroy()
      parallaxControllerRef.current = null
    }
  }, [prefersReducedMotion])

  const handlePointerMove = useCallback((offset: PointerOffset) => {
    parallaxControllerRef.current?.update(offset)
  }, [])

  usePointerPosition({
    enabled: !prefersReducedMotion,
    onMove: handlePointerMove,
  })

  const handleSelectStep = useCallback((index: number) => {
    identityControllerRef.current?.goToStep(index)
  }, [])

  const handlePrevious = useCallback(() => {
    identityControllerRef.current?.previousStep()
  }, [])

  const handleNext = useCallback(() => {
    identityControllerRef.current?.nextStep()
  }, [])

  return (
    <div ref={rootRef} id="intro" className="relative bg-black">
      <section
        ref={stageRef}
        data-hero-stage
        aria-label="Nithin Nagabushanam — Portfolio Introduction"
        className="hero-stage flex flex-col justify-end"
      >
        <HeroPortrait parallaxRef={portraitParallaxRef} depthRef={portraitDepthRef} />

        <HeroIdentity
          parallaxRef={typographyParallaxRef}
          identities={HERO_CONTENT.identities}
          activeIndex={activeIdentityIndex}
          setSlotRef={setIdentitySlotRef}
        />

        <HeroControls
          identities={HERO_CONTENT.identities}
          activeIndex={activeIdentityIndex}
          visible={controlsVisible}
          onSelectStep={handleSelectStep}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />
      </section>
    </div>
  )
}
