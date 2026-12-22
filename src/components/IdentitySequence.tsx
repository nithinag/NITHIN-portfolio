import type { IdentityState } from '../data/heroContent'

interface IdentitySequenceProps {
  identities: readonly IdentityState[]
  activeIndex: number
  setSlotRef: (index: number) => (el: HTMLDivElement | null) => void
}

export function IdentitySequence({
  identities,
  activeIndex,
  setSlotRef,
}: IdentitySequenceProps) {
  return (
    <div
      className="identity-stage mt-3 sm:mt-4"
      aria-live="polite"
      aria-atomic="true"
    >
      {identities.map((item, index) => {
        const isCurrent = index === activeIndex
        const HeadingTag = index === 0 ? 'h1' : 'p'

        return (
          <div
            key={item.id}
            ref={setSlotRef(index)}
            aria-hidden={!isCurrent}
            className="identity-slot"
          >
            <HeadingTag
              data-hero-headline={index === 0 ? true : undefined}
              className="identity-word"
            >
              {item.headline}
            </HeadingTag>
          </div>
        )
      })}
    </div>
  )
}
