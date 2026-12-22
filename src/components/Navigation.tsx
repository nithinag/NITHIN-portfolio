import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import portraitWebp from '../assets/hero-portrait.webp'
import { HERO_CONTENT } from '../data/heroContent'
import { PORTFOLIO_NAV, type PortfolioNavItem } from '../data/portfolioContent'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { scrollToSection } from '../utils/scroll'

interface NavigationProps {
  activeSectionId: string | null
  mobileOpen: boolean
  onMobileClose: (restoreFocus?: boolean) => void
  onBeforeNavigate: () => void
}

export function Navigation({
  activeSectionId,
  mobileOpen,
  onMobileClose,
  onBeforeNavigate,
}: NavigationProps) {
  const prefersReducedMotion = useReducedMotion()
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    document.documentElement.classList.toggle('mobile-menu-open', mobileOpen)
    if (!mobileOpen) return

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true })
    }, 60)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onMobileClose(true)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
      document.documentElement.classList.remove('mobile-menu-open')
    }
  }, [mobileOpen, onMobileClose])

  const handleDesktopClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: PortfolioNavItem
  ) => {
    event.preventDefault()
    onBeforeNavigate()
    window.requestAnimationFrame(() => {
      scrollToSection(item.id, prefersReducedMotion)
    })
  }

  const handleMobileClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: PortfolioNavItem
  ) => {
    event.preventDefault()
    // Unlock overflow synchronously before smooth scroll starts so mobile browsers never block window.scrollTo
    document.documentElement.classList.remove('mobile-menu-open')
    onMobileClose(false)
    onBeforeNavigate()
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        scrollToSection(item.id, prefersReducedMotion)
      })
    })
  }

  const mobileOverlay = (
    <div
      id="mobile-nav-drawer"
      role="dialog"
      aria-modal="true"
      aria-hidden={!mobileOpen}
      aria-label="Mobile navigation"
      className={[
        'mobile-menu-drawer fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden bg-[#080808] md:hidden',
        mobileOpen
          ? 'visible opacity-100 translate-x-0 pointer-events-auto'
          : 'invisible opacity-0 translate-x-full pointer-events-none',
      ].join(' ')}
    >
      {/* Subtle low-opacity background portrait behind lower-right edge */}
      <div className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src={portraitWebp}
          alt=""
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
          className="absolute right-[-18%] bottom-0 h-[66%] w-[86%] max-w-[360px] object-cover object-[42%_top] opacity-[0.16]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(8,8,8,0.98) 0%, rgba(8,8,8,0.84) 55%, rgba(8,8,8,0.55) 100%), linear-gradient(180deg, #080808 0%, rgba(8,8,8,0.4) 38%, rgba(8,8,8,0.92) 100%)',
          }}
        />
      </div>

      {/* Main menu content layer */}
      <div className="relative z-10 flex h-full flex-col justify-between px-5 pt-[max(1rem,env(safe-area-inset-top,0px))] pb-[max(1.5rem,env(safe-area-inset-bottom,0px))]">
        {/* Top Header inside Mobile Menu */}
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.12] pb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={HERO_CONTENT.brand.logoSrc}
              alt=""
              aria-hidden="true"
              width={30}
              height={30}
              className="h-[30px] w-[30px] shrink-0 object-contain"
            />
            <span className="text-[11px] font-medium tracking-[0.13em] uppercase text-[#F5F5F5] whitespace-nowrap truncate">
              {HERO_CONTENT.brand.wordmark}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => onMobileClose(true)}
            aria-label="Close navigation menu"
            className="contact-btn min-h-[42px] shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-mono-tech tracking-[0.16em] uppercase text-[#F5F5F5]"
          >
            <span>CLOSE</span>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M2 2L10 10M10 2L2 10"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Six Navigation Links */}
        <nav aria-label="Mobile sections" className="my-auto py-4">
          <ul className="flex flex-col">
            {PORTFOLIO_NAV.map((item) => {
              const isActive = activeSectionId === item.id
              return (
                <li key={item.id} className="border-b border-white/[0.08] last:border-b-0">
                  <a
                    href={item.href}
                    tabIndex={mobileOpen ? 0 : -1}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleMobileClick(e, item)}
                    className="group flex min-h-[54px] items-baseline justify-between gap-4 py-3 focus-visible:rounded-sm"
                  >
                    <span className="flex items-center gap-3">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#F5F5F5] shrink-0"
                        />
                      )}
                      <span
                        className={[
                          'font-display text-[2.15rem] sm:text-4xl leading-none tracking-tight uppercase transition-colors duration-200',
                          isActive
                            ? 'text-[#F5F5F5]'
                            : 'text-[#B0B0B0] group-hover:text-[#F5F5F5] group-active:text-[#F5F5F5]',
                        ].join(' ')}
                      >
                        {item.label}
                      </span>
                    </span>

                    <span
                      className={[
                        'font-mono-tech text-[11px] tracking-[0.18em] uppercase transition-colors duration-200',
                        isActive ? 'text-[#F5F5F5]' : 'text-[#8C8C8C] group-hover:text-[#D4D4D4]',
                      ].join(' ')}
                    >
                      {item.index}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Bottom Footer */}
        <div className="flex items-center justify-between gap-4 border-t border-white/[0.12] pt-4 font-mono-tech text-[10.5px] tracking-[0.14em] uppercase text-[#A0A0A0]">
          <span>{HERO_CONTENT.person.location}</span>
          <span>{HERO_CONTENT.person.name}</span>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop & Tablet Floating Navigation Pill (unchanged) */}
      <nav aria-label="Primary navigation" className="hidden md:flex items-center justify-center">
        <ul className="nav-pill flex items-center gap-0.5 lg:gap-1 rounded-full p-1">
          {PORTFOLIO_NAV.map((item) => {
            const isActive = activeSectionId === item.id
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleDesktopClick(e, item)}
                  className={[
                    'nav-item inline-flex items-center rounded-full px-2 xl:px-3.5 py-1.5 text-[10px] xl:text-[11px] tracking-[0.1em] xl:tracking-[0.13em] uppercase whitespace-nowrap',
                    isActive
                      ? 'bg-[#F5F5F5] text-[#080808] font-medium'
                      : 'text-[#A0A0A0] hover:text-[#F5F5F5] hover:bg-white/[0.06]',
                  ].join(' ')}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Portal full-screen mobile overlay outside <header> backdrop-filter context */}
      {typeof document !== 'undefined' ? createPortal(mobileOverlay, document.body) : null}
    </>
  )
}
