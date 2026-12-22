import type { RefObject } from 'react'
import { HERO_CONTENT, type IdentityState } from '../data/heroContent'
import { IdentitySequence } from './IdentitySequence'

interface HeroIdentityProps {
  parallaxRef: RefObject<HTMLDivElement | null>
  identities: readonly IdentityState[]
  activeIndex: number
  setSlotRef: (index: number) => (el: HTMLDivElement | null) => void
}

export function HeroIdentity({
  parallaxRef,
  identities,
  activeIndex,
  setSlotRef,
}: HeroIdentityProps) {
  const currentIdentity = identities[activeIndex] ?? identities[0]

  return (
    <div
      ref={parallaxRef}
      className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 mb-4 sm:mb-6 lg:mb-8 flex flex-col items-center text-center pointer-events-none select-none"
    >
      {/* Zone 3: Identity name & role anchored directly to lower portrait */}
      <p data-hero-name className="hero-name">
        {HERO_CONTENT.person.name}
      </p>

      <p data-hero-identity className="hero-identity mt-1.5 sm:mt-2 max-w-[92vw]">
        {currentIdentity.descriptor}
      </p>

      {/* Zone 4: Oversized 3-state identity word */}
      <IdentitySequence
        identities={identities}
        activeIndex={activeIndex}
        setSlotRef={setSlotRef}
      />
    </div>
  )
}
