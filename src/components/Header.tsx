import { useCallback, useEffect, useRef, useState } from 'react'
import { HERO_CONTENT } from '../data/heroContent'
import { PORTFOLIO_NAV } from '../data/portfolioContent'
import { useActiveSection } from '../hooks/useActiveSection'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { scrollToSection } from '../utils/scroll'
import { Navigation } from './Navigation'

const SECTION_IDS = PORTFOLIO_NAV.map((item) => item.id)

interface HeaderProps {
  onBeforeNavigate: () => void
}

export function Header({ onBeforeNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const activeSectionId = useActiveSection(SECTION_IDS)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile drawer automatically if viewport widens to tablet/desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const handleResize = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileMenuOpen(false)
    }
    mq.addEventListener('change', handleResize)
    return () => mq.removeEventListener('change', handleResize)
  }, [])

  const handleCloseMobile = useCallback((restoreFocus = false) => {
    setMobileMenuOpen(false)
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        menuButtonRef.current?.focus({ preventScroll: true })
      })
    }
  }, [])

  const handleBrandClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setMobileMenuOpen(false)
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  const handleConnectClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    onBeforeNavigate()
    window.requestAnimationFrame(() => {
      scrollToSection('contact', prefersReducedMotion)
    })
  }

  return (
    <header
      data-hero-header
      className={[
        'fixed top-0 inset-x-0 z-40 h-[calc(72px+env(safe-area-inset-top,0px))] pt-[env(safe-area-inset-top,0px)] flex items-center px-4 sm:px-6 lg:px-8 xl:px-12 transition-[background-color,border-color,backdrop-filter] duration-300',
        'bg-[#080808]/95 backdrop-blur-md border-b border-white/[0.1]',
        isScrolled
          ? 'md:bg-[#080808]/88 md:backdrop-blur-xl md:border-b md:border-white/[0.08]'
          : 'md:bg-transparent md:backdrop-blur-none md:border-b md:border-transparent',
      ].join(' ')}
    >
      <div className="mx-auto w-full max-w-[1320px] flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-3 md:gap-4">
        {/* Top-left: Unified NN Geometric Logo + Full Name Brand Identity */}
        <div className="flex items-center justify-start min-w-0">
          <a
            href="#intro"
            onClick={handleBrandClick}
            aria-label="Nithin Nagabushanam — Home"
            className="group inline-flex items-center gap-2.5 sm:gap-3 text-[#F5F5F5] focus-visible:rounded-sm"
          >
            <img
              src={HERO_CONTENT.brand.logoSrc}
              alt=""
              aria-hidden="true"
              width={38}
              height={38}
              decoding="async"
              className="h-8 w-8 md:h-9 md:w-9 lg:h-[38px] lg:w-[38px] shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="text-[11px] sm:text-xs font-medium tracking-[0.13em] lg:tracking-[0.16em] uppercase text-[#F5F5F5] whitespace-nowrap transition-opacity duration-300 group-hover:opacity-80">
              {HERO_CONTENT.brand.wordmark}
            </span>
          </a>
        </div>

        {/* Center: Desktop Floating Navigation Pill & Mobile Slide-Out Drawer */}
        <div className="flex items-center justify-center lg:justify-self-center">
          <Navigation
            activeSectionId={activeSectionId}
            mobileOpen={mobileMenuOpen}
            onMobileClose={handleCloseMobile}
            onBeforeNavigate={onBeforeNavigate}
          />
        </div>

        {/* Top-right: Mobile Circular Menu Button / Desktop Connect Button */}
        <div className="flex items-center justify-end shrink-0">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex md:hidden h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#080808]/75 text-[#F5F5F5] transition-[border-color,background-color,transform] duration-200 hover:border-white/50 hover:bg-[#151515] active:scale-95"
          >
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
              <line x1="1" y1="1.5" x2="17" y2="1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="1" y1="6" x2="17" y2="6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="1" y1="10.5" x2="17" y2="10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>

          <a
            href="#contact"
            onClick={handleConnectClick}
            className="hidden md:inline-flex contact-btn items-center gap-2 rounded-full px-3.5 lg:px-4 py-1.5 text-[10.5px] lg:text-[11px] tracking-[0.14em] uppercase text-[#F5F5F5] whitespace-nowrap"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5F5F5]" aria-hidden="true" />
            <span>CONNECT</span>
            <svg
              width="11"
              height="11"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
              className="text-[#A0A0A0]"
            >
              <path
                d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </header>
  )
}
