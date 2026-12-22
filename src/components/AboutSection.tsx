import { ABOUT_DATA } from '../data/portfolioContent'
import { SectionHeader } from './SectionHeader'

export function AboutSection() {
  return (
    <section id="about" aria-label="About Me" className="portfolio-section">
      <div className="portfolio-container">
        <SectionHeader label={ABOUT_DATA.label} compact />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Balanced editorial heading and readable biography */}
          <div data-reveal className="lg:col-span-7">
            <h2 className="font-display text-[clamp(1.875rem,3.3vw,3rem)] leading-[1.04] tracking-[-0.012em] uppercase text-[#F5F5F5]">
              {ABOUT_DATA.heading}
            </h2>

            <p className="mt-6 max-w-[56ch] text-[15px] sm:text-base leading-[1.75] text-[#D4D4D4] font-normal">
              {ABOUT_DATA.bio}
            </p>
          </div>

          {/* Right: Structured identity, education, and location card */}
          <aside
            data-reveal
            aria-label="Personal details"
            className="lg:col-span-5 portfolio-card bg-[#111111]"
          >
            <dl className="divide-y divide-white/[0.08]">
              <div className="pb-4">
                <dt className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#A0A0A0]">
                  IDENTITY
                </dt>
                <dd className="mt-1.5 text-sm sm:text-[15px] font-medium text-[#F5F5F5]">
                  {ABOUT_DATA.identity}
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#A0A0A0]">
                  EDUCATION
                </dt>
                <dd className="mt-1.5 text-sm sm:text-[15px] font-medium text-[#F5F5F5]">
                  {ABOUT_DATA.education.degree}
                </dd>
                <dd className="mt-1 text-xs sm:text-[13px] text-[#A0A0A0]">
                  {ABOUT_DATA.education.institution}
                </dd>
                <dd className="mt-2 inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.1em] uppercase text-[#D4D4D4]">
                  <span>{ABOUT_DATA.education.period}</span>
                  <span className="text-white/25" aria-hidden="true">
                    ·
                  </span>
                  <span>{ABOUT_DATA.education.cgpa}</span>
                </dd>
              </div>

              <div className="pt-4">
                <dt className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#A0A0A0]">
                  LOCATION
                </dt>
                <dd className="mt-1.5 flex items-center gap-2 text-sm sm:text-[15px] font-medium text-[#F5F5F5]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F5F5F5]" aria-hidden="true" />
                  <span>{ABOUT_DATA.location}</span>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
