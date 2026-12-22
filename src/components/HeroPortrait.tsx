import type { RefObject } from 'react'
import portraitMasterPng from '../assets/hero-portrait-master.png'
import portraitWebp from '../assets/hero-portrait.webp'
import { HERO_CONTENT } from '../data/heroContent'

interface HeroPortraitProps {
  parallaxRef: RefObject<HTMLDivElement | null>
  depthRef: RefObject<HTMLDivElement | null>
}

export function HeroPortrait({ parallaxRef, depthRef }: HeroPortraitProps) {
  return (
    <div className="hero-portrait-frame z-10" aria-hidden="false">
      <div ref={parallaxRef} className="hero-portrait-parallax">
        <div ref={depthRef} className="w-full h-full will-change-transform">
          <div className="hero-portrait-scale w-full h-full">
            <picture>
              <source srcSet={portraitWebp} type="image/webp" />
              <img
                data-hero-portrait
                src={portraitMasterPng}
                alt={HERO_CONTENT.hero.portraitAlt}
                width={1672}
                height={941}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="hero-portrait-img"
              />
            </picture>
          </div>
        </div>
      </div>

      {/* Balanced top/bottom legibility scrims preserving full studio scene */}
      <div className="hero-portrait-vignette" aria-hidden="true" />
    </div>
  )
}
