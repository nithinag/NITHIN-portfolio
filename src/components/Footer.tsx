import { FOOTER_DATA } from '../data/portfolioContent'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Footer() {
  const prefersReducedMotion = useReducedMotion()

  const handleBackToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <footer className="border-t border-white/[0.12] bg-[#080808] px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
      <div className="portfolio-container flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#F5F5F5]">
            {FOOTER_DATA.name}
          </p>
          <p className="mt-1 font-mono-tech text-[10.5px] tracking-[0.14em] uppercase text-[#A0A0A0]">
            {FOOTER_DATA.tagline}
          </p>
        </div>

        <div className="flex items-center gap-6">
          <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#A0A0A0]">
            {FOOTER_DATA.copyright}
          </span>

          <a
            href="#intro"
            onClick={handleBackToTop}
            className="contact-btn inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono-tech text-[10.5px] tracking-[0.14em] uppercase text-[#F5F5F5]"
          >
            <span>TOP</span>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M6 10V2M6 2L2.5 5.5M6 2L9.5 5.5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
