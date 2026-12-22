import { HERO_CONTENT, type IdentityState } from '../data/heroContent'

interface HeroControlsProps {
  identities: readonly IdentityState[]
  activeIndex: number
  visible: boolean
  onSelectStep: (index: number) => void
  onPrevious: () => void
  onNext: () => void
}

export function HeroControls({
  identities,
  activeIndex,
  visible,
  onSelectStep,
  onPrevious,
  onNext,
}: HeroControlsProps) {
  const current = identities[activeIndex] ?? identities[0]
  const total = identities.length
  const prevTarget = activeIndex > 0 ? identities[activeIndex - 1] : null
  const nextTarget = activeIndex < total - 1 ? identities[activeIndex + 1] : null

  return (
    <div
      data-hero-controls
      aria-hidden={!visible}
      className={[
        'relative z-30 w-full px-5 sm:px-8 lg:px-12 pb-[max(1.25rem,calc(env(safe-area-inset-bottom,0px)+0.85rem))] lg:pb-7 transition-[opacity,transform] duration-300',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none',
      ].join(' ')}
    >
      <div className="mx-auto max-w-[1320px] flex items-end justify-between gap-4">
        {/* Left: Location, active identity index & 3-step progress ticks */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[#F5F5F5]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5F5F5]/80" aria-hidden="true" />
            <span>{HERO_CONTENT.person.location}</span>
            <span className="text-white/25" aria-hidden="true">
              /
            </span>
            <span className="text-[#A0A0A0]">
              {current.index} · {current.label}
            </span>
          </div>

          <div className="flex items-center gap-1.5" role="group" aria-label="Identity sequence steps">
            {identities.map((item, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  tabIndex={visible ? 0 : -1}
                  onClick={() => onSelectStep(idx)}
                  aria-label={`View ${item.index} ${item.label}`}
                  aria-current={isActive ? 'step' : undefined}
                  className="py-1.5 focus-visible:rounded-sm"
                >
                  <span
                    data-active={isActive}
                    className={`identity-step-pill block ${isActive ? 'w-7' : 'w-3.5 hover:bg-white/45'}`}
                  />
                </button>
              )
            })}
            <p className="hidden lg:block ml-2.5 text-[11px] tracking-[0.04em] text-[#A0A0A0]">
              {HERO_CONTENT.person.positioning}
            </p>
          </div>
        </div>

        {/* Right: Circular prev/next controls & scroll cue */}
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="flex items-center gap-2" role="group" aria-label="Identity navigation controls">
            <button
              type="button"
              tabIndex={visible ? 0 : -1}
              onClick={onPrevious}
              disabled={activeIndex === 0}
              aria-label={
                prevTarget
                  ? `Previous identity: ${prevTarget.label}`
                  : 'Previous identity (at first state)'
              }
              className="control-circle flex h-10 w-10 items-center justify-center rounded-full text-[#F5F5F5] disabled:opacity-35 disabled:cursor-default"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              tabIndex={visible ? 0 : -1}
              onClick={onNext}
              aria-label={
                nextTarget ? `Next identity: ${nextTarget.label}` : 'Continue to About Me'
              }
              className="control-circle flex h-10 w-10 items-center justify-center rounded-full text-[#F5F5F5]"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M6 3.5L10.5 8L6 12.5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div
            aria-hidden="true"
            className="hidden sm:flex items-center gap-2.5 pl-2 border-l border-white/[0.12]"
          >
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#A0A0A0]">
              {activeIndex === total - 1 ? 'CONTINUE' : 'SCROLL'}
            </span>
            <span className="relative h-6 w-px overflow-hidden bg-white/15">
              <span className="scroll-cue-line absolute inset-0 bg-[#F5F5F5]" />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
